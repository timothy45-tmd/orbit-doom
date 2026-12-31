import { generateWAMessageFromContent } from '@whiskeysockets/baileys';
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

export default async (context) => {
  await ownerMiddleware(context, async () => {
    const { client, m, args, prefix } = context;
    await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

    try {
      const settings = await getSettings();
      const value = args[0]?.toLowerCase();
      const _ON = new Set(['on','enable','enabled','activate','activated','true','1','yes','start']);
      const _OFF = new Set(['off','disable','disabled','deactivate','deactivated','false','0','no','stop']);

      if (_ON.has(value) || _OFF.has(value)) {
        const newState = _ON.has(value);
        if (settings.autoview === newState) {
          return await client.sendMessage(m.chat, { text: box('AUTOVIEW', `Autoview Status is already ${value.toUpperCase()}.\n\nUsage: ${prefix}autoview on | ${prefix}autoview off`) }, { ad: true });
        }

        await updateSetting('autoview', newState);
        await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });
        return await client.sendMessage(m.chat, { text: box('AUTOVIEW', `Autoview Status ${value.toUpperCase()}! ${newState ? "I'll view every status like a king!" : "I'm done with your boring statuses."}\n\nUsage: ${prefix}autoview on | ${prefix}autoview off`) }, { ad: true });
      }

      await client.sendMessage(m.chat, { react: { text: '📋', key: m.reactKey } });
      await sendInteractive(client, m, box('AUTOVIEW', `Status: ${settings.autoview ? 'ON ✅' : 'OFF ❌'}\n\nOptions:\n${prefix}autoview on\n${prefix}autoview off`));

    } catch (error) {
      await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
      await client.sendMessage(m.chat, { text: box('AUTOVIEW', "Something broke, couldn't update Autoview. Database is probably drunk. Try later.") }, { ad: true });
    }
  });
};