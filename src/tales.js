// The books of Story corner. Ours, written with MOE characters only: P1 books with P1 ones (tales.test.js checks).
// "/" starts a new line. In asks the first choice is the right one.
export const TALES = [
  { id: "cat", level: "P1", zh: "小 xiǎo|猫 māo|的 de|家 jiā", en: "Little Cat's Home", pages: [
    { zh: "今 jīn|天 tiān|下 xià|大 dà|雨 yǔ|，|我 wǒ|和 hé|小 xiǎo|猫 māo|在 zài|家 jiā|。",
      en: "It is raining hard today. Little Cat and I are at home." },
    { zh: "门 mén|口 kǒu|有 yǒu|一 yì|把 bǎ|伞 sǎn|，|小 xiǎo|猫 māo|坐 zuò|在 zài|伞 sǎn|下 xià|。",
      en: "There is an umbrella at the door. Little Cat sits under it." },
    { zh: "我 wǒ|问 wèn|：|“|你 nǐ|在 zài|做 zuò|什 shén|么 me|？|”|/|小 xiǎo|猫 māo|说 shuō|：|“|这 zhè|是 shì|我 wǒ|的 de|家 jiā|！|”",
      en: "I ask, “What are you doing?” Little Cat says, “This is my home!”" },
    { zh: "太 tài|阳 yáng|出 chū|来 lái|了 le|，|小 xiǎo|猫 māo|还 hái|不 bù|出 chū|来 lái|。|/|我 wǒ|也 yě|坐 zuò|到 dào|伞 sǎn|下 xià|，|我 wǒ|们 men|都 dōu|笑 xiào|了 le|！",
      en: "The sun comes out, but Little Cat still won't come out. I sit under the umbrella too, and we both laugh!" },
  ], asks: [
    { zh: "小 xiǎo|猫 māo|坐 zuò|在 zài|什 shén|么 me|下 xià|面 miàn|？", choices: ["伞 sǎn","床 chuáng","车 chē|子 zi"] },
    { zh: "小 xiǎo|猫 māo|说 shuō|了 le|什 shén|么 me|？", choices: ["“|这 zhè|是 shì|我 wǒ|的 de|家 jiā|！|”","“|我 wǒ|要 yào|吃 chī|鱼 yú|！|”","“|下 xià|雨 yǔ|了 le|！|”"] },
  ] },
  { id: "fish", level: "P1", zh: "会 huì|飞 fēi|的 de|鱼 yú", en: "The Flying Fish", pages: [
    { zh: "河 hé|里 lǐ|有 yǒu|一 yì|条 tiáo|小 xiǎo|鱼 yú|。|/|它 tā|看 kàn|见 jiàn|小 xiǎo|鸟 niǎo|在 zài|天 tiān|上 shàng|飞 fēi|。",
      en: "There is a little fish in the river. It sees a little bird flying in the sky." },
    { zh: "小 xiǎo|鱼 yú|说 shuō|：|“|我 wǒ|也 yě|要 yào|飞 fēi|！|”|/|小 xiǎo|鸟 niǎo|说 shuō|：|“|鱼 yú|不 bú|会 huì|飞 fēi|！|”",
      en: "Little Fish says, “I want to fly too!” Little Bird says, “Fish can't fly!”" },
    { zh: "小 xiǎo|鱼 yú|用 yòng|力 lì|动 dòng|了 le|动 dòng|尾 wěi|巴 ba|，|一 yí|下 xià|子 zi|飞 fēi|出 chū|了 le|水 shuǐ|面 miàn|！",
      en: "Little Fish flicks its tail hard, and all at once flies out of the water!" },
    { zh: "小 xiǎo|鸟 niǎo|高 gāo|兴 xìng|地 de|叫 jiào|：|“|你 nǐ|会 huì|飞 fēi|！|你 nǐ|会 huì|飞 fēi|！|”|/|小 xiǎo|鱼 yú|笑 xiào|了 le|：|“|对 duì|，|我 wǒ|是 shì|会 huì|飞 fēi|的 de|鱼 yú|！|”",
      en: "Little Bird calls out happily, “You can fly! You can fly!” Little Fish laughs, “Yes, I am a flying fish!”" },
  ], asks: [
    { zh: "小 xiǎo|鱼 yú|看 kàn|见 jiàn|了 le|什 shén|么 me|？", choices: ["小 xiǎo|鸟 niǎo","小 xiǎo|狗 gǒu","小 xiǎo|兔 tù"] },
    { zh: "小 xiǎo|鱼 yú|动 dòng|了 le|动 dòng|什 shén|么 me|？", choices: ["尾 wěi|巴 ba","眼 yǎn|睛 jing","头 tóu"] },
  ] },
  { id: "bun", level: "P1", zh: "谁 shéi|吃 chī|了 le|包 bāo|子 zi|？", en: "Who Ate the Bun?", pages: [
    { zh: "桌 zhuō|上 shàng|有 yǒu|三 sān|个 gè|包 bāo|子 zi|。|/|妈 mā|妈 ma|说 shuō|：|“|爸 bà|爸 ba|回 huí|来 lái|了 le|再 zài|吃 chī|。|”",
      en: "There are three buns on the table. Mum says, “We'll eat when Dad comes home.”" },
    { zh: "我 wǒ|去 qù|洗 xǐ|手 shǒu|，|回 huí|来 lái|一 yí|看 kàn|，|少 shǎo|了 le|一 yí|个 gè|包 bāo|子 zi|！",
      en: "I go to wash my hands. When I come back and look, one bun is missing!" },
    { zh: "我 wǒ|问 wèn|小 xiǎo|狗 gǒu|：|“|是 shì|你 nǐ|吃 chī|的 de|吗 ma|？|”|/|小 xiǎo|狗 gǒu|的 de|脸 liǎn|很 hěn|干 gān|净 jìng|，|不 bú|是 shì|它 tā|。",
      en: "I ask Little Dog, “Did you eat it?” Its face is clean, so it wasn't Little Dog." },
    { zh: "门 mén|后 hòu|有 yǒu|人 rén|在 zài|笑 xiào|，|是 shì|爸 bà|爸 ba|！|/|他 tā|说 shuō|：|“|我 wǒ|回 huí|来 lái|了 le|！|包 bāo|子 zi|很 hěn|香 xiāng|！|”",
      en: "Someone is laughing behind the door. It's Dad! He says, “I'm home! The bun smells so good!”" },
  ], asks: [
    { zh: "桌 zhuō|上 shàng|有 yǒu|几 jǐ|个 gè|包 bāo|子 zi|？", choices: ["三 sān|个 gè","一 yí|个 gè","六 liù|个 gè"] },
    { zh: "谁 shéi|吃 chī|了 le|包 bāo|子 zi|？", choices: ["爸 bà|爸 ba","小 xiǎo|狗 gǒu","妈 mā|妈 ma"] },
  ] },
  { id: "tiger", level: "P1", zh: "老 lǎo|虎 hǔ|学 xué|写 xiě|字 zì", en: "Tiger Learns to Write", pages: [
    { zh: "老 lǎo|虎 hǔ|大 dà|王 wáng|不 bú|会 huì|写 xiě|字 zì|。|/|它 tā|说 shuō|：|“|请 qǐng|你 nǐ|做 zuò|我 wǒ|的 de|老 lǎo|师 shī|！|”",
      en: "The tiger king can't write. He says, “Please be my teacher!”" },
    { zh: "我 wǒ|先 xiān|写 xiě|了 le|一 yí|个 gè|“|大 dà|”|字 zì|。|/|老 lǎo|虎 hǔ|看 kàn|了 le|又 yòu|看 kàn|，|也 yě|写 xiě|了 le|一 yí|个 gè|。",
      en: "First I write the character 大. Tiger looks and looks, and writes one too." },
    { zh: "我 wǒ|笑 xiào|了 le|：|“|你 nǐ|多 duō|写 xiě|了 le|一 yì|点 diǎn|，|这 zhè|是 shì|‘|太 tài|’|字 zì|！|”",
      en: "I laugh, “You wrote one dot too many. This is 太!”" },
    { zh: "老 lǎo|虎 hǔ|说 shuō|：|“|我 wǒ|不 bú|是 shì|太 tài|王 wáng|，|我 wǒ|是 shì|大 dà|王 wáng|！|”|/|我 wǒ|们 men|都 dōu|笑 xiào|了 le|。",
      en: "Tiger says, “I'm not the ‘Too King’, I'm the Great King!” We both laugh." },
  ], asks: [
    { zh: "老 lǎo|虎 hǔ|请 qǐng|我 wǒ|做 zuò|什 shén|么 me|？", choices: ["老 lǎo|师 shī","同 tóng|学 xué","朋 péng|友 yǒu"] },
    { zh: "老 lǎo|虎 hǔ|写 xiě|了 le|什 shén|么 me|字 zì|？", choices: ["太 tài","大 dà","天 tiān"] },
  ] },
  { id: "sea", level: "P2", zh: "去 qù|海 hǎi|边 biān", en: "To the Seaside", pages: [
    { zh: "星 xīng|期 qī|天 tiān|，|爸 bà|爸 ba|带 dài|我 wǒ|们 men|去 qù|海 hǎi|边 biān|。|/|天 tiān|气 qì|真 zhēn|好 hǎo|，|海 hǎi|水 shuǐ|又 yòu|蓝 lán|又 yòu|清 qīng|。",
      en: "On Sunday, Dad takes us to the seaside. The weather is lovely, and the sea is blue and clear." },
    { zh: "我 wǒ|和 hé|妹 mèi|妹 mei|在 zài|沙 shā|子 zi|上 shàng|捡 jiǎn|贝 bèi|壳 ké|。|/|我 wǒ|们 men|捡 jiǎn|到 dào|了 le|一 yí|个 gè|又 yòu|大 dà|又 yòu|圆 yuán|的 de|贝 bèi|壳 ké|。",
      en: "My little sister and I pick up shells on the sand. We find a big, round one." },
    { zh: "妹 mèi|妹 mei|说 shuō|：|“|快 kuài|看 kàn|，|贝 bèi|壳 ké|会 huì|走 zǒu|路 lù|！|”|/|原 yuán|来 lái|，|贝 bèi|壳 ké|是 shì|一 yì|只 zhī|小 xiǎo|动 dòng|物 wù|的 de|家 jiā|。",
      en: "My sister says, “Look, the shell can walk!” It turns out the shell is a little animal's home." },
    { zh: "我 wǒ|们 men|把 bǎ|它 tā|放 fàng|回 huí|水 shuǐ|里 lǐ|。|/|我 wǒ|说 shuō|：|“|再 zài|见 jiàn|！|下 xià|次 cì|我 wǒ|们 men|再 zài|来 lái|看 kàn|你 nǐ|！|”",
      en: "We put it back in the water. I say, “Goodbye! We'll come and see you again next time!”" },
  ], asks: [
    { zh: "我 wǒ|们 men|捡 jiǎn|到 dào|了 le|什 shén|么 me|？", choices: ["贝 bèi|壳 ké","石 shí|头 tou","雨 yǔ|伞 sǎn"] },
    { zh: "贝 bèi|壳 ké|是 shì|谁 shéi|的 de|家 jiā|？", choices: ["小 xiǎo|动 dòng|物 wù","小 xiǎo|鸟 niǎo","妹 mèi|妹 mei"] },
  ] },
  { id: "rainbow", level: "P2", zh: "彩 cǎi|虹 hóng|桥 qiáo", en: "The Rainbow Bridge", pages: [
    { zh: "雨 yǔ|停 tíng|了 le|，|天 tiān|上 shàng|出 chū|现 xiàn|了 le|一 yí|道 dào|彩 cǎi|虹 hóng|，|像 xiàng|一 yí|座 zuò|桥 qiáo|。",
      en: "The rain stops. A rainbow appears in the sky, like a bridge." },
    { zh: "蚂 mǎ|蚁 yǐ|问 wèn|：|“|我 wǒ|们 men|可 kě|以 yǐ|从 cóng|桥 qiáo|上 shàng|走 zǒu|过 guò|去 qù|吗 ma|？|”|/|蜜 mì|蜂 fēng|说 shuō|：|“|我 wǒ|先 xiān|飞 fēi|过 guò|去 qù|看 kàn|看 kan|！|”",
      en: "Ant asks, “Can we walk across the bridge?” Bee says, “I'll fly over first and see!”" },
    { zh: "蜜 mì|蜂 fēng|飞 fēi|了 le|很 hěn|久 jiǔ|，|可 kě|是 shì|彩 cǎi|虹 hóng|还 hái|是 shì|那 nà|么 me|远 yuǎn|。",
      en: "Bee flies for a long time, but the rainbow is still so far away." },
    { zh: "太 tài|阳 yáng|笑 xiào|着 zhe|说 shuō|：|“|彩 cǎi|虹 hóng|不 bú|是 shì|桥 qiáo|，|它 tā|是 shì|雨 yǔ|和 hé|我 wǒ|一 yì|起 qǐ|画 huà|的 de|画 huà|。|”|/|大 dà|家 jiā|都 dōu|说 shuō|：|“|画 huà|得 de|真 zhēn|美 měi|！|”",
      en: "The sun smiles and says, “The rainbow isn't a bridge. It is a picture the rain and I painted together.” Everyone says, “It's beautifully painted!”" },
  ], asks: [
    { zh: "彩 cǎi|虹 hóng|像 xiàng|什 shén|么 me|？", choices: ["桥 qiáo","船 chuán","球 qiú"] },
    { zh: "彩 cǎi|虹 hóng|是 shì|谁 shéi|画 huà|的 de|？", choices: ["雨 yǔ|和 hé|太 tài|阳 yáng","蚂 mǎ|蚁 yǐ|和 hé|蜜 mì|蜂 fēng","小 xiǎo|鸟 niǎo|和 hé|小 xiǎo|鱼 yú"] },
  ] },
];
