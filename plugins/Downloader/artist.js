import yts from 'yt-search';
import { sendInteractive } from '../../lib/sendInteractive.js';

const FOOT = `【━━━━━━━━━━━━━━━】
〔❂〕 🤖 BW-MD
〔❂〕 👑 frediezra
〔❂〕 📞 wa.me/255726593977
〔❂〕 🌐 bw.vercel.app
【━━━━━━━━━━━━━━━】
> ©𝐁𝐖-𝐌𝐃 • 𝐁𝐞𝐬𝐭 𝐖𝐨𝐫𝐥𝐝`;

const fmt = (msg) => `【━━━━━━━━━━━━━━━】
〔❂〕 「 ARTIST 」
〔❂〕
〔❂〕 ${msg.replace(/\n/g, '\n〔❂〕 ')}
${FOOT}`;

const SKIP = /interview|reaction|compilation|karaoke|live stream|podcast/i;
const cache = new Map();

export default {
    name: 'artist',
    aliases: ['artistsearch', 'songsby'],
    description: 'Browse top songs by an artist. Usage: .artist <name>',
    run: async (context) => {
        const { client, m, text, prefix } = context;
        const artist = (text || '').trim();
        if (!artist) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, fmt(`Usage: *${prefix}artist <name>* 🎤`));
        }
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});
        try {
            const key = artist.toLowerCase();
            let songs = cache.get(key);
            if (!songs || Date.now() - songs.time > 600000) {
                const { videos } = await yts(`${artist} songs`);
                const seen = new Set();
                const list = [];
                for (const v of videos || []) {
                    if (!v?.title || SKIP.test(v.title)) continue;
                    const id = v.videoId || v.url;
                    if (seen.has(id)) continue;
                    seen.add(id);
                    list.push(v);
                    if (list.length >= 10) break;
                }
                songs = { time: Date.now(), list };
                cache.set(key, songs);
            }
            if (!songs.list.length) {
                await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
                return sendInteractive(client, m, fmt(`No songs found for *${artist}*.`));
            }
            const lines = songs.list.map((v, i) => `${i + 1}. ${v.title}\n    ${v.timestamp || ''} • ${v.author?.name || ''}`);
            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, fmt(`Top songs by *${artist}* 🎤\n\n${lines.join('\n')}\n\nDownload with *${prefix}play <song title>*`));
        } catch (e) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, fmt(`Search failed: ${e?.message || e}`));
        }
    }
};