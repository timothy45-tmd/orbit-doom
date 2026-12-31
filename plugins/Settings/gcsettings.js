import { getGroupSettings } from '../../database/config.js';
import ownerMiddleware from '../../utils/botUtil/Ownermiddleware.js';
import { sendInteractive } from '../../lib/sendInteractive.js';

const FOOT = `【━━━━━━━━━━━━━━━】
〔❂〕 🤖 BW-MD
〔❂〕 👑 frediezra
〔❂〕 📞 wa.me/255726593977
〔❂〕 🌐 bw.vercel.app
【━━━━━━━━━━━━━━━】
> ©𝐁𝐖-𝐌𝐃 • 𝐁𝐞𝐬𝐭 𝐖𝐨𝐫𝐥𝐝`;

const box = (title, body) => `【━━━━━━━━━━━━━━━】
〔❂〕 「 ${title} 」
〔❂〕
〔❂〕 ${body.replace(/\n/g, '\n〔❂〕 ')}
${FOOT}`;

export default async (context) => {
    await ownerMiddleware(context, async () => {
        const { client, m } = context;
        const jid = m.chat;

        if (!jid.endsWith('@g.us')) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return await sendInteractive(client, m, box('GCSETTINGS', 'This command is for groups only.'));
        }

        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });
        let groupSettings = await getGroupSettings(jid);

        if (!groupSettings) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return await sendInteractive(client, m, box('GCSETTINGS', 'No group settings found. Configure something first!'));
        }

        const on = (v) => (v ? '✅ ON' : '❌ OFF');
        const mode = (v) => (!v || v === 'off' ? '❌ OFF' : `✅ ${String(v).toUpperCase()}`);
        let body = `Antilink: ${mode(groupSettings.antilink)}\n`;
        body += `Antidelete: ${on(groupSettings.antidelete)}\n`;
        body += `Events: ${on(groupSettings.events)}\n`;
        body += `Antitag: ${on(groupSettings.antitag)}\n`;
        body += `GCPresence: ${on(groupSettings.gcpresence)}\n`;
        body += `Antiforeign: ${on(groupSettings.antiforeign)}\n`;
        body += `Antidemote: ${on(groupSettings.antidemote)}\n`;
        body += `Antipromote: ${on(groupSettings.antipromote)}\n`;
        body += `Welcome: ${on(groupSettings.welcome)}\n`;
        body += `Goodbye: ${on(groupSettings.goodbye)}\n`;
        body += `Antibadword: ${mode(groupSettings.antibadword)}\n`;
        body += `Antigroupstatus: ${mode(groupSettings.antigroupstatus)}`;

        await sendInteractive(client, m, box('GROUP SETTINGS', body));
        await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });
    });
};