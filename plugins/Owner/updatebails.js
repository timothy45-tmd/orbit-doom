import ownerMiddleware from '../../utils/botUtil/Ownermiddleware.js';
import { sendInteractive } from '../../lib/sendInteractive.js';
import { exec } from 'child_process';
import { promisify } from 'util';
import fs from 'fs';
import path from 'path';

const execAsync = promisify(exec);

const FOOT = `【━━━━━━━━━━━━━━━】
〔❂〕 🤖 ORBIT-DOOM 
〔❂〕 👑 Timothy45 
〔❂〕 📞 wa.me/260767063077
〔❂〕 🌐 bw.vercel.app
【━━━━━━━━━━━━━━━】
> © ORBIT-DOOM`;

const fmt = (msg) => `【━━━━━━━━━━━━━━━】
〔❂〕 「 UPDATEBAILS 」
〔❂〕
〔❂〕 ${msg.replace(/\n/g, '\n〔❂〕 ')}
${FOOT}`;

const BAILEYS_SPEC = '@whiskeysockets/baileys';

function readBaileysVersion(root) {
    try {
        const pkg = JSON.parse(fs.readFileSync(path.join(root, 'node_modules', '@whiskeysockets', 'baileys', 'package.json'), 'utf8'));
        return pkg.version || 'unknown';
    } catch {
        return 'not installed';
    }
}

export default {
    name: 'updatebails',
    aliases: ['ub', 'updatebaileys', 'reinstall', 'npmi'],
    description: 'Update only Baileys, without wiping node_modules or reinstalling everything (owner/dev only)',
    run: async (context) => {
        await ownerMiddleware(context, async () => {
            const { client, m } = context;
            await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } }).catch(() => {});

            const root = process.cwd();
            const before = readBaileysVersion(root);

            try {
                await sendInteractive(client, m, fmt(
`Updating Baileys only...
Installed now: ${before}
node_modules is left in place — nothing is wiped.
This is much lighter than a full reinstall.`
                ));

                const { stdout, stderr } = await execAsync(`npm install --no-audit --no-fund ${BAILEYS_SPEC}`, {
                    cwd: root,
                    timeout: 10 * 60 * 1000,
                    maxBuffer: 20 * 1024 * 1024,
                    env: { ...process.env, NODE_ENV: process.env.NODE_ENV || 'production' }
                });

                const after = readBaileysVersion(root);
                const out = String(stdout || '').trim().split('\n').slice(-8).join('\n') || 'done';
                const errTail = String(stderr || '').trim().split('\n').slice(-4).join('\n');

                await sendInteractive(client, m, fmt(
`Baileys updated ✅
${before} → ${after}

${out}
${errTail ? '\nnotes:\n' + errTail + '\n' : ''}
Restart the bot from the panel so the new Baileys loads.
The version number may stay the same if the branch did not bump it — the install still pulls the latest code.`
                ));
                await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } }).catch(() => {});
            } catch (e) {
                const msg = e?.stderr || e?.message || String(e);
                const short = String(msg).trim().split('\n').slice(-12).join('\n');
                await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
                await sendInteractive(client, m, fmt(
`Update failed ❌

${short}

Nothing was deleted — the bot is still running on Baileys ${before}.
Safe to try again, or restart from the panel instead.`
                ));
            }
        });
    }
};