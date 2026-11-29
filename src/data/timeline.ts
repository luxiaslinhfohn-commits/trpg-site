export type TimelineEvent = {
  date: string;
  title: string;
  description: string;
  kind?: 'session' | 'world' | 'mystery';
  session?: string;
  campaign?: string;
  module?: string;
};

export const TIMELINE: TimelineEvent[] = [
  // ---- 战役一 · 阿卡姆余烬 ----
  {
    date: '1925-09-12',
    title: '一封没有寄件人的信',
    description: '伊莱亚斯收到一封来自阿卡姆的信，信纸边缘有盐渍，落款处只有一个螺旋状的印记。',
    kind: 'mystery',
    session: 'the-letter',
    campaign: 'arkham-embers',
    module: 'fog-port',
  },
  {
    date: '1925-09-18',
    title: '抵达阿卡姆',
    description: '调查员们在阿卡姆车站汇合。雨下了整整三天，站台上的钟停在凌晨两点十七分。',
    kind: 'session',
    session: 'arrival',
    campaign: 'arkham-embers',
    module: 'fog-port',
  },
  {
    date: '1925-09-20',
    title: '密斯卡托尼克大学西翼',
    description: '在废弃的西翼里，调查员们发现了失踪教授留下的半页笔记，以及一扇不该存在的门。',
    kind: 'session',
    session: 'the-letter',
    campaign: 'arkham-embers',
    module: 'fog-port',
  },
  {
    date: '1925-09-27',
    title: '地下墓穴的低语',
    description: '教堂地下的墓穴比地图上标注的深得多。有人听见墙后传来潮水声。',
    kind: 'session',
    session: 'the-crypt',
    campaign: 'arkham-embers',
    module: 'tide-gate',
  },
  {
    date: '1925-10-03',
    title: '银钥匙易主',
    description: '银钥匙被带出墓穴，但它的形状在月光下发生了变化。没有人愿意承认自己碰过它。',
    kind: 'mystery',
    campaign: 'arkham-embers',
    module: 'tide-gate',
  },
  {
    date: '1925-10-11',
    title: '阿卡姆之夜',
    description: '雾从河面漫上来，街灯一盏接一盏熄灭。调查员们必须在午夜前做出选择。',
    kind: 'session',
    session: 'arkham-night',
    campaign: 'arkham-embers',
    module: 'tide-gate',
  },
  {
    date: '1925-10-19',
    title: '档案馆的火',
    description: '一场原因不明的大火烧毁了报社地下室。灰烬里留下了不属于任何已知文字的符号。',
    kind: 'world',
    campaign: 'arkham-embers',
    module: 'tide-gate',
  },
  {
    date: '1925-11-02',
    title: '下一次潮汐',
    description: '有人在码头看见失踪的教授。他站在水面上，朝调查员们招手。',
    kind: 'mystery',
    campaign: 'arkham-embers',
    module: 'tide-gate',
  },

  // ---- 战役二 · 静默号 ----
  {
    date: '1928-03-02',
    title: '静默号离岸',
    description: '五个人登上货轮，名单上只有四个名字。吃水线停在第二道刻度。',
    kind: 'session',
    session: 'boarding',
    campaign: 'silent-voyage',
    module: 'waterline',
  },
  {
    date: '1928-03-04',
    title: '第三道刻度',
    description: '抽水机从未停过，可水位每夜下降一格。底舱多出十七双朝内的湿鞋。',
    kind: 'session',
    session: 'hold',
    campaign: 'silent-voyage',
    module: 'waterline',
  },
  {
    date: '1928-03-05',
    title: '第五个乘客',
    description: '埃德加的船票是真的，港口却没有存根。他的铺位从未使用，却人人记得他下过底舱。',
    kind: 'mystery',
    campaign: 'silent-voyage',
    module: 'waterline',
  },
];
