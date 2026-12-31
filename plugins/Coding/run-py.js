import { c, cpp, node, python, java } from 'compile-run';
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
    const { client, m } = context;
    await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

    if (m.quoted && m.quoted.text) {
        const code = m.quoted.text;

        async function runCode() {
            try {
                let result = await python.runSource(code);
                console.log(result);
                sendInteractive(client, m, box('PYTHON OUTPUT', `${result.stdout || 'No output'}${result.stderr ? '\nstderr: ' + result.stderr : ''}`));
            } catch (err) {
                await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
                console.log(err);
                sendInteractive(client, m, box('PYTHON ERROR', `${err.stderr || err.message}`));
            }
        }

        runCode();

    } else {
        sendInteractive(client, m, box('PYTHON COMPILER', 'Quote a valid and short Python code\nto compile, you absolute walnut.'));
    }
};