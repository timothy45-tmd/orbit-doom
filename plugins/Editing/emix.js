import { Sticker, createSticker, StickerTypes } from 'wa-sticker-formatter';
import axios from 'axios';
import { sendInteractive } from '../../lib/sendInteractive.js';

const FOOT = `【━━━━━━━━━━━━━━━】
〔❂〕 🤖 ORBIT-DOOM 
〔❂〕 👑 Timothy45 
〔❂〕 📞 wa.me/260767063077
〔❂〕 🌐 bw.vercel.app
【━━━━━━━━━━━━━━━】
> © ORBIT-DOOM`;

const fmt = (msg) => `【━━━━━━━━━━━━━━━】
〔❂〕 「 EMIX 」
〔❂〕
〔❂〕 ${msg.replace(/\n/g, '\n〔❂〕 ')}
${FOOT}`;

export default async (context) => {
    const { client, m, botname, text } = context;
    await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

    if (!text) {
        await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
        return sendInteractive(client, m, fmt('No emojis provided?\nAre you braindead?'));
    }

    const emojis = text.split('+');

    if (emojis.length !== 2) {
        sendInteractive(client, m, fmt("Specify the emojis and separate them with '+'."));
        return;
    }

    const emoji1 = emojis[0].trim();
    const emoji2 = emojis[1].trim();

    await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });
    try {
        const response = await axios.get(`https://levanter.onrender.com/emix?q=${emoji1}${emoji2}`);

        if (response.data.status === true) {
            let stickerMess = new Sticker(response.data.result, {
                pack: botname || 'ORBIT-DOOM',
                type: StickerTypes.CROPPED,
                categories: ["🤩", "🎉"],
                id: "12345",
                quality: 70,
                background: "transparent" });
            const stickerBuffer2 = await stickerMess.toBuffer();
            await client.sendMessage(m.chat, { sticker: stickerBuffer2 });
            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });
        } else {
            sendInteractive(client, m, fmt('Unable to create emoji mix.\nYour emoji combo is trash.'));
        }
    } catch (error) {
        await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } });
        sendInteractive(client, m, fmt(`An error occurred while creating\nthe emoji mix.\n${error}`));
    }
};