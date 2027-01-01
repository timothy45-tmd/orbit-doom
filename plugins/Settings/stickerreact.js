import { getSettings, updateSetting } from '../../database/config.js';
import ownerMiddleware from '../../utils/botUtil/Ownermiddleware.js';
import { sendInteractive } from '../../lib/sendInteractive.js';
import { invalidateSettings } from '../../lib/settingsCache.js';

const FOOT = `【━━━━━━━━━━━━━━━】
〔❂〕 🤖 ORBIT-DOOM 
〔❂〕 👑 Timothy45 
〔❂〕 📞 wa.me/260767063077
〔❂〕 🌐 bw.vercel.app
【━━━━━━━━━━━━━━━】
> © ORBIT-DOOM`;

const fmt = (title, msg) => `【━━━━━━━━━━━━━━━】
〔❂〕 「 ${title} 」
〔❂〕
〔❂〕 ${msg.replace(/\n/g, '\n〔❂〕 ')}
${FOOT}`;

const ON_WORDS = ['on', 'enable', 'enabled', 'activate', 'true', '1', 'yes', 'start'];
const OFF_WORDS = ['off', 'disable', 'disabled', 'deactivate', 'false', '0', 'no', 'stop'];

const isOn = (settings) => {
    const value = settings?.stickerreact;
    if (value === true || value === 1) return true;
    if (typeof value === 'string' && ON_WORDS.includes(value.toLowerCase().trim())) return true;
    return false;
};

export default async (context) => {
    await ownerMiddleware(context, async () => {
        const { client, m, args, prefix } = context;
        try {
            const settings = await getSettings();
            const value = args.join(' ').toLowerCase().trim();
            if (ON_WORDS.includes(value) || OFF_WORDS.includes(value)) {
                const target = ON_WORDS.includes(value);
                if (isOn(settings) === target) {
                    await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
                    return await sendInteractive(client, m, fmt('STICKERREACT', `Sticker reactions are already ${target ? 'ON ✅' : 'OFF ❌'}.\n\nUsage: ${prefix}stickerreact on | ${prefix}stickerreact off`));
                }
                await updateSetting('stickerreact', target);
                invalidateSettings();
                await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
                return await sendInteractive(client, m, fmt('STICKERREACT', target
                    ? `Sticker reactions ON ✅\nI will react with a sticker instead of an emoji everywhere, commands included. Emoji is the fallback if the sticker fails.\n\nUsage: ${prefix}stickerreact on | ${prefix}stickerreact off`
                    : `Sticker reactions OFF ❌\nBack to normal emoji reactions everywhere.\n\nUsage: ${prefix}stickerreact on | ${prefix}stickerreact off`));
            }
            await client.sendMessage(m.chat, { react: { text: '📋', key: m.reactKey } }).catch(() => {});
            await sendInteractive(client, m, fmt('STICKERREACT', `Status: ${isOn(settings) ? 'ON ✅' : 'OFF ❌'}\n\nReact with sticker instead of emoji, everywhere including commands. Emoji fallback if sticker fails, status reactions stay emoji.\n\nTurn ON:   ${prefix}stickerreact on\nTurn OFF:  ${prefix}stickerreact off`));
        } catch (error) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            await sendInteractive(client, m, fmt('STICKERREACT', `Something broke: ${error.message || 'Try again later.'}`));
        }
    });
};