import util from 'util';
import ownerMiddleware from '../../utils/botUtil/Ownermiddleware.js';
import { sendInteractive } from '../../lib/sendInteractive.js';
import { runEval, buildScope, formatResult } from '../../lib/evalRunner.js';

const FOOT = `【━━━━━━━━━━━━━━━】
〔❂〕 🤖 BW-MD
〔❂〕 👑 frediezra
〔❂〕 📞 wa.me/255726593977
〔❂〕 🌐 bw.vercel.app
【━━━━━━━━━━━━━━━】
> ©𝐁𝐖-𝐌𝐃 • 𝐁𝐞𝐬𝐭 𝐖𝐨𝐫𝐥𝐝`;

const fmt = (msg) => `【━━━━━━━━━━━━━━━】
〔❂〕 「 ${msg.replace(/\n/g, '\n〔❂〕 ')} 」
${FOOT}`;

const BLOCKED_PATTERNS = [
    /process\.env/,
    /config\/settings/,
    /require\s*\(\s*['"].*settings['`]/
];

export default async (context) => {
    await ownerMiddleware(context, async () => {
        const { client, m, text, isAdmin, isBotAdmin, Owner, isDev, isSudo, itsMe, store, settings, botNumber, args, pushname, mode, pict, botname, totalCommands, sock, conn, wa, bot, xh, clint } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

        const raw = (text || (m.quoted && (m.quoted.text || m.quoted.caption)) || '').trim();

        try {
            if (!raw) {
                await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } });
                return sendInteractive(client, m, fmt('You sent nothing.\nWhat am I supposed to eval,\nyour disappointment?'));
            }
            for (const pattern of BLOCKED_PATTERNS) {
                if (pattern.test(raw)) {
                    await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } });
                    return sendInteractive(client, m, fmt('That eval is blocked for security.\nNice try though.'));
                }
            }

            const scope = buildScope(context, { util });
            let evaled = await runEval(raw, scope);

            const output = formatResult(evaled);
            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });
            await sendInteractive(client, m, output);
        } catch (err) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } });
            await sendInteractive(client, m, fmt(`EVAL ERROR\n${String(err)}`));
        }
    });
};