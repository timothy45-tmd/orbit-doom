import { sendInteractive } from '../../lib/sendInteractive.js';
import { resolveLeague, leagueHelp, getScoreboard, getFixtures, formatMatch } from '../../lib/sportsApi.js';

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
    name: 'livescore',
    aliases: ['scores', 'score', 'live'],
    description: 'Live scores and today\'s matches for a league',
    run: async (context) => {
        const { client, m, text } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });
        try {
            const league = resolveLeague((text || '').trim());
            if (!league) {
                await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
                return sendInteractive(client, m, box('LIVE SCORE', `Unknown league. Try one of these:\n${leagueHelp()}\nExample: .livescore epl`));
            }

            const matches = await getScoreboard(league);
            if (!matches.length) {
                const next = await getFixtures(league);
                await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
                let body = `No ${league.name} matches today.\n`;
                if (next.length) {
                    body += `Next up:\n`;
                    next.slice(0, 5).forEach(mt => { body += `${formatMatch(mt)}\n`; });
                }
                return sendInteractive(client, m, box('LIVE SCORE', body));
            }

            const order = { in: 0, pre: 1, post: 2 };
            matches.sort((a, b) => (order[a.state] ?? 1) - (order[b.state] ?? 1));
            let body = `${league.name}\n\n`;
            matches.slice(0, 15).forEach(mt => { body += `${formatMatch(mt)}\n`; });
            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, box('LIVE SCORE', body));
        } catch (err) {
            console.error('LiveScore error:', err.message);
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, box('LIVE SCORE', 'Scores are unreachable right now.\nTry again in a bit.'));
        }
    }
};