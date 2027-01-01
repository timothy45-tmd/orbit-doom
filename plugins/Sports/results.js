import { sendInteractive } from '../../lib/sendInteractive.js';
import { resolveLeague, leagueHelp, getResults, formatMatch } from '../../lib/sportsApi.js';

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
    name: 'results',
    aliases: ['result', 'lastresults'],
    description: 'Recent results for a league',
    run: async (context) => {
        const { client, m, text } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });
        try {
            const league = resolveLeague((text || '').trim());
            if (!league) {
                await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
                return sendInteractive(client, m, box('RESULTS', `Unknown league. Try one of these:\n${leagueHelp()}\nExample: .results laliga`));
            }

            const matches = await getResults(league);
            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
            if (!matches.length) {
                return sendInteractive(client, m, box('RESULTS', `No recent ${league.name} results found.`));
            }

            let body = `${league.name}\n\n`;
            matches.slice(0, 12).forEach(mt => { body += `${formatMatch(mt)}\n`; });
            return sendInteractive(client, m, box('RESULTS', body));
        } catch (err) {
            console.error('Results error:', err.message);
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            return sendInteractive(client, m, box('RESULTS', 'Results are unreachable right now.\nTry again in a bit.'));
        }
    }
};