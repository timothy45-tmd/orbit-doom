import { sendInteractive } from '../../lib/sendInteractive.js';

const FOOT = `【━━━━━━━━━━━━━━━】
〔❂〕 🤖 BW-MD
〔❂〕 👑 frediezra
〔❂〕 📞 wa.me/255726593977
〔❂〕 🌐 bw.vercel.app
【━━━━━━━━━━━━━━━】
> ©𝐁𝐖-𝐌𝐃 • 𝐁𝐞𝐬𝐭 𝐖𝐨𝐫𝐥𝐝`;

const fmt = (msg) => `【━━━━━━━━━━━━━━━】
〔❂〕 「 DICE ROLL 」
〔❂〕
〔❂〕 ${msg.replace(/\n/g, '\n〔❂〕 ')}
${FOOT}`;

export default {
    name: 'dice',
    aliases: ['roll', 'rolldice', 'd6'],
    description: 'Roll one or more dice',
    run: async (context) => {
        const { client, m, text } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });
        const count = Math.min(parseInt(text || '1') || 1, 10);
        const rolls = Array.from({ length: count }, () => Math.floor(Math.random() * 6) + 1);
        const total = rolls.reduce((a, b) => a + b, 0);
        const diceDisplay = rolls.map(r => ['⚀','⚁','⚂','⚃','⚄','⚅'][r-1]).join(' ');
        await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
        return sendInteractive(client, m, fmt(`🎲 ${diceDisplay}\n🔢 Rolls: [${rolls.join(', ')}]\n➕ Total: ${total}`));
    }
};