import axios from 'axios';
import * as cheerio from 'cheerio';
import { sendInteractive } from '../../lib/sendInteractive.js';
import { resolveMediafire, tryChain } from '../../lib/downloaderChain.js';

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

async function scrapeMediaFire(url) {
  const res = await axios.get(url, { timeout: 30000 });
  const $ = cheerio.load(res.data);
  const link = $('a#downloadButton').attr('href');
  if (!link) throw new Error('download button not found');
  const size = $('a#downloadButton').text().replace('Download', '').replace(/[()\n]/g, '').trim();
  const nama = link.split('/')[5] || 'mediafire-file';
  return { link, name: nama, size };
}

export default async (context) => {
  const { client, m, text, botname } = context;
  await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

  if (!text) {
    await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
    return sendInteractive(client, m, box('MEDIAFIRE', 'Provide a MediaFire link!'));
  }
  if (!text.includes('mediafire.com')) {
    await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
    return sendInteractive(client, m, box('MEDIAFIRE', "That doesn't look like a MediaFire link."));
  }

  try {
    const file = await tryChain('MediaFire', [
      () => resolveMediafire(text.trim()),
      () => scrapeMediaFire(text.trim())
    ]);
    await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
    await client.sendMessage(m.chat, {
      document: { url: file.link },
      fileName: file.name,
      mimetype: 'application/octet-stream',
      caption: box('MEDIAFIRE DL', `File: ${file.name}${file.size ? `\nSize: ${file.size}` : ''}\nDownloaded by ${botname || 'BW-MD'}`)
    });
  } catch (error) {
    console.error('mediafire error:', error);
    await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
    sendInteractive(client, m, box('MEDIAFIRE', `Download failed.\n${error.message || error}`));
  }
};