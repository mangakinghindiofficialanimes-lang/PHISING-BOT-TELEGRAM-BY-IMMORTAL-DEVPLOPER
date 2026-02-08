const fs = require('fs')

global.owner = "234" //owner number
global.footer = "MR.ASURA" //footer section
global.status = false //"self/public" section of the bot
global.prefa = ['','!','.',',','🐤','🗿']
global.owner = ['62']
global.xprefix = '.'
global.gambar = "https://files.catbox.moe/uj9ngg.png"
global.OWNER_NAME = "@Lordbroken_solos" //
global.DEVELOPER = ["6958885311"] //
global.BOT_NAME = "𝙼𝚁.𝙰𝚂𝚄𝚁𝙰"
global.bankowner = "ℓσя∂ вяσкєи"
global.creatorName = "ℓσя∂ вяσк∂и"
global.ownernumber = '2348080949429'  //creator number
global.location = "Nigeria, Lagos, Island"
global.prefa = ['','!','.','#','&']
global.isPublic = false; // default
//================DO NOT CHANGE OR YOU'LL GET AN ERROR=============\
global.footer = "𝙼𝚁.𝙰𝚂𝚄𝚁𝙰" //footer section
global.link = "https://whatsapp.com/channel/0029Vb6IUY3DjiOXIUBhxl08"
global.telegram1 = "https://t.me/+KworUlDlVwY0ODhk"
global.telegram2 = "https://t.me/+rBgMuof0jodlNTY8"
global.autobio = false//auto update bio
global.botName = "𝙼𝚁.𝙰𝚂𝚄𝚁𝙰 V2"
global.version = "𝙑2"
global.botname = "𝙼𝚁.𝙰𝚂𝚄𝚁𝙰 V2"
global.author = "ℓσя∂ вяσкєи"
global.themeemoji = '😈'
global.wagc = 'https://chat.whatsapp.com/BsBuPzd5FwN1twQCKPLzkF?mode=hqrt3'
global.thumbnail = 'https://files.catbox.moe/jpjcro.jpg'
global.packname = "MR ASURA"
global.author = "\n\n\n\n\nCreate by lord broken\ntelegram : @Lordbroken_solos"
global.creator = "2347049017873@s.whatsapp.net"
global.ownername = 'ℓσя∂ вяσкєи' 
global.onlyowner = `sᴏʀʀʏ ᴏɴʟʏ ᴏᴡɴᴇʀ ᴄᴀɴ ᴜsᴇ, ᴄᴏɴᴛᴀᴄᴛ ℓσя∂ вяσк∂и ᴛᴏ ʙᴇ ᴀɴ ᴏᴡɴᴇʀ`
  // reply 
global.database = `ᴡᴀɴɴᴀ ʙᴇ ɪɴ ᴅᴀᴛᴀʙᴀsᴇ? ᴄᴏɴᴛᴀᴄᴛ ℓσя∂ вяσкєи`
  global.mess = {
wait: "_Wait Asura_",
   success: "𝚂𝚄𝙺𝚂𝙴𝚇 𝙼𝚁.𝙰𝚂𝚄𝚁𝙰",
   on: "𝙼𝚁.𝙰𝚂𝚄𝚁𝙰 𝙸𝚂 𝙾𝙽𝙻𝙸𝙽𝙴", 
   prem: "FOR PREMIUM USERS ONLY ADD YOUR NUMBER TO DATABASE TO ACCESS PREMIUM", 
   off: "𝙼𝚁.𝙰𝚂𝚄𝚁𝙰 𝙸𝚂 𝙾𝙵𝙵𝙻𝙸𝙽𝙴",
   query: {
       text: "Where's the text?",
       link: "Where's the link, bro?",
   },
   error: {
       fitur: "Sorry bro, the feature has error. Please chat with the Bot Developer so it can be fixed immediately.",
   },
   only: {
       group: "Bro, this feature's locked to groups only, can't use it elsewhere, ya hear?",
       private: "Private chats only, fam! This feature's locked to private chat, can't use it in public chats, bro.",
       owner: "Sorry bro, Only my developer is the only one with access to this feature.",
       admin: "Admins only, fam! You're not an admin, so you can't use this feature.",
       badmin: "Bro, bot ain't admin here, that's why you're locked out of this feature, gotta give bot admin rights first",
       premium: "ᴛʜɪs ғᴇᴀᴛᴜʀᴇ ɪs ᴏɴʟʏ ᴀᴄᴄᴇssᴀʙʟᴇ ᴛᴏ ᴘʀᴇᴍɪᴜᴍ ᴜsᴇʀs, ᴅᴍ ℓσя∂ вяσкєи ᴛᴏ ʜᴀᴠᴇ ᴀᴄᴄᴇss",
   }
}

global.hituet = 0
//false=disable and true=enable
global.autoRecording = false //auto recording
global.autoTyping = false //auto typing
global.autorecordtype = false //auto typing + recording
global.autoread = false //auto read messages
global.autobio = false //auto update bio
global.anti92 = false //auto block +92 
global.autoswview = false //auto view status/story

let file = require.resolve(__filename)
require('fs').watchFile(file, () => {
  require('fs').unwatchFile(file)
  console.log('\x1b[0;32m'+__filename+' \x1b[1;32mupdated!\x1b[0m')
  delete require.cache[file]
  require(file)
})
