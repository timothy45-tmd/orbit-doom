import { sendInteractive } from '../../lib/sendInteractive.js';
import { resolveYoutubeAudio, mediaBuffer, verifyLink } from '../../lib/downloaderChain.js';
import { nyxPlay } from '../../lib/nyxApi.js';
import { sendAudioSafe } from '../../lib/sendAudioSafe.js';

const FOOT = `【━━━━━━━━━━━━━━━】
〔❂〕 🤖 ORBIT-DOOM 
〔❂〕 👑 Timothy45 
〔❂〕 📞 wa.me/260767063077
〔❂〕 🌐 bw.vercel.app
【━━━━━━━━━━━━━━━】
> © ORBIT-DOOM`;

const fmt = (msg) => `【━━━━━━━━━━━━━━━】
〔❂〕 「 PLAY 」
〔❂〕
〔❂〕 ${msg.replace(/\n/g, '\n〔❂〕 ')}
${FOOT}`;

export default {
  name: 'play',
  aliases: ['ply', 'playy', 'pl'],
  description: 'Downloads songs from YouTube and sends audio',
  run: async (context) => {
    const { client, m, text } = context;
    await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

    try {
      const query = (text || '').trim();
      if (!query) {
        await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
        return sendInteractive(client, m, fmt('Give a song name OR a YouTube link.\nExample: .play harlem shake\nExample: .play https://youtu.be/xxxx'));
      }

      let media = null;
      try {
        media = await nyxPlay(query);
        await verifyLink(media.link);
      } catch (nyxError) {
        media = await resolveYoutubeAudio(query);
      }
      const buf = await mediaBuffer(media);
      const title = (media.title || query || 'audio').slice(0, 80);
      const meta = [media.channel, media.duration].filter(Boolean).join(' · ');
      const caption = fmt(`🎵 ${title}${meta ? `\n${meta}` : ''}`);

      await sendAudioSafe(client, m.chat, buf, {
        title,
        quoted: m,
        caption
      });

      await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
    } catch (error) {
      console.error('play error:', error);
      await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
      await sendInteractive(client, m, fmt(`Play failed: ${error.message || error}`));
    }
  }
};