import fs from 'fs';
import { exec } from 'child_process';
import path from 'path';
import { tmpdir } from 'os';
import { sendInteractive } from '../../lib/sendInteractive.js';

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

export default {
    name: 'toimg',
    aliases: ['toimage', 'stickertoimg'],
    description: 'Converts stickers to images',
    run: async (context) => {
        const { client, m } = context;
        let mediaPath = null;
        let outPath = null;

        try {
            await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

            if (!m.quoted) {
                await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
                return sendInteractive(client, m, box('TO IMAGE', 'Quote a sticker to use this command.'));
            }

            const quotedMime = m.quoted.mimetype || '';
            if (!/webp/.test(quotedMime)) return sendInteractive(client, m, box('TO IMAGE', 'That is not a sticker. Do you need\nglasses? That is clearly not a .webp file.'));

            mediaPath = await m.quoted.download();
            if (!mediaPath) {
                await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
                return sendInteractive(client, m, box('FAILED', 'Failed to download the sticker.\nYour phone is probably as useless\nas you are.'));
            }

            const tempFile = path.join(tmpdir(), `sticker_${Date.now()}.webp`);
            outPath = path.join(tmpdir(), `sticker_${Date.now()}.png`);

            fs.writeFileSync(tempFile, mediaPath);

            await new Promise((resolve, reject) => {
                exec(`ffmpeg -i ${tempFile} ${outPath}`, (err) => {
                    if (err) reject(err);
                    else resolve();
                });
            });

            const imageBuffer = fs.readFileSync(outPath);

            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });

            await client.sendMessage(m.chat, {
                image: imageBuffer,
                caption: box('TO IMAGE', 'Your sticker is now an image.\nA miraculous achievement.')
            });

            await client.sendMessage(m.chat, {
                document: imageBuffer,
                mimetype: 'image/png',
                fileName: `sticker_${Date.now()}.png`,
                caption: box('PNG FILE', 'PNG version. Slightly less terrible.')
            });

            try {
                fs.unlinkSync(tempFile);
                fs.unlinkSync(outPath);
            } catch (e) {}

        } catch (err) {
            console.error('ToImg error:', err);
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } });

            let userMessage = 'The conversion failed. Please try again.';
            if (err.message.includes('timeout')) userMessage = 'Took too long. Your sticker is probably as bloated as your ego.';
            if (err.message.includes('Network Error')) userMessage = 'Network error. Is your router powered by hopes and dreams?';

            await sendInteractive(client, m, box('FAILED', `${userMessage}\nError: ${err.message}`));

            try {
                if (mediaPath) fs.unlinkSync(mediaPath);
                if (outPath) fs.unlinkSync(outPath);
            } catch (e) {}
        }
    }
};