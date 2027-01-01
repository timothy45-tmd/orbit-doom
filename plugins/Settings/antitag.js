import { generateWAMessageFromContent } from '@whiskeysockets/baileys';
import { getGroupSettings, updateGroupSetting } from '../../database/config.js';
import ownerMiddleware from '../../utils/botUtil/Ownermiddleware.js';
import { getDeviceMode } from '../../lib/deviceMode.js';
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

export default async (context) => {
    await ownerMiddleware(context, async () => {
        const { client, m, args, prefix } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });
        const value = args[0]?.toLowerCase();
        const jid = m.chat;

        if (!jid.endsWith('@g.us')) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return await client.sendMessage(m.chat, { text: box('ANTITAG', 'This command can only be used in groups.') });
        }

        let groupSettings = await getGroupSettings(jid);
        let isEnabled = groupSettings?.antitag === true;

        const Myself = await client.decodeJid(client.user.id);
        const groupMetadata = await client.groupMetadata(m.chat);
        const userAdmins = groupMetadata.participants.filter(p => p.admin !== null).map(p => p.id);
        const isBotAdmin = userAdmins.includes(Myself);

        if (value === 'on' && !isBotAdmin) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return await client.sendMessage(m.chat, { text: box('ANTITAG', 'I need admin privileges to enable Antitag, you clown!') });
        }

        const _ON  = new Set(['on','enable','enabled','activate','activated','true','1','yes','start']);
        const _OFF = new Set(['off','disable','disabled','deactivate','deactivated','false','0','no','stop']);

        if (_ON.has(value) || _OFF.has(value)) {
            const action = _ON.has(value);

            if (isEnabled === action) {
                await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
                return await client.sendMessage(m.chat, { text: box('ANTITAG', `Antitag is already ${value.toUpperCase()}.\n\nUsage: ${prefix}antitag on | ${prefix}antitag off`) });
            }

            await updateGroupSetting(jid, 'antitag', action);
            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });
            return await client.sendMessage(m.chat, { text: box('ANTITAG', `Antitag has been turned ${value.toUpperCase()} for this group.\n\nUsage: ${prefix}antitag on | ${prefix}antitag off`) });
        }

        await client.sendMessage(m.chat, { react: { text: '📋', key: m.reactKey } });
        await sendInteractive(client, m, box('ANTITAG', `Status: ${groupSettings?.antitag ? 'ON ✅' : 'OFF ❌'}\n\nOptions:\n${prefix}antitag on\n${prefix}antitag off`));
    });
};