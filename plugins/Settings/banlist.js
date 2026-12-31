import ownerMiddleware from '../../utils/botUtil/Ownermiddleware.js';
import { getBannedUsers } from '../../database/config.js';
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

        const bannedUsers = await getBannedUsers();

        if (!bannedUsers || bannedUsers.length === 0) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return await sendInteractive(client, m, box('BAN LIST', 'There are no banned users at the moment.'));
        }

        const list = bannedUsers.map((num, index) => `${index + 1}. ${num}`).join('\n');
        await sendInteractive(client, m, box('BAN LIST', list));
        await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });
    });
};