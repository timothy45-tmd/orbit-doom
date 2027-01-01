import { generateWAMessageFromContent } from '@whiskeysockets/baileys';
import { getSettings, updateSetting } from '../../database/config.js';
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

    try {
      const settings = await getSettings();
      const value = args.join(" ").toLowerCase();
      const isEnabled = settings.anticall === true;

      const _ON  = new Set(['on','enable','enabled','activate','activated','true','1','yes','start']);
      const _OFF = new Set(['off','disable','disabled','deactivate','deactivated','false','0','no','stop']);

      if (_ON.has(value) || _OFF.has(value)) {
        const action = _ON.has(value);
        if (isEnabled === action) {
          await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
          return await client.sendMessage(m.chat, { text: box('ANTICALL', `Anticall is already ${value.toUpperCase()}.\n\nUsage: ${prefix}anticall on | ${prefix}anticall off`) }, { ad: true });
        }

        await updateSetting('anticall', action);
        await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });
        return await client.sendMessage(m.chat, { text: box('ANTICALL', `Anticall ${value.toUpperCase()}! Callers will get wrecked!\n\nUsage: ${prefix}anticall on | ${prefix}anticall off`) }, { ad: true });
      }

      await client.sendMessage(m.chat, { react: { text: '📋', key: m.reactKey } });
      await sendInteractive(client, m, box('ANTICALL', `Status: ${settings.anticall ? 'ON ✅' : 'OFF ❌'}\n\nOptions:\n${prefix}anticall on\n${prefix}anticall off`));

    } catch (error) {
      await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
      await client.sendMessage(m.chat, { text: box('ANTICALL', "Shit broke, couldn't update anticall. Database or something's fucked. Try later.") }, { ad: true });
    }
  });
};