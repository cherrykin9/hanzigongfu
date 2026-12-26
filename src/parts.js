// Characters that come apart in two, for the workshop (拼字): the character, its two parts, and how many strokes the first one drawn has.
// Read by hand. Left out: parts that share a stroke (果), three parts or more (学), and splits that mean nothing to a child (二).
// The meat 月 in 脸 is written 月, as it looks the same.
import { WORDS } from "./words.js";

const SIDE = `
  你亻尔2 他亻也2 她女也3 妈女马3 的白勺5 河氵可3 和禾口5 吗口马3 把扌巴3 吃口乞3 阳阝日2 奶女乃3 玩王元4 姐女且3 叶口十3 跑足包7 妹女未3 们亻门2 体亻本2 粒米立6 什亻十2 说讠兑2 语讠吾2 地土也3 好女子3 坏土不3 对又寸2 没氵殳3 朋月月4 鸡又鸟2 饭饣反3 鸭甲鸟5 饿饣我3 饱饣包3
  饼饣并3 狗犭句3 欢又欠2 猫犭苗3 歌哥欠10 唱口昌3 抹扌末3 洗氵先3 放方攵4 冲冫中2 凉冫京2 到至刂6 请讠青2 很彳艮3 泡氵包3 谢讠射2 双又又2 袜衤末5 鞋革圭9 件亻牛2 被衤皮5 红纟工3 都者阝8 动云力4 作亻乍2 快忄夬3 收丩攵2 拾扌合3 做亻故2 甜舌甘6 喝口曷3 汁氵十3 抱扌包3 法氵去3
  切七刀2 扫扌彐3 椅木奇4 阿阝可2 啊口阿3 躲身朵7 净冫争2 谁讠隹2 打扌丁3 听口斤3 昨日乍4 晚日免4 明日月4 祝礻兄4 给纟合3 课讠果2 讲讠井2 故古攵5 短矢豆5 眼目艮5 睛目青5 物牛勿4 狮犭师3 期其月8 站立占5 叫口丩3 认讠人2 话讠舌2 孩子亥3 组纟且3 校木交4 梯木弟4 扶扌夫3 球王求4
  伙亻火2 伴亻半2 游氵斿3 拍扌白3 戏又戈2 外夕卜3 新亲斤9 加力口2 现王见4 试讠式2 读讠卖2 级纟及3 折扌斤3 助且力5 利禾刂5 除阝余2 贴贝占4 福礻畐4 时日寸4 接扌妾3 碗石宛5 杯木不4 汽氵气3 忙忄亡3 伸亻申2 捉扌足3 棵木果4 树木对4 排扌非3 林木木4 拉扌立3 从人人2 颜彦页9 彩采彡8
  绿纟录3 相木目4 哪口那3 顶丁页2 楼木娄4 就京尤8 转车专4 操扌喿3 路足各7 坡土皮3 骑马奇3 踏足沓7 该讠亥2 行彳亍3 桥木乔4 停亻亭2 灯火丁4 邻令阝5 极木及4 糖米唐6 炒火少4 油氵由3 炸火乍4 冰冫水2 温氵昷3 咖口加3 啡口非3 队阝人2 找扌戈3 位亻立2 特牛寺4 别另刂5 味口未3 懂忄董3
  护扌户3 顾厄页4 贩贝反4 教孝攵7 种禾中5 姨女夷3 消氵肖3 防阝方2 保亻呆2 抓扌爪3 怕忄白3 住亻主2 阴阝月2 晴日青4 湿氵显3 冷冫令2 暗日音4 刮舌刂6 记讠己2 铃钅令5 响口向3 摸扌莫3 淋氵林3 呢口尼3 蚂虫马6 蚁虫义6 蜂虫夆6 池氵也3 枝木支4 跳足兆7 清氵青3 蛙虫圭6 情忄青3 让讠上2
  像亻象2 结纟吉3 掉扌卓3 泥氵尼3 纸纟氏3 机木几4 块土夬3 跟足艮7 棋木其4 搭扌荅3 积禾只5 娃女圭3 吧口巴3 许讠午2 绳纟黾3 捏扌圼3 拼扌并3 健亻建2 吹口欠3 糕米羔6 张弓长3 影景彡12 礼礻乚4 怪忄圣3 活氵舌3 澡氵喿3 睡目垂5 羽习习3 聪耳总6 漂氵票3 吐口土3 欺其欠8 识讠只2 醒酉星7
  难又隹2 粗米且6 细纟田3 抢扌仓3 推扌隹3 讨讠寸2 吵口少3 破石皮5 撞扌童3 倒亻到2 虹虫工6 伯亻白2 猪犭者3 拔扌犮3 摘扌啇3 挖扌穵3 根木艮4 持扌寺3 静青争8 绘纟会3 借亻昔2 次冫欠2 附阝付2 始女台3 样木羊4 知矢口5 指扌旨3 烤火考4 射身寸7 碰石並5 饮饣欠3 料米斗6 踢足易7 但亻旦2
  摊扌难3 阵阝车2 群君羊7 馆饣官3 院阝完2 植木直4 海氵每3 观又见2 野里予7 泳氵永3 沙氵少3 捡扌佥3 城土成3 浇氵尧3 桶木甬4 诉讠斥2 惜忄昔3 滴氵啇3 约纟勺3 浪氵良3 流氵㐬3 线纟戋3 猜犭青3 摇扌䍃3 渴氵曷3 低亻氐2 场土𠃓3 汤氵𠃓3 肠月𠃓4 脸月佥4 脚月却4 服月𠬝4 叔尗又6
  船舟㕣6 轻车𢀖4`; // side by side
