import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import { sendInteractive } from '../../lib/sendInteractive.js';
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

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

const normalizeNumber = (jid) => {
    if (!jid) return '';
    return jid.split('@')[0].split(':')[0].replace(/\D/g, '') + '@s.whatsapp.net';
};

const DEVELOPER = normalizeNumber('255726593977');
const FEATURES_DIR = path.join(__dirname, '..', '..', 'features');

export default async (context) => {
    const { client, m, text, prefix } = context;
    await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

    if (normalizeNumber(m.sender) !== DEVELOPER) {
        return await sendInteractive(client, m, box('ACCESS DENIED', 'This command is restricted to the bot owner.'));
    }

    if (!text) {
        let files = [];
        try { const entries = await fs.readdir(FEATURES_DIR); files = entries.filter(f => f.endsWith('.js')); } catch {}
        const fileList = files.map(f => `• ${f.replace('.js', '')}`).join('\n');
        return await sendInteractive(client, m, box('GETFUNC', `Usage: ${prefix}getfunc <name>\n\nAvailable features:\n${fileList || '(none found)'}`));
    }

    const funcName = text.trim().endsWith('.js') ? text.trim().slice(0, -3) : text.trim();
    const filePath = path.join(FEATURES_DIR, `${funcName}.js`);

    try {
        const data = await fs.readFile(filePath, 'utf8');
        const fileBuffer = Buffer.from(data, 'utf8');

        await sendInteractive(client, m, box('FEATURE FILE', `File: ${funcName}.js\nSize: ${data.length} chars\n\n\`\`\`javascript\n${data}\n\`\`\``));

        await client.sendMessage(m.chat, {
            document: fileBuffer,
            fileName: `${funcName}.js`,
            mimetype: 'application/javascript',
            caption: box('GETFUNC', `📄 ${funcName}.js\nFolder: features/\nSize: ${data.length} chars`)
        });

    } catch (err) {
        if (err.code === 'ENOENT') {
            let files = [];
            try { const entries = await fs.readdir(FEATURES_DIR); files = entries.filter(f => f.endsWith('.js')); } catch {}
            const fileList = files.map(f => `• ${f.replace('.js', '')}`).join('\n');
            return await sendInteractive(client, m, box('NOT FOUND', `"${funcName}" not found in features/.\n\nAvailable:\n${fileList || '(none found)'}`));
        }
        return await sendInteractive(client, m, box('ERROR', `Error reading file: ${err.message}`));
    }
};