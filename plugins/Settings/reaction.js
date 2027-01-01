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

const fmtMsg = (msg) => `【━━━━━━━━━━━━━━━】
〔❂〕 「 REACTION 」
〔❂〕
〔❂〕 ${msg.replace(/\n/g, '\n〔❂〕 ')}
${FOOT}`;

export default async (context) => {
  await ownerMiddleware(context, async () => {
    const { client, m, args, prefix } = context;
    await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

    try {
      const settings = await getSettings();
      const newEmoji = args[0];
      const currentEmoji = settings.autolikeemoji || 'random';

      if (newEmoji) {
        if (newEmoji === 'random') {
          if (currentEmoji === 'random') {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return await client.sendMessage(m.chat, { text: fmtMsg('Already using random emojis.') });
          }
          await updateSetting('autolikeemoji', 'random');
          await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });
          return await client.sendMessage(m.chat, { text: fmtMsg('Reaction emoji set to random!') });
        } else {
          if (currentEmoji === newEmoji) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return await client.sendMessage(m.chat, { text: fmtMsg(`Already using ${newEmoji} emoji.`) });
          }
          await updateSetting('autolikeemoji', newEmoji);
          await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });
          return await client.sendMessage(m.chat, { text: fmtMsg(`Reaction emoji set to ${newEmoji}!`) });
        }
      }

      await client.sendMessage(m.chat, { react: { text: '📋', key: m.reactKey } });
      await sendInteractive(client, m, fmtMsg(`Status: ${settings.reaction ? 'ON ✅' : 'OFF ❌'}\n\nOptions:\n${prefix}reaction random\n${prefix}reaction ❤️\n${prefix}reaction 🔥\n${prefix}reaction 😂`));

    } catch (error) {
      await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
      console.error('Reaction command error:', error);
      await client.sendMessage(m.chat, { text: fmtMsg("Failed to update reaction settings. Something's broken.") });
    }
  });
};