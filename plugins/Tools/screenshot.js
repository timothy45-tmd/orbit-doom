import { sendInteractive } from '../../lib/sendInteractive.js';

const FOOT = `【━━━━━━━━━━━━━━━】
〔❂〕 🤖 ORBIT-DOOM 
〔❂〕 👑 Timothy45 
〔❂〕 📞 wa.me/260767063077
【━━━━━━━━━━━━━━━】
> © ORBIT-DOOM `;

const box = (title, body) => `【━━━━━━━━━━━━━━━】
〔❂〕 「 ${title} 」
〔❂〕
〔❂〕 ${body.replace(/\n/g, '\n〔❂〕 ')}
${FOOT}`;

export default async (context) => {
  const { client, m, text, botname } = context;
  await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

  try {
    const cap = box('SCREENSHOT', `Screenshot by ${botname || 'ORBIT-DOOM'}`);

    if (!text) {
      await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
      return sendInteractive(client, m, box('USAGE', 'Provide a website link to screenshot.'));
    }

    const url = /^https?:\/\//i.test(text) ? text : `https://${text}`;
    const image = `https://image.thum.io/get/fullpage/${url}`;

    await client.sendMessage(m.chat, { image: { url: image }, caption: cap });
  } catch (error) {
    await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
    sendInteractive(client, m, box('ERROR', 'Screenshot failed. Probably your garbage link.'));
  }
};