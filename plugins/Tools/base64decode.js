import { generateWAMessageFromContent, proto } from '@whiskeysockets/baileys';
import { sendInteractive } from '../../lib/sendInteractive.js';

const FOOT = `【━━━━━━━━━━━━━━━】
〔❂〕 🤖 ORBIT-DOOM 
〔❂〕 👑 Timothy45 
〔❂〕 📞 wa.me/260767063077
【━━━━━━━━━━━━━━━】
> © ORBIT-DOOM `;

const box = (title, body) => `【━━━━━━━━━━━━━━━】
〔❂〕 「 ${title} 」
〔❂〕
〔❂〕 ${body.replace(/\n/g, '\n〔❂〕 ')}
${FOOT}`;

export default {
    name: 'base64decode',
    aliases: ['unbase64', 'debase64', 'frombase64', 'decode64', 'b64decode'],
    description: 'Decodes Base64 text back to plain text. Reply to a message or provide base64 after the command.',
    run: async (context) => {
        const { client, m, text } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

        let input = (text || '').trim();
        if (!input && m.quoted) {
            input = (
                m.quoted.text || m.quoted.body ||
                m.quoted.message?.conversation ||
                m.quoted.message?.extendedTextMessage?.text || ''
            ).trim();
        }

        if (!input) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } });
            return sendInteractive(client, m, box('BASE64 DECODE', 'You gave me nothing. Classic.\nUsage: .unbase64 SGVsbG8gV29ybGQ=\n.debase64 [reply to base64]'));
        }

        let decoded = '';
        try {
            const buf = Buffer.from(input.replace(/\s/g, ''), 'base64');
            decoded = buf.toString('utf8');
            if (!decoded || !decoded.trim()) throw new Error('empty result');
        } catch {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } });
            return sendInteractive(client, m, box('BASE64 DECODE', "That's not valid Base64.\nLearn what Base64 is first."));
        }

        await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });

        const resultText = box('BASE64 DECODE', `📥 Input (Base64):\n${input.slice(0, 60)}${input.length > 60 ? '...' : ''}\n\n📤 Decoded:\n${decoded}`);

        try {
            const msg = await generateWAMessageFromContent(m.chat, proto.Message.fromObject({
                interactiveMessage: {
                    body: { text: resultText },
                    footer: { text: '' },
                    nativeFlowMessage: {
                        buttons: [{
                            name: 'cta_copy',
                            buttonParamsJson: JSON.stringify({ display_text: '📋 Copy Decoded', copy_code: decoded })
                        }],
                        messageParamsJson: ''
                    }
                }
            }), { userJid: client.user.id });
            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });
            await client.relayMessage(m.chat, msg.message, { messageId: msg.key.id });
        } catch {
            await sendInteractive(client, m, resultText);
        }
    }
};