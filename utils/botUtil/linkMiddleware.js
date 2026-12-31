export default async (context, next) => {
    const { m, isBotAdmin } = context;

    if (!m.isGroup) {
        return m.reply(`╭─❏ 「 Gʀᴏᴜᴘ Oɴʟʏ」
〔❂〕 This command only works in groups.\n【━━━━━━━━━━━━━━━】\n> ©powered by Fredi_Ezra`);
    }

    if (!isBotAdmin) {
        return m.reply(`╭─❏ 「 Aᴅᴍɪɴ Rᴇϙᴜɪʀᴇᴅ」
〔❂〕 I need admin rights to get the group link!\n〔❂〕 Make me admin or watch me do nothing.\n【━━━━━━━━━━━━━━━】\n> ©powered by Fredi_Ezra`);
    }

    await next();
};