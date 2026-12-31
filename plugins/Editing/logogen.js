import axios from 'axios';
import { sendInteractive } from '../../lib/sendInteractive.js';

const FOOT = `【━━━━━━━━━━━━━━━】
〔❂〕 🤖 BW-MD
〔❂〕 👑 frediezra
〔❂〕 📞 wa.me/255726593977
〔❂〕 🌐 bw.vercel.app
【━━━━━━━━━━━━━━━】
> ©𝐁𝐖-𝐌𝐃 • 𝐁𝐞𝐬𝐭 𝐖𝐨𝐫𝐥𝐝`;

const fmt = (msg) => `【━━━━━━━━━━━━━━━】
〔❂〕 「 LOGO GEN 」
〔❂〕
〔❂〕 ${msg.replace(/\n/g, '\n〔❂〕 ')}
${FOOT}`;

export default async (context) => {
    const { client, m, text } = context;
    await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

    if (!text) {
        await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
        return sendInteractive(client, m, fmt(`Enter title, idea, and slogan.\nFormat: _logogen Title|Idea|Slogan_\n\nExample: _logogen BW-MD|AI-Powered\nServices|Innovation Meets Simplicity_`));
    }

    const [title, idea, slogan] = text.split("|");

    if (!title || !idea || !slogan) {
        await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
        return sendInteractive(client, m, fmt('Incorrect format.\nUse: _logogen Title|Idea|Slogan_'));
    }

    await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });
    try {
        const payload = {
            ai_icon: [333276, 333279],
            height: 300,
            idea,
            industry_index: "N",
            industry_index_id: "",
            pagesize: 4,
            session_id: "",
            slogan,
            title,
            whiteEdge: 80,
            width: 400 };

        const { data } = await axios.post("https://www.sologo.ai/v1/api/logo/logo_generate", payload);

        if (!data.data.logoList || data.data.logoList.length === 0) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, fmt('Failed to generate logo. Please try again.'));
        }

        for (const logo of data.data.logoList) {
            await client.sendMessage(m.chat, {
                image: { url: logo.logo_thumb },
                caption: fmt(`Generated Logo for "${title}"`)
            });
        }
    } catch (err) {
        await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
        console.error("Logo generation error:", err);
        await sendInteractive(client, m, fmt('An error occurred while creating the logo.'));
    }
};