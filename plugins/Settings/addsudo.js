import ownerMiddleware from '../../utils/botUtil/Ownermiddleware.js';
import { getSudoUsers, addSudoUser } from '../../database/config.js';
import { resolvePhoneNumber, resolveSenderJid } from '../../lib/lidResolver.js';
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

function cleanPhone(input) {
    if (!input) return '';
    let s = String(input).trim();
    s = s.replace(/@s\.whatsapp\.net$/i, '').replace(/@lid$/i, '').split(':')[0];
    s = s.replace(/[^\d]/g, '');
    return s;
}

export default async (context) => {
    await ownerMiddleware(context, async () => {
        const { client, m, args, participants } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

        let numberToAdd;
        let targetWasUnresolvedLid = false;

        const resolveTargetPhone = async (rawTarget) => {
            if (!rawTarget) return '';
            if (String(rawTarget).endsWith('@lid')) {
                try {
                    const resolved = await Promise.race([
                        resolveSenderJid(rawTarget, m.chat, client, m.key).catch(() => null),
                        new Promise(r => setTimeout(() => r(null), 2500))
                    ]);
                    if (resolved && !String(resolved).endsWith('@lid')) return cleanPhone(resolved);
                } catch {}
                const fallback = resolvePhoneNumber(rawTarget, participants);
                if (!fallback) targetWasUnresolvedLid = true;
                return cleanPhone(fallback);
            }
            return cleanPhone(resolvePhoneNumber(rawTarget, participants));
        };

        if (m.quoted) {
            numberToAdd = await resolveTargetPhone(m.quoted.sender);
        } else if (m.mentionedJid && m.mentionedJid.length > 0) {
            numberToAdd = await resolveTargetPhone(m.mentionedJid[0]);
        } else {
            numberToAdd = cleanPhone((args || []).join('') || args?.[0] || '');
        }

        if (!numberToAdd || !/^\d{7,15}$/.test(numberToAdd)) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, box('ADD SUDO', targetWasUnresolvedLid
                ? "Couldn't resolve that user's phone number from their LID.\nType the number yourself instead."
                : 'Give me a valid number or quote a user.\nSpaces, +, dashes are auto-cleaned.'));
        }

        const sudoUsers = await getSudoUsers();
        if (sudoUsers.includes(numberToAdd)) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, box('ADD SUDO', `Already a sudo user, you clueless twit!\n${numberToAdd} is already in the elite ranks.`));
        }

        await addSudoUser(numberToAdd);
        await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });
        return sendInteractive(client, m, box('ADD SUDO', `Bow down!\n${numberToAdd} is now a Sudo orbit-doom control));
    });
};