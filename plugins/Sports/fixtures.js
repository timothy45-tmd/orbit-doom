import { sendInteractive } from '../../lib/sendInteractive.js';
import { resolveLeague, leagueHelp, getFixtures, formatMatch } from '../../lib/sportsApi.js';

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

export default {
    name: 'fixtures',
    aliases: ['fixture', 'upcoming', 'nextmatches'],
    description: 'Upcoming fixtures for a league',
    run: async (context) => {
        const { client, m, text } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });
        try {
            const league = resolveLeague((text || '').trim());
            if (!league) {
                await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
                return sendInteractive(client, m, box('FIXTURES', `Unknown league. Try one of these:\n${leagueHelp()}\nExample: .fixtures kpl`));
            }

            const matches = await getFixtures(league);
            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
            if (!matches.length) {
                return sendInteractive(client, m, box('FIXTURES', `No upcoming ${league.name} fixtures found.`));
            }

            let body = `${league.name}\n\n`;
            matches.slice(0, 12).forEach(mt => { body += `${formatMatch(mt)}\n`; });
            return sendInteractive(client, m, box('FIXTURES', body));
        } catch (err) {
            console.error('Fixtures error:', err.message);
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, box('FIXTURES', 'Fixtures are unreachable right now.\nTry again in a bit.'));
        }
    }
};