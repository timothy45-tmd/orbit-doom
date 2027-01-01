import axios from 'axios';
import { Sticker, StickerTypes } from 'wa-sticker-formatter';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
import { promises as fs } from 'fs';
import path from 'path';
import { sendInteractive } from '../../lib/sendInteractive.js';

const FOOT = `【━━━━━━━━━━━━━━━】
〔❂〕 🤖 ORBIT-DOOM 
〔❂〕 👑 Timothy45 
〔❂〕 📞 wa.me/260767063077
〔❂〕 🌐 bw.vercel.app
【━━━━━━━━━━━━━━━】
> © ORBIT-DOOM`;

const fmt = (msg) => `【━━━━━━━━━━━━━━━】
〔❂〕 「 BRAT 」
〔❂〕
〔❂〕 ${msg.replace(/\n/g, '\n〔❂〕 ')}
${FOOT}`;

export default {
    name: 'brat',
    aliases: ['bratsticker', 'brattext'],
    description: 'Makes brat stickers for your attention-seeking ass',
    run: async (context) => {
        const { client, m, prefix, packname, author } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

        const text = m.body.replace(new RegExp(`^${prefix}(brat|bratsticker|brattext)\\s*`, 'i'), '').trim();

        if (!text) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } });
            return sendInteractive(client, m, fmt(`Please add some text, @${m.sender.split('@')[0]}!\nExample: ${prefix}brat i'm a dumbass`), { mentions: [m.sender] });
        }

        try {
            await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

            const apiUrl = `https://api.nexray.web.id/maker/brat?text=${encodeURIComponent(text)}`;

            const imageResponse = await axios.get(apiUrl, {
                responseType: 'arraybuffer',
                headers: {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
                    'Accept': 'image/webp,image/png,image/*,*/*',
                    'Referer': 'https://api.nexray.web.id/',
                    'Origin': 'https://api.nexray.web.id'
                }
            });

            if (!imageResponse.data || imageResponse.data.length < 1000) {
                throw new Error('API returned empty image');
            }

            const tempFile = path.join(__dirname, `temp-brat-${Date.now()}.png`);
            await fs.writeFile(tempFile, imageResponse.data);

            const sticker = new Sticker(tempFile, {
                pack: packname || 'ORBIT-DOOM',
                author: author || 'Timothy45',
                type: StickerTypes.FULL,
                categories: ['🤩', '🎉'],
                id: '12345',
                quality: 50,
                background: 'transparent'
            });

            const stickerBuffer = await sticker.toBuffer();

            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });
            await client.sendMessage(m.chat, { sticker: stickerBuffer });

            await fs.unlink(tempFile).catch(() => {});

        } catch (error) {
            console.error('Brat command error:', error);
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } });

            let errorMessage = 'Your brat text failed. Please try again.';
            if (error.message.includes('status')) errorMessage = 'The API failed. Please try again.';
            else if (error.message.includes('Network')) errorMessage = 'Please check your internet connection and try again.';
            else if (error.message.includes('empty')) errorMessage = 'The API returned an empty image. Please try again.';
            else errorMessage = 'Failed to process. Try again later.';

            await sendInteractive(client, m, fmt(`Brat text generation failed.\n${errorMessage}`));
        }
    }
};