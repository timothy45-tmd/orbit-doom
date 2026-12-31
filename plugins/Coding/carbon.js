import fetch from 'node-fetch';
import { sendInteractive } from '../../lib/sendInteractive.js';

const FOOT = `【━━━━━━━━━━━━━━━】
〔❂〕 🤖 BW-MD
〔❂〕 👑 frediezra
〔❂〕 📞 wa.me/255726593977
〔❂〕 🌐 bw.vercel.app
【━━━━━━━━━━━━━━━】
> ©𝐁𝐖-𝐌𝐃 • 𝐁𝐞𝐬𝐭 𝐖𝐨𝐫𝐥𝐝`;

const fmt = (msg) => `【━━━━━━━━━━━━━━━】
〔❂〕 「 ${msg.replace(/\n/g, '\n〔❂〕 ')} 」
${FOOT}`;

export default async (context) => {
  const { client, m, text, botname } = context;
  await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

  let cap = `【━━━━━━━━━━━━━━━】
〔❂〕 「 CARBON 」
〔❂〕
〔❂〕 Converted By ${botname || 'BW-MD'}
${FOOT}`;

  if (m.quoted && m.quoted.text) {
    const forq = m.quoted.text;

    try {
      let response = await fetch('https://carbonara.solopov.dev/api/cook', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: forq,
          backgroundColor: '#1F816D' }) });

      if (!response.ok) {
          await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
          return sendInteractive(client, m, `【━━━━━━━━━━━━━━━】
〔❂〕 「 ERROR 」
〔❂〕
〔❂〕 API failed to fetch a valid response. Please try again later.
${FOOT}`);
      }

      let per = await response.buffer();
      await client.sendMessage(m.chat, { image: per, caption: cap });
    } catch (error) {
      await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
      sendInteractive(client, m, `【━━━━━━━━━━━━━━━】
〔❂〕 「 ERROR 」
〔❂〕
〔❂〕 An error occured, you broke it.
〔❂〕 ${error}
${FOOT}`);
    }
  } else {
    sendInteractive(client, m, `【━━━━━━━━━━━━━━━】
〔❂〕 「 CARBON 」
〔❂〕
〔❂〕 Quote a code message.
${FOOT}`);
  }
};