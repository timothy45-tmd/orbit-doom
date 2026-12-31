import { sendInteractive } from '../../lib/sendInteractive.js';
import { resolveYoutubeAudio, resolveYoutubeVideo, mediaBuffer, extractYtId } from '../../lib/downloaderChain.js';

const FOOT = `【━━━━━━━━━━━━━━━】
〔❂〕 🤖 BW-MD
〔❂〕 👑 frediezra
〔❂〕 📞 wa.me/255726593977
〔❂〕 🌐 bw.vercel.app
【━━━━━━━━━━━━━━━】
> ©𝐁𝐖-𝐌𝐃 • 𝐁𝐞𝐬𝐭 𝐖𝐨𝐫𝐥𝐝`;

const fmt = (msg) => `【━━━━━━━━━━━━━━━】
〔❂〕 「 YT 」
〔❂〕
〔❂〕 ${msg.replace(/\n/g, '\n〔❂〕 ')}
${FOOT}`;

export default async (context) => {
  const { client, m, text, prefix } = context;
  await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});
  if (!text) {
    await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
    return sendInteractive(client, m, fmt(`Example: ${prefix}yt https://youtu.be/xxxx [mp3/mp4]`));
  }
  const parts = text.trim().split(/\s+/);
  const ytUrl = parts[0];
  const format = (parts[1] || 'mp3').toLowerCase();
  const id = extractYtId(ytUrl);
  if (!id) {
    await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
    return sendInteractive(client, m, fmt('Invalid YouTube link.'));
  }
  try {
    const fullUrl = `https://youtube.com/watch?v=${id}`;
    if (format === 'mp4') {
      await sendInteractive(client, m, fmt('⏳ Fetching video (720p)... May take up to 60s.'));
      const media = await resolveYoutubeVideo(fullUrl, '720');
      const buf = await mediaBuffer(media);
      await client.sendMessage(m.chat, {
        video: buf, mimetype: 'video/mp4',
        caption: fmt(`🎬 ${(media.title || 'YouTube Video').slice(0, 80)}`)
      });
    } else {
      const media = await resolveYoutubeAudio(fullUrl);
      const buf = await mediaBuffer(media);
      await client.sendMessage(m.chat, {
        audio: buf, mimetype: 'audio/mpeg', ptt: false,
        fileName: `${(media.title || 'yt-audio').slice(0, 60)}.mp3`
      });
    }
    await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
  } catch (e) {
    console.error('yt error:', e);
    await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
    sendInteractive(client, m, fmt(`Failed: ${e.message}`));
  }
};