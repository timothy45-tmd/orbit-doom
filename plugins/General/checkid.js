import { generateWAMessageFromContent } from '@whiskeysockets/baileys';
import { sendInteractive } from '../../lib/sendInteractive.js';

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
    name: 'checkid',
    aliases: ['getid', 'id', 'idch', 'getjid', 'jid', 'groupjid', 'gcid', 'gjid'],
    description: 'Get JID from group or channel invite link',
    run: async (context) => {
        const { client, m, prefix } = context;

        try {
            const text = m.body.trim();
            const linkMatch = text.match(/https?:\/\/(chat\.whatsapp\.com|whatsapp\.com\/channel)\/[^\s]+/i);
            const link = linkMatch ? linkMatch[0] : null;

            if (!link) {
                if (m.chat.endsWith('@g.us')) {
                    await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });
                    const groupId = m.chat;
                    await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });
                    const bodyText = box('GROUP JID', `*Group ID:* \`${groupId}\``);
                    try {
                        const msg = generateWAMessageFromContent(
                            m.chat,
                            {
                                interactiveMessage: {
                                    body: { text: bodyText },
                                    footer: { text: `` },
                                    nativeFlowMessage: {
                                        messageVersion: 1,
                                        buttons: [
                                            {
                                                name: `cta_copy`,
                                                buttonParamsJson: JSON.stringify({
                                                    display_text: "Copy Group ID",
                                                    copy_code: groupId
                                                })
                                            }
                                        ]
                                    }
                                }
                            },
                            { userJid: client.user?.id }
                        );
                        await client.relayMessage(m.chat, msg.message, { messageId: msg.key.id });
                    } catch {
                        await sendInteractive(client, m, bodyText + `\n\nCopy this ID: \`${groupId}\``);
                    }
                    return;
                }
                await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
                return sendInteractive(client, m, box('ERROR', `Where's the link?\nExample: ${prefix}checkid https://chat.whatsapp.com/xxxxx`));
            }

            await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

            let url;
            try {
                url = new URL(link);
            } catch {
                await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } });
                return sendInteractive(client, m, box('ERROR', "That's not a valid URL."));
            }

            let id = '';
            let type = '';

            if (url.hostname === 'chat.whatsapp.com') {
                const code = url.pathname.replace(/^\/+/, '');
                const res = await client.groupGetInviteInfo(code);
                id = res.id;
                type = 'Group';
            } else if (url.hostname === 'whatsapp.com' && url.pathname.startsWith('/channel/')) {
                const code = url.pathname.split('/channel/')[1]?.split('/')[0];
                const res = await client.newsletterMetadata('invite', code, 'GUEST');
                id = res.id;
                type = 'Channel';
            } else {
                await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } });
                return sendInteractive(client, m, box('ERROR', "That's not a WhatsApp group or channel link."));
            }

            await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });

            const bodyText = box(`${type.toUpperCase()} JID`, `*Link:* ${link}\n*${type} ID:* \`${id}\``);
            try {
                const msg = generateWAMessageFromContent(
                    m.chat,
                    {
                        interactiveMessage: {
                            body: { text: bodyText },
                            footer: { text: `` },
                            nativeFlowMessage: {
                                messageVersion: 1,
                                buttons: [
                                    {
                                        name: `cta_copy`,
                                        buttonParamsJson: JSON.stringify({
                                            display_text: "Copy " + type + " ID",
                                            copy_code: id
                                        })
                                    }
                                ]
                            }
                        }
                    },
                    { userJid: client.user?.id }
                );
                await client.relayMessage(m.chat, msg.message, { messageId: msg.key.id });
            } catch {
                await sendInteractive(client, m, bodyText + `\n\nCopy this ID: \`${id}\``);
            }

        } catch (error) {
            console.error(`CheckID error:`, error);
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } });
            await sendInteractive(client, m, box('CRASHED', `Error: ${error.message}`));
        }
    }
};