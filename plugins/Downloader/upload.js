import { generateWAMessageFromContent, proto } from '@whiskeysockets/baileys';
import { sendInteractive } from '../../lib/sendInteractive.js';
import { uploadToUrl } from '../../lib/toUrl.js';

const FOOT = `【━━━━━━━━━━━━━━━】
〔❂〕 🤖 BW-MD
〔❂〕 👑 frediezra
〔❂〕 📞 wa.me/255726593977
〔❂〕 🌐 bw.vercel.app
【━━━━━━━━━━━━━━━】
> ©𝐁𝐖-𝐌𝐃 • 𝐁𝐞𝐬𝐭 𝐖𝐨𝐫𝐥𝐝`;

const fmt = (msg) => `【━━━━━━━━━━━━━━━】
〔❂〕 「 ${msg.replace(/\n/g, '\n〔❂〕 ')} 」
${FOOT}`;

export default {
    name: 'upload',
    aliases: ['upl', 'url', 'tourl', 'fileupload'],
    description: 'Upload media and get a URL',
    run: async (context) => {
        const { client, m } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

        try {
            const q = m.quoted ? m.quoted : m;
            const mime = (q.msg || q).mimetype || '';

            if (!mime) {
                await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
                return sendInteractive(client, m, fmt('Quote or send a media file to upload.'));
            }

            const mediaBuffer = await q.download();

            if (mediaBuffer.length > 256 * 1024 * 1024) {
                await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
                return sendInteractive(client, m, fmt('File too large! Max 256MB.'));
            }

            await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

            const ext = mime.split('/')[1] || 'bin';
            const link = await uploadToUrl(mediaBuffer, ext);
            const fileSizeMB = (mediaBuffer.length / (1024 * 1024)).toFixed(2);

            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });

            const resultText = fmt(`🔗 *Link:* ${link}\n📁 *Size:* ${fileSizeMB} MB`);

            try {
                const msg = await generateWAMessageFromContent(m.chat, proto.Message.fromObject({
                    interactiveMessage: {
                        body: { text: resultText },
                        footer: { text: '' },
                        nativeFlowMessage: {
                            messageVersion: 1,
                            buttons: [{
                                name: 'cta_copy',
                                buttonParamsJson: JSON.stringify({ display_text: 'Copy Link', copy_code: link })
                            }],
                            messageParamsJson: ''
                        }
                    }
                }), { userJid: client.user?.id });
                await client.relayMessage(m.chat, msg.message, { messageId: msg.key.id });
            } catch {
                await sendInteractive(client, m, resultText);
            }

        } catch (err) {
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            sendInteractive(client, m, fmt('Upload failed, try again.'));
        }
    }
};