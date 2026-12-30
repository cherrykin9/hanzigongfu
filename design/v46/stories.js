// From stories.txt: what is said, its English and its picture. open = the first line, by what he chose the day before;
// choices = [he picks, English, what happens, English, picture].
export const STORIES = {
 "sea": {
  "zh": "小 xiǎo|鱼 yú|看 kàn|海 hǎi",
  "en": "The fish who wanted to see the sea",
  "days": [
   {
    "open": [],
    "lines": [
     [
      "河 hé|里 lǐ|有 yǒu|一 yì|条 tiáo|小 xiǎo|鱼 yú|。",
      "There was a little fish in the river.",
      "river"
     ],
     [
      "它 tā|很 hěn|想 xiǎng|去 qù|看 kàn|大 dà|海 hǎi|。",
      "It wanted very much to see the sea.",
      "dream"
     ],
     [
      "它 tā|可 kě|以 yǐ|怎 zěn|么 me|去 qù|？",
      "How can it get there?",
      "how"
     ]
    ],
    "choices": [
     [
      "跟 gēn|着 zhe|河 hé|水 shuǐ|走 zǒu|。",
      "Follow the river.",
      "对 duì|！|河 hé|水 shuǐ|会 huì|到 dào|大 dà|海 hǎi|。",
      "Yes! The river goes to the sea.",
      "follow"
     ],
     [
      "坐 zuò|车 chē|去 qù|。",
      "Go by car.",
      "小 xiǎo|鱼 yú|坐 zuò|车 chē|？|真 zhēn|好 hǎo|笑 xiào|！",
      "A fish in a car? How funny!",
      "fishcar"
     ]
    ]
   },
   {
    "open": [
     [
      "小 xiǎo|鱼 yú|跟 gēn|着 zhe|河 hé|水 shuǐ|走 zǒu|。",
      "The little fish followed the river.",
      "swim"
     ],
     [
      "车 chē|上 shang|没 méi|有 yǒu|水 shuǐ|，|小 xiǎo|鱼 yú|跳 tiào|回 huí|河 hé|里 lǐ|。",
      "There was no water in the car, so the little fish jumped back into the river.",
      "swim"
     ]
    ],
    "lines": [
     [
      "它 tā|游 yóu|了 le|一 yì|天 tiān|，|很 hěn|饿 è|。",
      "It swam all day and got very hungry.",
      "hungry"
     ],
     [
      "一 yì|只 zhī|大 dà|鸟 niǎo|来 lái|了 le|，|大 dà|鸟 niǎo|也 yě|很 hěn|饿 è|！",
      "A big bird came. The big bird was hungry too!",
      "birdcomes"
     ],
     [
      "小 xiǎo|鱼 yú|要 yào|怎 zěn|么 me|办 bàn|？",
      "What should the little fish do?",
      "birdcomes"
     ]
    ],
    "choices": [
     [
      "躲 duǒ|在 zài|石 shí|头 tou|下 xià|面 miàn|。",
      "Hide under a stone.",
      "大 dà|鸟 niǎo|没 méi|看 kàn|见 jiàn|它 tā|。",
      "The big bird didn't see it.",
      "hide"
     ],
     [
      "和 hé|大 dà|鸟 niǎo|做 zuò|朋 péng|友 you|。",
      "Make friends with the big bird.",
      "“|你 nǐ|好 hǎo|！|我 wǒ|们 men|一 yì|起 qǐ|去 qù|看 kàn|海 hǎi|吧 ba|！|”",
      "\"Hello! Let's go and see the sea together!\"",
      "friends"
     ]
    ]
   },
   {
    "open": [
     [
      "大 dà|鸟 niǎo|飞 fēi|走 zǒu|了 le|，|小 xiǎo|鱼 yú|又 yòu|出 chū|发 fā|了 le|。",
      "The big bird flew away, and the little fish set off again.",
      "onward"
     ],
     [
      "大 dà|鸟 niǎo|在 zài|天 tiān|上 shàng|飞 fēi|，|小 xiǎo|鱼 yú|在 zài|水 shuǐ|里 lǐ|游 yóu|。",
      "The big bird flew in the sky, and the little fish swam in the water.",
      "onward"
     ]
    ],
    "lines": [
     [
      "河 hé|变 biàn|大 dà|了 le|，|水 shuǐ|也 yě|变 biàn|多 duō|了 le|。",
      "The river got wider, and there was more and more water.",
      "wide"
     ],
     [
      "看 kàn|！|前 qián|面 miàn|就 jiù|是 shì|大 dà|海 hǎi|！",
      "Look! There is the sea!",
      "sea"
     ],
     [
      "小 xiǎo|鱼 yú|说 shuō|：|“|大 dà|海 hǎi|真 zhēn|大 dà|！|我 wǒ|要 yào|回 huí|家 jiā|告 gào|诉 su|妈 mā|妈 ma|！|”",
      "The little fish said, \"The sea is so big! I must go home and tell Mum!\"",
      "tell"
     ]
    ],
    "choices": []
   }
  ]
 },
 "home": {
  "zh": "一 yí|粒 lì|豆 dòu|子 zi",
  "en": "One little bean",
  "days": [
   {
    "open": [],
    "lines": [
     [
      "我 wǒ|小 xiǎo|时 shí|候 hou|，|有 yǒu|一 yí|粒 lì|豆 dòu|子 zi|。",
      "When I was little, I had one bean.",
      "onebean"
     ],
     [
      "我 wǒ|把 bǎ|它 tā|放 fàng|在 zài|土 tǔ|里 lǐ|。",
      "I put it in the soil.",
      "plantit"
     ],
     [
      "等 děng|了 le|三 sān|天 tiān|，|它 tā|还 hái|没 méi|有 yǒu|长 zhǎng|出 chū|来 lái|。",
      "I waited three days, but it did not come up.",
      "wait"
     ],
     [
      "我 wǒ|要 yào|怎 zěn|么 me|办 bàn|？",
      "What should I do?",
      "wait"
     ]
    ],
    "choices": [
     [
      "给 gěi|它 tā|喝 hē|水 shuǐ|。",
      "Give it water.",
      "豆 dòu|子 zi|喝 hē|了 le|水 shuǐ|，|真 zhēn|开 kāi|心 xīn|！",
      "The bean drank the water. How happy it was!",
      "water"
     ],
     [
      "给 gěi|它 tā|穿 chuān|衣 yī|服 fu|。",
      "Put clothes on it.",
      "豆 dòu|子 zi|不 bù|穿 chuān|衣 yī|服 fu|！",
      "Beans don't wear clothes!",
      "beancoat"
     ]
    ]
   },
   {
    "open": [
     [
      "喝 hē|了 le|水 shuǐ|，|豆 dòu|子 zi|长 zhǎng|出 chū|了 le|叶 yè|子 zi|！",
      "After its drink, the bean grew leaves!",
      "sprout"
     ],
     [
      "我 wǒ|拿 ná|走 zǒu|衣 yī|服 fu|，|给 gěi|它 tā|水 shuǐ|，|它 tā|长 zhǎng|出 chū|了 le|叶 yè|子 zi|！",
      "I took the clothes away and gave it water, and it grew leaves!",
      "sprout"
     ]
    ],
    "lines": [
     [
      "叶 yè|子 zi|一 yì|天 tiān|比 bǐ|一 yì|天 tiān|多 duō|。",
      "Every day there were more leaves.",
      "leaves"
     ],
     [
      "有 yǒu|一 yì|天 tiān|，|一 yì|只 zhī|小 xiǎo|虫 chóng|来 lái|吃 chī|叶 yè|子 zi|。",
      "One day, a little bug came to eat the leaves.",
      "bugeats"
     ],
     [
      "我 wǒ|要 yào|怎 zěn|么 me|办 bàn|？",
      "What should I do?",
      "bugeats"
     ]
    ],
    "choices": [
     [
      "把 bǎ|小 xiǎo|虫 chóng|放 fàng|到 dào|草 cǎo|地 dì|上 shang|。",
      "Put the bug on the grass.",
      "草 cǎo|地 dì|上 shang|有 yǒu|很 hěn|多 duō|草 cǎo|，|小 xiǎo|虫 chóng|很 hěn|喜 xǐ|欢 huan|！",
      "There is a lot of grass there. The bug likes it!",
      "bugmoves"
     ],
     [
      "唱 chàng|歌 gē|给 gěi|小 xiǎo|虫 chóng|听 tīng|。",
      "Sing to the bug.",
      "小 xiǎo|虫 chóng|喜 xǐ|欢 huan|听 tīng|歌 gē|，|它 tā|不 bù|走 zǒu|了 le|！",
      "The bug likes the song. Now it won't leave!",
      "sing"
     ]
    ]
   },
   {
    "open": [
     [
      "小 xiǎo|虫 chóng|有 yǒu|草 cǎo|吃 chī|，|不 bù|吃 chī|叶 yè|子 zi|了 le|。",
      "The bug had grass to eat, and left the leaves alone.",
      "bugrests"
     ],
     [
      "小 xiǎo|虫 chóng|听 tīng|着 zhe|歌 gē|，|睡 shuì|着 zháo|了 le|。",
      "The bug listened to the song and fell asleep.",
      "bugrests"
     ]
    ],
    "lines": [
     [
      "豆 dòu|子 zi|开 kāi|花 huā|了 le|，|又 yòu|长 zhǎng|出 chū|了 le|很 hěn|多 duō|豆 dòu|子 zi|。",
      "The bean plant flowered, and grew lots more beans.",
      "flowers"
     ],
     [
      "我 wǒ|用 yòng|豆 dòu|子 zi|做 zuò|了 le|汤 tāng|，|请 qǐng|朋 péng|友 you|来 lái|喝 hē|。",
      "I made soup with the beans and asked my friends to come and have some.",
      "soup"
     ],
     [
      "一 yí|粒 lì|豆 dòu|子 zi|，|大 dà|家 jiā|都 dōu|吃 chī|饱 bǎo|了 le|！",
      "From one little bean, everyone had enough to eat!",
      "full"
     ]
    ],
    "choices": []
   }
  ]
 },
 "bamboo": {
  "zh": "竹 zhú|子 zi|不 bú|见 jiàn|了 le",
  "en": "The missing bamboo",
  "days": [
   {
    "open": [],
    "lines": [
     [
      "早 zǎo|上 shang|起 qǐ|来 lai|，|我 wǒ|的 de|竹 zhú|子 zi|不 bú|见 jiàn|了 le|！",
      "I got up in the morning, and my bamboo was gone!",
      "gone"
     ],
     [
      "地 dì|上 shang|有 yǒu|很 hěn|多 duō|竹 zhú|叶 yè|。",
      "There were lots of bamboo leaves on the ground.",
      "trail"
     ],
     [
      "我 wǒ|要 yào|怎 zěn|么 me|找 zhǎo|？",
      "How should I look for it?",
      "trail"
     ]
    ],
    "choices": [
     [
      "跟 gēn|着 zhe|竹 zhú|叶 yè|走 zǒu|。",
      "Follow the leaves.",
      "好 hǎo|办 bàn|法 fǎ|！|我 wǒ|们 men|走 zǒu|！",
      "Good idea! Let's go!",
      "walk"
     ],
     [
      "问 wèn|我 wǒ|的 de|床 chuáng|。",
      "Ask my bed.",
      "床 chuáng|不 bú|会 huì|说 shuō|话 huà|！",
      "Beds can't talk!",
      "askbed"
     ]
    ]
   },
   {
    "open": [
     [
      "我 wǒ|跟 gēn|着 zhe|竹 zhú|叶 yè|，|走 zǒu|到 dào|了 le|小 xiǎo|河 hé|边 biān|。",
      "I followed the leaves to the little river.",
      "brook"
     ],
     [
      "床 chuáng|不 bù|说 shuō|话 huà|，|我 wǒ|就 jiù|跟 gēn|着 zhe|竹 zhú|叶 yè|走 zǒu|到 dào|了 le|河 hé|边 biān|。",
      "The bed said nothing, so I followed the leaves to the river.",
      "brook"
     ]
    ],
    "lines": [
     [
      "一 yì|只 zhī|小 xiǎo|猫 māo|坐 zuò|在 zài|那 nà|里 lǐ|哭 kū|。",
      "A kitten sat there crying.",
      "kitten"
     ],
     [
      "“|我 wǒ|的 de|球 qiú|在 zài|河 hé|里 lǐ|，|你 nǐ|的 de|竹 zhú|子 zi|太 tài|短 duǎn|了 le|。|”",
      "\"My ball is in the river, and your bamboo is too short.\"",
      "kitten"
     ],
     [
      "我 wǒ|们 men|要 yào|怎 zěn|么 me|办 bàn|？",
      "What should we do?",
      "kitten"
     ]
    ],
    "choices": [
     [
      "找 zhǎo|一 yì|根 gēn|长 cháng|竹 zhú|子 zi|。",
      "Find a long bamboo.",
      "我 wǒ|知 zhī|道 dào|哪 nǎ|里 lǐ|有 yǒu|！",
      "I know where there is one!",
      "longone"
     ],
     [
      "把 bǎ|河 hé|水 shuǐ|喝 hē|完 wán|。",
      "Drink up the river.",
      "我 wǒ|喝 hē|了 le|三 sān|口 kǒu|，|太 tài|饱 bǎo|了 le|！",
      "I had three mouthfuls. I am too full!",
      "drink"
     ]
    ]
   },
   {
    "open": [
     [
      "我 wǒ|们 men|用 yòng|长 cháng|竹 zhú|子 zi|，|拿 ná|到 dào|了 le|球 qiú|！",
      "We used the long bamboo and got the ball!",
      "reach"
     ],
     [
      "河 hé|水 shuǐ|喝 hē|不 bu|完 wán|，|我 wǒ|们 men|用 yòng|长 cháng|竹 zhú|子 zi|拿 ná|到 dào|了 le|球 qiú|！",
      "We couldn't drink it all, so we used a long bamboo and got the ball!",
      "reach"
     ]
    ],
    "lines": [
     [
      "小 xiǎo|猫 māo|说 shuō|：|“|对 duì|不 bu|起 qǐ|，|我 wǒ|没 méi|有 yǒu|先 xiān|问 wèn|你 nǐ|。|”",
      "The kitten said, \"I am sorry. I didn't ask you first.\"",
      "sorry"
     ],
     [
      "我 wǒ|说 shuō|：|“|下 xià|次 cì|先 xiān|问 wèn|我 wǒ|，|我 wǒ|一 yí|定 dìng|帮 bāng|你 nǐ|。|”",
      "I said, \"Ask me first next time, and I will always help you.\"",
      "promise"
     ],
     [
      "现 xiàn|在 zài|，|我 wǒ|们 men|天 tiān|天 tiān|一 yì|起 qǐ|玩 wán|球 qiú|！",
      "Now we play ball together every day!",
      "play"
     ]
    ],
    "choices": []
   }
  ]
 },
 "cloud": {
  "zh": "怕 pà|高 gāo|的 de|小 xiǎo|鸟 niǎo",
  "en": "The bird who was afraid of heights",
  "days": [
   {
    "open": [],
    "lines": [
     [
      "山 shān|上 shang|有 yǒu|一 yì|只 zhī|小 xiǎo|鸟 niǎo|。",
      "There was a little bird on the mountain.",
      "mountain"
     ],
     [
      "大 dà|鸟 niǎo|都 dōu|会 huì|飞 fēi|，|它 tā|还 hái|不 bú|会 huì|，|因 yīn|为 wèi|它 tā|怕 pà|高 gāo|。",
      "The big birds could all fly. It couldn't yet, because it was afraid of heights.",
      "allfly"
     ],
     [
      "它 tā|可 kě|以 yǐ|先 xiān|做 zuò|什 shén|么 me|？",
      "What can it do first?",
      "allfly"
     ]
    ],
    "choices": [
     [
      "从 cóng|小 xiǎo|石 shí|头 tou|上 shang|跳 tiào|下 xià|来 lai|。",
      "Jump off a small stone.",
      "一 yī|，|二 èr|，|三 sān|，|跳 tiào|！|它 tā|不 bú|怕 pà|！",
      "One, two, three, jump! It isn't afraid!",
      "hop"
     ],
     [
      "坐 zuò|飞 fēi|机 jī|。",
      "Take a plane.",
      "小 xiǎo|鸟 niǎo|坐 zuò|飞 fēi|机 jī|？|飞 fēi|机 jī|也 yě|笑 xiào|了 le|！",
      "A bird on a plane? Even the plane laughed!",
      "plane"
     ]
    ]
   },
   {
    "open": [
     [
      "小 xiǎo|鸟 niǎo|每 měi|天 tiān|跳 tiào|，|一 yì|天 tiān|比 bǐ|一 yì|天 tiān|高 gāo|。",
      "The little bird jumped every day, a little higher each day.",
      "higher"
     ],
     [
      "小 xiǎo|鸟 niǎo|下 xià|了 le|飞 fēi|机 jī|，|每 měi|天 tiān|从 cóng|石 shí|头 tou|上 shang|跳 tiào|下 xià|来 lai|。",
      "The little bird got off the plane, and jumped off a stone every day.",
      "higher"
     ]
    ],
    "lines": [
     [
      "有 yǒu|一 yì|天 tiān|，|风 fēng|很 hěn|大 dà|。",
      "One day, the wind was strong.",
      "windy"
     ],
     [
      "小 xiǎo|兔 tù|的 de|雨 yǔ|伞 sǎn|飞 fēi|走 zǒu|了 le|，|小 xiǎo|兔 tù|哭 kū|了 le|。",
      "Little Rabbit's umbrella blew away, and Little Rabbit cried.",
      "windy"
     ],
     [
      "小 xiǎo|鸟 niǎo|可 kě|以 yǐ|怎 zěn|么 me|帮 bāng|小 xiǎo|兔 tù|？",
      "How can the little bird help Little Rabbit?",
      "howhelp"
     ]
    ],
    "choices": [
     [
      "飞 fēi|上 shàng|去 qù|拿 ná|雨 yǔ|伞 sǎn|。",
      "Fly up and get the umbrella.",
      "小 xiǎo|鸟 niǎo|跳 tiào|起 qǐ|来 lai|，|飞 fēi|了 le|！",
      "The little bird jumped up, and flew!",
      "flyup"
     ],
     [
      "叫 jiào|风 fēng|回 huí|来 lai|。",
      "Call the wind back.",
      "风 fēng|回 huí|来 lai|了 le|，|雨 yǔ|伞 sǎn|飞 fēi|得 de|更 gèng|高 gāo|了 le|！",
      "The wind came back, and the umbrella flew even higher!",
      "callwind"
     ]
    ]
   },
   {
    "open": [
     [
      "小 xiǎo|鸟 niǎo|飞 fēi|得 de|很 hěn|高 gāo|，|抓 zhuā|到 dào|了 le|雨 yǔ|伞 sǎn|！",
      "The little bird flew very high and caught the umbrella!",
      "catch"
     ],
     [
      "小 xiǎo|鸟 niǎo|自 zì|己 jǐ|飞 fēi|上 shàng|去 qù|，|抓 zhuā|到 dào|了 le|雨 yǔ|伞 sǎn|！",
      "The little bird flew up by itself and caught the umbrella!",
      "catch"
     ]
    ],
    "lines": [
     [
      "小 xiǎo|兔 tù|大 dà|声 shēng|说 shuō|：|“|你 nǐ|会 huì|飞 fēi|了 le|！|”",
      "Little Rabbit shouted, \"You can fly!\"",
      "shout"
     ],
     [
      "小 xiǎo|鸟 niǎo|笑 xiào|了 le|：|“|我 wǒ|想 xiǎng|帮 bāng|你 nǐ|，|就 jiù|忘 wàng|了 le|怕 pà|。|”",
      "The little bird smiled. \"I wanted to help you, so I forgot to be afraid.\"",
      "forgot"
     ],
     [
      "那 nà|只 zhī|小 xiǎo|鸟 niǎo|就 jiù|是 shì|我 wǒ|！",
      "That little bird was me!",
      "me"
     ]
    ],
    "choices": []
   }
  ]
 }
};
