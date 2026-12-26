// Characters pupils learn to write (识写字) in the MOE 2024 《欢乐伙伴2.0》 lists, one line per lesson.
// Many of the P2 ones are already read in P1, so the writing level is not the reading level.
import { WORDS } from "./words.js";

const P1 = [
  "一二五口人",
  "木土八也不女儿",
  "力禾几七个可去",
  "日子车四十巴士只",
  "山羊毛王三书早午",
  "田刀在上下大小来",
  "开火关两长广多少",
  "目手本工门见又头",
  "牛贝六支九什么文",
  "月天水寸正反白古",
  "后左右中间面的同学画回",
  "包半元吃干肉虫今米豆",
  "用牙巾以要东西雨马先点",
  "是皮衣和里尺还自己好",
  "生果汁买斤它办法看",
  "父母她他会你们爸妈打",
  "昨明给快乐没有这老师每",
  "爪尖气玩我弟妹站叫再",
  "公园姐哥习起到高兴心",
];
const P2 = [
  "外亲兄合很出对年专听",
  "平全家花时龙拿说身体业",
  "杯送主汽把朋友耳舌各非常",
  "片林色共页太阳云朵红",
  "音边向足往运动奶从笑",
  "坐校走行才安光美丽跑",
  "饭青星期香进物分完",
  "爷卖种员发坏抓怕房住",
  "乌电闪风带伞放问忘记",
  "飞鱼请鸟叶捉地方喜欢",
  "过机吗块跟跳象石更",
  "永远百岁吹卡写想宝",
  "猫爱狗总医丢那兔前",
  "难易争吵伤笔容作草",
  "黄菜扁瓜甜比哭黑考",
  "声话借次首英故事样具",
  "夜市炸鸡球楼灯排",
  "海步游泳区现处树净",
  "洗冲告诉活连忙凉脸",
];

const find = (list) => [...list.join("")].map((hanzi) => WORDS.find((w) => w.hanzi === hanzi));
export const WRITE = { P1: find(P1), P2: find(P2) };
export const writeLevel = (word) => ["P1", "P2"].find((l) => WRITE[l].includes(word)); // undefined: reading only
export const WRITE_LESSONS = [...P1.map((chars, i) => [`P1 Lesson ${i + 1}`, chars]), ...P2.map((chars, i) => [`P2 Lesson ${i + 1}`, chars])];