const STACK = `
  爸父巴4 哥可可5 去土厶3 字宀子3 只口八3 它宀匕3 草艹早3 老耂匕4 早日十4 安宀女3 苗艹田3 家宀豕3 笑⺮夭6 爷父卩4 花艹化3 朵几木2 笔⺮毛6 多夕夕3 舌千口3 看手目4 六亠八2 支十又2 条夂木3 么丿厶1 华化十4 点占灬5 雷雨田8 古十口2 云二厶2 元二儿2 采爫木4 菜艹采3 蛋疋虫5 香禾日5
  要覀女6 变亦又6 色⺈巴2 穿穴牙5 苦艹古3 臭自犬6 弯亦弓6 拿合手6 怎乍心5 兄口儿3 会人云2 写冖与2 完宀元3 星日生4 台厶口2 童立里5 尖小大3 公八厶2 美羊大6 卖十买2 些此二6 帮邦巾6 吉士口3 岁山夕3 婆波女8 您你心7 想相心9 盘舟皿6 筷⺮快6 客宀各3 各夂口3 定宀疋3
  剪前刀9 空穴工5 蓝艹监3 音立日5 室宀至3 答⺮合6 等⺮寺6 照昭灬9 分八刀2 员口贝3 灾宀火3 灭一火1 热执灬6 窗穴囱5 忘亡心3 急刍心5 丛从一4 窝穴呙5 百一白1 票覀示6 奇大可3 宝宀玉3 宠宀龙3 梦林夕8 容宀谷3 茄艹加3 芽艹牙3 萝艹罗3 煮者灬8 实宀头3 英艹央3 架加木5 箱⺮相6 盒合皿6
  案安木6 筝⺮争6 费弗贝5 全人王2`; // one on top of the other
const WRAP = `
  过寸辶3 进井辶4 远元辶4 近斤辶4 送关辶6 递弟辶7 迷米辶6 逛狂辶7 运云辶4 追𠂤辶6 迎卬辶4 道首辶9 这文辶4 还不辶4 边力辶2 选先辶6 适舌辶6 遍扁辶9 连车辶4 问门口3 间门日3 闻门耳3 闪门人3 闹门市3 床广木3 店广占3 座广坐3 房户方4 屋尸至3 尾尸毛3 病疒丙5 厅厂丁2 起走己7 趣走取7
  爬爪巴4 翅支羽4 愿原心10`; // one around the other

