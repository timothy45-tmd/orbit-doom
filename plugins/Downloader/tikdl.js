import { sendInteractive } from '../../lib/sendInteractive.js';
import { resolveTiktok, dlDownload } from '../../lib/downloaderChain.js';

const FOOT = `【━━━━━━━━━━━━━━━】
〔❂〕 🤖 ORBIT-DOOM 
〔❂〕 👑 Timothy45 
〔❂〕 📞 wa.me/260767063077
〔❂〕 🌐 bw.vercel.app
【━━━━━━━━━━━━━━━】
> © ORBIT-DOOM`;

const fmt = (msg) => `【━━━━━━━━━━━━━━━】
〔❂〕 「 TikTok DL 」
〔❂〕
〔❂〕 ${msg.replace(/\n/g, '\n〔❂〕 ')}
${FOOT}`;

export default async (context) => {
  const { client, m, text, prefix } = context;
  await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});
  if (!text) {
    await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
    return sendInteractive(client, m, fmt(`Example: ${prefix}tiktok https://vt.tiktok.com/xxx`));
  }
  if (!text.includes('tiktok.com')) return sendInteractive(client, m, fmt("That's not a TikTok link."));
  try {
    const media = await resolveTiktok(text.trim());
    const buf = await dlDownload(media.link, { headers: media.referer ? { Referer: media.referer } : {} });
    await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
    const cap = fmt(`${(media.title || 'TikTok Video').slice(0, 100)}\n👤 ${media.author || 'Unknown'}\n⏱ ${media.duration || 'N/A'}\n👁 ${media.views} views | ❤️ ${media.likes} likes`);
    await client.sendMessage(m.chat, { video: buf, caption: cap, mimetype: 'video/mp4', gifPlayback: false });
  } catch (e) {
    console.error('tikdl error:', e);
    await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
    sendInteractive(client, m, fmt('TikTok download failed.\nThe video might be private or the\nservice is down. Try again later.'));
  }
};