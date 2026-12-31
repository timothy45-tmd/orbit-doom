import { generateWAMessageFromContent, proto, startPairing, isPairingActive } from '@whiskeysockets/baileys';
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

function cleanNumber(input) {
    let num = input.replace(/[\s\-\(\)\+\.]/g, '');
    num = num.replace(/[^0-9]/g, '');
    if (num.startsWith('00')) {
        num = num.slice(2);
    }
    return num;
}

export default {
    name: 'pair',
    aliases: ['getcode', 'paircode', 'pairingcode', 'connect'],
    description: 'Generates a pairing code for WhatsApp multi-device linking',
    run: async (context) => {
        const { client, m, text, prefix } = context;
        await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

        try {
            if (!text) {
                return await sendInteractive(client, m, box('PAIRING', `Give me a number to pair with.\n\nUsage: *${prefix}pair <number>*\nExample: *${prefix}pair 255726593977*\nExample: *${prefix}pair +1 234 567 8901*\n\nSpaces, dashes, plus signs...\nI'll clean that mess up for you.`));
            }

            const number = cleanNumber(text);

            if (number.length < 6 || number.length > 15) {
                return await sendInteractive(client, m, box('INVALID NUMBER', `That number is garbage.\nCleaned: ${number}\nNeed 6-15 digits with country code.\nTry again with a real number.`));
            }

            if (isPairingActive(number)) {
                return await sendInteractive(client, m, box('PAIRING', `A pairing for ${number}\nis already running.\nWait for it to finish first.`));
            }

            await sendInteractive(client, m, box('PAIRING', `Generating code for: ${number}\nHold on, this takes a sec...\nPlease don't spam the command.`));

            await startPairing(number, {
                newsletterJid: '120363432742518517@newsletter',
                onCode: async (code) => {
                    const formattedCode = code.match(/.{1,4}/g)?.join('-') || code;
                    try {
                        const ctaMsg = generateWAMessageFromContent(m.chat, {
                            interactiveMessage: {
                                body: {
                                    text: box('PAIRING CODE', `Number: ${number}\nCode: *${formattedCode}*\n\nCopy the code and paste it\nin your WhatsApp linked\ndevices section.\n\nThe code expires quickly so\nmove your slow ass.`)
                                },
                                footer: {
                                    text: 'BW-MD Pairing System'
                                },
                                nativeFlowMessage: {
                                    messageVersion: 1,
                                    buttons: [
                                        {
                                            name: 'cta_copy',
                                            buttonParamsJson: JSON.stringify({
                                                display_text: 'Copy Pairing Code',
                                                copy_code: formattedCode
                                            })
                                        }
                                    ]
                                }
                            }
                        }, { userJid: client.user?.id });

                        await client.sendMessage(m.chat, { react: { text: '✅', key: m.reactKey } });
                        await client.relayMessage(m.chat, ctaMsg.message, { messageId: ctaMsg.key.id });
                    } catch (btnErr) {
                        console.error('[pair] code button failed:', btnErr?.message || btnErr);
                        await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
                        await sendInteractive(client, m, box('PAIRING CODE', `Number: ${number}\nCode: *${formattedCode}*\n\nCopy the code above and paste\nit in your WhatsApp linked\ndevices section. Hurry up,\nit expires quick.`));
                    }
                },
                onConnected: async ({ sessionId, userJid }) => {
                    let quotedMsg = null;
                    try {
                        const sessionMsg = generateWAMessageFromContent(userJid, proto.Message.fromObject({
                            interactiveMessage: {
                                body: { text: sessionId },
                                footer: { text: '' },
                                nativeFlowMessage: {
                                    messageVersion: 1,
                                    buttons: [{
                                        name: 'cta_copy',
                                        buttonParamsJson: JSON.stringify({ display_text: 'Copy Session id', copy_code: sessionId })
                                    }],
                                    messageParamsJson: ''
                                }
                            }
                        }), { userJid: client.user.id });

                        await client.relayMessage(userJid, sessionMsg.message, { messageId: sessionMsg.key.id });
                        quotedMsg = sessionMsg;
                    } catch (sendError) {
                        try { quotedMsg = await client.sendMessage(userJid, { text: sessionId }); } catch {}
                    }

                    try {
                        await client.sendMessage(userJid, {
                            text: box('SESSION CONNECTED', `The long code above is your\nSession ID. Copy and store it\nsafely, you'll need it to\ndeploy your BW-MD bot!\nThis ID does not expire.\n\nRepo: github.com/darkheart255/Bw-Md\nWebsite: https://bw.vercel.app`)
                        }, quotedMsg ? { quoted: quotedMsg } : {});
                    } catch {}

                    await sendInteractive(client, m, box('PAIRING', `${number} paired successfully ✅️\nSession ID sent to that\nnumber's DM.`));
                },
                onError: async (error) => {
                    console.error("Error in pair command:", error);
                    await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
                    await sendInteractive(client, m, box('PAIRING FAILED', `Couldn't generate the code.\n${error.message || 'Unknown error'}\n\nMake sure the number is valid\nand actually on WhatsApp.\nThen try again, if you can\nmanage that.`));
                }
            });

        } catch (error) {
            console.error("Error in pair command:", error);
            await client.sendMessage(m.chat, { react: { text: '❌', key: m.reactKey } }).catch(() => {});
            await sendInteractive(client, m, box('PAIRING FAILED', `Couldn't generate the code.\n${error.message || 'Unknown error'}\n\nMake sure the number is valid\nand actually on WhatsApp.\nThen try again, if you can\nmanage that.`));
        }
    }
};