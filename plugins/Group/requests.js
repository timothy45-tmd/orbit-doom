import middleware from '../../utils/botUtil/middleware.js';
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
    await middleware(context, async () => {
        const { client, m } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

        const response = await client.groupRequestParticipantsList(m.chat);

        if (response.length === 0) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return m.reply(box('REQUESTS', 'There are no pending join requests.'));
        }

        let jids = '';
        response.forEach((participant, index) => {
            jids += '+' + participant.jid.split('@')[0];
            if (index < response.length - 1) {
                jids += '\n';
            }
        });

        sendInteractive(client, m, box('PENDING REQUESTS',
            `${jids}\n\nUse .approve-all or .reject-all\nfor everyone, .approve <code>\ne.g. .approve 254 for one country,\nor .approverandom <amount>\ne.g. .approverandom 300 random ones.`
        ));
    });
}