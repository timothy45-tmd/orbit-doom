import { downloadContentFromMessage } from '@whiskeysockets/baileys';
import { sendInteractive } from '../../lib/sendInteractive.js';

const fmt = (msg) => `【━━━━━━━━━━━━━━━】
〔❂〕 「 GETEXIF 」
〔❂〕
〔❂〕 ${msg.replace(/\n/g, '\n〔❂〕 ')}
〔❂〕
〔❂〕 🤖 BW-MD
〔❂〕 👑 frediezra
〔❂〕 📞 wa.me/255726593977
【━━━━━━━━━━━━━━━】
> ©𝐁𝐖-𝐌𝐃 • 𝐁𝐞𝐬𝐭 𝐖𝐨𝐫𝐥𝐝`;

function readStickerExif(buffer) {
    const text = buffer.toString('latin1');
    const start = text.indexOf('{');
    if (start === -1) return null;
    let depth = 0;
    for (let i = start; i < text.length; i++) {
        if (text[i] === '{') depth++;
        else if (text[i] === '}') {
            depth--;
            if (depth === 0) {
                try { return JSON.parse(text.slice(start, i + 1)); } catch { return null; }
            }
        }
    }
    return null;
}

export default {
    name: 'getexif',
    aliases: ['exif', 'stickerexif'],
    description: 'Read sticker pack name and author from a replied sticker. Usage: reply sticker with .getexif',
    run: async (context) => {
        const { client, m, prefix } = context;
        const quoted = m.quoted?.message || m.msg?.contextInfo?.quotedMessage || null;
        const stickerMsg = quoted?.stickerMessage || m.message?.stickerMessage || null;
        if (!stickerMsg) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, fmt(`Reply to a sticker with *${prefix}getexif* 🏷️`));
        }
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});
        try {
            const stream = await downloadContentFromMessage(stickerMsg, 'sticker');
            const chunks = [];
            for await (const chunk of stream) chunks.push(chunk);
            const buffer = Buffer.concat(chunks);
            const exif = readStickerExif(buffer);
            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
            if (!exif) return sendInteractive(client, m, fmt('No pack info found in this sticker.'));
            const pack = exif['sticker-pack-name'] || '-';
            const author = exif['sticker-pack-publisher'] || '-';
            const emojis = Array.isArray(exif.emojis) ? exif.emojis.join(' ') : '-';
            return sendInteractive(client, m, fmt(`Pack: *${pack}*\nAuthor: *${author}*\nEmojis: ${emojis}`));
        } catch (e) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, fmt(`Failed to read sticker: ${e?.message || e}`));
        }
    }
};