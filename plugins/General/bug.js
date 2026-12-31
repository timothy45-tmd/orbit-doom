const DEV_JID = '255726593977@s.whatsapp.net';

const FOOT = `【━━━━━━━━━━━━━━━】
〔❂〕 🤖 BW-MD
〔❂〕 👑 frediezra
〔❂〕 📞 wa.me/255726593977
〔❂〕 🌐 bw.vercel.app
【━━━━━━━━━━━━━━━】
> ©𝐁𝐖-𝐌𝐃 • 𝐁𝐞𝐬𝐭 𝐖𝐨𝐫𝐥𝐝`;

const box = (lines) => {
    const body = (Array.isArray(lines) ? lines : [lines]).map(l => `〔❂〕 ${l.replace(/\n/g, '\n〔❂〕 ')}`).join('\n');
    return `【━━━━━━━━━━━━━━━】
〔❂〕 「 BUG 」
〔❂〕
${body}
${FOOT}`;
};

export default {
    name: 'bug',
    aliases: ['feedback', 'bugreport'],
    description: 'Report a bug or issue directly to the developer',
    run: async (context) => {
        const { client, m, text, prefix } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

        const reportText = text || (m.quoted ? (m.quoted.text || m.quoted.body || '') : '');

        if (!reportText || !reportText.trim()) {
            return client.sendMessage(m.chat, {
                text: box([
                    `Usage: *${prefix}bug <your message>*`,
                    `Or reply to a message and type *${prefix}bug*`,
                    ``,
                    `Example: *${prefix}bug play cmd not working*`
                ])
            });
        }

        const senderNum = m.sender.replace(/@s\.whatsapp\.net$/, '').split(':')[0];
        const chatType = m.isGroup ? `Group: ${m.chat}` : 'DM';
        const now = new Date().toLocaleString('en-US', { timeZone: 'Africa/Nairobi' });

        const devMsg = box([
            `🐛 BUG REPORT`,
            ``,
            `From: @${senderNum}`,
            `Name: ${m.pushName || 'Unknown'}`,
            `Chat: ${chatType}`,
            `Time: ${now}`,
            ``,
            `Report:`,
            ...reportText.split('\n')
        ]);

        try {
            await client.sendMessage(DEV_JID, {
                text: devMsg,
                mentions: [m.sender]
            });
            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });
            await client.sendMessage(m.chat, {
                text: box([
                    `Your report has been sent to the developer.`,
                    ``,
                    `*Report:* ${reportText.slice(0, 120)}${reportText.length > 120 ? '...' : ''}`,
                    ``,
                    `The dev will look into it. Thanks for reporting.`
                ])
            });
        } catch {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } });
            await client.sendMessage(m.chat, {
                text: box([`Failed to send report. Try again later.`])
            });
        }
    }
};