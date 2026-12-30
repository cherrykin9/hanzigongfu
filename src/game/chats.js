// What the villagers talk about. Each: [they say, English, his fitting reply, English, their answer, English, his funny reply, English, their answer, English].
// By villager id, then by what is true today (chatsFor in village.js). Characters are from the MOE lists; 妖 is a name.
export const CHATS = {
  home: [
    ["你 nǐ|今 jīn|天 tiān|真 zhēn|好 hǎo|看 kàn|！","You look so nice today!","谢 xiè|谢 xie|奶 nǎi|奶 nai|！","Thank you, Grandma!","不 bú|用 yòng|谢 xiè|！|去 qù|玩 wán|吧 ba|！","You are welcome! Go and play!","我 wǒ|是 shì|西 xī|瓜 guā|。","I am a watermelon.","西 xī|瓜 guā|？|我 wǒ|要 yào|吃 chī|！","A watermelon? I want to eat it!"],
    ["你 nǐ|吃 chī|饱 bǎo|了 le|吗 ma|？","Have you had enough to eat?","我 wǒ|吃 chī|饱 bǎo|了 le|。","I am full.","太 tài|好 hǎo|了 le|！","Very good!","我 wǒ|是 shì|一 yì|张 zhāng|床 chuáng|。","I am a bed.","床 chuáng|？|那 nà|我 wǒ|要 yào|睡 shuì|觉 jiào|了 le|！","A bed? Then I am going to sleep!"],
  ],
  bamboo: [
    ["你 nǐ|喜 xǐ|欢 huan|吃 chī|什 shén|么 me|？","What do you like to eat?","我 wǒ|喜 xǐ|欢 huan|吃 chī|面 miàn|包 bāo|。","I like to eat bread.","我 wǒ|喜 xǐ|欢 huan|吃 chī|竹 zhú|子 zi|！","I like to eat bamboo!","我 wǒ|在 zài|学 xué|校 xiào|。","I am at school.","学 xué|校 xiào|？|不 bù|能 néng|吃 chī|！","School? You can't eat that!"],
    ["你 nǐ|会 huì|爬 pá|树 shù|吗 ma|？","Can you climb trees?","我 wǒ|不 bú|会 huì|。","I can't.","我 wǒ|教 jiāo|你 nǐ|！","I will teach you!","我 wǒ|在 zài|吃 chī|饭 fàn|。","I am eating my rice.","在 zài|树 shù|上 shang|吃 chī|饭 fàn|？|真 zhēn|好 hǎo|玩 wán|！","Eating up in a tree? What fun!"],
  ],
  sea: [
    ["我 wǒ|抓 zhuā|到 dào|一 yì|条 tiáo|大 dà|鱼 yú|！","I caught a big fish!","真 zhēn|大 dà|的 de|鱼 yú|！","What a big fish!","我 wǒ|们 men|一 yì|起 qǐ|吃 chī|吧 ba|！","Let's eat it together!","鱼 yú|会 huì|骑 qí|车 chē|。","Fish can ride bikes.","会 huì|骑 qí|车 chē|的 de|鱼 yú|？|我 wǒ|也 yě|要 yào|看 kàn|！","A fish on a bike? I want to see that too!"],
    ["你 nǐ|喜 xǐ|欢 huan|大 dà|海 hǎi|吗 ma|？","Do you like the sea?","我 wǒ|喜 xǐ|欢 huan|大 dà|海 hǎi|。","I like the sea.","我 wǒ|也 yě|喜 xǐ|欢 huan|！","I like it too!","大 dà|海 hǎi|在 zài|我 wǒ|的 de|书 shū|包 bāo|里 lǐ|。","The sea is in my school bag.","你 nǐ|的 de|书 shū|包 bāo|真 zhēn|大 dà|！","What a big school bag!"],
  ],
  cloud: [
    ["天 tiān|上 shàng|真 zhēn|好 hǎo|玩 wán|！","It is so much fun up in the sky!","我 wǒ|也 yě|想 xiǎng|飞 fēi|！","I want to fly too!","好 hǎo|！|我 wǒ|们 men|一 yì|起 qǐ|飞 fēi|！","Good! Let's fly together!","这 zhè|是 shì|我 wǒ|的 de|鞋 xié|子 zi|。","These are my shoes.","我 wǒ|不 bù|穿 chuān|鞋 xié|子 zi|！","I don't wear shoes!"],
    ["你 nǐ|看 kàn|，|云 yún|像 xiàng|什 shén|么 me|？","Look, what does the cloud look like?","云 yún|像 xiàng|一 yì|只 zhī|羊 yáng|。","It looks like a sheep.","真 zhēn|像 xiàng|！","It really does!","云 yún|是 shì|我 wǒ|的 de|床 chuáng|。","The cloud is my bed.","你 nǐ|的 de|床 chuáng|真 zhēn|高 gāo|！","Your bed is very high!"],
  ],
  school: [
    ["我 wǒ|走 zǒu|得 de|不 bú|快 kuài|。","I don't walk fast.","我 wǒ|可 kě|以 yǐ|等 děng|你 nǐ|。","I can wait for you.","你 nǐ|真 zhēn|好 hǎo|！","You are so kind!","你 nǐ|是 shì|快 kuài|车 chē|。","You are a fast car.","快 kuài|车 chē|？|我 wǒ|走 zǒu|了 le|一 yì|天 tiān|！","A fast car? I walked all day!"],
    ["你 nǐ|知 zhī|道 dào|我 wǒ|几 jǐ|岁 suì|吗 ma|？","Do you know how old I am?","你 nǐ|一 yì|百 bǎi|岁 suì|？","A hundred years old?","对 duì|！|我 wǒ|一 yì|百 bǎi|岁 suì|了 le|！","Yes! I am a hundred!","你 nǐ|今 jīn|天 tiān|出 chū|生 shēng|。","You were born today.","那 nà|谁 shéi|给 gěi|我 wǒ|买 mǎi|奶 nǎi|喝 hē|？","Then who will buy me milk?"],
  ],
  forest: [
    ["我 wǒ|有 yǒu|三 sān|个 gè|果 guǒ|子 zi|，|你 nǐ|要 yào|吗 ma|？","I have three fruits. Do you want one?","我 wǒ|要 yào|一 yí|个 gè|，|谢 xiè|谢 xie|！","One, please. Thank you!","给 gěi|你 nǐ|最 zuì|大 dà|的 de|！","You get the biggest!","我 wǒ|要 yào|穿 chuān|果 guǒ|子 zi|。","I want to wear a fruit.","果 guǒ|子 zi|不 bú|是 shì|衣 yī|服 fu|！","Fruit is not clothes!"],
    ["你 nǐ|看 kàn|我 wǒ|跳 tiào|得 de|高 gāo|不 bu|高 gāo|？","Look, do I jump high?","你 nǐ|跳 tiào|得 de|真 zhēn|高 gāo|！","You jump so high!","我 wǒ|再 zài|跳 tiào|给 gěi|你 nǐ|看 kàn|！","I will jump again for you!","你 nǐ|跳 tiào|进 jìn|汤 tāng|里 li|了 le|。","You jumped into the soup.","汤 tāng|？|是 shì|什 shén|么 me|汤 tāng|？","Soup? What soup is it?"],
  ],
  garden: [
    ["你 nǐ|喜 xǐ|欢 huan|什 shén|么 me|花 huā|？","Which flowers do you like?","我 wǒ|喜 xǐ|欢 huan|红 hóng|色 sè|的 de|花 huā|。","I like red flowers.","我 wǒ|也 yě|喜 xǐ|欢 huan|红 hóng|花 huā|！","I like red ones too!","我 wǒ|喜 xǐ|欢 huan|吃 chī|花 huā|。","I like to eat flowers.","花 huā|不 bú|是 shì|菜 cài|！","Flowers are not vegetables!"],
    ["你 nǐ|会 huì|唱 chàng|歌 gē|吗 ma|？","Can you sing?","我 wǒ|会 huì|唱 chàng|歌 gē|。","I can sing.","我 wǒ|们 men|一 yì|起 qǐ|唱 chàng|吧 ba|！","Let's sing together!","我 wǒ|会 huì|唱 chàng|面 miàn|包 bāo|。","I can sing bread.","面 miàn|包 bāo|怎 zěn|么 me|唱 chàng|？","How do you sing bread?"],
  ],
  star: [
    ["晚 wǎn|上 shang|你 nǐ|看 kàn|星 xīng|星 xing|吗 ma|？","Do you look at the stars at night?","我 wǒ|喜 xǐ|欢 huan|看 kàn|星 xīng|星 xing|。","I like looking at the stars.","星 xīng|星 xing|也 yě|在 zài|看 kàn|你 nǐ|！","The stars look at you too!","星 xīng|星 xing|在 zài|我 wǒ|的 de|汤 tāng|里 li|。","The stars are in my soup.","快 kuài|喝 hē|！|星 xīng|星 xing|汤 tāng|！","Drink it quickly! Star soup!"],
    ["你 nǐ|早 zǎo|上 shang|几 jǐ|点 diǎn|起 qǐ|床 chuáng|？","What time do you get up?","我 wǒ|六 liù|点 diǎn|起 qǐ|床 chuáng|。","I get up at six.","你 nǐ|起 qǐ|得 de|真 zhēn|早 zǎo|！","You get up so early!","我 wǒ|起 qǐ|床 chuáng|以 yǐ|后 hòu|是 shì|猫 māo|。","When I get up I am a cat.","小 xiǎo|猫 māo|，|你 nǐ|好 hǎo|！","Hello, little cat!"],
  ],
  town: [
    ["我 wǒ|每 měi|天 tiān|走 zǒu|很 hěn|多 duō|路 lù|。","I walk a long way every day.","叔 shū|叔 shu|，|谢 xiè|谢 xie|你 nǐ|！","Thank you, Uncle!","不 bú|用 yòng|谢 xiè|！|我 wǒ|喜 xǐ|欢 huan|走 zǒu|路 lù|。","You are welcome! I like walking.","你 nǐ|可 kě|以 yǐ|坐 zuò|我 wǒ|的 de|鞋 xié|子 zi|。","You can ride in my shoe.","你 nǐ|的 de|鞋 xié|子 zi|能 néng|坐 zuò|人 rén|吗 ma|？","Can a person sit in your shoe?"],
    ["你 nǐ|家 jiā|在 zài|哪 nǎ|里 lǐ|？","Where is your home?","我 wǒ|家 jiā|就 jiù|在 zài|那 nà|边 biān|。","My home is just over there.","我 wǒ|知 zhī|道 dào|了 le|！","Now I know!","我 wǒ|家 jiā|在 zài|西 xī|瓜 guā|里 lǐ|。","My home is in a watermelon.","西 xī|瓜 guā|里 lǐ|有 yǒu|灯 dēng|吗 ma|？","Is there a lamp in there?"],
  ],
  bridge: [
    ["我 wǒ|的 de|耳 ěr|朵 duo|大 dà|不 bu|大 dà|？","Are my ears big?","你 nǐ|的 de|耳 ěr|朵 duo|真 zhēn|大 dà|！","Your ears are so big!","下 xià|雨 yǔ|了 le|，|你 nǐ|可 kě|以 yǐ|来 lái|躲 duǒ|一 yi|躲 duǒ|！","When it rains, you can hide under them!","你 nǐ|的 de|耳 ěr|朵 duo|是 shì|面 miàn|包 bāo|。","Your ears are bread.","不 bú|要 yào|吃 chī|我 wǒ|的 de|耳 ěr|朵 duo|！","Don't eat my ears!"],
    ["我 wǒ|可 kě|以 yǐ|坐 zuò|你 nǐ|的 de|椅 yǐ|子 zi|吗 ma|？","May I sit on your chair?","请 qǐng|坐 zuò|！","Please sit down!","谢 xiè|谢 xie|！|椅 yǐ|子 zi|还 hái|好 hǎo|吗 ma|？","Thank you! Is the chair all right?","椅 yǐ|子 zi|在 zài|睡 shuì|觉 jiào|。","The chair is asleep.","那 nà|我 wǒ|小 xiǎo|声 shēng|一 yì|点 diǎn|坐 zuò|！","Then I will sit down quietly!"],
  ],
  pond: [
    ["我 wǒ|最 zuì|爱 ài|下 xià|雨 yǔ|天 tiān|！","I love rainy days best!","我 wǒ|也 yě|爱 ài|下 xià|雨 yǔ|天 tiān|！","I love rainy days too!","我 wǒ|们 men|去 qù|玩 wán|水 shuǐ|！","Let's go and play in the water!","雨 yǔ|是 shì|甜 tián|的 de|。","Rain is sweet.","我 wǒ|要 yào|张 zhāng|大 dà|口 kǒu|喝 hē|！","I will open my mouth wide and drink it!"],
    ["你 nǐ|会 huì|游 yóu|泳 yǒng|吗 ma|？","Can you swim?","我 wǒ|会 huì|一 yì|点 diǎn|点 diǎn|。","A little.","我 wǒ|可 kě|以 yǐ|教 jiāo|你 nǐ|！","I can teach you!","我 wǒ|会 huì|在 zài|饭 fàn|里 li|游 yóu|泳 yǒng|。","I can swim in my rice.","饭 fàn|里 li|？|我 wǒ|也 yě|想 xiǎng|！","In your rice? I want to try!"],
  ],
  rainbow: [
    ["我 wǒ|的 de|尾 wěi|巴 ba|美 měi|吗 ma|？","Is my tail beautiful?","你 nǐ|的 de|尾 wěi|巴 ba|真 zhēn|美 měi|！","Your tail is so beautiful!","谢 xiè|谢 xie|！|你 nǐ|也 yě|很 hěn|好 hǎo|看 kàn|！","Thank you! You look nice too!","你 nǐ|的 de|尾 wěi|巴 ba|可 kě|以 yǐ|扫 sǎo|地 dì|。","Your tail can sweep the floor.","我 wǒ|不 bú|要 yào|扫 sǎo|地 dì|！","I don't want to sweep!"],
    ["你 nǐ|喜 xǐ|欢 huan|什 shén|么 me|颜 yán|色 sè|？","Which colour do you like?","我 wǒ|喜 xǐ|欢 huan|蓝 lán|色 sè|。","I like blue.","我 wǒ|的 de|尾 wěi|巴 ba|也 yě|有 yǒu|蓝 lán|色 sè|！","My tail has blue in it too!","我 wǒ|喜 xǐ|欢 huan|面 miàn|包 bāo|色 sè|。","I like bread colour.","我 wǒ|的 de|尾 wěi|巴 ba|没 méi|有 yǒu|面 miàn|包 bāo|！","There is no bread in my tail!"],
  ],
  market: [
    ["你 nǐ|想 xiǎng|买 mǎi|什 shén|么 me|？","What would you like to buy?","我 wǒ|想 xiǎng|买 mǎi|一 yí|个 gè|西 xī|瓜 guā|。","I want to buy a watermelon.","我 wǒ|帮 bāng|你 nǐ|选 xuǎn|一 yí|个 gè|甜 tián|的 de|！","I will pick you a sweet one!","我 wǒ|想 xiǎng|买 mǎi|一 yí|个 gè|阿 ā|姨 yí|。","I want to buy an auntie.","阿 ā|姨 yí|不 bù|能 néng|买 mǎi|！","You can't buy an auntie!"],
    ["我 wǒ|做 zuò|了 le|鸡 jī|汤 tāng|，|你 nǐ|要 yào|喝 hē|吗 ma|？","I made chicken soup. Would you like some?","要 yào|！|谢 xiè|谢 xie|阿 ā|姨 yí|！","Yes! Thank you, Auntie!","小 xiǎo|心 xīn|，|很 hěn|热 rè|！","Careful, it is hot!","我 wǒ|要 yào|用 yòng|汤 tāng|洗 xǐ|手 shǒu|。","I want to wash my hands in soup.","不 bù|可 kě|以 yǐ|！|汤 tāng|是 shì|用 yòng|来 lái|喝 hē|的 de|！","No! Soup is for drinking!"],
  ],
  island: [
    ["你 nǐ|看 kàn|见 jiàn|猫 māo|了 le|吗 ma|？","Did you see a cat?","没 méi|有 yǒu|猫 māo|，|不 bú|用 yòng|怕 pà|。","No cat. Don't be afraid.","太 tài|好 hǎo|了 le|！","That's great!","猫 māo|在 zài|我 wǒ|的 de|头 tóu|上 shang|。","The cat is on my head.","快 kuài|跑 pǎo|啊 a|！","Run, quick!"],
    ["我 wǒ|的 de|家 jiā|很 hěn|小 xiǎo|，|你 nǐ|进 jìn|得 de|去 qù|吗 ma|？","My home is very small. Can you get in?","我 wǒ|太 tài|大 dà|了 le|，|进 jìn|不 bu|去 qù|。","I am too big. I can't get in.","那 nà|我 wǒ|出 chū|来 lái|和 hé|你 nǐ|玩 wán|！","Then I will come out and play!","我 wǒ|想 xiǎng|吃 chī|你 nǐ|的 de|家 jiā|。","I want to eat your home.","不 bú|要 yào|吃 chī|我 wǒ|的 de|家 jiā|！","Don't eat my home!"],
  ],
  street: [
    ["我 wǒ|今 jīn|天 tiān|采 cǎi|了 le|很 hěn|多 duō|花 huā|蜜 mì|。","I collected lots of nectar today.","你 nǐ|真 zhēn|能 néng|干 gàn|！","You are so good at your job!","谢 xiè|谢 xie|！|给 gěi|你 nǐ|吃 chī|一 yì|点 diǎn|！","Thank you! Have a little!","你 nǐ|采 cǎi|了 le|很 hěn|多 duō|鞋 xié|子 zi|。","You collected lots of shoes.","鞋 xié|子 zi|不 bù|甜 tián|！","Shoes are not sweet!"],
    ["我 wǒ|飞 fēi|来 lái|飞 fēi|去 qù|，|你 nǐ|看 kàn|得 de|见 jiàn|我 wǒ|吗 ma|？","I fly here and there. Can you see me?","我 wǒ|看 kàn|见 jiàn|你 nǐ|了 le|！","I can see you!","你 nǐ|的 de|眼 yǎn|睛 jing|真 zhēn|好 hǎo|！","You have good eyes!","你 nǐ|是 shì|一 yì|条 tiáo|鱼 yú|。","You are a fish.","我 wǒ|不 bú|会 huì|游 yóu|泳 yǒng|！","I can't swim!"],
  ],
  gold: [
    ["我 wǒ|的 de|叫 jiào|声 shēng|大 dà|不 bu|大 dà|？","Is my roar loud?","真 zhēn|大 dà|！|我 wǒ|听 tīng|见 jiàn|了 le|！","So loud! I heard it!","我 wǒ|再 zài|叫 jiào|一 yí|次 cì|！","I will roar again!","我 wǒ|听 tīng|见 jiàn|一 yì|只 zhī|小 xiǎo|猫 māo|。","I heard a kitten.","我 wǒ|不 bú|是 shì|小 xiǎo|猫 māo|！","I am not a kitten!"],
    ["你 nǐ|怕 pà|我 wǒ|吗 ma|？","Are you afraid of me?","我 wǒ|不 bú|怕 pà|，|你 nǐ|是 shì|我 wǒ|的 de|朋 péng|友 you|。","I'm not. You are my friend.","好 hǎo|朋 péng|友 you|，|一 yì|起 qǐ|玩 wán|！","Good friend, let's play!","你 nǐ|是 shì|一 yí|个 gè|大 dà|面 miàn|包 bāo|。","You are a big loaf of bread.","我 wǒ|不 bù|好 hǎo|吃 chī|！","I don't taste good!"],
  ],
  rain: [
    ["下 xià|雨 yǔ|了 le|，|你 nǐ|有 yǒu|雨 yǔ|伞 sǎn|吗 ma|？","It is raining. Do you have an umbrella?","我 wǒ|有 yǒu|雨 yǔ|伞 sǎn|。","I have one.","真 zhēn|好 hǎo|！","Good!","我 wǒ|有 yǒu|一 yì|只 zhī|鸭 yā|子 zi|。","I have a duck.","鸭 yā|子 zi|最 zuì|喜 xǐ|欢 huan|下 xià|雨 yǔ|！","Ducks love the rain!"],
  ],
  leaf: [
    ["树 shù|叶 yè|掉 diào|了 le|，|真 zhēn|好 hǎo|看 kàn|！","The leaves are falling. How pretty!","我 wǒ|们 men|一 yì|起 qǐ|捡 jiǎn|树 shù|叶 yè|吧 ba|！","Let's pick up leaves together!","好 hǎo|！|捡 jiǎn|红 hóng|色 sè|的 de|！","Yes! Pick the red ones!","树 shù|叶 yè|是 shì|我 wǒ|的 de|饼 bǐng|干 gān|。","The leaves are my biscuits.","不 bù|可 kě|以 yǐ|吃 chī|！","You can't eat them!"],
  ],
  petal: [
    ["花 huā|开 kāi|了 le|！|你 nǐ|看 kàn|见 jiàn|了 le|吗 ma|？","The flowers are out! Did you see?","我 wǒ|看 kàn|见 jiàn|了 le|，|真 zhēn|香 xiāng|！","I did. They smell so good!","我 wǒ|也 yě|喜 xǐ|欢 huan|！","I like them too!","花 huā|在 zài|睡 shuì|觉 jiào|。","The flowers are asleep.","那 nà|我 wǒ|们 men|小 xiǎo|声 shēng|一 yì|点 diǎn|！","Then let's be quiet!"],
  ],
  night: [
    ["天 tiān|黑 hēi|了 le|，|你 nǐ|还 hái|不 bù|回 huí|家 jiā|吗 ma|？","It is dark. Aren't you going home yet?","我 wǒ|就 jiù|要 yào|回 huí|家 jiā|了 le|。","I am going home soon.","晚 wǎn|安 ān|！","Good night!","太 tài|阳 yáng|还 hái|没 méi|睡 shuì|。","The sun is not asleep yet.","太 tài|阳 yáng|早 zǎo|就 jiù|回 huí|家 jiā|了 le|！","The sun went home long ago!"],
  ],
  pet: [
    ["这 zhè|是 shì|你 nǐ|的 de|小 xiǎo|动 dòng|物 wù|吗 ma|？","Is this your pet?","是 shì|，|它 tā|很 hěn|乖 guāi|！","Yes, it is very good!","我 wǒ|也 yě|喜 xǐ|欢 huan|它 tā|！","I like it too!","不 bù|，|它 tā|是 shì|我 wǒ|的 de|老 lǎo|师 shī|。","No, it is my teacher.","它 tā|教 jiāo|你 nǐ|什 shén|么 me|？","What does it teach you?"],
  ],
  demon: [
    ["黑 hēi|城 chéng|里 lǐ|有 yǒu|妖 yāo|怪 guài|！","There is a demon in the Dark City!","我 wǒ|不 bú|怕 pà|，|我 wǒ|去 qù|打 dǎ|它 tā|！","I'm not afraid. I will go and fight it!","你 nǐ|真 zhēn|行 xíng|！","You are great!","我 wǒ|请 qǐng|妖 yāo|怪 guài|喝 hē|茶 chá|。","I will invite the demon for tea.","那 nà|我 wǒ|也 yě|去 qù|喝 hē|茶 chá|！","Then I will come for tea too!"],
  ],
  clothes: [
    ["你 nǐ|的 de|衣 yī|服 fu|真 zhēn|好 hǎo|看 kàn|！","Your clothes look so good!","谢 xiè|谢 xie|，|我 wǒ|很 hěn|喜 xǐ|欢 huan|！","Thank you, I like them a lot!","我 wǒ|也 yě|想 xiǎng|买 mǎi|一 yí|件 jiàn|！","I want to buy one too!","这 zhè|是 shì|一 yì|张 zhāng|地 dì|图 tú|。","This is a map.","地 dì|图 tú|也 yě|可 kě|以 yǐ|穿 chuān|吗 ma|？","Can you wear a map?"],
  ],
};
