import { sendInteractive } from '../../lib/sendInteractive.js';
import { searchWeb } from '../../lib/googleImages.js';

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

  if (!text) {
    await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
    return sendInteractive(client, m, box('USAGE', 'Please provide a search term!\nExample: .google What is treason'));
  }

  try {
    const items = await searchWeb(text, 5);

    let body = `🔍 Search Term: ${text}\n\n`;
    for (let i = 0; i < items.length; i++) {
      body += `Result ${i + 1}\n`;
      body += `🪧 Title: ${items[i].title}\n`;
      body += `📝 Description: ${(items[i].snippet || '-')}\n`;
      body += `🌐 Link: ${items[i].link}\n\n`;
    }

    await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
    sendInteractive(client, m, box('GOOGLE SEARCH', body.trim()));
  } catch (e) {
    await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
    sendInteractive(client, m, box('ERROR', 'An error occurred: ' + e.message));
  }
};