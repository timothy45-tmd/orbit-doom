import { readdirSync, statSync, unlinkSync, existsSync } from 'fs';
import { join } from 'path';
import ownerMiddleware from '../../utils/botUtil/Ownermiddleware.js';
import { sendInteractive } from '../../lib/sendInteractive.js';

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
    name: 'cleartmp',
    alias: ['clearcache', 'clrtmp'],
    description: 'Delete all temporary files (Owner only)',
    run: async (context) => {
        await ownerMiddleware(context, async () => {
            const { client, m } = context;
            await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

            const tmpDirs = ['./tmp', './temp'].filter(d => existsSync(d));
            if (!tmpDirs.length) {
                await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
                return sendInteractive(client, m, box('CLEARTMP', 'No tmp directories found.'));
            }

            let deleted = 0;
            let skipped = 0;
            for (const dir of tmpDirs) {
                for (const file of readdirSync(dir)) {
                    const fp = join(dir, file);
                    try {
                        if (statSync(fp).isFile()) { unlinkSync(fp); deleted++; }
                        else { skipped++; }
                    } catch { skipped++; }
                }
            }

            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });
            return sendInteractive(client, m, box('TMP CLEANED', `✅ Deleted: ${deleted} file(s)\n⏩ Skipped: ${skipped} item(s)`));
        });
    }
};