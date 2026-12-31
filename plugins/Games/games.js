const FOOT = `【━━━━━━━━━━━━━━━】
〔❂〕 🤖 BW-MD
〔❂〕 👑 frediezra
〔❂〕 📞 wa.me/255726593977
〔❂〕 🌐 bw.vercel.app
【━━━━━━━━━━━━━━━】
> ©𝐁𝐖-𝐌𝐃 • 𝐁𝐞𝐬𝐭 𝐖𝐨𝐫𝐥𝐝`;

export default {
  name: 'games',
  aliases: ['gameslist', 'arcade'],
  description: 'List available live mini-app games',
  run: async (context) => {
    const { client, m, prefix } = context;
    const text = `【━━━━━━━━━━━━━━━】
〔❂〕 「 ARCADE 」
〔❂〕
〔❂〕 ❌⭕ ${prefix}ttt — Tic Tac Toe vs an unbeatable bot
〔❂〕 🏃 ${prefix}runner — Endless runner, tap to jump
〔❂〕 ♟️ ${prefix}chess — Neon chess vs the machine
〔❂〕 🪙 ${prefix}coinflip — Flip a coin
〔❂〕 🎲 ${prefix}dice — Roll dice
${FOOT}`;
    await client.sendMessage(m.chat, { text });
  }
};