// character -> { parts: [first drawn, second], first: strokes in the first, way }
export const SPLITS = Object.fromEntries([["side", SIDE], ["stack", STACK], ["wrap", WRAP]].flatMap(([way, list]) => list.trim().split(/\s+/).map((t) => { const [c, a, b, ...n] = [...t]; return [c, { parts: [a, b], first: +n.join(""), way }]; })));

// A shared part, what it means, and the characters where that meaning (or for 青 the sound) really shows.
export const FAMILIES = [
  { part: "氵", zh: "水 shuǐ", en: "water", kids: "河海汤洗泡汁游汽油温湿淋池清泥澡漂泳沙浇滴浪流渴", hint: "These three drops are water. A new word with them may be about something wet." },
  { part: "扌", zh: "手 shǒu", en: "hand", kids: "打找拍抱拉推抓扫扶拾抹折接捉排护摸掉搭捏拼抢撞拔摘挖持指捡摇", hint: "This is a hand. A new word with it may be something you do with your hands." },
  { part: "口", zh: "口 kǒu", en: "mouth", kids: "吃喝唱叫吹吐吵响味吗吧呢啊哪咖啡", hint: "This is a mouth. A new word with it may be about eating, talking or a sound." },
  { part: "讠", zh: "说 shuō", en: "speech", kids: "说话语讲请谢谁课认读记试让许识讨诉", hint: "This one is about words. A new word with it may be about talking or learning." },
  { part: "亻", zh: "人 rén", en: "person", kids: "你他们体伙伴作做伯位住借停伸像倒健保低", hint: "This is a person standing. A new word with it may be about people." },
  { part: "木", zh: "木 mù", en: "wood, tree", kids: "树林校椅桥楼杯梯棵枝机棋根架案桶植", hint: "This is a tree. A new word with it may be a tree or something made of wood." },
  { part: "辶", zh: "走 zǒu", en: "going", kids: "过进远近送递迷逛运追迎道", hint: "This is a road with someone walking. A new word with it may be about going somewhere." },
  { part: "女", zh: "女 nǚ", en: "woman", kids: "妈姐妹奶她好婆姨娃", hint: "This is a woman. A new word with it may be someone in a family." },
  { part: "艹", zh: "草 cǎo", en: "plants", kids: "花草菜苗苦蓝茄芽萝", hint: "This is grass growing. A new word with it may be a plant." },
  { part: "日", zh: "日 rì", en: "sun, day", kids: "明早晚昨星时晴暗", hint: "This is the sun. A new word with it may be about light or time." },
  { part: "纟", zh: "线 xiàn", en: "thread", kids: "红给组级绿线结纸绳细绘", hint: "This is a thread. A new word with it may be about string, cloth or colour." },
  { part: "忄", zh: "心 xīn", en: "heart", kids: "快忙怕情懂怪惜", hint: "This is a heart standing up. A new word with it may be about a feeling." },
  { part: "足", zh: "足 zú", en: "foot", kids: "跑跳路跟踢踏", hint: "This is a foot. A new word with it may be something you do with your feet." },
  { part: "犭", zh: "狗 gǒu", en: "animal", kids: "狗猫狮猪", hint: "This is an animal. A new word with it may be one too." },
  { part: "饣", zh: "食 shí", en: "food", kids: "饭饿饱饼饮馆", hint: "This is food. A new word with it may be about eating." },
  { part: "火", zh: "火 huǒ", en: "fire", kids: "灯炒炸烤灾灭", hint: "This is fire. A new word with it may be about light or something hot." },
  { part: "虫", zh: "虫 chóng", en: "insect", kids: "蚂蚁蜂蛙蛋", hint: "This is a little creature. A new word with it may be one that crawls or hops." },
  { part: "青", zh: "青 qīng", en: "the sound qing", kids: "请清情晴睛静猜", hint: "This part gives the sound. Say them all: most of them sound like qing." },
].map((f) => ({ ...f, kids: [...f.kids].map((c) => WORDS.find((w) => w.hanzi === c)) }));
