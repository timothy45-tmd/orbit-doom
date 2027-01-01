import ownerMiddleware from '../../utils/botUtil/Ownermiddleware.js';

const FOOT = `【━━━━━━━━━━━━━━━】
〔❂〕 🤖 ORBIT-DOOM 
〔❂〕 👑 Timothy45 
〔❂〕 📞 wa.me/260767063077
〔❂〕 🌐 bw.vercel.app
【━━━━━━━━━━━━━━━】
> © ORBIT-DOOM`;

const fmt = (msg) => `【━━━━━━━━━━━━━━━】
〔❂〕 「 PRIVACY SETTINGS 」
〔❂〕
〔❂〕 ${msg.replace(/\n/g, '\n〔❂〕 ')}
${FOOT}`;

export default async (context) => {

    await ownerMiddleware(context, async () => {

    const { client, m, pict } = context;
    await client.sendMessage(m.chat, { react: { text: '⌛', key: m.reactKey } });

    const Myself = await client.decodeJid(client.user.id);

    const {
                readreceipts,
                profile,
                status,
                online,
                last,
                groupadd,
                calladd
        } = await client.fetchPrivacySettings(true);

        const fnn = fmt(
            `Name: ${client.user.name}\n` +
            `Online: ${online}\n` +
            `Profile Picture: ${profile}\n` +
            `Last Seen: ${last}\n` +
            `Read Receipt: ${readreceipts}\n` +
            `Group Add: ${groupadd}\n` +
            `Status: ${status}\n` +
            `Call Add: ${calladd}`
        );

    const avatar = await client.profilePictureUrl(Myself, 'image').catch(_ => null);

    await client.sendMessage(m.chat, { image: avatar ? { url: avatar } : pict, caption: fnn });

    });

}