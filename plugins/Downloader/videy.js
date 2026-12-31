import { sendInteractive } from '../../lib/sendInteractive.js';
import { dlDownload } from '../../lib/downloaderChain.js';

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

export default {
  name: 'videy',
  aliases: ['videydl'],
  description: 'Download a Videy.co video',
  run: async (context) => {
    const { client, m, text } = context;
    await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

    const idMatch = String(text || '').match(/[?&]id=([A-Za-z0-9]+)/) || String(text || '').match(/videy\.co\/v\/([A-Za-z0-9]+)/);
    const id = idMatch ? idMatch[1] : (/^[A-Za-z0-9]{5,}$/.test(String(text || '').trim()) ? text.trim() : null);
    if (!id) {
      await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
      return sendInteractive(client, m, box('VIDEY', 'Give me a Videy link.\nExample: .videy https://videy.co/v?id=4F2uO7k21'));
    }

    try {
      const buf = await dlDownload(`https://cdn.videy.co/${id}.mp4`, { timeout: 120000 });
      await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
      await client.sendMessage(m.chat, {
        video: buf,
        mimetype: 'video/mp4',
        fileName: `videy_${id}.mp4`,
        caption: box('VIDEY', `Downloaded: ${id}`)
      });
    } catch (e) {
      console.error('videy error:', e);
      await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
      return sendInteractive(client, m, box('VIDEY', `Failed: ${e.message || e}`));
    }
  }
};