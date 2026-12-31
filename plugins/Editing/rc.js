import { uploadToUrl } from '../../lib/toUrl.js';
import { makeRC } from '../../lib/frediApi.js';
import { getSettings } from '../../database/config.js';
import { sendInteractive } from '../../lib/sendInteractive.js';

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

export default {
    name: 'rc',
    aliases: ['airc', 'rcedit'],
    description: 'AI image edit using RC model',
    category: 'Editing',
    run: async (context) => {
        const { client, m } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });
        const settings = await getSettings();
        const prefix = settings.prefix || '.';

        const quoted = m.quoted ? m.quoted : null;
        const mime = quoted?.mimetype || '';
        const prompt = (m.text || '').replace(/^\S+\s*/, '').trim();

        if (!quoted || !/image/.test(mime)) {
            return sendInteractive(client, m, box('ERROR', `Reply to an image with a prompt.\nExample: ${prefix}rc make it look like night`));
        }

        if (!prompt) {
            return sendInteractive(client, m, box('ERROR', `Tell me what to do with the image.\nExample: ${prefix}rc make it look like night`));
        }

        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

        try {
            const media = await quoted.download();
            const imgUrl = await uploadToUrl(media);
            const resultUrl = await makeRC(imgUrl, prompt);

            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });
            await client.sendMessage(m.chat, {
                image: { url: resultUrl },
                caption: box('RC EDIT', `Prompt: ${prompt}`)
            });
        } catch {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } });
            await sendInteractive(client, m, box('ERROR', 'RC edit failed. Try again.'));
        }
    }
};