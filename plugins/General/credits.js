import { generateWAMessageFromContent } from '@whiskeysockets/baileys';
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
  const { client, m, prefix, text } = context;
  await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

  if (text) {
    await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } });
    return client.sendMessage(m.chat, { text: fmt(`Just say ${prefix}credits.`) }, { mentions: [m.sender] });
  }

  try {
    const replyText = fmt(
`All hail *frediezra*, the badass who
built this bot from the ground up.
Nobody else gets credit—fuck 'em.
This is my empire, and I run this
shit solo.

Bow down to *frediezra*`
    );

    await client.sendMessage(m.chat, {
      text: replyText,
      footer: 'BW-MD • Best World',
      viewOnce: true
    });
  } catch (error) {
    await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
    console.error('Error in credits command:', error);
    await sendInteractive(client, m, fmt("Couldn't show credits. Please try again later."));
  }
};