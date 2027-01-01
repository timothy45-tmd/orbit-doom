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

const box = (title, lines) => `【━━━━━━━━━━━━━━━】
〔❂〕 「 ${title} 」
〔❂〕
〔❂〕 ${(Array.isArray(lines) ? lines : [lines]).map(l => l.replace(/\n/g, '\n〔❂〕 ')).join('\n〔❂〕 ')}
${FOOT}`;

export default {
  name: 'chatbotpm',
  aliases: ['chatbot', 'autoreply'],
  description: 'Toggle Auto AI replies — responds to all DMs and when mentioned or replied to in groups',
  run: async (context) => {
    await ownerMiddleware(context, async () => {
      const { client, m, args, prefix } = context;
      await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

      try {
        const settings = await getSettings();
        const value = (args[0] || '').toLowerCase();

        if (value === 'on' || value === 'off') {
          const newState = value === 'on';
          if (settings.autoai === newState) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } });
            return client.sendMessage(m.chat, { text: box('AUTO AI', `already ${value.toUpperCase()} 🙄 stop pressing buttons`) });
          }
          await updateSetting('autoai', newState);
          await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });
          return client.sendMessage(m.chat, {
            text: box('AUTO AI', newState
              ? ['Status: ✅ ON', 'Replies to all DMs + @mentions in groups.', 'God help them 😒']
              : ['Status: ❌ OFF', 'Silent mode. Finally.'])
          });
        }

        await client.sendMessage(m.chat, { react: { text: '📋', key: m.reactKey } });
        await sendInteractive(client, m, box('CHATBOTPM', `Status: ${settings.chatbotpm ? 'ON ✅' : 'OFF ❌'}\n\nOptions:\n${prefix}chatbotpm on\n${prefix}chatbotpm off`));

      } catch {
        client.sendMessage(m.chat, { text: box('AUTO AI', 'something broke. try again.') });
      }
    });
  }
};