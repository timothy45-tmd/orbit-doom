import ownerMiddleware from '../../utils/botUtil/Ownermiddleware.js';
import { sendInteractive } from '../../lib/sendInteractive.js';

const FOOT = `【━━━━━━━━━━━━━━━】
〔❂〕 🤖 ORBIT-DOOM 
〔❂〕 👑 Timothy45 
〔❂〕 📞 wa.me/260767063077
〔❂〕 🌐 bw.vercel.app
【━━━━━━━━━━━━━━━】
> © ORBIT-DOOM`;

const box = (title, body) => `【━━━━━━━━━━━━━━━】
〔❂〕 「 ${title} 」
〔❂〕
〔❂〕 ${body.replace(/\n/g, '\n〔❂〕 ')}
${FOOT}`;

export default async (context) => {
    await ownerMiddleware(context, async () => {
        const { client, m, text, participants, pushname, pict } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

        if (!text) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, box('BROADCAST', 'Provide a broadcast message!'));
        }
        if (!m.isGroup) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, box('BROADCAST', 'This command is meant for groups.'));
        }

        let getGroups = await client.groupFetchAllParticipating();
        let groups = Object.entries(getGroups).slice(0).map(entry => entry[1]);
        let res = groups.map(v => v.id);

        await sendInteractive(client, m, box('BROADCAST', 'Sending broadcast message...'));

        for (let i of res) {
            let txt = box('BROADCAST', `Message: ${text}\n\nWritten by: ${pushname}`);

            await client.sendMessage(i, {
                image: pict, mentions: participants.map(a => a.id),
                caption: txt
            });
        }
        await sendInteractive(client, m, box('DONE', 'Message sent across all groups.'));
    });
};