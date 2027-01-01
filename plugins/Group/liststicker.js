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

export default {
    name: 'liststicker',
    aliases: ['sl', 'totalsticker', 'stickert', 'stickerlist', 'stickercount'],
    description: 'Show sticker counts per user in this group (tags only)',
    run: async (context) => {
        const { client, m, isGroup } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });
        const _isGroup = isGroup || m.isGroup || m.chat?.endsWith('@g.us');
        if (!_isGroup) {
            return sendInteractive(client, m, box('Sticker List', 'Groups only.'));
        }
        try {
            const meta = await client.groupMetadata(m.chat);
            const participants = meta.participants || [];
            const byGroup = global._toxicStickerCountsByGroup || {};
            const all = global._toxicStickerCounts || {};

            function resolvePhone(p) {
                const jid = p.id || '';
                if (!jid) return '';
                if (!jid.endsWith('@lid')) {
                    return jid.split('@')[0].split(':')[0].replace(/\D/g, '');
                }
                const lidNum = jid.split('@')[0].split(':')[0];
                const cached = globalThis.lidPhoneCache?.get(lidNum);
                if (cached) return String(cached).replace(/\D/g, '');
                if (globalThis.resolvePhoneFromLid) {
                    const resolved = globalThis.resolvePhoneFromLid(jid);
                    if (resolved && !resolved.endsWith('@lid')) {
                        return resolved.split('@')[0].replace(/\D/g, '');
                    }
                }
                return lidNum;
            }

            const users = participants
                .filter(p => !p.id?.endsWith('@newsletter') && !p.id?.endsWith('@g.us'))
                .map(p => {
                    const phone = resolvePhone(p);
                    const gKey = m.chat + ':' + phone;
                    const count = byGroup[gKey] || all[phone] || 0;
                    return { jid: p.id, phone, count };
                })
                .filter(u => u.count > 0)
                .sort((a, b) => b.count - a.count);

            if (!users.length) {
                await client.sendMessage(m.chat, { react: { text: '📋', key: m.reactKey } }).catch(() => {});
                return sendInteractive(client, m, box('Sticker List', 'No stickers tracked yet.'));
            }

            let text = `Sticker counts:\n\n`;
            const mentions = [];
            users.forEach((u, i) => {
                const tag = '@' + (u.phone || u.jid.split('@')[0]);
                text += `${i + 1}. ${tag} — ${u.count.toLocaleString()} stickers\n`;
                mentions.push(u.jid);
            });

            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
            await client.sendMessage(m.chat, { text: box('Sticker List', text.trim()), mentions });
        } catch (e) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, box('ERROR', 'Failed to load sticker list.'));
        }
    }
};