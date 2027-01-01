import { setWarnLimit, getWarnLimit } from '../../database/config.js';
import middleware from '../../utils/botUtil/middleware.js';

const FOOT = `【━━━━━━━━━━━━━━━】
〔❂〕 🤖 ORBIT-DOOM 
〔❂〕 👑 Timothy45 
〔❂〕 📞 wa.me/260767063077
〔❂〕 🌐 bw.vercel.app
【━━━━━━━━━━━━━━━】
> © ORBIT-DOOM`;

const fmt = (msg) => `【━━━━━━━━━━━━━━━】
〔❂〕 「 SET WARN LIMIT 」
〔❂〕
〔❂〕 ${msg.replace(/\n/g, '\n〔❂〕 ')}
${FOOT}`;

export default async (context) => {
    await middleware(context, async () => {
        const { client, m, body } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

        const current = await getWarnLimit(m.chat);

        const rawInput = body.trim().split(/\s+/).slice(1).join('').replace(/[^0-9]/g, '');

        if (!rawInput) {
            return await client.sendMessage(m.chat, {
                text: fmt(`Current warn limit for this group: *${current}*\n\nUsage: .setwarncount <number>\nExample: .setwarncount 5\n\nWhen a user hits the limit\nthey get kicked automatically. 😈\nMin: 1 — Max: 10`)
            });
        }

        const num = parseInt(rawInput, 10);

        if (isNaN(num) || num < 1 || num > 10) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return await client.sendMessage(m.chat, { text: fmt('Give me a number between 1 and 10. Is that too hard? 🙄') });
        }

        if (num === current) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return await client.sendMessage(m.chat, { text: fmt(`Warn limit is already *${current}*. Pay attention. 😒`) });
        }

        await setWarnLimit(m.chat, num);

        await client.sendMessage(m.chat, {
            text: fmt(`✅ Warn limit updated to *${num}*.\nMembers now get kicked after ${num} warns. 😈`)
        });
    });
};