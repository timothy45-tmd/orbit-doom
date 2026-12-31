import { generateWAMessageFromContent, proto } from '@whiskeysockets/baileys';
import { getSettings, updateSetting } from '../../database/config.js';
import ownerMiddleware from '../../utils/botUtil/Ownermiddleware.js';
import { getDeviceMode } from '../../lib/deviceMode.js';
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

const MODES = {
    all: ['on', 'all', 'everywhere', 'enable', 'enabled', 'activate', 'activated', 'true', '1', 'yes', 'start'],
    dm: ['dm', 'dms', 'private', 'pm', 'direct'],
    gc: ['gc', 'group', 'groups', 'groupchat'],
    off: ['off', 'disable', 'disabled', 'deactivate', 'deactivated', 'false', '0', 'no', 'stop']
};

const LABEL = { all: 'ALL', dm: 'DM ONLY', gc: 'GC ONLY', off: 'OFF' };
const DESC = {
    all: 'I will react to every message with a different emoji. 😈',
    dm: 'I will only react to DM messages with a different emoji. 😈',
    gc: 'I will only react to group messages with a different emoji. 😈',
    off: 'No more auto reactions.'
};

const modeOf = (value) => {
    const v = String(value || '').toLowerCase().trim();
    for (const [mode, words] of Object.entries(MODES)) {
        if (words.includes(v)) return mode;
    }
    return null;
};

const currentMode = (settings) => {
    const v = settings?.autoreact;
    if (v === true || v === 1) return 'all';
    if (typeof v === 'string') {
        const s = v.toLowerCase().trim();
        if (s === 'true' || s === '1' || s === 'on' || s === 'all') return 'all';
        if (s === 'dm') return 'dm';
        if (s === 'gc') return 'gc';
    }
    return 'off';
};

const statusLine = (mode) => mode === 'off' ? 'OFF ❌' : `ON (${LABEL[mode]}) ✅`;

export default async (context) => {
    await ownerMiddleware(context, async () => {
        const { client, m, args, prefix } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

        try {
            const settings = await getSettings();
            const value = args.join(' ').toLowerCase();
            const mode = modeOf(value);

            if (mode) {
                if (currentMode(settings) === mode) {
                    await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
                    return await sendInteractive(client, m, box('AUTOREACT', `Autoreact is already ${LABEL[mode]}.\n\nUsage: ${prefix}autoreact on | ${prefix}autoreact dm | ${prefix}autoreact gc | ${prefix}autoreact off`));
                }
                await updateSetting('autoreact', mode === 'off' ? false : mode);
                await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });
                return await sendInteractive(client, m, box('AUTOREACT', `Autoreact ${LABEL[mode]}! ${DESC[mode]}\n\nUsage: ${prefix}autoreact on | ${prefix}autoreact dm | ${prefix}autoreact gc | ${prefix}autoreact off`));
            }

            await client.sendMessage(m.chat, { react: { text: '📋', key: m.reactKey } });
            await sendInteractive(client, m, box('AUTOREACT', `Status: ${statusLine(currentMode(settings))}\n\nReact everywhere:  ${prefix}autoreact on\nReact in DMs only:   ${prefix}autoreact dm\nReact in groups only: ${prefix}autoreact gc\nTurn OFF: ${prefix}autoreact off`));

        } catch (error) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            await sendInteractive(client, m, box('AUTOREACT', `Something broke: ${error.message || 'Try again later.'}`));
        }
    });
};