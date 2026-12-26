// Characters that look alike, for the White Bone Demon's disguises. All from the MOE lists; ones that sound the same are left out when asked.
export const ALIKE = (
  "大太天人 木本禾米末 日目白自旧 石右古有左 土士工王五 口日回四 你他 他她地池 妈姐奶女好 门问间们闻闹 爸爷把爬吧 上下土 小少水 牛午半平干 手毛 鸟马乌岛 刀力九几 几儿元 子字学 己巴记 田甲电 雨两雷 早草 " +
  "花草苗菜茶 晚兔 云去元 见贝现 回因园国圆 圆圈园围 同周 左右在有 青请晴睛情清 饭饿饱饼饮 洗先 冲汤凉冰冷 喝渴 跑抱泡包饱 快块筷 甜苦甘 生星 拍怕伯抱 户房 进近还这远运 爪瓜抓 各客 今会合个 明朋月 " +
  "月用朋 友反发 床店庆 坏对杯 叫听 眼睛晴 狗猫狮 说话讲请认 真直 又叉 白百 作昨怎 红绿给 菜彩采 笔笑第 完玩元园 水冰永 里黑 东车乐 西四 鸡鸭鸟 身再 巾布 暗音 蚂蚁 吵炒 住往主位 扁遍 票漂 厕厅 " +
  "倒到 处外 该孩 海每 争净静 级极 吃吹 响向 低纸 跟根很 棵课果 灯打 烤考老 全金 定完 空穿窗 剪前 宠龙 从丛众 坡破 牙芽穿 灾火灭 丢去 弟第 香看 坐座 丑五 拔找 找我 您你 和香 场汤"
).split(" ");

export const alikeOf = (hanzi) => [...new Set(ALIKE.filter((group) => group.includes(hanzi)).join(""))].filter((c) => c !== hanzi);
