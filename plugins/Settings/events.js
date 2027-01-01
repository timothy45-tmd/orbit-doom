import { generateWAMessageFromContent } from '@whiskeysockets/baileys';
import { getSettings, getGroupSettings, updateGroupSetting } from '../../database/config.js';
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

const fmt = (message) => `【━━━━━━━━━━━━━━━】
〔❂〕 「 EVENTS 」
〔❂〕
〔❂〕 ${message.replace(/\n/g, '\n〔❂〕 ')}
${FOOT}`;

export default async (context) => {
  await ownerMiddleware(context, async () => {
    const { client, m, args, prefix } = context;
    await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });
    const jid = m.chat;

    try {
      if (!jid.endsWith('@g.us')) {
        await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } });
        return await client.sendMessage(m.chat, { text: fmt("This command only works in groups.") }, { ad: true });
      }

      const settings = await getSettings();
      const value = args[0]?.toLowerCase();
      let groupSettings = await getGroupSettings(jid);
      let isEnabled = groupSettings?.events === true || groupSettings?.events === 1;

      const _ON  = new Set(['on','enable','enabled','activate','activated','true','1','yes','start']);
      const _OFF = new Set(['off','disable','disabled','deactivate','deactivated','false','0','no','stop']);

      if (_ON.has(value) || _OFF.has(value)) {
        const action = _ON.has(value);
        if (isEnabled === action) {
          await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
          return await client.sendMessage(m.chat, { text: fmt(`Events are already ${value.toUpperCase()} in this group.`) }, { ad: true });
        }

        await updateGroupSetting(jid, 'events', action);
        await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });
        return await client.sendMessage(m.chat, {
          text: fmt(`Events ${value.toUpperCase()}! 🔥 ${action ? "Group events are live, let's make some chaos! 💥" : 'Events off.'}`)
        }, { ad: true });
      }

      await client.sendMessage(m.chat, { react: { text: '📋', key: m.reactKey } });
      await sendInteractive(client, m, fmt(`Status: ${groupSettings?.events ? 'ON ✅' : 'OFF ❌'}\n\nOptions:\n${prefix}events on\n${prefix}events off`));

    } catch (error) {
      await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
      console.error('ORBIT-DOOM: Error in events.js:', error.stack);
      await client.sendMessage(m.chat, {
        text: fmt(`Couldn't update events. Database error: ${error.message}. Please try later.`)
      }, { ad: true });
    }
  });
};