import { sendInteractive } from '../../lib/sendInteractive.js';

const fmt = (msg) => `【━━━━━━━━━━━━━━━】
〔❂〕 「 LOCATION 」
〔❂〕
〔❂〕 ${msg.replace(/\n/g, '\n〔❂〕 ')}
〔❂〕
〔❂〕 🤖 ORBIT-DOOM 
〔❂〕 👑 Timothy45 
〔❂〕 📞 wa.me/260767063077
【━━━━━━━━━━━━━━━】
> © ORBIT-DOOM`;

export default {
    name: 'location',
    aliases: ['loc', 'pinlocation', 'sendlocation'],
    description: 'Send a location pin. Usage: .location <lat> <lng> [name]',
    run: async (context) => {
        const { client, m, args, prefix } = context;
        const lat = parseFloat(args[0]);
        const lng = parseFloat(args[1]);
        const name = args.slice(2).join(' ') || 'Location';
        if (!Number.isFinite(lat) || !Number.isFinite(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, fmt(`Usage: *${prefix}location <lat> <lng> [name]*\nExample: ${prefix}location -1.2921 36.8219 Nairobi`));
        }
        try {
            await client.sendMessage(m.chat, { location: { degreesLatitude: lat, degreesLongitude: lng, name } });
            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
        } catch (e) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, fmt(`Failed to send location: ${e?.message || e}`));
        }
    }
};