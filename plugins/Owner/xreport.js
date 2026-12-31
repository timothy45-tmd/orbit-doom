import ownerMiddleware from '../../utils/botUtil/Ownermiddleware.js';
import { sendInteractive } from '../../lib/sendInteractive.js';

const FOOT = `【━━━━━━━━━━━━━━━】
〔❂〕 🤖 BW-MD
〔❂〕 👑 frediezra
〔❂〕 📞 wa.me/255726593977
〔❂〕 🌐 bw.vercel.app
【━━━━━━━━━━━━━━━】
> ©𝐁𝐖-𝐌𝐃 • 𝐁𝐞𝐬𝐭 𝐖𝐨𝐫𝐥𝐝`;

const fmt = (msg) => `【━━━━━━━━━━━━━━━】
〔❂〕 「 XREPORT 」
〔❂〕
〔❂〕 ${msg.replace(/\n/g, '\n〔❂〕 ')}
${FOOT}`;

function cleanPhone(input) {
    if (!input) return '';
    let s = String(input).trim();
    s = s.replace(/@s\.whatsapp\.net$/i, '').replace(/@lid$/i, '').split(':')[0];
    s = s.replace(/[^\d]/g, '');
    return s;
}

export default {
    name: 'xreport',
    aliases: ['xrp', 'interopspam'],
    description: 'Report a number for interop spam via Baileys reportInteropSpam (owner only)',
    run: async (context) => {
        await ownerMiddleware(context, async () => {
            const { client, m, args, sock } = context;
            const bot = sock || client;
            await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

            let raw = '';
            if (m.quoted) {
                raw = m.quoted.sender || '';
            } else if (m.mentionedJid && m.mentionedJid.length) {
                raw = m.mentionedJid[0];
            } else {
                raw = (args || []).join('') || (args && args[0]) || '';
            }

            const number = cleanPhone(raw);
            if (!number || number.length < 7 || number.length > 15) {
                await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
                return sendInteractive(client, m, fmt('Provide a valid WhatsApp number.\nExample: *.xrp 255726593977*\nAlso works with quote / @mention.'));
            }

            const targetJid = number + '@s.whatsapp.net';

            if (typeof bot.reportTarget !== 'function' && typeof bot.reportInteropSpam !== 'function') {
                await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
                return sendInteractive(client, m, fmt('Reporting is not available\non this Baileys build.\nUpdate Baileys then try again.'));
            }

            try {
                let reportId = null;
                if (typeof bot.reportTarget === 'function') {
                    const res = await bot.reportTarget(targetJid);
                    reportId = res?.reportId || null;
                } else {
                    await bot.reportInteropSpam(targetJid);
                }
                await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
                return sendInteractive(client, m, fmt(`Number *${number}* was reported for spam!!\nJID: ${targetJid}\nStatus: success ✅${reportId ? `\nReport ID: ${reportId}` : ''}`));
            } catch (error) {
                await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
                return sendInteractive(client, m, fmt(`Failed to report *${number}*\nError: ${error?.message || error}`));
            }
        });
    }
};