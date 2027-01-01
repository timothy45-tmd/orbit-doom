import middleware from '../../utils/botUtil/middleware.js';
import { parseDelay, scheduleAction, cancelScheduled } from '../../lib/groupTimers.js';
import { sendInteractive } from '../../lib/sendInteractive.js';

const FOOT = `【━━━━━━━━━━━━━━━】
〔❂〕 🤖 ORBIT-DOOM 
〔❂〕 👑 Timothy45 
〔❂〕 📞 wa.me/260767063077
〔❂〕 🌐 bw.vercel.app
【━━━━━━━━━━━━━━━】
> © ORBIT-DOOM`;

const fmt = (msg) => `【━━━━━━━━━━━━━━━】
〔❂〕 「 CLOSED 」
〔❂〕
〔❂〕 ${msg.replace(/\n/g, '\n〔❂〕 ')}
${FOOT}`;

export default async (context) => {
    await middleware(context, async () => {
        const { client, m, args } = context;
        const delayMs = parseDelay(args?.[0]);
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

        if (delayMs !== null) {
            const label = args[0];
            cancelScheduled(m.chat, 'close');
            scheduleAction(m.chat, 'close', delayMs, async () => {
                try {
                    await client.groupSettingUpdate(m.chat, 'announcement');
                    await sendInteractive(client, m, fmt('⏰ Scheduled close executed!\nGroup is now closed.'));
                } catch {}
            });
            await client.sendMessage(m.chat, { react: { text: '⏰', key: m.reactKey } });
            return m.reply(fmt(`⏰ Group will close in *${label}*.\nUse .close to cancel & close now.`));
        }

        try {
            cancelScheduled(m.chat, 'close');
            await client.groupSettingUpdate(m.chat, 'announcement');
            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });
            m.reply(fmt('Group closed. Shut up now.'));
        } catch (e) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            m.reply(fmt(`Failed to close group: ${e.message?.slice(0, 60)}`));
        }
    });
};