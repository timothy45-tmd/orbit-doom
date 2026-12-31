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

const box = (title, lines) => `【━━━━━━━━━━━━━━━】
〔❂〕 「 ${title} 」
〔❂〕
〔❂〕 ${(Array.isArray(lines) ? lines : [lines]).map(l => l.replace(/\n/g, '\n〔❂〕 ')).join('\n〔❂〕 ')}
${FOOT}`;

export default {
  name: 'autoai',
  aliases: ['groqai', 'aibot', 'autogpt'],
  description: 'Toggle Auto AI replies — responds to all DMs and when mentioned or replied to in groups',
  run: async (context) => {
    await ownerMiddleware(context, async () => {
      const { client, m, args, prefix } = context;
      await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

      try {
        const settings = await getSettings();
        const value = (args[0] || '').toLowerCase();

        const _ON  = new Set(['on','enable','enabled','activate','activated','true','1','yes','start']);
        const _OFF = new Set(['off','disable','disabled','deactivate','deactivated','false','0','no','stop']);

        if (_ON.has(value) || _OFF.has(value)) {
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
        await sendInteractive(client, m, box('AUTOAI', `Status: ${settings.autoai ? 'ON ✅' : 'OFF ❌'}\n\nOptions:\n${prefix}autoai on\n${prefix}autoai off`));

      } catch {
        client.sendMessage(m.chat, { text: box('AUTO AI', 'something broke. try again.') });
      }
    });
  }
};