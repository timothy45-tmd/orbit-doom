const FOOT = `【━━━━━━━━━━━━━━━】
〔❂〕 🤖 ORBIT-DOOM 
〔❂〕 👑 Timothy45 
〔❂〕 📞 wa.me/260767063077
〔❂〕 🌐 bw.vercel.app
【━━━━━━━━━━━━━━━】
> © ORBIT-DOOM`;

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