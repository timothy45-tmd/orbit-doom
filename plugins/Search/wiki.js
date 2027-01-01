import wiki from 'wikipedia';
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
    const { client, m, text } = context;
    await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

    try {
        if (!text) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, box('USAGE', 'Provide a term to search.\nE.g: What is JavaScript!'));
        }
        const con = await wiki.summary(text);
        const body = `Title: ${con.title}\nDesc: ${con.description}\n\nSummary: ${con.extract}\n\nURL: ${con.content_urls.mobile.page}`;
        sendInteractive(client, m, box('WIKIPEDIA', body));
    } catch (err) {
        await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
        console.log(err);
        return sendInteractive(client, m, box('WIKI', "Got 404. Couldn't find anything, try harder."));
    }
};