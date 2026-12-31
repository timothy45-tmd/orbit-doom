import { botname } from '../../config/settings.js';
import { sendInteractive } from '../../lib/sendInteractive.js';
import { detectHostingPlatform } from '../../lib/hostPlatform.js';

const FOOT = `【━━━━━━━━━━━━━━━】
〔❂〕 🤖 orbit-doom
〔❂〕 👑 Timothy45
〔❂〕 📞 wa.me/260767063077
〔❂〕 🌐 orbit-doom.onrender.com
【━━━━━━━━━━━━━━━】
> ©𝐨𝐫𝐛𝐢𝐭-𝐝𝐨𝐨𝐦 • 𝟐𝟎𝟐𝟕`;

const fmt = (msg) => `【━━━━━━━━━━━━━━━】
〔❂〕 「 ${msg.replace(/\n/g, '\n〔❂〕 ')} 」
${FOOT}`;

const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return 'Good morning';
    if (hour >= 12 && hour < 17) return 'Good afternoon';
    if (hour >= 17 && hour < 21) return 'Good evening';
    return 'Good night';
};

const getPlatform = () => {
    const plat = process.platform;
    if (plat === 'win32') return 'Windows';
    if (plat === 'darwin') return 'macOS';
    if (plat === 'linux') return 'Linux';
    if (plat === 'freebsd') return 'FreeBSD';
    if (plat === 'openbsd') return 'OpenBSD';
    return plat;
};

export default {
    name: 'ping',
    aliases: ['p', 'speed', 'latency', 'response', 'pong'],
    description: 'Checks the bot response time and server status',
    run: async (context) => {
        const { client, m, toxicspeed, prefix } = context;
        const bName = botname || 'orbit-doom';
        try {
            await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });
            await client.sendMessage(m.chat, { react: { text: '⚡', key: m.reactKey } });

            const startTime = Date.now();
            const latency = Date.now() - startTime;
            const responseSpeed = (toxicspeed || latency / 1000 || 0.0094).toFixed(4);

            const formatUptime = (seconds) => {
                const d = Math.floor(seconds / 86400);
                const h = Math.floor((seconds % 86400) / 3600);
                const min = Math.floor((seconds % 3600) / 60);
                const s = Math.floor(seconds % 60);
                return [d && `${d}d`, h && `${h}h`, min && `${min}m`, s && `${s}s`].filter(Boolean).join(' ') || '0s';
            };

            const mem = process.memoryUsage();
            const usedMB = (mem.heapUsed / 1024 / 1024).toFixed(2);
            const totalMB = (mem.heapTotal / 1024 / 1024).toFixed(2);
            const displayName = m.pushName || m.sender.split('@')[0].split(':')[0];
            const greeting = getGreeting();
            const platform = await detectHostingPlatform(getPlatform());

            const text = fmt(
`${greeting}, ${displayName}
Bot : ${bName}
Prefix : ${prefix || '.'}
━━━━━━━━━━━━━━━

Latency : ${responseSpeed}ms
Server Time : ${new Date().toLocaleString()}
Uptime : ${formatUptime(process.uptime())}
Memory : ${usedMB}/${totalMB} MB
NodeJS : ${process.version}
Platform : ${platform}`
            );

            await sendInteractive(client, m, text);
            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });
        } catch (error) {
            await m.reply(fmt(`Something broke. Shocker.\n${error.message}`));
        }
    }
};
