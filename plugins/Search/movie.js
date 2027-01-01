import { sendInteractive } from '../../lib/sendInteractive.js';
import axios from 'axios';

const FOOT = `【━━━━━━━━━━━━━━━】
〔❂〕 🤖 ORBIT-DOOM 
〔❂〕 👑 Timothy45 
〔❂〕 📞 wa.me/260767063077
〔❂〕 🌐 bw.vercel.app
【━━━━━━━━━━━━━━━】
> © ORBIT-DOOM`;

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
      return sendInteractive(client, m, box('MOVIE SEARCH', 'Please provide a movie name or TV show'));
  }

  try {
    let fids = await axios.get(`http://www.omdbapi.com/?apikey=742b2d09&t=${text}&plot=full`);
    let body = '';
    body += `🎬 Title: ${fids.data.Title}\n`;
    body += `📅 Year: ${fids.data.Year}\n`;
    body += `⭐ Rated: ${fids.data.Rated}\n`;
    body += `📆 Released: ${fids.data.Released}\n`;
    body += `⏳ Runtime: ${fids.data.Runtime}\n`;
    body += `🌀 Genre: ${fids.data.Genre}\n`;
    body += `👨‍💼 Director: ${fids.data.Director}\n`;
    body += `✍️ Writer: ${fids.data.Writer}\n`;
    body += `👥 Actors: ${fids.data.Actors}\n`;
    body += `📜 Plot: ${fids.data.Plot}\n`;
    body += `🌐 Language: ${fids.data.Language}\n`;
    body += `🌍 Country: ${fids.data.Country}\n`;
    body += `🏆 Awards: ${fids.data.Awards}\n`;
    body += `💰 BoxOffice: ${fids.data.BoxOffice}\n`;
    body += `🏭 Production: ${fids.data.Production}\n`;
    body += `🌟 imdbRating: ${fids.data.imdbRating}\n`;
    body += `🗳️ imdbVotes: ${fids.data.imdbVotes}`;

    await client.sendMessage(m.chat, {
      image: { url: fids.data.Poster },
      caption: box('MOVIE SEARCH', body)
    });
  } catch (e) {
    sendInteractive(client, m, box('MOVIE SEARCH', 'I cannot find that movie\n\n' + e));
  }
};