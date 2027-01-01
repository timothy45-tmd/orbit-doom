import ownerMiddleware from '../../utils/botUtil/Ownermiddleware.js';
import { sendInteractive } from '../../lib/sendInteractive.js';
import os from 'os';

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

export default {
    name: 'devpanel',
    aliases: ['devinfo', 'sysinfo', 'ownerpanel', 'botstats-dev'],
    description: 'Developer/owner/sudo-only system health panel',
    run: async (context) => {
        await ownerMiddleware(context, async () => {
            const { client, m, isDev, isSudo, itsMe, Owner, botNumber, settings } = context;
            await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

            try {
                const mem = process.memoryUsage();
                const usedMB = (mem.rss / 1024 / 1024).toFixed(1);
                const heapMB = (mem.heapUsed / 1024 / 1024).toFixed(1);
                const uptime = process.uptime();
                const d = Math.floor(uptime / 86400);
                const h = Math.floor((uptime % 86400) / 3600);
                const min = Math.floor((uptime % 3600) / 60);
                const s = Math.floor(uptime % 60);
                const crm = global.crmstore?.getStats?.() || {};
                const role = itsMe ? 'BOT' : (isDev ? 'DEV' : (isSudo ? 'SUDO' : (Owner ? 'OWNER' : 'USER')));

                const body =
                    `Role: ${role}\n` +
                    `Bot: ${botNumber || client.user?.id || 'n/a'}\n` +
                    `Node: ${process.version}\n` +
                    `Platform: ${os.platform()} ${os.arch()}\n` +
                    `Uptime: ${d}d ${h}h ${min}m ${s}s\n` +
                    `RAM: ${usedMB}MB (heap ${heapMB}MB)\n` +
                    `Prefix: ${settings?.prefix || '(none)'}\n` +
                    `CRM: ${crm.backend || 'json'} · msgs ${crm.messages ?? crm.totalMessages ?? 0}\n` +
                    `Host: ${os.hostname()}`;

                await sendInteractive(client, m, box('DEVPANEL', body));
                await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
            } catch (e) {
                await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
                await sendInteractive(client, m, box('DEVPANEL', `Failed: ${e?.message || e}`));
            }
        });
    }
};