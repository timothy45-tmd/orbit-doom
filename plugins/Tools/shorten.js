import axios from 'axios';
import { sendInteractive } from '../../lib/sendInteractive.js';

const FOOT = `【━━━━━━━━━━━━━━━】
〔❂〕 🤖 BW-MD
〔❂〕 👑 frediezra
〔❂〕 📞 wa.me/255726593977
【━━━━━━━━━━━━━━━】
> ©𝐁𝐖-𝐌𝐃 • 𝐁𝐞𝐬𝐭 𝐖𝐨𝐫𝐥𝐝`;

const box = (title, body) => `【━━━━━━━━━━━━━━━】
〔❂〕 「 ${title} 」
〔❂〕
〔❂〕 ${body.replace(/\n/g, '\n〔❂〕 ')}
${FOOT}`;

export default {
    name: 'shorten',
    aliases: ['shorturl', 'shrinkurl'],
    description: 'Shorten a URL',
    run: async (context) => {
        const { client, m, text } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });
        const url = (text || '').trim();
        if (!url || !url.startsWith('http')) {
            return sendInteractive(client, m, box('URL SHORTENER', 'Give me a valid URL to shorten.\nUsage: .shorten https://example.com/very/long/url'));
        }
        try {
            await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });
            const res = await axios.get(`https://tinyurl.com/api-create.php?url=${encodeURIComponent(url)}`, { timeout: 8000 });
            const short = res.data;
            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });
            return sendInteractive(client, m, box('URL SHORTENER', `🔗 Original: ${url.slice(0,60)}${url.length>60?'...':''}\n✅ Shortened: ${short}`));
        } catch {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } });
            return sendInteractive(client, m, box('URL SHORTENER', "Couldn't shorten that. It stays long."));
        }
    }
};