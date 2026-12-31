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
        if (settings.antidelete === action) {
          await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
          return await client.sendMessage(m.chat, { text: box('ANTIDELETE', `Antidelete is already ${value.toUpperCase()}.\n\nUsage: ${prefix}antidelete on | ${prefix}antidelete off`) }, { ad: true });
        }

        await updateSetting('antidelete', action);
        await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });
        return await client.sendMessage(m.chat, { text: box('ANTIDELETE', `Antidelete ${value.toUpperCase()} activated! ${action ? "No one's erasing shit on my watch, king!" : "Deletions are free to slide, you're not worth catching."}\n\nUsage: ${prefix}antidelete on | ${prefix}antidelete off`) }, { ad: true });
      }

      await client.sendMessage(m.chat, { react: { text: '📋', key: m.reactKey } });
      await sendInteractive(client, m, box('ANTIDELETE', `Status: ${settings.antidelete ? 'ON ✅' : 'OFF ❌'}\n\nOptions:\n${prefix}antidelete on\n${prefix}antidelete off`));

    } catch (error) {
      await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
      await client.sendMessage(m.chat, { text: box('ANTIDELETE', "Shit broke, couldn't mess with antidelete. Database or something's fucked. Try later.") }, { ad: true });
    }
  });
};