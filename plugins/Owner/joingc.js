import ownerMiddleware from '../../utils/botUtil/Ownermiddleware.js';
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

export default async (context) => {
    await ownerMiddleware(context, async () => {
        const { client, m, text, args, Owner, botname } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

        if (!botname) {
            console.error(`Join-Error: botname missing in context.`);
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, box('JOINGC', 'Something went wrong. Please tell your dev.'));
        }

        if (!Owner) {
            console.error(`Join-Error: Owner missing in context.`);
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, box('JOINGC', "Bot's broken. No owner in context.\nGo cry to the dev."));
        }

        let raw = (text && text.trim()) || (m.quoted && ((m.quoted.text) || (m.quoted && m.quoted.caption))) || "";
        raw = String(raw || "").trim();

        if (!raw) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, box('USAGE', `Provide a real group invite link\nor reply to one.\nExample: *${args && args[0] ? args[0] : '.join https://chat.whatsapp.com/abcdef...'}*`));
        }

        const urlRegex = /(?:https?:\/\/)?chat\.whatsapp\.com\/([A-Za-z0-9_-]+)/i;
        const match = raw.match(urlRegex);
        let inviteCode = match ? match[1] : null;

        if (!inviteCode) {
            const token = raw.split(/\s+/)[0];
            if (/^[A-Za-z0-9_-]{8,}$/.test(token)) {
                inviteCode = token;
            }
        }

        if (!inviteCode) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, box('JOINGC', "That ain't a valid link or invite code.\nDon't waste my time."));
        }

        inviteCode = inviteCode.replace(/\?.*$/, '').trim();

        try {
            const info = await client.groupGetInviteInfo(inviteCode);
            const subject = info?.subject || info?.groupMetadata?.subject || "Unknown Group";

            await client.groupAcceptInvite(inviteCode);
            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });
            return sendInteractive(client, m, box('JOINED', `Joined: *${subject}*\nDon't spam, or I'll ghost you.\n— ${botname}`));
        } catch (error) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            console.error(`[JOIN-ERROR] invite=${inviteCode}`, error && (error.stack || error));

            const status =
                (error && error.output && error.output.statusCode) ||
                error?.statusCode ||
                error?.status ||
                (error?.data && (error.data.status || error.data)) ||
                (error?.response && error.response.status) ||
                null;

            if (status === 400 || status === 404) {
                return sendInteractive(client, m, box('JOINGC', 'Group does not exist or the link is invalid.\nStop sending trash links.'));
            }
            if (status === 401) {
                return sendInteractive(client, m, box('JOINGC', "I was previously removed from that group.\nI can't rejoin using this link."));
            }
            if (status === 409) {
                return sendInteractive(client, m, box('JOINGC', "I'm already in that group."));
            }
            if (status === 410) {
                return sendInteractive(client, m, box('JOINGC', 'That invite link was reset.\nGet a fresh one and try again.'));
            }
            if (status === 403) {
                return sendInteractive(client, m, box('JOINGC', "I don't have permission to join that group.\nMaybe it's private."));
            }
            if (status === 500) {
                return sendInteractive(client, m, box('JOINGC', 'That group is full or server error.\nTry later or check the link.'));
            }

            const shortMsg = (error && (error.message || (typeof error === 'string' ? error : 'Unknown error'))) || 'Unknown error';
            return sendInteractive(client, m, box('FAILED', `Failed to join: ${shortMsg}\nCheck the link or try again.`));
        }
    });
};