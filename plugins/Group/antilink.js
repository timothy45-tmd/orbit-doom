import { getGroupSettings, updateGroupSetting, getWarnLimit } from '../../database/config.js';

const FOOT = `【━━━━━━━━━━━━━━━】
〔❂〕 🤖 ORBIT-DOOM 
〔❂〕 👑 Timothy45 
〔❂〕 📞 wa.me/260767063077
〔❂〕 🌐 bw.vercel.app
【━━━━━━━━━━━━━━━】
> © ORBIT-DOOM`;

const fmt = (msg) => `【━━━━━━━━━━━━━━━】
〔❂〕 「 ANTILINK 」
〔❂〕
〔❂〕 ${msg.replace(/\n/g, '\n〔❂〕 ')}
${FOOT}`;

export default async (context) => {
    const { client, m, args, isAdmin, isBotAdmin, prefix } = context;
    await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

    if (!m.isGroup) {
        await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
        return await client.sendMessage(m.chat, { text: fmt('Groups only.') });
    }

    if (!isAdmin) {
        await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
        return await client.sendMessage(m.chat, { text: fmt("Admins only. You're not special enough.") });
    }

    if (!isBotAdmin) {
        await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
        return await client.sendMessage(m.chat, { text: fmt("Make me admin first. I can't enforce rules without power.") });
    }

    try {
        const groupSettings = await getGroupSettings(m.chat);
        let value = args.join(" ").toLowerCase().trim();
        if (value === 'on' || value === 'enable' || value === 'enabled' || value === 'true' || value === '1' || value === 'yes' || value === 'delete') value = 'delete';
        if (value === 'disable' || value === 'disabled' || value === 'false' || value === '0' || value === 'no' || value === 'stop') value = 'off';
        const validModes = ["off", "warn", "kick", "delete"];

        if (validModes.includes(value)) {
            const currentMode = String(groupSettings.antilink || "off").toLowerCase();
            if (currentMode === value) {
                await client.sendMessage(m.chat, { react: { text: '⚠️', key: m.reactKey } }).catch(() => {});
                return await client.sendMessage(m.chat, { text: fmt(`Antilink is already set to *${value.toUpperCase()}*. Pay attention.`) });
            }
            await updateGroupSetting(m.chat, 'antilink', value);
            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });
            const desc =
                value === 'off' ? "Links are now allowed. Hope you know what you're doing." :
                value === 'warn' ? `Links will be deleted and sender warned.\nAt the warn limit they're KICKED.` :
                value === 'delete' ? "Links will be deleted only. No warn or kick." :
                'Links = Instant kick. No second chances.';
            return await client.sendMessage(m.chat, { text: fmt(`Antilink set to *${value.toUpperCase()}*.\n${desc}`) });
        }

        const currentMode = String(groupSettings.antilink || "off").toUpperCase();
        const warnLimit = await getWarnLimit(m.chat);
        const bodyText = fmt(`Current mode: *${currentMode}*\nWarn limit: *${warnLimit}* warns before kick\n\nUsage: ${prefix}antilink off | on | delete | warn | kick\n\noff — Allow links\non / delete — Delete link only\nwarn — Delete link + warn the sender. After *${warnLimit}* warns they're auto-kicked.\nkick — Delete link + instant kick\n\nTo allow a specific link use: ${prefix}trustlink <link>\nThis current group link is excluded always and will not be flagged by antilink!\n\nChange warn limit: ${prefix}setwarncount <number>\nExample: ${prefix}setwarncount 5`);

        await client.sendMessage(m.chat, { react: { text: '📋', key: m.reactKey } });
        return await client.sendMessage(m.chat, { text: bodyText });
    } catch (error) {
        await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
        console.error("Antilink command error:", error);
        await client.sendMessage(m.chat, { text: fmt('Something broke. Try again.') });
    }
};