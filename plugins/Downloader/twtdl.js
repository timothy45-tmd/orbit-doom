import { sendInteractive } from '../../lib/sendInteractive.js';
import { resolveTwitter, dlDownload } from '../../lib/downloaderChain.js';

const FOOT = `【━━━━━━━━━━━━━━━】
〔❂〕 🤖 BW-MD
〔❂〕 👑 frediezra
〔❂〕 📞 wa.me/255726593977
〔❂〕 🌐 bw.vercel.app
【━━━━━━━━━━━━━━━】
> ©𝐁𝐖-𝐌𝐃 • 𝐁𝐞𝐬𝐭 𝐖𝐨𝐫𝐥𝐝`;

const fmt = (msg) => `【━━━━━━━━━━━━━━━】
〔❂〕 「 Twitter/X DL 」
〔❂〕
〔❂〕 ${msg.replace(/\n/g, '\n〔❂〕 ')}
${FOOT}`;

export default async (context) => {
  const { client, m, text, prefix } = context;
  await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});
  if (!text) {
    await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
    return sendInteractive(client, m, fmt(`Example: ${prefix}twitter https://x.com/user/status/xxxx`));
  }
  if (!text.includes('twitter.com') && !text.includes('x.com') && !text.includes('t.co')) return sendInteractive(client, m, fmt("That's not a Twitter/X link."));
  try {
    const media = await resolveTwitter(text.trim());
    const buf = await dlDownload(media.link);
    await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
    await client.sendMessage(m.chat, {
      video: buf, mimetype: 'video/mp4',
      caption: fmt(`${(media.title || '').slice(0, 80)}\nDuration: ${media.duration || 'N/A'}\nQuality: ${media.quality || 'HD'}`)
    });
  } catch (e) {
    console.error('twtdl error:', e);
    await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
    sendInteractive(client, m, fmt('Twitter/X download failed.\nThe tweet might be private or deleted.\nTry again later.'));
  }
};