import { sendInteractive } from '../../lib/sendInteractive.js';
import { node } from 'compile-run';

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
    const { client, m, text } = context;
    await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

    let code = text;

    if (m.quoted && m.quoted.text) {
        code = m.quoted.text;
    }

    if (!code) {
        await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
        return sendInteractive(client, m, box('JS COMPILER', 'Provide JavaScript code or quote one.\nExample: .runjs console.log("hello")'));
    }

    try {
        let result = await node.runSource(code);
        console.log(result);

        let output = result.stdout || 'No output';
        let error = result.stderr ? `\nstderr: ${result.stderr}` : '';

        sendInteractive(client, m, box('JS OUTPUT', `${output}${error}`));

    } catch (err) {
        await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
        console.log(err);
        sendInteractive(client, m, box('JS ERROR', `${err.stderr || err.message}`));
    }
};