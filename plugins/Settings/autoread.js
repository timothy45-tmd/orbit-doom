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
      const value = args.join(" ").toLowerCase();

      const _ON  = new Set(['on','enable','enabled','activate','activated','true','1','yes','start']);
      const _OFF = new Set(['off','disable','disabled','deactivate','deactivated','false','0','no','stop']);

      if (_ON.has(value) || _OFF.has(value)) {
        const action = _ON.has(value);
        if (settings.autoread === action) {
          await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
          return await client.sendMessage(m.chat, { text: box('AUTOREAD', `Autoread is already ${value.toUpperCase()}.\n\nUsage: ${prefix}autoread on | ${prefix}autoread off`) }, { ad: true });
        }

        await updateSetting('autoread', action);
        await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });
        return await client.sendMessage(m.chat, { text: box('AUTOREAD', `Autoread ${value.toUpperCase()} activated! ${action ? "Bot's reading every message like a creep." : "No more spying on your trash messages."}\n\nUsage: ${prefix}autoread on | ${prefix}autoread off`) }, { ad: true });
      }

      await client.sendMessage(m.chat, { react: { text: '📋', key: m.reactKey } });
      await sendInteractive(client, m, box('AUTOREAD', `Status: ${settings.autoread ? 'ON ✅' : 'OFF ❌'}\n\nOptions:\n${prefix}autoread on\n${prefix}autoread off`));

    } catch (error) {
      await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
      await client.sendMessage(m.chat, { text: box('AUTOREAD', "Shit broke, couldn't mess with autoread. Database or something's fucked. Try later.") }, { ad: true });
    }
  });
};