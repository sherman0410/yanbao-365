(function () {
  "use strict";

  var ANNIVERSARY_TS = Date.parse("2027-01-01T00:00:00+08:00");
  var VOICE_SRC = "assets/voice.mp3";

  /* ========================================================================
     一周年礼物盲盒 · GIFTS CONFIG
     每个礼物：
       id      唯一标识（用于记住是否已拆开，改动后会重新变成未拆开）
       title   礼物名称
       note    老陈写给嫣宝的一句话
       img     礼物图片路径，例如 "assets/gift-1.jpg"；留空 "" 则显示鎏金占位插画
       arrival 可选，例如 "快递正在奔向你 · 预计 1 月 3 日到"；留空 "" 则不显示
     注意：不要填写价格、店铺名、订单号或淘宝/抖音链接。
     ======================================================================== */
  var GIFTS = [
    {
      id: "gift-1",
      title: "我的声音 · 随身版",
      note: "以后隔着距离打电话，我的声音就住在你耳朵里，想我的时候戴上就好。",
      img: "assets/gift-1.jpg",
      arrival: "今天会送到你手上 · 一周年当天的惊喜，签收后记得拍给我看"
    },
    {
      id: "gift-2",
      title: "0.03mm 的甜",
      note: "世界上最薄的巧克力，配上我最厚的偏爱，一口一口慢慢吃。",
      img: "assets/gift-2.jpg",
      arrival: "今天会送到你手上 · 一周年当天的惊喜，签收后记得拍给我看"
    },
    {
      id: "gift-3",
      title: "不用剥壳的偏爱",
      note: "知道你爱吃又嫌麻烦，这次连壳都帮你去好了，想吃就拆一包。",
      img: "assets/gift-3.jpg",
      arrival: "今天会送到你手上 · 一周年当天的惊喜，签收后记得拍给我看"
    },
    {
      id: "gift-4",
      title: "四种颜色的甜",
      note: "一盒里有四种颜色的草莓，就像我们这一年的春夏秋冬，每一种都甜。",
      img: "assets/gift-4.jpg",
      arrival: "今天会送到你手上 · 一周年当天的惊喜，签收后记得拍给我看"
    }
  ];

  /* ========================================================================
     1. DATA: 6 COUNTDOWN STARS, 4 SEASONS + 19 REAL MEMORIES, 3 COUPLE QUESTIONS
     ======================================================================== */

  var COUNTDOWN_STARS = [
    {
      id: 1,
      dateLabel: "12.26",
      shortTitle: "第一颗星 · 偏爱",
      unlockTs: Date.parse("2026-12-26T00:00:00+08:00"),
      x: 22,
      y: 12,
      heading: "距一周年 · 倒数第 6 天",
      body: "嫣宝，刚过完圣诞节，又开始倒数我们的第一个一周年了。这一年里最让我心安的事，就是不管我忙到多晚，回头看手机总能看见你。接下来的每一天，零点记得来看一颗我藏给你的星星。"
    },
    {
      id: 2,
      dateLabel: "12.27",
      shortTitle: "第二颗星 · 甜意",
      unlockTs: Date.parse("2026-12-27T00:00:00+08:00"),
      x: 78,
      y: 25,
      heading: "距一周年 · 倒数第 5 天",
      body: "今天翻了翻我们这一年的聊天记录，从八月第一杯奶茶到立秋降温时的热甜，原来这么多细碎的小瞬间凑在一起，就成了最甜的一年。以后换季降温，我依然第一个惦记你。"
    },
    {
      id: 3,
      dateLabel: "12.28",
      shortTitle: "第三颗星 · 牵手",
      unlockTs: Date.parse("2026-12-28T00:00:00+08:00"),
      x: 24,
      y: 46,
      heading: "距一周年 · 倒数第 4 天",
      body: "低头看指尖的同款对戒，还有成双成对的奔驰小熊和特斯拉小熊，就会觉得哪怕不在同一座城市，你也一直陪在我身旁。距离从来没冲淡过我们的默契，反而让我更确定就是你。"
    },
    {
      id: 4,
      dateLabel: "12.29",
      shortTitle: "第四颗星 · 宠溺",
      unlockTs: Date.parse("2026-12-29T00:00:00+08:00"),
      x: 77,
      y: 66,
      heading: "距一周年 · 倒数第 3 天",
      body: "其实哄嫣宝开心是我这一年最拿手、也最乐此不疲的事。不管是一辆拉风的赛车红法拉利、一把心仪的苏尔南，还是日常里一句直白的 520 爱你哦，只要你笑起来，我就觉得一切都值。"
    },
    {
      id: 5,
      dateLabel: "12.30",
      shortTitle: "第五颗星 · 看雪",
      unlockTs: Date.parse("2026-12-30T00:00:00+08:00"),
      x: 28,
      y: 86,
      heading: "距一周年 · 倒数第 2 天",
      body: "毛茸茸的新雪鞋已经准备好了，2027 年的愿望清单第一条，就是带你去真正的雪原看一场大雪。这个冬天，想和你一起看雪，也想和你一起慢慢变老。"
    },
    {
      id: 6,
      dateLabel: "12.31",
      shortTitle: "第六颗星 · 跨年",
      unlockTs: Date.parse("2026-12-31T00:00:00+08:00"),
      x: 74,
      y: 89,
      heading: "距一周年 · 今夜零点见",
      body: "2026 年的最后一天啦，我的嫣宝。今晚零点钟声响起的时候，我们的 365 天时光宇宙就会完全点亮——四季长廊、19 个珍藏瞬间，还有我藏在最后的秘密信和约定，都在零点等你。"
    }
  ];

  var SEASONS = [
    {
      key: "spring",
      num: "CHAPTER 01 · SPRING",
      title: "春 · 初遇与心动",
      desc: "像晴天游乐园与云端玫瑰花雨，一切美好都从牵起你手的那一刻开始。",
      memories: [
        {
          file: "photo-4.jpg",
          title: "彩虹泡泡游乐园",
          caption: "和你在一起的时候，世界永远像晴天游乐园一样快乐。",
          alt: "两人在充满泡泡和彩虹的游乐园里的开心合影",
          frame: "normal"
        },
        {
          file: "photo-5.jpg",
          title: "云端玫瑰花雨",
          caption: "在云层之上的城市天台，把漫天玫瑰与心动都捧给你。",
          alt: "云端高楼天台与漫天红玫瑰花瓣中的献花瞬间",
          frame: "normal"
        },
        {
          file: "photo-7.jpg",
          title: "指尖同款约定",
          caption: "不管在路上还是在身旁，同款对戒永远替我们牵着手。",
          alt: "两人的手佩戴同款情侣对戒的拼图合影",
          frame: "normal"
        },
        {
          file: "photo-8.jpg",
          title: "我们的两只小熊",
          caption: "一只奔驰小熊，一只特斯拉小熊，一对成双的可爱陪伴。",
          alt: "奔驰小熊与特斯拉小熊情侣公仔拼图",
          frame: "normal"
        }
      ]
    },
    {
      key: "summer",
      num: "CHAPTER 02 · SUMMER",
      title: "夏 · 偏爱与甜意",
      desc: "盛夏的萤火与晚风里，藏着一句句直白的 520、第一杯奶茶与明目张胆的偏爱。",
      memories: [
        {
          file: "photo-15.jpg",
          title: "520 · 爱你哦",
          caption: "简单直接的一句爱你哦，就是一整天最好的心情。",
          alt: "520 元转账和爱你哦的聊天截图",
          frame: "wide"
        },
        {
          file: "photo-10.jpg",
          title: "赛车红法拉利",
          caption: "哄嫣宝开心，永远把最拉风的偏爱留给你。",
          alt: "和平精英法拉利 Roma 赛车红载具皮肤截图",
          frame: "normal"
        },
        {
          file: "photo-11.jpg",
          title: "女皇殿下的 666",
          caption: "仪式感满满的一笔 666，愿我们一直顺顺利利。",
          alt: "女皇殿下发出的 666 元微信转账记录",
          frame: "wide"
        },
        {
          file: "photo-12.jpg",
          title: "心仪的苏尔南",
          caption: "特殊的日子，把你心仪已久的礼物亲手送到你手里。",
          alt: "特殊日子赠送苏尔南怒嚎手枪礼物的纪念截图",
          frame: "normal"
        },
        {
          file: "photo-13.jpg",
          title: "八月第一杯奶茶",
          caption: "进入新月份的第一个甜，永远不会缺席。",
          alt: "八月第一杯奶茶红包与聊天截图",
          frame: "wide"
        }
      ]
    },
    {
      key: "autumn",
      num: "CHAPTER 03 · AUTUMN",
      title: "秋 · 细水与长流",
      desc: "落日、红枫、明灯与换季的热甜，让相伴变成最笃定的日常。",
      memories: [
        {
          file: "photo-14.jpg",
          title: "立秋第一杯奶茶",
          caption: "换季降温的时候，总有你惦记着递来一杯热甜。",
          alt: "立秋第一杯奶茶红包与聊天截图",
          frame: "wide"
        },
        {
          file: "photo-6.jpg",
          title: "粉月红枫水镜",
          caption: "大月亮与红枫映在水面，仙境再美也不及你在身旁。",
          alt: "粉色满月与红枫倒映水面的梦幻合影",
          frame: "normal"
        },
        {
          file: "photo-2.jpg",
          title: "落日心形冰湖",
          caption: "金橘色余晖洒在心形冰池上，连水里的鱼都游得很慢。",
          alt: "两人在落日余晖下的心形冰湖旁相伴",
          frame: "normal"
        },
        {
          file: "photo-1.jpg",
          title: "万盏天灯之下",
          caption: "满天明灯与星海作证，愿岁岁年年都并肩祈愿。",
          alt: "两人在满天飞舞的孔明灯与星空下并肩祈愿",
          frame: "normal"
        }
      ]
    },
    {
      key: "winter",
      num: "CHAPTER 04 · WINTER",
      title: "冬 · 初雪与相守",
      desc: "雪原暖阳、新雪鞋和双城同步电影，把这一整年稳稳送进 2027。",
      memories: [
        {
          file: "photo-3.jpg",
          title: "雪原心形冰拱",
          caption: "冬日暖阳里的温柔摸头，把整个雪季都晒暖了。",
          alt: "雪原水晶心形拱门下的温柔摸头合影",
          frame: "normal"
        },
        {
          file: "photo-16.jpg",
          title: "十二月与你",
          caption: "老陈与嫣宝——这个冬天，想和你一起看雪，也想和你一起变老。",
          alt: "十二月与你老陈与嫣宝的情侣纪念卡片",
          frame: "normal"
        },
        {
          file: "photo-17.jpg",
          title: "冬日滑雪装备",
          caption: "毛茸茸的新雪鞋和 2125 的宠爱，准备一起奔赴下一场冬日雪场。",
          alt: "白色滑雪靴礼物与 2125 元转账记录合影",
          frame: "portrait"
        },
        {
          file: "photo-9.jpg",
          title: "跨年同步电影",
          caption: "接下来是雪花、圣诞、新年，和更好的我们。",
          alt: "跨年同步看疯狂动物城 2 的双城电影票拼图",
          frame: "normal"
        },
        {
          file: "photo-18.jpg",
          title: "她寄来的蛋白粉",
          caption: "怕我练得辛苦又吃不好，连蛋白粉都替我挑好了。这罐我会一勺一勺喝完，把身体练好，陪你更久。",
          alt: "嫣宝寄来的 YAMAMOTO 蛋白粉",
          frame: "portrait"
        },
        {
          file: "photo-19.jpg",
          title: "早晚两次的想念",
          caption: "早上刷牙想你一次，晚上刷牙再想你一次。这大概是你最聪明的一招。",
          alt: "嫣宝送的松下电动牙刷与打开的收纳盒",
          frame: "portrait"
        }
      ]
    }
  ];

  var QUIZ_QUESTIONS = [
    {
      q: "Q1 · 这一年里，每次月初和换季降温，老陈最不会缺席的小甜头是？",
      options: [
        { text: "八月和立秋的第一杯奶茶", ok: true, msg: "答对啦！换季和月初的第一个甜，永远留给嫣宝 ✨" },
        { text: "凌晨三点的纯冰美式", ok: false, msg: "哈哈太苦啦，老陈只舍得给嫣宝递甜的，再选一次～" },
        { text: "一杯平平无奇的白开水", ok: false, msg: "哪有这么敷衍，想想八月和立秋那两杯热甜～" }
      ]
    },
    {
      q: "Q2 · 十二月里，老陈给嫣宝准备了毛茸茸的新雪鞋，是想一起奔赴哪里？",
      options: [
        { text: "去大沙漠骑骆驼看仙人掌", ok: false, msg: "穿毛茸茸的新雪鞋去沙漠会热坏的，再想想～" },
        { text: "一起去冬日雪场看雪、也一起慢慢变老", ok: true, msg: "完全正确！新雪鞋已经就位，等我们一起去雪原 ❄️" },
        { text: "去热带海岛晒太阳", ok: false, msg: "新雪鞋是为冬天的雪季准备的呀，再点一次～" }
      ]
    },
    {
      q: "Q3 · 2027 年，老陈最想和嫣宝一起做的事是？",
      options: [
        { text: "一起看雪、一起跨年、一直牵着手变老", ok: true, msg: "解锁成功！欢迎进入我们的一周年终极星匣 🎆" },
        { text: "把所有偏爱、浪漫和好运都继续留给嫣宝", ok: true, msg: "解锁成功！欢迎进入我们的一周年终极星匣 🎆" },
        { text: "以上全部，并且岁岁年年都要算上", ok: true, msg: "满分通关！欢迎进入我们的一周年终极星匣 🎆" }
      ]
    }
  ];

  // Flatten all 19 memories for lightbox navigation
  var ALL_MEMORIES = [];
  for (var si = 0; si < SEASONS.length; si++) {
    for (var mi = 0; mi < SEASONS[si].memories.length; mi++) {
      var item = SEASONS[si].memories[mi];
      ALL_MEMORIES.push({
        file: item.file,
        title: item.title,
        caption: item.caption,
        alt: item.alt,
        frame: item.frame,
        seasonTitle: SEASONS[si].title
      });
    }
  }

  /* ========================================================================
     2. STATE & TIME HANDLING
     ======================================================================== */

  var VOUCHERS = [
    {
      id: "snow",
      icon: "❄️",
      title: "冬日雪原之旅券",
      desc: "一起去看一场真正的大雪，穿新雪鞋踩出两串脚印",
      code: "YB-2027-01"
    },
    {
      id: "milktea",
      icon: "🧋",
      title: "全年换季奶茶券",
      desc: "每一个换季、立秋和想喝甜的瞬间，第一时间送达",
      code: "YB-2027-02"
    },
    {
      id: "movie",
      icon: "🎬",
      title: "双城同步电影券",
      desc: "不管隔多远，零点场和想看的电影我都陪你一起看",
      code: "YB-2027-03"
    },
    {
      id: "hug",
      icon: "🤍",
      title: "无条件偏爱拥抱券",
      desc: "随时生效，无限次使用，永远站在你这边",
      code: "YB-2027-04"
    }
  ];

  var state = {
    mode: "countdown", // "countdown" | "anniversary"
    activeTheme: "countdown",
    tunnelBuilt: false,
    curtainOpened: false,
    openingInProgress: false,
    warpBoost: 0,
    quizIndex: 0,
    quizUnlocked: false,
    lightboxIndex: 0,
    moviePlaying: false,
    movieTimer: null,
    seenMemories: {},
    collectorUnlocked: false,
    claimedVouchers: {},
    yanbaoWish: "",
    boardingTorn: false,
    giftsOpened: {},
    musicPlaying: false,
    voicePlaying: false
  };

  function loadPersistedState() {
    try {
      var rawSeen = window.localStorage.getItem("yb365_seen_memories");
      if (rawSeen) {
        var arr = JSON.parse(rawSeen);
        if (Array.isArray(arr)) {
          for (var i = 0; i < arr.length; i++) {
            state.seenMemories[arr[i]] = true;
          }
        }
      }
      state.collectorUnlocked = window.localStorage.getItem("yb365_collector_unlocked") === "1";
      var rawV = window.localStorage.getItem("yb365_vouchers");
      if (rawV) {
        var vObj = JSON.parse(rawV);
        if (vObj && typeof vObj === "object") state.claimedVouchers = vObj;
      }
      state.yanbaoWish = window.localStorage.getItem("yb365_yanbao_wish") || "";
      state.boardingTorn = window.localStorage.getItem("yb365_boarding_torn") === "1";
      var rawG = window.localStorage.getItem("yb365_gifts_opened");
      if (rawG) {
        var gObj = JSON.parse(rawG);
        if (gObj && typeof gObj === "object") state.giftsOpened = gObj;
      }
    } catch (e) {}
    if (state.collectorUnlocked && getSeenCount() < ALL_MEMORIES.length) {
      state.collectorUnlocked = false;
    }
  }

  function saveSeenMemories() {
    try {
      var list = [];
      for (var k in state.seenMemories) {
        if (Object.prototype.hasOwnProperty.call(state.seenMemories, k) && state.seenMemories[k]) {
          list.push(Number(k));
        }
      }
      window.localStorage.setItem("yb365_seen_memories", JSON.stringify(list));
      if (state.collectorUnlocked) {
        window.localStorage.setItem("yb365_collector_unlocked", "1");
      }
    } catch (e) {}
  }

  function saveVouchers() {
    try {
      window.localStorage.setItem("yb365_vouchers", JSON.stringify(state.claimedVouchers));
    } catch (e) {}
  }


  function getNowTs() {
    return Date.now();
  }

  /* ========================================================================
     3. AMBIENT MULTI-SEASON STARFIELD, PARTICLES & FIREWORKS CANVAS
     ======================================================================== */

  var THEMES = {
    countdown: { top: [10, 12, 32], mid: [18, 16, 46], bot: [8, 7, 20], particle: "star" },
    spring:    { top: [34, 15, 42], mid: [52, 22, 52], bot: [16, 10, 26], particle: "sakura" },
    summer:    { top: [10, 22, 52], mid: [14, 34, 68], bot: [8, 12, 28], particle: "firefly" },
    autumn:    { top: [46, 16, 28], mid: [66, 28, 30], bot: [18, 10, 18], particle: "maple" },
    winter:    { top: [12, 26, 52], mid: [20, 42, 74], bot: [10, 15, 30], particle: "snow" },
    finale:    { top: [48, 14, 30], mid: [30, 12, 34], bot: [12, 8, 20], particle: "gold" }
  };

  var canvas = document.getElementById("cosmos-canvas");
  var ctx = canvas.getContext("2d");
  var cw = 390;
  var ch = 844;
  var dpr = 1;
  var currentRgb = {
    top: [10, 12, 32],
    mid: [18, 16, 46],
    bot: [8, 7, 20]
  };
  var bgStars = [];
  var floaters = [];
  var fireworks = [];
  var shootingStars = [];
  var rafId = null;

  function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    cw = window.innerWidth || 390;
    ch = window.innerHeight || 844;
    canvas.width = Math.floor(cw * dpr);
    canvas.height = Math.floor(ch * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initParticles() {
    bgStars = [];
    for (var i = 0; i < 85; i++) {
      bgStars.push({
        x: Math.random() * cw,
        y: Math.random() * ch,
        r: 0.6 + Math.random() * 1.5,
        phase: Math.random() * Math.PI * 2,
        speed: 0.012 + Math.random() * 0.025
      });
    }
    floaters = [];
    for (var j = 0; j < 28; j++) {
      floaters.push({
        x: Math.random() * cw,
        y: Math.random() * ch,
        vx: (Math.random() - 0.5) * 0.45,
        vy: 0.25 + Math.random() * 0.55,
        size: 2 + Math.random() * 3.8,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.03,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function launchFirework(x, y, count) {
    var cx = typeof x === "number" ? x : cw * (0.2 + Math.random() * 0.6);
    var cy = typeof y === "number" ? y : ch * (0.16 + Math.random() * 0.34);
    var n = count || 36;
    var palette = ["#fff6d6", "#f6d88b", "#ffb8d0", "#ffd27d", "#ffffff"];
    for (var i = 0; i < n; i++) {
      var ang = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.18;
      var spd = 1.4 + Math.random() * 3.6;
      fireworks.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        alpha: 1,
        decay: 0.014 + Math.random() * 0.012,
        size: 1.6 + Math.random() * 2.2,
        color: palette[i % palette.length]
      });
    }
  }

  function launchFireworkSalvo(rounds) {
    var total = rounds || 4;
    for (var i = 0; i < total; i++) {
      (function (idx) {
        setTimeout(function () {
          launchFirework(cw * (0.22 + Math.random() * 0.56), ch * (0.15 + Math.random() * 0.32), 40);
        }, idx * 280);
      })(i);
    }
  }

  function launchGoldenWishStar() {
    shootingStars.push({
      x: cw * 0.12,
      y: ch * 0.18,
      vx: 11.5,
      vy: 4.8,
      len: 130,
      life: 1
    });
    launchFirework(cw * 0.72, ch * 0.34, 42);
  }

  function lerpArr(curr, target, t) {
    for (var i = 0; i < 3; i++) {
      curr[i] += (target[i] - curr[i]) * t;
    }
  }

  function rgbStr(a) {
    return "rgb(" + Math.round(a[0]) + "," + Math.round(a[1]) + "," + Math.round(a[2]) + ")";
  }

  function drawFrame() {
    var theme = THEMES[state.activeTheme] || THEMES.countdown;
    lerpArr(currentRgb.top, theme.top, 0.045);
    lerpArr(currentRgb.mid, theme.mid, 0.045);
    lerpArr(currentRgb.bot, theme.bot, 0.045);

    var grad = ctx.createLinearGradient(0, 0, 0, ch);
    grad.addColorStop(0, rgbStr(currentRgb.top));
    grad.addColorStop(0.55, rgbStr(currentRgb.mid));
    grad.addColorStop(1, rgbStr(currentRgb.bot));
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, cw, ch);

    // Subtle warm radial glow near top center
    var glow = ctx.createRadialGradient(cw * 0.5, ch * 0.18, 10, cw * 0.5, ch * 0.18, cw * 0.72);
    glow.addColorStop(0, "rgba(246, 216, 139, 0.11)");
    glow.addColorStop(1, "rgba(246, 216, 139, 0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, cw, ch);

    // Twinkling stars
    for (var i = 0; i < bgStars.length; i++) {
      var s = bgStars[i];
      s.phase += s.speed;
      var a = 0.28 + 0.62 * (0.5 + 0.5 * Math.sin(s.phase));
      ctx.fillStyle = "rgba(255, 246, 224, " + a.toFixed(2) + ")";
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Occasional shooting star
    if (Math.random() < 0.006 && shootingStars.length < 2) {
      shootingStars.push({
        x: Math.random() * cw * 0.8 + cw * 0.1,
        y: Math.random() * ch * 0.3,
        vx: -5 - Math.random() * 3,
        vy: 2.2 + Math.random() * 1.5,
        life: 1
      });
    }
    for (var ss = shootingStars.length - 1; ss >= 0; ss--) {
      var st = shootingStars[ss];
      st.x += st.vx;
      st.y += st.vy;
      st.life -= 0.025;
      if (st.life <= 0) {
        shootingStars.splice(ss, 1);
        continue;
      }
      ctx.strokeStyle = "rgba(255, 242, 204, " + (st.life * 0.75).toFixed(2) + ")";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(st.x, st.y);
      ctx.lineTo(st.x - st.vx * 5, st.y - st.vy * 5);
      ctx.stroke();
    }

    // Season-specific floating particles
    var pType = theme.particle;
    for (var j = 0; j < floaters.length; j++) {
      var f = floaters[j];
      f.phase += 0.02;
      f.angle += f.spin;
      if (pType === "firefly") {
        f.x += Math.sin(f.phase) * 0.45;
        f.y -= f.vy * 0.45;
        if (f.y < -12) { f.y = ch + 12; f.x = Math.random() * cw; }
        var fa = 0.25 + 0.7 * (0.5 + 0.5 * Math.sin(f.phase * 2));
        ctx.fillStyle = "rgba(255, 224, 128, " + fa.toFixed(2) + ")";
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.size * 0.7, 0, Math.PI * 2);
        ctx.fill();
      } else {
        f.x += f.vx + Math.sin(f.phase) * 0.3;
        f.y += f.vy;
        if (f.y > ch + 14) { f.y = -14; f.x = Math.random() * cw; }
        if (f.x < -14) f.x = cw + 14;
        if (f.x > cw + 14) f.x = -14;

        ctx.save();
        ctx.translate(f.x, f.y);
        ctx.rotate(f.angle);
        if (pType === "sakura") {
          ctx.fillStyle = "rgba(255, 196, 218, 0.58)";
          ctx.beginPath();
          ctx.ellipse(0, 0, f.size * 1.1, f.size * 0.55, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (pType === "maple") {
          ctx.fillStyle = "rgba(246, 178, 102, 0.58)";
          ctx.beginPath();
          ctx.ellipse(0, 0, f.size * 1.15, f.size * 0.5, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (pType === "snow") {
          ctx.fillStyle = "rgba(235, 245, 255, 0.65)";
          ctx.beginPath();
          ctx.arc(0, 0, f.size * 0.65, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = "rgba(246, 216, 139, 0.48)";
          ctx.beginPath();
          ctx.arc(0, 0, f.size * 0.55, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    // Fireworks particles
    for (var k = fireworks.length - 1; k >= 0; k--) {
      var p = fireworks[k];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.045;
      p.vx *= 0.985;
      p.vy *= 0.985;
      p.alpha -= p.decay;
      if (p.alpha <= 0) {
        fireworks.splice(k, 1);
        continue;
      }
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    rafId = window.requestAnimationFrame(drawFrame);
  }

  /* ========================================================================
     4. GENTLE WEBAUDIO MUSIC BOX SYNTHESIZER (ZERO EXTERNAL FILES)
     ======================================================================== */

  var audioCtx = null;
  var musicTimer = null;
  var melodyIdx = 0;
  // Warm pentatonic music-box arpeggio (Hz)
  var MELODY = [523.25, 659.25, 783.99, 1046.5, 987.77, 783.99, 659.25, 587.33, 440.0, 523.25, 659.25, 880.0, 783.99, 659.25, 587.33, 523.25];

  function ensureAudioCtx() {
    if (!audioCtx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume();
    }
  }

  function playChime(freq, duration, volume) {
    if (!audioCtx) return;
    var now = audioCtx.currentTime;
    var osc = audioCtx.createOscillator();
    var gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume || 0.06, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + (duration || 1.2));
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + (duration || 1.2) + 0.05);
  }

  function startMusic() {
    ensureAudioCtx();
    if (state.musicPlaying) return;
    state.musicPlaying = true;
    updateAudioUI();
    playChime(MELODY[melodyIdx % MELODY.length], 1.4, 0.055);
    melodyIdx++;
    musicTimer = setInterval(function () {
      if (!state.musicPlaying) return;
      playChime(MELODY[melodyIdx % MELODY.length], 1.4, 0.05);
      melodyIdx++;
    }, 680);
  }

  function stopMusic() {
    state.musicPlaying = false;
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
    updateAudioUI();
  }

  function updateAudioUI() {
    var btn = document.getElementById("audio-toggle");
    var lbl = document.getElementById("audio-label");
    if (state.musicPlaying) {
      btn.classList.add("playing");
      lbl.textContent = "播放中";
    } else {
      btn.classList.remove("playing");
      lbl.textContent = "音乐盒";
    }
  }

  /* ========================================================================
     5. TOAST HELPER & IMAGE RETRY HELPER
     ======================================================================== */

  var toastTimer = null;
  function showToast(msg) {
    var el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.add("hidden");
    }, 2600);
  }

  function attachRetry(imgEl, baseSrc) {
    imgEl.setAttribute("data-retry", "0");
    imgEl.onerror = function () {
      var n = parseInt(imgEl.getAttribute("data-retry") || "0", 10) + 1;
      if (n > 3) return;
      imgEl.setAttribute("data-retry", String(n));
      var delays = [600, 1500, 3000];
      setTimeout(function () {
        imgEl.src = baseSrc + "?r=" + n;
      }, delays[n - 1]);
    };
  }

  /* ========================================================================
     6. PART A: 7-DAY COUNTDOWN RENDERING
     ======================================================================== */

  function pad2(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function renderCountdownClock() {
    var now = getNowTs();
    var diff = Math.max(0, ANNIVERSARY_TS - now);
    var totalSec = Math.floor(diff / 1000);
    var days = Math.floor(totalSec / 86400);
    var hours = Math.floor((totalSec % 86400) / 3600);
    var mins = Math.floor((totalSec % 3600) / 60);
    var secs = totalSec % 60;
    document.getElementById("cd-days").textContent = pad2(days);
    document.getElementById("cd-hours").textContent = pad2(hours);
    document.getElementById("cd-mins").textContent = pad2(mins);
    document.getElementById("cd-secs").textContent = pad2(secs);
  }

  function renderConstellation() {
    var now = getNowTs();
    var container = document.getElementById("star-nodes");
    container.innerHTML = "";
    lastStarCount = countUnlockedStars();
    var unlockedCount = 0;

    for (var i = 0; i < COUNTDOWN_STARS.length; i++) {
      (function (star) {
        var isUnlocked = now >= star.unlockTs;
        if (isUnlocked) unlockedCount++;

        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "star-node " + (isUnlocked ? "unlocked" : "locked");
        btn.style.left = star.x + "%";
        btn.style.top = star.y + "%";
        btn.setAttribute("data-star-id", String(star.id));

        btn.innerHTML =
          '<span class="star-orb">' + (isUnlocked ? "&#10022;" : "&#128274;") + "</span>" +
          '<span class="star-meta">' +
            '<span class="star-date">' + star.dateLabel + "</span>" +
            '<span class="star-label">' + (isUnlocked ? star.shortTitle : "零点解锁") + "</span>" +
          "</span>";

        btn.addEventListener("click", function () {
          if (getNowTs() >= star.unlockTs) {
            openNoteModal(star);
            launchFirework(cw * 0.5, ch * 0.3, 24);
          } else {
            btn.classList.remove("shake");
            void btn.offsetWidth;
            btn.classList.add("shake");
            showToast("12 月 " + star.dateLabel.split(".")[1] + " 日 00:00 点亮这颗星星 ✨");
          }
        });

        container.appendChild(btn);
      })(COUNTDOWN_STARS[i]);
    }

    document.getElementById("cd-progress-text").textContent =
      "已点亮 " + unlockedCount + " / " + COUNTDOWN_STARS.length + " 颗倒数星辰";
  }

  function openNoteModal(star) {
    document.getElementById("note-modal-date").textContent = "2026." + star.dateLabel + " · 每日星辰情书";
    document.getElementById("note-modal-title").textContent = star.heading;
    document.getElementById("note-modal-body").textContent = star.body;
    document.getElementById("note-modal").classList.remove("hidden");
    document.body.classList.add("modal-open");
  }

  function closeNoteModal() {
    document.getElementById("note-modal").classList.add("hidden");
    document.body.classList.remove("modal-open");
  }

  function runTeaseCountdown() {
    if (getNowTs() >= ANNIVERSARY_TS) {
      checkTime();
      return;
    }
    document.getElementById("tease-overlay").classList.add("hidden");
    var overlay = document.getElementById("tease-overlay");
    var numEl = document.getElementById("tease-number");
    var capEl = document.getElementById("tease-caption");
    overlay.classList.remove("hidden");
    capEl.textContent = "跨年烟花预演中…";
    var steps = ["3", "2", "1", "2027"];
    var idx = 0;

    function tick() {
      if (state.mode !== "countdown" || getNowTs() >= ANNIVERSARY_TS) {
        overlay.classList.add("hidden");
        return;
      }
      numEl.textContent = steps[idx];
      if (steps[idx] === "2027") {
        capEl.textContent = "1 月 1 日零点一到，我们的 365 天时光宇宙就会为你点亮 ✨";
        launchFireworkSalvo(4);
        ensureAudioCtx();
        playChime(783.99, 1.5, 0.06);
        setTimeout(function () { playChime(1046.5, 1.8, 0.06); }, 180);
        setTimeout(function () {
          overlay.classList.add("hidden");
        }, 2300);
        return;
      }
      ensureAudioCtx();
      playChime(523.25 + idx * 80, 0.6, 0.05);
      idx++;
      setTimeout(tick, 760);
    }
    tick();
  }

  /* ========================================================================
     7. PART B: JAN 1 SEASONAL TIME TUNNEL (BUILT STRICTLY IN ANNIVERSARY MODE)
     ======================================================================== */

  function buildTimeTunnel() {
    if (getNowTs() < ANNIVERSARY_TS || !anniversaryMounted) return;
    if (state.tunnelBuilt) return;
    state.tunnelBuilt = true;

    var root = document.getElementById("seasons-container");
    root.innerHTML = "";
    var globalIdx = 0;

    for (var s = 0; s < SEASONS.length; s++) {
      var season = SEASONS[s];
      var sec = document.createElement("section");
      sec.className = "season-chapter";
      sec.id = "chapter-" + season.key;
      sec.setAttribute("data-season", season.key);

      var header = document.createElement("div");
      header.className = "chapter-header";
      header.innerHTML =
        '<span class="chapter-num">' + season.num + "</span>" +
        '<h2 class="chapter-title">' + season.title + "</h2>" +
        '<p class="chapter-desc">' + season.desc + "</p>";
      sec.appendChild(header);

      var list = document.createElement("div");
      list.className = "memory-list";

      for (var m = 0; m < season.memories.length; m++) {
        (function (mem, memIndex) {
          var card = document.createElement("article");
          card.className = "memory-card" + (state.seenMemories[memIndex] ? " is-seen" : "");
          card.setAttribute("data-mem-index", String(memIndex));

          var stage = document.createElement("div");
          stage.className = "memory-stage";

          var frame = document.createElement("div");
          frame.className = "memory-frame" + (mem.frame === "wide" ? " is-wide" : mem.frame === "portrait" ? " is-portrait" : "");

          var img = document.createElement("img");
          var baseSrc = "assets/" + mem.file;
          img.src = baseSrc;
          img.alt = mem.alt;
          img.loading = "lazy";
          img.decoding = "async";
          attachRetry(img, baseSrc);

          var zoomPill = document.createElement("span");
          zoomPill.className = "memory-zoom-pill";
          zoomPill.textContent = "点图全屏";

          frame.appendChild(img);
          frame.appendChild(zoomPill);
          stage.appendChild(frame);

          stage.addEventListener("click", function () {
            openLightbox(memIndex);
          });

          var body = document.createElement("div");
          body.className = "memory-body";
          body.innerHTML =
            '<span class="memory-index">MEMORY ' + pad2(memIndex + 1) + " / " + ALL_MEMORIES.length + "</span>" +
            '<h3 class="memory-title">' + mem.title + "</h3>" +
            '<p class="memory-caption">' + mem.caption + "</p>";

          card.appendChild(stage);
          card.appendChild(body);
          list.appendChild(card);
        })(season.memories[m], globalIdx);
        globalIdx++;
      }

      sec.appendChild(list);
      root.appendChild(sec);
    }

    initSeasonObserver();
    renderQuiz();
    initVoiceWave();
    renderVouchers();
    updateCollectorUI();
    initHeartbeatSync();
    initBoardingPass();
    initGiftBoxes();
    initWishCapsule();
  }

  function initSeasonObserver() {
    var sections = document.querySelectorAll("[data-season]");
    var railBtns = document.querySelectorAll(".rail-item");

    function setActiveSeason(key) {
      if (state.mode !== "anniversary") return;
      state.activeTheme = key;
      for (var i = 0; i < railBtns.length; i++) {
        if (railBtns[i].getAttribute("data-season") === key) {
          railBtns[i].classList.add("active");
        } else {
          railBtns[i].classList.remove("active");
        }
      }
    }

    if ("IntersectionObserver" in window) {
      var obs = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            var k = entries[i].target.getAttribute("data-season");
            if (k) setActiveSeason(k);
          }
        }
      }, { rootMargin: "-30% 0px -55% 0px", threshold: 0.01 });

      for (var j = 0; j < sections.length; j++) {
        obs.observe(sections[j]);
      }
    }

    for (var b = 0; b < railBtns.length; b++) {
      railBtns[b].addEventListener("click", function () {
        var k = this.getAttribute("data-season");
        var target = document.getElementById("chapter-" + k);
        if (target) {
          var rect = target.getBoundingClientRect();
          var targetY = Math.max(0, window.pageYOffset + rect.top - 132);
          try {
            window.scrollTo({ top: targetY, behavior: "smooth" });
          } catch (e) {
            window.scrollTo(0, targetY);
          }
          setActiveSeason(k);
        }
      });
    }
  }

  /* ========================================================================
     8. FULLSCREEN PHOTO LIGHTBOX
     ======================================================================== */

  function getSeenCount() {
    var count = 0;
    for (var i = 0; i < ALL_MEMORIES.length; i++) {
      if (state.seenMemories[i]) count++;
    }
    return count;
  }

  function updateCollectorUI() {
    var count = getSeenCount();
    var textEl = document.getElementById("collector-text");
    var badgeEl = document.getElementById("collector-badge");
    if (!textEl || !badgeEl) return;
    if (count >= ALL_MEMORIES.length) {
      textEl.textContent = "✨ 已集齐 " + ALL_MEMORIES.length + " / " + ALL_MEMORIES.length + " · 点击重温隐藏彩蛋";
      badgeEl.classList.add("complete");
    } else {
      textEl.textContent = "已点亮 " + count + " / " + ALL_MEMORIES.length + " 个回忆瞬间";
      badgeEl.classList.remove("complete");
    }
  }

  function openCollectorModal() {
    document.getElementById("collector-modal").classList.remove("hidden");
    document.body.classList.add("modal-open");
  }

  function closeCollectorModal() {
    document.getElementById("collector-modal").classList.add("hidden");
    if (document.getElementById("lightbox-modal").classList.contains("hidden")) {
      document.body.classList.remove("modal-open");
    }
  }

  function markMemorySeen(idx) {
    if (!state.seenMemories[idx]) {
      state.seenMemories[idx] = true;
      var card = document.querySelector('.memory-card[data-mem-index="' + idx + '"]');
      if (card) card.classList.add("is-seen");
      var totalSeen = getSeenCount();
      if (totalSeen >= ALL_MEMORIES.length && !state.collectorUnlocked) {
        state.collectorUnlocked = true;
        saveSeenMemories();
        updateCollectorUI();
        stopMovieMode();
        launchFireworkSalvo(6);
        playChime(659.25, 0.7, 0.08);
        setTimeout(function () {
          closeLightbox();
          openCollectorModal();
        }, 420);
        return;
      }
      saveSeenMemories();
      updateCollectorUI();
    }
  }

  function restartMovieProgressBar() {
    var fill = document.getElementById("lb-progress-fill");
    if (!fill) return;
    fill.style.transition = "none";
    fill.style.width = "0%";
    void fill.offsetWidth;
    fill.style.transition = "width 4.2s linear";
    fill.style.width = "100%";
  }

  function startMovieMode(fromStart) {
    state.moviePlaying = true;
    var modal = document.getElementById("lightbox-modal");
    var track = document.getElementById("lb-progress-track");
    var btn = document.getElementById("lb-movie-toggle");
    modal.classList.add("is-movie");
    track.classList.remove("hidden");
    btn.classList.add("playing");
    btn.innerHTML = "&#10074;&#10074; 暂停电影";
    if (fromStart) {
      openLightbox(0, true);
    } else {
      scheduleNextMovieSlide();
    }
  }

  function stopMovieMode() {
    state.moviePlaying = false;
    if (state.movieTimer) {
      clearTimeout(state.movieTimer);
      state.movieTimer = null;
    }
    var modal = document.getElementById("lightbox-modal");
    var track = document.getElementById("lb-progress-track");
    var btn = document.getElementById("lb-movie-toggle");
    if (modal) modal.classList.remove("is-movie");
    if (track) track.classList.add("hidden");
    if (btn) {
      btn.classList.remove("playing");
      btn.innerHTML = "&#9654; 时光电影";
    }
  }

  function scheduleNextMovieSlide() {
    if (state.movieTimer) clearTimeout(state.movieTimer);
    if (!state.moviePlaying) return;
    restartMovieProgressBar();
    state.movieTimer = setTimeout(function () {
      if (!state.moviePlaying) return;
      openLightbox(state.lightboxIndex + 1, true);
    }, 4200);
  }

  function openLightbox(idx, keepMovie) {
    if (!keepMovie && state.moviePlaying) {
      stopMovieMode();
    }
    document.getElementById("lightbox-modal").classList.remove("is-gift");
    state.lightboxIndex = (idx + ALL_MEMORIES.length) % ALL_MEMORIES.length;
    var mem = ALL_MEMORIES[state.lightboxIndex];
    var img = document.getElementById("lightbox-img");
    var baseSrc = "assets/" + mem.file;
    img.style.animation = "none";
    img.src = baseSrc;
    img.alt = mem.alt;
    attachRetry(img, baseSrc);
    void img.offsetWidth;
    img.style.animation = "";
    document.getElementById("lightbox-season").textContent = mem.seasonTitle;
    document.getElementById("lightbox-title").textContent = mem.title;
    document.getElementById("lightbox-caption").textContent = mem.caption;
    document.getElementById("lb-counter").textContent = (state.lightboxIndex + 1) + " / " + ALL_MEMORIES.length;
    document.getElementById("lightbox-modal").classList.remove("hidden");
    document.body.classList.add("modal-open");
    markMemorySeen(state.lightboxIndex);
    if (state.moviePlaying) {
      scheduleNextMovieSlide();
    }
  }

  function openGiftLightbox(gift, src) {
    stopMovieMode();
    var modal = document.getElementById("lightbox-modal");
    modal.classList.add("is-gift");
    var img = document.getElementById("lightbox-img");
    img.style.animation = "none";
    img.src = src;
    img.alt = gift.title || "一周年礼物";
    attachRetry(img, src);
    document.getElementById("lightbox-season").textContent = "ANNIVERSARY GIFT · 一周年礼物";
    document.getElementById("lightbox-title").textContent = gift.title || "";
    document.getElementById("lightbox-caption").textContent = gift.note || "";
    modal.classList.remove("hidden");
    document.body.classList.add("modal-open");
  }

  function closeLightbox() {
    stopMovieMode();
    document.getElementById("lightbox-modal").classList.remove("is-gift");
    document.getElementById("lightbox-modal").classList.add("hidden");
    document.body.classList.remove("modal-open");
  }

  /* ========================================================================
     9. PART C: 3 COUPLE MINI-QUESTIONS + VOICE PLAYER + ULTIMATE LETTER
     ======================================================================== */

  function renderQuiz() {
    if (state.quizUnlocked) return;
    var qObj = QUIZ_QUESTIONS[state.quizIndex];
    document.getElementById("quiz-question").textContent = qObj.q;
    document.getElementById("quiz-feedback").textContent = "";

    var steps = document.querySelectorAll(".quiz-step");
    for (var s = 0; s < steps.length; s++) {
      steps[s].classList.remove("active", "done");
      if (s < state.quizIndex) steps[s].classList.add("done");
      else if (s === state.quizIndex) steps[s].classList.add("active");
    }

    var optsWrap = document.getElementById("quiz-options");
    optsWrap.innerHTML = "";
    for (var i = 0; i < qObj.options.length; i++) {
      (function (opt) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-opt";
        btn.textContent = opt.text;
        btn.addEventListener("click", function () {
          var fb = document.getElementById("quiz-feedback");
          if (opt.ok) {
            btn.classList.add("correct");
            fb.textContent = opt.msg;
            ensureAudioCtx();
            playChime(783.99, 0.9, 0.055);
            var allBtns = optsWrap.querySelectorAll("button");
            for (var k = 0; k < allBtns.length; k++) allBtns[k].disabled = true;

            setTimeout(function () {
              if (state.quizIndex < QUIZ_QUESTIONS.length - 1) {
                state.quizIndex++;
                renderQuiz();
              } else {
                unlockFinale();
              }
            }, 720);
          } else {
            btn.classList.add("wrong");
            fb.textContent = opt.msg;
          }
        });
        optsWrap.appendChild(btn);
      })(qObj.options[i]);
    }
  }

  function unlockFinale() {
    state.quizUnlocked = true;
    document.getElementById("quiz-box").classList.add("hidden");
    var unlocked = document.getElementById("finale-unlocked");
    unlocked.classList.remove("hidden");
    if (VOICE_SRC && !voiceAudioEl) {
      createVoiceAudio();
      voiceAudioEl.preload = "auto";
      try { voiceAudioEl.load(); } catch (err) { voiceFailed = true; }
    }
    state.activeTheme = "finale";
    launchFireworkSalvo(6);

    // Staggered fade-in for the ultimate letter paragraphs
    var paras = document.querySelectorAll("#letter-body p");
    for (var i = 0; i < paras.length; i++) {
      (function (p, idx) {
        setTimeout(function () {
          p.classList.add("visible");
        }, 220 + idx * 260);
      })(paras[i], i);
    }
  }

  // Voice Note Player
  var voiceAudioEl = null;
  var voiceTimer = null;
  var voiceFrame = null;
  var voiceElapsed = 0;
  var voicePlayAttempt = 0;
  var voiceFailed = false;
  var resumeMusicAfterVoice = false;
  var VOICE_DURATION = 40.505;
  var VOICE_FALLBACK_DURATION = 21;
  var VOICE_SUBTITLES = [
    { t: 0.28, text: "我最亲爱的女王殿下，" },
    { t: 2.32, text: "一周年快乐呀！" },
    { t: 4.20, text: "不知不觉呀，我们已经一起走过了" },
    { t: 6.48, text: "整整 365 天。" },
    { t: 8.56, text: "谢谢我家宝宝，" },
    { t: 9.68, text: "这一年里所有的温柔、" },
    { t: 11.48, text: "可爱和偏爱。" },
    { t: 13.50, text: "换季的第一杯奶茶，" },
    { t: 15.10, text: "和每个晚安，" },
    { t: 16.48, text: "我都会一直记得。" },
    { t: 18.10, text: "宝宝给我买的新的雪鞋，" },
    { t: 19.73, text: "我也已经备好了。" },
    { t: 21.55, text: "希望哪一天我们可以一起去看" },
    { t: 24.43, text: "大雪呀。" },
    { t: 25.83, text: "然后宝宝要是想学的话，" },
    { t: 28.51, text: "我也可以教宝宝滑雪。" },
    { t: 30.75, text: "无论隔多远，" },
    { t: 31.91, text: "零点钟声响起时，" },
    { t: 33.84, text: "我都会站在宝宝身边。" },
    { t: 36.16, text: "岁岁年年，" },
    { t: 37.77, text: "我永远最爱我家的佳一宝宝。" }
  ];
  var activeLyricIdx = -1;
  var voiceWaveBars = [];

  function initVoiceWave() {
    var wave = document.getElementById("voice-wave");
    if (wave.children.length > 0) return;
    var heights = [12, 22, 16, 30, 20, 34, 18, 26, 36, 22, 14, 28, 34, 20, 30, 16, 26, 32, 18, 24, 14, 20];
    voiceWaveBars = [];
    for (var i = 0; i < heights.length; i++) {
      var bar = document.createElement("span");
      bar.className = "wave-bar";
      bar.style.height = heights[i] + "px";
      wave.appendChild(bar);
      voiceWaveBars.push({ el: bar, base: heights[i] });
    }
    initVoiceLyrics();
  }

  function initVoiceLyrics() {
    var track = document.getElementById("voice-lyrics-track");
    if (!track || track.children.length > 0) return;
    for (var i = 0; i < VOICE_SUBTITLES.length; i++) {
      var line = document.createElement("div");
      line.className = "voice-lyric-line" + (i === 0 ? " active" : "");
      line.textContent = VOICE_SUBTITLES[i].text;
      track.appendChild(line);
    }
    activeLyricIdx = 0;
    track.style.transform = "translateY(0px)";
  }

  function syncVoiceLyrics(currentSec) {
    var track = document.getElementById("voice-lyrics-track");
    if (!track) return;
    var idx = 0;
    for (var i = 0; i < VOICE_SUBTITLES.length; i++) {
      if (currentSec >= VOICE_SUBTITLES[i].t) idx = i;
    }
    if (idx === activeLyricIdx) return;
    activeLyricIdx = idx;
    var lines = track.children;
    for (var j = 0; j < lines.length; j++) {
      lines[j].classList.toggle("active", j === idx);
    }
    track.style.transform = "translateY(" + (-idx * 28) + "px)";
  }

  function formatSec(sec) {
    var s = Math.max(0, Math.floor(sec));
    return pad2(Math.floor(s / 60)) + ":" + pad2(s % 60);
  }

  function updateVoiceProgress(finished) {
    if (!voiceAudioEl) return;
    var dur = voiceAudioEl.duration;
    if (!isFinite(dur) || dur <= 0) dur = VOICE_DURATION;
    var cur = finished ? dur : (voiceAudioEl.currentTime || 0);
    document.getElementById("voice-bar-fill").style.width = Math.min(100, Math.max(0, (cur / dur) * 100)) + "%";
    document.getElementById("voice-time").textContent = formatSec(cur) + " / " + formatSec(dur);
    syncVoiceLyrics(cur);
  }

  function voicePlaybackFailed() {
    voiceFailed = true;
    stopVoiceUI();
    document.getElementById("voice-note").textContent = "语音暂时没能播放，轻触再听一次吧";
  }

  function createVoiceAudio() {
    voiceAudioEl = new Audio(VOICE_SRC);
    voiceAudioEl.preload = "none";
    voiceAudioEl.setAttribute("playsinline", "");
    voiceAudioEl.setAttribute("webkit-playsinline", "");
    voiceAudioEl.setAttribute("x5-playsinline", "");
    voiceAudioEl.addEventListener("loadedmetadata", function () {
      updateVoiceProgress(voiceAudioEl.ended);
    });
    voiceAudioEl.addEventListener("durationchange", function () {
      updateVoiceProgress(voiceAudioEl.ended);
    });
    voiceAudioEl.addEventListener("timeupdate", function () {
      if (state.voicePlaying || voiceAudioEl.ended) updateVoiceProgress(voiceAudioEl.ended);
    });
    voiceAudioEl.addEventListener("ended", function () {
      updateVoiceProgress(true);
      stopVoiceUI();
      document.getElementById("voice-note").textContent = "这句话永远不变 · 轻触再听一次";
    });
    voiceAudioEl.addEventListener("error", function () {
      if (state.voicePlaying) voicePlaybackFailed();
      else voiceFailed = true;
    });
    voiceAudioEl.addEventListener("pause", function () {
      // Keep the controls in sync if the phone interrupts playback.
      if (state.voicePlaying && voiceAudioEl.paused && !voiceAudioEl.ended) {
        updateVoiceProgress(false);
        stopVoiceUI();
        document.getElementById("voice-note").textContent = "语音已暂停 · 轻触继续收听";
      }
    });
  }

  function toggleVoicePlayer() {
    var card = document.querySelector(".voice-card");
    var icon = document.getElementById("voice-play-icon");
    var fill = document.getElementById("voice-bar-fill");
    var timeEl = document.getElementById("voice-time");
    var noteEl = document.getElementById("voice-note");

    if (VOICE_SRC) {
      if (!voiceAudioEl) createVoiceAudio();
      if (!state.voicePlaying) {
        if (voiceAudioEl.ended) {
          voiceAudioEl.currentTime = 0;
          updateVoiceProgress(false);
        }
        voicePlayAttempt++;
        var attempt = voicePlayAttempt;
        if (voiceTimer) clearInterval(voiceTimer);
        var position = voiceAudioEl.currentTime || 0;
        try {
          if (voiceFailed) {
            voiceFailed = false;
            voiceAudioEl.load();
            if (position > 0 && isFinite(position)) {
              var restorePosition = function () {
                try { voiceAudioEl.currentTime = position; } catch (err) {}
              };
              voiceAudioEl.addEventListener("loadedmetadata", restorePosition, { once: true });
            }
          }
        } catch (err) {
          voicePlaybackFailed();
          return;
        }

        state.voicePlaying = true;
        card.classList.add("playing");
        icon.innerHTML = "&#10074;&#10074;";
        document.getElementById("voice-play-btn").setAttribute("aria-label", "暂停语音");
        noteEl.textContent = "老陈正在对你说…";
        if (state.musicPlaying) {
          stopMusic();
          resumeMusicAfterVoice = true;
        }

        // Start synchronously inside the tap handler for iOS and WeChat.
        try {
          var playPromise = voiceAudioEl.play();
          if (playPromise && typeof playPromise.catch === "function") {
            playPromise.catch(function (err) {
              if (attempt !== voicePlayAttempt || !state.voicePlaying) return;
              voicePlaybackFailed();
            });
          }
        } catch (err) {
          voicePlaybackFailed();
          return;
        }

        updateVoiceProgress(false);
        voiceTimer = setInterval(function () {
          if (!state.voicePlaying) return;
          updateVoiceProgress(false);
          animateVoiceBars();
        }, 100);
        if (window.requestAnimationFrame) {
          var tick = function () {
            voiceFrame = null;
            if (!state.voicePlaying) return;
            syncVoiceLyrics(voiceAudioEl.currentTime || 0);
            voiceFrame = window.requestAnimationFrame(tick);
          };
          voiceFrame = window.requestAnimationFrame(tick);
        }
      } else {
        updateVoiceProgress(false);
        state.voicePlaying = false;
        voiceAudioEl.pause();
        stopVoiceUI();
        noteEl.textContent = "语音已暂停 · 轻触继续收听";
      }
      return;
    }

    // Gentle ambient melody when no recorded voice is set
    if (!state.voicePlaying) {
      ensureAudioCtx();
      state.voicePlaying = true;
      card.classList.add("playing");
      icon.innerHTML = "&#10074;&#10074;";
      noteEl.textContent = "老陈送给你的八音盒旋律…";
      var notes = [523.25, 659.25, 783.99, 659.25, 880.0, 783.99, 659.25, 587.33, 523.25];
      var step = 0;
      voiceTimer = setInterval(function () {
        voiceElapsed += 0.25;
        if (Math.floor(voiceElapsed * 4) % 3 === 0) {
          playChime(notes[step % notes.length], 1.1, 0.055);
          step++;
        }
        animateVoiceBars();
        var pct = Math.min(100, (voiceElapsed / VOICE_FALLBACK_DURATION) * 100);
        fill.style.width = pct + "%";
        timeEl.textContent = formatSec(voiceElapsed) + " / " + formatSec(VOICE_FALLBACK_DURATION);
        syncVoiceLyrics(voiceElapsed);
        if (voiceElapsed >= VOICE_FALLBACK_DURATION) {
          voiceElapsed = 0;
          stopVoiceUI();
        }
      }, 250);
    } else {
      stopVoiceUI();
    }
  }

  function animateVoiceBars() {
    for (var i = 0; i < voiceWaveBars.length; i++) {
      var h = 10 + Math.floor(Math.random() * 28);
      voiceWaveBars[i].el.style.height = h + "px";
    }
  }

  function stopVoiceUI() {
    state.voicePlaying = false;
    voicePlayAttempt++;
    if (voiceFrame !== null && window.cancelAnimationFrame) {
      window.cancelAnimationFrame(voiceFrame);
      voiceFrame = null;
    }
    var voiceButton = document.getElementById("voice-play-btn");
    if (voiceButton) voiceButton.setAttribute("aria-label", "播放语音");
    if (resumeMusicAfterVoice) {
      resumeMusicAfterVoice = false;
      startMusic();
    }
    if (voiceTimer) {
      clearInterval(voiceTimer);
      voiceTimer = null;
    }
    var card = document.querySelector(".voice-card");
    if (card) card.classList.remove("playing");
    var icon = document.getElementById("voice-play-icon");
    if (icon) icon.innerHTML = "&#9654;";
    for (var i = 0; i < voiceWaveBars.length; i++) {
      voiceWaveBars[i].el.style.height = voiceWaveBars[i].base + "px";
    }
  }

  /* ========================================================================
     10. PART D: HIGH-RES 1080x1920 KEEPSAKE POSTER GENERATOR
     ======================================================================== */

  /* ========================================================================
     9B. 4 FLIPPABLE 2027 TIME VOUCHERS
     ======================================================================== */

  function renderVouchers() {
    var grid = document.getElementById("vouchers-grid");
    if (!grid) return;
    grid.innerHTML = "";

    for (var i = 0; i < VOUCHERS.length; i++) {
      (function (v) {
        var card = document.createElement("button");
        card.type = "button";
        card.className = "voucher-card" + (state.claimedVouchers[v.id] ? " flipped" : "");
        card.setAttribute("data-voucher", v.id);
        card.setAttribute("aria-pressed", state.claimedVouchers[v.id] ? "true" : "false");

        card.innerHTML =
          '<div class="voucher-inner">' +
            '<div class="voucher-face voucher-front">' +
              '<div>' +
                '<div class="voucher-icon">' + v.icon + "</div>" +
                '<h4 class="voucher-title">' + v.title + "</h4>" +
                '<p class="voucher-desc">' + v.desc + "</p>" +
              "</div>" +
              '<span class="voucher-tap-hint">&#10022; 轻触翻转盖章</span>' +
            "</div>" +
            '<div class="voucher-face voucher-back">' +
              '<span class="voucher-stamp">已收藏 &middot; 2027 生效</span>' +
              '<p class="voucher-back-title">' + v.icon + " " + v.title + "</p>" +
              '<span class="voucher-code">' + v.code + "</span>" +
              '<span class="voucher-sign">老陈亲签 &middot; 随时兑现</span>' +
            "</div>" +
          "</div>";

        card.addEventListener("click", function () {
          var willFlip = !card.classList.contains("flipped");
          card.classList.toggle("flipped", willFlip);
          card.setAttribute("aria-pressed", willFlip ? "true" : "false");
          state.claimedVouchers[v.id] = willFlip;
          saveVouchers();
          if (willFlip) {
            var rect = card.getBoundingClientRect();
            launchFirework(rect.left + rect.width * 0.5, rect.top + rect.height * 0.4, 32);
            playChime(587.33, 0.5, 0.06);
            showToast("已收藏「" + v.title + "」· 2027 生效 ✨");
          }
        });

        grid.appendChild(card);
      })(VOUCHERS[i]);
    }
  }

  /* ========================================================================
     9C. FULL-SCREEN PARTICLE MORPH & INTERACTIVE FIREWORKS SHOW
     ======================================================================== */

  var MORPH_PHRASES = ["365", "2027", "老陈 ♥ 嫣宝", "一周年快乐"];
  var morphState = {
    active: false,
    rafId: null,
    timer: null,
    phraseIdx: 0,
    w: 390,
    h: 844,
    particles: [],
    sparks: [],
    dragging: false,
    lastDragTs: 0
  };

  function samplePhraseTargets(text, w, h) {
    var off = document.createElement("canvas");
    off.width = Math.max(300, Math.floor(w));
    off.height = Math.max(240, Math.floor(h));
    var og = off.getContext("2d");
    og.clearRect(0, 0, off.width, off.height);
    og.fillStyle = "#ffffff";
    og.textAlign = "center";
    og.textBaseline = "middle";

    var fontSize = text.length <= 4 ? Math.min(118, Math.floor(w * 0.28)) : Math.min(54, Math.floor(w * 0.132));
    og.font = "700 " + fontSize + "px 'Songti SC', 'STSong', 'PingFang SC', Georgia, serif";
    og.fillText(text, off.width * 0.5, off.height * 0.45);

    var imgData = og.getImageData(0, 0, off.width, off.height).data;
    var step = text.length <= 4 ? 5 : 4;
    var pts = [];
    for (var y = 0; y < off.height; y += step) {
      for (var x = 0; x < off.width; x += step) {
        if (imgData[(y * off.width + x) * 4 + 3] > 110) {
          pts.push({ x: x, y: y });
        }
      }
    }
    return pts;
  }

  function setMorphPhrase(idx) {
    morphState.phraseIdx = (idx + MORPH_PHRASES.length) % MORPH_PHRASES.length;
    var pills = document.querySelectorAll(".morph-pill");
    for (var i = 0; i < pills.length; i++) {
      pills[i].classList.toggle("active", i === morphState.phraseIdx);
    }
    var pts = samplePhraseTargets(MORPH_PHRASES[morphState.phraseIdx], morphState.w, morphState.h);
    var count = 560;
    if (morphState.particles.length === 0) {
      for (var p = 0; p < count; p++) {
        morphState.particles.push({
          x: Math.random() * morphState.w,
          y: Math.random() * morphState.h,
          vx: 0,
          vy: 0,
          tx: morphState.w * 0.5,
          ty: morphState.h * 0.45,
          r: 1.3 + Math.random() * 1.9,
          hue: p % 3 === 0 ? "rgba(255, 224, 152," : p % 3 === 1 ? "rgba(255, 198, 206," : "rgba(255, 248, 225,",
          phase: Math.random() * Math.PI * 2
        });
      }
    }
    for (var k = 0; k < morphState.particles.length; k++) {
      var pt = pts.length > 0 ? pts[(k * 7) % pts.length] : { x: morphState.w * 0.5, y: morphState.h * 0.45 };
      morphState.particles[k].tx = pt.x + (Math.random() - 0.5) * 2.2;
      morphState.particles[k].ty = pt.y + (Math.random() - 0.5) * 2.2;
    }
    spawnMorphBurst(morphState.w * 0.5, morphState.h * 0.45, 36);
  }

  function spawnMorphBurst(x, y, count) {
    var colors = ["#f6d88b", "#ffd2dc", "#fff6d6", "#ffbe7b"];
    for (var i = 0; i < count; i++) {
      var ang = Math.random() * Math.PI * 2;
      var spd = 1.2 + Math.random() * 4.4;
      morphState.sparks.push({
        x: x,
        y: y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 1,
        decay: 0.016 + Math.random() * 0.018,
        r: 1.5 + Math.random() * 2.1,
        color: colors[i % colors.length]
      });
    }
  }

  function drawMorphFrame() {
    if (!morphState.active) return;
    var mc = document.getElementById("morph-canvas");
    var mg = mc.getContext("2d");
    mg.fillStyle = "rgba(9, 7, 22, 0.24)";
    mg.fillRect(0, 0, morphState.w, morphState.h);

    var now = Date.now() * 0.004;
    for (var i = 0; i < morphState.particles.length; i++) {
      var p = morphState.particles[i];
      p.vx = (p.vx + (p.tx - p.x) * 0.068) * 0.78;
      p.vy = (p.vy + (p.ty - p.y) * 0.068) * 0.78;
      p.x += p.vx;
      p.y += p.vy;
      var alpha = 0.62 + 0.36 * Math.sin(now + p.phase);
      mg.fillStyle = p.hue + alpha.toFixed(2) + ")";
      mg.beginPath();
      mg.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      mg.fill();
    }

    for (var j = morphState.sparks.length - 1; j >= 0; j--) {
      var sp = morphState.sparks[j];
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.vy += 0.045;
      sp.vx *= 0.985;
      sp.life -= sp.decay;
      if (sp.life <= 0) {
        morphState.sparks.splice(j, 1);
        continue;
      }
      mg.globalAlpha = sp.life;
      mg.fillStyle = sp.color;
      mg.beginPath();
      mg.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
      mg.fill();
      mg.globalAlpha = 1;
    }

    morphState.rafId = window.requestAnimationFrame(drawMorphFrame);
  }

  function openMorphShow() {
    var overlay = document.getElementById("morph-overlay");
    var mc = document.getElementById("morph-canvas");
    overlay.classList.remove("hidden");
    document.body.classList.add("modal-open");

    var mdpr = Math.min(window.devicePixelRatio || 1, 2);
    morphState.w = window.innerWidth;
    morphState.h = window.innerHeight;
    mc.width = Math.floor(morphState.w * mdpr);
    mc.height = Math.floor(morphState.h * mdpr);
    var mg = mc.getContext("2d");
    mg.setTransform(mdpr, 0, 0, mdpr, 0, 0);
    mg.fillStyle = "#090716";
    mg.fillRect(0, 0, morphState.w, morphState.h);

    morphState.active = true;
    morphState.particles = [];
    morphState.sparks = [];
    setMorphPhrase(0);

    if (morphState.timer) clearInterval(morphState.timer);
    morphState.timer = setInterval(function () {
      if (morphState.active) setMorphPhrase(morphState.phraseIdx + 1);
    }, 3400);

    morphState.rafId = window.requestAnimationFrame(drawMorphFrame);
  }

  function closeMorphShow() {
    morphState.active = false;
    if (morphState.rafId) {
      window.cancelAnimationFrame(morphState.rafId);
      morphState.rafId = null;
    }
    if (morphState.timer) {
      clearInterval(morphState.timer);
      morphState.timer = null;
    }
    document.getElementById("morph-overlay").classList.add("hidden");
    document.body.classList.remove("modal-open");
  }

  /* ========================================================================
     9D. FEATURE 2: 3-SECOND LONG-PRESS TWIN-CITY HEARTBEAT SYNC
     ======================================================================== */

  var hbInitDone = false;
  function initHeartbeatSync() {
    if (hbInitDone) return;
    var pad = document.getElementById("hb-pad");
    var prog = document.getElementById("hb-ring-prog");
    var statusEl = document.getElementById("hb-status");
    var stageEl = document.getElementById("hb-stage");
    var revEl = document.getElementById("hb-revealed");
    var replayBtn = document.getElementById("hb-replay-btn");
    if (!pad || !prog) return;
    hbInitDone = true;

    var CIRC = 339.292;
    var HOLD_MS = 3000;
    var holding = false;
    var startTs = 0;
    var hbRaf = null;
    var lastPulseIdx = -1;

    function resetHold(msg) {
      holding = false;
      if (hbRaf) {
        window.cancelAnimationFrame(hbRaf);
        hbRaf = null;
      }
      pad.classList.remove("holding");
      prog.style.strokeDashoffset = String(CIRC);
      lastPulseIdx = -1;
      if (msg && statusEl) statusEl.textContent = msg;
    }

    function triggerHaptic() {
      try {
        if (navigator && typeof navigator.vibrate === "function") {
          navigator.vibrate([45, 70, 55]);
        }
      } catch (e) {}
    }

    function completeSync() {
      holding = false;
      if (hbRaf) {
        window.cancelAnimationFrame(hbRaf);
        hbRaf = null;
      }
      pad.classList.remove("holding");
      prog.style.strokeDashoffset = "0";
      triggerHaptic();
      launchFireworkSalvo(4);
      playChime(659.25, 0.7, 0.075);
      stageEl.classList.add("hidden");
      revEl.classList.remove("hidden");
      showToast("跨城心跳已同频 ♥");
    }

    function tickHold() {
      if (!holding) return;
      var elapsed = Date.now() - startTs;
      var pct = Math.min(1, elapsed / HOLD_MS);
      prog.style.strokeDashoffset = String(CIRC * (1 - pct));

      var sec = Math.min(3, Math.floor(elapsed / 1000) + 1);
      if (statusEl) statusEl.textContent = "正在跨越距离感应心跳… " + sec + "s / 3s";

      var pulseIdx = Math.floor(elapsed / 950);
      if (pulseIdx > lastPulseIdx) {
        lastPulseIdx = pulseIdx;
        triggerHaptic();
        playChime(440 + pulseIdx * 70, 0.25, 0.04);
      }

      if (pct >= 1) {
        completeSync();
        return;
      }
      hbRaf = window.requestAnimationFrame(tickHold);
    }

    function startHold(e) {
      if (e && e.cancelable) e.preventDefault();
      if (holding) return;
      holding = true;
      startTs = Date.now();
      lastPulseIdx = -1;
      pad.classList.add("holding");
      hbRaf = window.requestAnimationFrame(tickHold);
    }

    function cancelHold() {
      if (!holding) return;
      resetHold("还没满 3 秒哦，再长按一次试试 ♥");
    }

    if ("PointerEvent" in window) {
      pad.addEventListener("pointerdown", startHold);
      pad.addEventListener("pointerup", cancelHold);
      pad.addEventListener("pointercancel", cancelHold);
      pad.addEventListener("pointerleave", cancelHold);
    } else {
      pad.addEventListener("touchstart", startHold, { passive: false });
      pad.addEventListener("touchend", cancelHold);
      pad.addEventListener("touchcancel", cancelHold);
      pad.addEventListener("mousedown", startHold);
      window.addEventListener("mouseup", cancelHold);
    }

    pad.addEventListener("contextmenu", function (e) { e.preventDefault(); });

    if (replayBtn) {
      replayBtn.addEventListener("click", function () {
        revEl.classList.add("hidden");
        stageEl.classList.remove("hidden");
        resetHold("长按 3 秒开始感应 · 感受同频心跳");
      });
    }
  }

  /* ========================================================================
     9E. FEATURE 3: 2027 EXCLUSIVE BOARDING PASS WITH TEARABLE STUB
     ======================================================================== */

  var bpInitDone = false;
  function initBoardingPass() {
    if (bpInitDone) return;
    var tearBtn = document.getElementById("bp-tear-btn");
    var stamp = document.getElementById("bp-stamp");
    var footer = document.getElementById("bp-torn-footer");
    var replayBtn = document.getElementById("bp-replay-btn");
    if (!tearBtn || !stamp || !footer) return;
    bpInitDone = true;

    function applyTornState(isTorn, animate) {
      if (isTorn) {
        if (animate) {
          tearBtn.classList.add("tearing");
          var rect = tearBtn.getBoundingClientRect();
          launchFirework(rect.left + rect.width * 0.5, rect.top, 40);
          playChime(783.99, 0.55, 0.065);
          setTimeout(function () {
            tearBtn.classList.add("hidden");
            tearBtn.classList.remove("tearing");
            stamp.classList.remove("hidden");
            footer.classList.remove("hidden");
          }, 520);
        } else {
          tearBtn.classList.add("hidden");
          stamp.classList.remove("hidden");
          footer.classList.remove("hidden");
        }
      } else {
        tearBtn.classList.remove("hidden", "tearing");
        stamp.classList.add("hidden");
        footer.classList.add("hidden");
      }
    }

    applyTornState(state.boardingTorn, false);

    tearBtn.addEventListener("click", function () {
      if (state.boardingTorn) return;
      state.boardingTorn = true;
      try { window.localStorage.setItem("yb365_boarding_torn", "1"); } catch (e) {}
      applyTornState(true, true);
      showToast("登机牌已核销 · 2027 幸福启程 ✈️");
    });

    if (replayBtn) {
      replayBtn.addEventListener("click", function () {
        state.boardingTorn = false;
        try { window.localStorage.removeItem("yb365_boarding_torn"); } catch (e) {}
        applyTornState(false, false);
      });
    }
  }

  /* ========================================================================
     9F. FEATURE 1: YANBAO'S 2027 WISH CAPSULE
     ======================================================================== */

  var wishInitDone = false;
  function initWishCapsule() {
    if (wishInitDone) return;
    var input = document.getElementById("wish-input");
    var countEl = document.getElementById("wish-count");
    var editor = document.getElementById("wish-editor");
    var sealed = document.getElementById("wish-sealed");
    var quoteEl = document.getElementById("wish-sealed-quote");
    var sealBtn = document.getElementById("wish-seal-btn");
    var editBtn = document.getElementById("wish-edit-btn");
    var chips = document.querySelectorAll(".wish-chip");
    if (!input || !sealBtn) return;
    wishInitDone = true;

    function syncCount() {
      if (countEl) countEl.textContent = input.value.length + " / 60";
    }

    function showSealedView(text) {
      quoteEl.textContent = "“" + text + "”";
      editor.classList.add("hidden");
      sealed.classList.remove("hidden");
    }

    function showEditorView() {
      input.value = state.yanbaoWish || "";
      syncCount();
      sealed.classList.add("hidden");
      editor.classList.remove("hidden");
    }

    if (state.yanbaoWish) {
      showSealedView(state.yanbaoWish);
    } else {
      syncCount();
    }

    input.addEventListener("input", syncCount);

    for (var i = 0; i < chips.length; i++) {
      chips[i].addEventListener("click", function () {
        input.value = this.getAttribute("data-wish") || "";
        syncCount();
        input.focus();
      });
    }

    sealBtn.addEventListener("click", function () {
      var val = (input.value || "").trim();
      if (!val) {
        showToast("先写下一句 2027 心愿，或轻触上方灵感词条 ✨");
        return;
      }
      state.yanbaoWish = val;
      try { window.localStorage.setItem("yb365_yanbao_wish", val); } catch (e) {}
      showSealedView(val);
      launchGoldenWishStar();
      playChime(659.25, 0.65, 0.07);
      showToast("心愿已封存进 2027 时光宇宙，将同步印入纪念海报 ✨");
    });

    if (editBtn) {
      editBtn.addEventListener("click", showEditorView);
    }
  }

  /* ========================================================================
     9G. 一周年礼物盲盒
     ======================================================================== */

  var giftsInitDone = false;

  function saveGiftsOpened() {
    try {
      window.localStorage.setItem("yb365_gifts_opened", JSON.stringify(state.giftsOpened));
    } catch (e) {}
  }

  function giftPlaceholderSvg(uid) {
    return '<svg viewBox="0 0 120 120" aria-hidden="true">' +
      '<defs><linearGradient id="giftGoldGrad' + uid + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="#fbe6ad"/><stop offset="1" stop-color="#c99a45"/></linearGradient></defs>' +
      '<circle cx="60" cy="60" r="52" fill="none" stroke="rgba(246,216,139,0.28)" stroke-width="1" stroke-dasharray="2 5"/>' +
      '<rect x="28" y="52" width="64" height="44" rx="5" fill="rgba(110,29,51,0.85)" stroke="url(#giftGoldGrad' + uid + ')" stroke-width="1.6"/>' +
      '<rect x="23" y="42" width="74" height="13" rx="4" fill="rgba(125,36,60,0.95)" stroke="url(#giftGoldGrad' + uid + ')" stroke-width="1.6"/>' +
      '<rect x="55" y="42" width="10" height="54" fill="url(#giftGoldGrad' + uid + ')"/>' +
      '<path d="M60 41 C50 24, 34 30, 44 40 C50 45, 57 43, 60 41 Z" fill="none" stroke="url(#giftGoldGrad' + uid + ')" stroke-width="2.4"/>' +
      '<path d="M60 41 C70 24, 86 30, 76 40 C70 45, 63 43, 60 41 Z" fill="none" stroke="url(#giftGoldGrad' + uid + ')" stroke-width="2.4"/>' +
      '<path d="M96 22 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 z" fill="#f6d88b"/>' +
      '<path d="M22 30 l1.4 3.4 3.4 1.4 -3.4 1.4 -1.4 3.4 -1.4 -3.4 -3.4 -1.4 3.4 -1.4 z" fill="#f6d88b" opacity="0.8"/>' +
      "</svg>";
  }

  function updateGiftsProgress() {
    var el = document.getElementById("gifts-progress");
    if (!el) return;
    var n = 0;
    for (var i = 0; i < GIFTS.length; i++) {
      if (state.giftsOpened[GIFTS[i].id]) n++;
    }
    el.textContent = GIFTS.length ? "已拆开 " + n + " / " + GIFTS.length + " 份礼物" : "";
  }

  function initGiftBoxes() {
    if (giftsInitDone) return;
    var grid = document.getElementById("gifts-grid");
    var section = document.getElementById("gifts-section");
    if (!grid || !section) return;
    giftsInitDone = true;
    grid.innerHTML = "";
    var desc = document.getElementById("gifts-desc");
    if (desc) {
      desc.textContent = "";
      desc.appendChild(document.createTextNode("今天会有 " + GIFTS.length + " 份快递陆续敲你家门，"));
      desc.appendChild(document.createElement("br"));
      desc.appendChild(document.createTextNode("先在这里偷偷拆开看看"));
    }

    var cards = [];

    function loadGiftImage(entry) {
      if (entry.loaded || !entry.gift.img) return;
      entry.loaded = true;
      var img = entry.img;
      attachRetry(img, entry.gift.img);
      img.src = entry.gift.img;
    }

    function showOpened(entry) {
      entry.card.classList.add("opened");
      loadGiftImage(entry);
      updateGiftsProgress();
    }

    function unbox(entry) {
      if (entry.busy || entry.card.classList.contains("opened")) return;
      entry.busy = true;
      loadGiftImage(entry);
      var box = entry.box;
      box.classList.add("untying");
      playChime(587.33, 0.4, 0.05);
      setTimeout(function () {
        box.classList.add("lifting", "burst");
        var rect = box.getBoundingClientRect();
        launchFirework(rect.left + rect.width * 0.5, rect.top + rect.height * 0.42, 38);
        playChime(783.99, 0.6, 0.06);
      }, 480);
      setTimeout(function () {
        state.giftsOpened[entry.gift.id] = true;
        saveGiftsOpened();
        showOpened(entry);
        box.classList.remove("untying", "lifting", "burst");
        entry.busy = false;
      }, 1250);
    }

    for (var i = 0; i < GIFTS.length; i++) {
      (function (gift, idx) {
        var card = document.createElement("article");
        card.className = "gift-card";
        card.setAttribute("data-gift-id", gift.id);

        var no = document.createElement("span");
        no.className = "gift-no";
        no.textContent = "GIFT " + pad2(idx + 1) + " / " + pad2(GIFTS.length);
        card.appendChild(no);

        var wrap = document.createElement("div");
        wrap.className = "gift-box-wrap";
        var box = document.createElement("button");
        box.type = "button";
        box.className = "gift-box";
        box.setAttribute("aria-label", "点开或刮开第 " + (idx + 1) + " 份礼物");
        var sparks = "";
        for (var s = 0; s < 14; s++) {
          var ang = (Math.PI * 2 * s) / 14;
          var dist = 70 + (s % 3) * 18;
          sparks += '<span class="gift-spark" style="--dx:' + Math.round(Math.cos(ang) * dist) + 'px;--dy:' + Math.round(Math.sin(ang) * dist) + 'px"></span>';
        }
        box.innerHTML =
          '<span class="gift-glow"></span>' +
          '<span class="gift-base"></span>' +
          '<span class="gift-lid"></span>' +
          '<span class="gift-bow"><span class="gift-bow-loop left"></span><span class="gift-bow-loop right"></span><span class="gift-bow-knot"></span></span>' +
          '<span class="gift-tag">To 嫣宝</span>' +
          '<span class="gift-hint">✦ 点开或刮开礼盒</span>' +
          sparks;
        wrap.appendChild(box);
        card.appendChild(wrap);

        var reveal = document.createElement("div");
        reveal.className = "gift-reveal";
        var stage = document.createElement("div");
        stage.className = "gift-photo-stage";
        var img = null;
        if (gift.img) {
          img = document.createElement("img");
          img.className = "gift-photo";
          img.alt = gift.title || "一周年礼物";
          img.decoding = "async";
          stage.appendChild(img);
          stage.classList.add("has-photo");
          var pill = document.createElement("span");
          pill.className = "gift-zoom-pill";
          pill.textContent = "点图放大";
          stage.appendChild(pill);
        } else {
          var ph = document.createElement("div");
          ph.className = "gift-placeholder";
          ph.innerHTML = giftPlaceholderSvg(idx + 1) + "<span>礼物正在路上 · 敬请期待</span>";
          stage.appendChild(ph);
        }
        reveal.appendChild(stage);

        var title = document.createElement("h3");
        title.className = "gift-title";
        title.textContent = gift.title || "";
        reveal.appendChild(title);

        if (gift.note) {
          var note = document.createElement("p");
          note.className = "gift-note";
          note.textContent = gift.note;
          reveal.appendChild(note);
        }
        if (gift.arrival) {
          var arr = document.createElement("p");
          arr.className = "gift-arrival";
          arr.textContent = gift.arrival;
          reveal.appendChild(arr);
        }
        var replay = document.createElement("button");
        replay.type = "button";
        replay.className = "subtle-link-btn gift-replay-btn";
        replay.textContent = "再拆一次";
        reveal.appendChild(replay);
        card.appendChild(reveal);
        grid.appendChild(card);

        var entry = { gift: gift, card: card, box: box, img: img, loaded: false, busy: false };
        cards.push(entry);

        box.addEventListener("click", function () { unbox(entry); });

        var sx = 0, sy = 0, tracking = false, travel = 0;
        box.addEventListener("pointerdown", function (e) {
          tracking = true;
          travel = 0;
          sx = e.clientX;
          sy = e.clientY;
        });
        box.addEventListener("pointermove", function (e) {
          if (!tracking) return;
          travel += Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy);
          sx = e.clientX;
          sy = e.clientY;
          if (travel > 36) {
            tracking = false;
            unbox(entry);
          }
        });
        box.addEventListener("pointerup", function () { tracking = false; });
        box.addEventListener("pointercancel", function () { tracking = false; });

        if (gift.img) {
          stage.addEventListener("click", function () {
            if (!card.classList.contains("opened")) return;
            loadGiftImage(entry);
            openGiftLightbox(gift, gift.img);
          });
        }

        replay.addEventListener("click", function () {
          state.giftsOpened[gift.id] = false;
          saveGiftsOpened();
          card.classList.remove("opened");
          updateGiftsProgress();
          try { card.scrollIntoView({ behavior: "smooth", block: "center" }); } catch (e) {}
        });

        if (state.giftsOpened[gift.id]) {
          card.classList.add("opened");
        }
      })(GIFTS[i], i);
    }

    updateGiftsProgress();

    function loadOpenedImages() {
      for (var k = 0; k < cards.length; k++) {
        if (cards[k].card.classList.contains("opened")) loadGiftImage(cards[k]);
      }
    }
    if ("IntersectionObserver" in window) {
      var obs = new IntersectionObserver(function (entries) {
        for (var e = 0; e < entries.length; e++) {
          if (entries[e].isIntersecting) {
            loadOpenedImages();
            obs.disconnect();
            break;
          }
        }
      }, { rootMargin: "160px 0px", threshold: 0.01 });
      obs.observe(section);
    } else {
      var onScroll = function () {
        var r = section.getBoundingClientRect();
        if (r.top < window.innerHeight + 160 && r.bottom > -160 && section.offsetParent !== null) {
          loadOpenedImages();
          window.removeEventListener("scroll", onScroll);
        }
      };
      window.addEventListener("scroll", onScroll);
    }
  }

  /* ========================================================================
     10. KEEPSAKE POSTER GENERATOR (1080x1920 WITH REAL POLAROID PHOTO COLLAGE)
     ======================================================================== */

  function drawCoverImage(g, img, dx, dy, dw, dh) {
    var iw = img.naturalWidth || img.width || 1;
    var ih = img.naturalHeight || img.height || 1;
    var targetRatio = dw / dh;
    var imgRatio = iw / ih;
    var sx = 0, sy = 0, sw = iw, sh = ih;
    if (imgRatio > targetRatio) {
      sw = ih * targetRatio;
      sx = (iw - sw) * 0.5;
    } else {
      sh = iw / targetRatio;
      sy = (ih - sh) * 0.5;
    }
    g.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
  }

  function drawPolaroidFrame(g, img, cx, cy, w, h, angleDeg, caption) {
    g.save();
    g.translate(cx, cy);
    g.rotate(angleDeg * Math.PI / 180);

    // Soft editorial drop shadow
    g.shadowColor = "rgba(0, 0, 0, 0.55)";
    g.shadowBlur = 28;
    g.shadowOffsetX = 0;
    g.shadowOffsetY = 14;

    // Ivory Polaroid card body
    var padX = 16;
    var padTop = 16;
    var padBot = 52;
    var totalW = w + padX * 2;
    var totalH = h + padTop + padBot;
    g.fillStyle = "#fbf7ee";
    g.fillRect(-totalW * 0.5, -totalH * 0.5, totalW, totalH);

    // Clear shadow for inner details
    g.shadowColor = "transparent";
    g.shadowBlur = 0;
    g.shadowOffsetY = 0;

    // Subtle warm frame border
    g.strokeStyle = "rgba(218, 184, 114, 0.55)";
    g.lineWidth = 1.5;
    g.strokeRect(-totalW * 0.5 + 3, -totalH * 0.5 + 3, totalW - 6, totalH - 6);

    // Photo window with exact object-fit: cover crop
    var imgX = -w * 0.5;
    var imgY = -totalH * 0.5 + padTop;
    if (img && img.complete && img.naturalWidth > 0) {
      drawCoverImage(g, img, imgX, imgY, w, h);
    } else {
      g.fillStyle = "#241332";
      g.fillRect(imgX, imgY, w, h);
    }

    // Gold corner accents
    g.strokeStyle = "#d9a94e";
    g.lineWidth = 2.5;
    var cLen = 14;
    var lx = -totalW * 0.5 - 2;
    var rx = totalW * 0.5 + 2;
    var ty = -totalH * 0.5 - 2;
    var by = totalH * 0.5 + 2;
    g.beginPath();
    g.moveTo(lx, ty + cLen); g.lineTo(lx, ty); g.lineTo(lx + cLen, ty);
    g.moveTo(rx - cLen, ty); g.lineTo(rx, ty); g.lineTo(rx, ty + cLen);
    g.moveTo(lx, by - cLen); g.lineTo(lx, by); g.lineTo(lx + cLen, by);
    g.moveTo(rx - cLen, by); g.lineTo(rx, by); g.lineTo(rx, by - cLen);
    g.stroke();

    // Polaroid handwritten-style caption
    g.fillStyle = "#4d3828";
    g.font = "500 22px 'Songti SC', 'STSong', Georgia, serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(caption, 0, totalH * 0.5 - padBot * 0.5);

    g.restore();
  }

  function loadPosterPhotos(srcs, done) {
    var imgs = new Array(srcs.length);
    var remaining = srcs.length;
    function finishOne() {
      remaining--;
      if (remaining <= 0) done(imgs);
    }
    for (var i = 0; i < srcs.length; i++) {
      (function (idx) {
        var im = new Image();
        im.onload = function () { imgs[idx] = im; finishOne(); };
        im.onerror = function () { imgs[idx] = null; finishOne(); };
        im.src = srcs[idx];
      })(i);
    }
  }

  function renderPosterCanvas(imgs) {
    var c = document.createElement("canvas");
    c.width = 1080;
    c.height = 1920;
    var g = c.getContext("2d");

    // Deep velvet midnight-burgundy gradient
    var bg = g.createLinearGradient(0, 0, 0, 1920);
    bg.addColorStop(0, "#120c24");
    bg.addColorStop(0.38, "#2c1129");
    bg.addColorStop(0.76, "#1b0d24");
    bg.addColorStop(1, "#0b0816");
    g.fillStyle = bg;
    g.fillRect(0, 0, 1080, 1920);

    // Warm champagne glow behind collage
    var rad = g.createRadialGradient(540, 620, 40, 540, 620, 560);
    rad.addColorStop(0, "rgba(246, 216, 139, 0.24)");
    rad.addColorStop(1, "rgba(246, 216, 139, 0)");
    g.fillStyle = rad;
    g.fillRect(0, 0, 1080, 1920);

    // Scatter delicate stars
    for (var i = 0; i < 120; i++) {
      var sx = (i * 97 + 43) % 1040 + 20;
      var sy = (i * 173 + 61) % 1840 + 40;
      var sr = (i % 3 === 0) ? 2.4 : 1.3;
      g.fillStyle = i % 4 === 0 ? "rgba(246, 216, 139, 0.74)" : "rgba(255, 248, 232, 0.45)";
      g.beginPath();
      g.arc(sx, sy, sr, 0, Math.PI * 2);
      g.fill();
    }

    // Double editorial gold border
    g.strokeStyle = "rgba(246, 216, 139, 0.54)";
    g.lineWidth = 2.5;
    g.strokeRect(52, 52, 976, 1816);
    g.strokeStyle = "rgba(246, 216, 139, 0.22)";
    g.lineWidth = 1.2;
    g.strokeRect(70, 70, 940, 1780);

    // Starry Crown Emblem
    g.save();
    g.translate(540, 165);
    g.strokeStyle = "rgba(246, 216, 139, 0.55)";
    g.lineWidth = 2;
    g.beginPath();
    g.arc(0, 0, 48, 0, Math.PI * 2);
    g.stroke();
    g.fillStyle = "#f6d88b";
    g.font = "44px Georgia, serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText("✦", 0, 3);
    g.restore();

    // Header typography
    g.textAlign = "center";
    g.fillStyle = "rgba(246, 216, 139, 0.86)";
    g.font = "500 26px -apple-system, 'PingFang SC', sans-serif";
    g.fillText("2026  →  2027  ·  365 DAYS", 540, 260);

    g.fillStyle = "#fff7e5";
    g.font = "600 72px 'Songti SC', 'STSong', 'Noto Serif SC', Georgia, serif";
    g.fillText("老陈 ♥ 嫣宝", 540, 355);

    g.fillStyle = "#f6d88b";
    g.font = "600 40px 'Songti SC', 'STSong', 'Noto Serif SC', Georgia, serif";
    g.fillText("一周年快乐", 540, 425);

    // 3 Real Keepsake Photos in Tilted Ivory Polaroid Collage
    // Left: photo-6 (粉月红枫水镜), Right: photo-3 (雪原心形冰拱), Center Hero: photo-1 (万盏天灯之下)
    drawPolaroidFrame(g, imgs[0], 266, 685, 256, 240, -7, "粉月红枫");
    drawPolaroidFrame(g, imgs[2], 814, 685, 256, 240, 7, "雪原心拱");
    drawPolaroidFrame(g, imgs[1], 540, 662, 294, 272, 0, "万盏天灯之下");

    // Stats Box
    g.fillStyle = "rgba(255, 255, 255, 0.05)";
    g.fillRect(118, 920, 844, 178);
    g.strokeStyle = "rgba(246, 216, 139, 0.34)";
    g.lineWidth = 1.5;
    g.strokeRect(118, 920, 844, 178);

    var stats = [
      { v: "365 天", l: "并肩相伴" },
      { v: "8,760 小时", l: "日夜牵挂" },
      { v: ALL_MEMORIES.length + "+ 瞬间", l: "四季珍藏" }
    ];
    for (var st = 0; st < stats.length; st++) {
      var bx = 258 + st * 282;
      g.fillStyle = "#f6d88b";
      g.font = "600 42px 'Songti SC', Georgia, serif";
      g.fillText(stats[st].v, bx, 1002);
      g.fillStyle = "rgba(248, 243, 234, 0.78)";
      g.font = "400 24px -apple-system, 'PingFang SC', sans-serif";
      g.fillText(stats[st].l, bx, 1054);
    }

    // 2027 Promises Section
    g.fillStyle = "#fff6e0";
    g.font = "600 38px 'Songti SC', 'STSong', Georgia, serif";
    g.fillText("2027 年的 3 个约定", 540, 1185);

    var promises = [
      "01 · 一起去真正的冬日雪原，穿新雪鞋看一场大雪",
      "02 · 换季的第一杯奶茶与每个晚安，永远不缺席",
      "03 · 把今年的 " + ALL_MEMORIES.length + " 个瞬间，续写成一辈子的回忆"
    ];
    g.textAlign = "left";
    for (var pr = 0; pr < promises.length; pr++) {
      var py = 1280 + pr * 104;
      g.fillStyle = "rgba(246, 216, 139, 0.08)";
      g.fillRect(118, py - 50, 844, 78);
      g.strokeStyle = "rgba(246, 216, 139, 0.28)";
      g.strokeRect(118, py - 50, 844, 78);
      g.fillStyle = "#f8f3ea";
      g.font = "400 29px 'Songti SC', 'PingFang SC', serif";
      g.fillText(promises[pr], 152, py - 2);
    }

    // Closing Quote OR Yanbao's Sealed 2027 Wish Box
    g.textAlign = "center";
    var wishText = (state.yanbaoWish || "").trim();
    if (wishText) {
      g.fillStyle = "rgba(246, 216, 139, 0.1)";
      g.fillRect(118, 1546, 844, 132);
      g.strokeStyle = "rgba(246, 216, 139, 0.5)";
      g.lineWidth = 1.6;
      g.strokeRect(118, 1546, 844, 132);

      g.fillStyle = "#f6d88b";
      g.font = "600 22px -apple-system, 'PingFang SC', sans-serif";
      g.fillText("✦ 嫣宝的 2027 心愿 ✦", 540, 1582);

      g.fillStyle = "#fff8e8";
      g.font = "500 28px 'Songti SC', 'STSong', Georgia, serif";
      var fullWish = "“" + wishText + "”";
      var lines = [];
      var curLine = "";
      for (var chIdx = 0; chIdx < fullWish.length; chIdx++) {
        var testLine = curLine + fullWish.charAt(chIdx);
        if (g.measureText(testLine).width > 760 && curLine.length > 0) {
          lines.push(curLine);
          curLine = fullWish.charAt(chIdx);
        } else {
          curLine = testLine;
        }
      }
      if (curLine) lines.push(curLine);
      if (lines.length > 2) {
        lines = [lines[0], lines[1].slice(0, -1) + "…”"];
      }
      if (lines.length === 1) {
        g.fillText(lines[0], 540, 1636);
      } else {
        g.fillText(lines[0], 540, 1622);
        g.fillText(lines[1], 540, 1658);
      }
    } else {
      g.fillStyle = "rgba(248, 243, 234, 0.88)";
      g.font = "400 32px 'Songti SC', 'STSong', Georgia, serif";
      g.fillText("“ 这个冬天，想和你一起看雪，也想和你一起变老。”", 540, 1630);
    }

    // Footer Date
    g.fillStyle = "#f6d88b";
    g.font = "600 34px Georgia, serif";
    g.fillText("2027 . 01 . 01", 540, 1730);

    g.fillStyle = "rgba(246, 216, 139, 0.72)";
    g.font = "400 24px -apple-system, 'PingFang SC', sans-serif";
    g.fillText("老陈 & 嫣宝 · 365 天时光宇宙", 540, 1790);

    var dataUrl = c.toDataURL("image/png");
    var posterImg = document.getElementById("poster-img");
    posterImg.src = dataUrl;
    var dl = document.getElementById("poster-download");
    dl.href = dataUrl;

    document.getElementById("poster-modal").classList.remove("hidden");
    document.body.classList.add("modal-open");
  }

  function generateKeepsakePoster() {
    showToast("正在合成拍立得纪念海报...");
    loadPosterPhotos(
      ["assets/photo-6.jpg", "assets/photo-1.jpg", "assets/photo-3.jpg"],
      function (imgs) {
        renderPosterCanvas(imgs);
      }
    );
  }

  function closePosterModal() {
    document.getElementById("poster-modal").classList.add("hidden");
    document.body.classList.remove("modal-open");
  }

  /* ========================================================================
     11. VIEW ORCHESTRATION & EVENTS
     ======================================================================== */

  var anniversaryMounted = false;
  function mountAnniversaryContent() {
    if (anniversaryMounted || getNowTs() < ANNIVERSARY_TS) return;
    var templates = document.querySelectorAll("template.anniversary-template");
    for (var i = 0; i < templates.length; i++) {
      var t = templates[i];
      t.parentNode.insertBefore(t.content, t);
      t.parentNode.removeChild(t);
    }
    anniversaryMounted = true;
    bindAnniversaryEvents();
  }

  var lastStarCount = -1;
  function countUnlockedStars() {
    var now = getNowTs();
    var n = 0;
    for (var i = 0; i < COUNTDOWN_STARS.length; i++) {
      if (now >= COUNTDOWN_STARS[i].unlockTs) n++;
    }
    return n;
  }

  function syncMode() {
    var now = getNowTs();
    var isAnniversary = now >= ANNIVERSARY_TS;
    var cdView = document.getElementById("countdown-view");
    if (isAnniversary) mountAnniversaryContent();
    var annView = document.getElementById("anniversary-view");

    if (isAnniversary) {
      state.mode = "anniversary";
      cdView.classList.add("hidden");
      annView.classList.remove("hidden");
      buildTimeTunnel();
      if (!state.curtainOpened) {
        state.activeTheme = "finale";
        document.getElementById("opening-curtain").classList.remove("hidden", "fade-out");
        document.getElementById("tunnel-shell").classList.add("hidden");
      } else {
        document.getElementById("opening-curtain").classList.add("hidden");
        document.getElementById("tunnel-shell").classList.remove("hidden");
      }
    } else {
      state.mode = "countdown";
      state.activeTheme = "countdown";
      if (annView) annView.classList.add("hidden");
      cdView.classList.remove("hidden");
      renderCountdownClock();
      renderConstellation();
    }
  }

  function openCurtain() {
    if (getNowTs() < ANNIVERSARY_TS || !anniversaryMounted) return;
    if (state.openingInProgress || state.curtainOpened) return;
    state.openingInProgress = true;
    if (!state.musicPlaying) startMusic();

    var curtain = document.getElementById("opening-curtain");
    var inner = document.getElementById("curtain-inner");
    var warpStage = document.getElementById("warp-stage");
    var warpNum = document.getElementById("warp-num");
    var warpSub = document.getElementById("warp-sub");
    var shell = document.getElementById("tunnel-shell");

    inner.classList.add("warping");
    warpStage.classList.remove("hidden");
    state.warpBoost = 1;

    var steps = [
      { n: "3", sub: "正在启动 365 天星轨", year: false, delay: 0, burst: 2 },
      { n: "2", sub: "穿过四季与星河", year: false, delay: 420, burst: 2 },
      { n: "1", sub: "点亮我们的一周年", year: false, delay: 840, burst: 3 },
      { n: "2027", sub: "老陈 ♥ 嫣宝 · 一周年快乐", year: true, delay: 1260, burst: 5 }
    ];

    for (var i = 0; i < steps.length; i++) {
      (function (st) {
        setTimeout(function () {
          warpNum.textContent = st.n;
          warpNum.classList.toggle("is-year", st.year);
          warpSub.textContent = st.sub;
          launchFireworkSalvo(st.burst);
          playChime(st.year ? 783.99 : 523.25, 0.55, 0.06);
        }, st.delay);
      })(steps[i]);
    }

    setTimeout(function () {
      state.curtainOpened = true;
      state.openingInProgress = false;
      state.warpBoost = 0;
      curtain.classList.add("fade-out");
      shell.classList.remove("hidden");
      state.activeTheme = "spring";
      setTimeout(function () {
        curtain.classList.add("hidden");
        inner.classList.remove("warping");
        warpStage.classList.add("hidden");
        window.scrollTo(0, 0);
      }, 650);
    }, 1920);
  }

  function bindEvents() {
    window.addEventListener("resize", function () {
      resizeCanvas();
      initParticles();
    });

    window.addEventListener("pageshow", checkTime);
    window.addEventListener("focus", checkTime);
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) checkTime();
      if (document.hidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    });

    document.getElementById("audio-toggle").addEventListener("click", function () {
      resumeMusicAfterVoice = false;
      if (state.musicPlaying) stopMusic();
      else startMusic();
    });

    document.getElementById("tease-btn").addEventListener("click", runTeaseCountdown);
    document.getElementById("note-modal-close").addEventListener("click", closeNoteModal);
    document.getElementById("note-modal").addEventListener("click", function (e) {
      if (e.target === this) closeNoteModal();
    });

  }

  function bindAnniversaryEvents() {
    document.getElementById("enter-tunnel-btn").addEventListener("click", openCurtain);

    document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
    document.getElementById("lightbox-modal").addEventListener("click", function (e) {
      if (e.target === this) closeLightbox();
    });
    document.getElementById("lb-prev").addEventListener("click", function () {
      openLightbox(state.lightboxIndex - 1);
    });
    document.getElementById("lb-next").addEventListener("click", function () {
      openLightbox(state.lightboxIndex + 1);
    });

    document.getElementById("open-morph-btn").addEventListener("click", openMorphShow);
    document.getElementById("morph-close").addEventListener("click", closeMorphShow);
    var morphPills = document.querySelectorAll(".morph-pill");
    for (var mp = 0; mp < morphPills.length; mp++) {
      morphPills[mp].addEventListener("click", function () {
        var idx = Number(this.getAttribute("data-phrase") || "0");
        setMorphPhrase(idx);
      });
    }
    var morphCanvas = document.getElementById("morph-canvas");
    function handleMorphPointer(clientX, clientY, isDrag) {
      var now = Date.now();
      if (isDrag && now - morphState.lastDragTs < 55) return;
      morphState.lastDragTs = now;
      spawnMorphBurst(clientX, clientY, isDrag ? 10 : 34);
    }
    morphCanvas.addEventListener("pointerdown", function (e) {
      morphState.dragging = true;
      handleMorphPointer(e.clientX, e.clientY, false);
    });
    morphCanvas.addEventListener("pointermove", function (e) {
      if (morphState.dragging) handleMorphPointer(e.clientX, e.clientY, true);
    });
    window.addEventListener("pointerup", function () {
      morphState.dragging = false;
    });

    document.getElementById("open-movie-btn").addEventListener("click", function () {
      startMovieMode(true);
    });
    document.getElementById("lb-movie-toggle").addEventListener("click", function () {
      if (state.moviePlaying) stopMovieMode();
      else startMovieMode(false);
    });

    document.getElementById("collector-badge").addEventListener("click", function () {
      if (getSeenCount() >= ALL_MEMORIES.length) {
        openCollectorModal();
      } else {
        showToast("点开全部 " + ALL_MEMORIES.length + " 张回忆照片，即可点亮隐藏彩蛋 ✨");
      }
    });
    document.getElementById("collector-modal-close").addEventListener("click", closeCollectorModal);
    document.getElementById("collector-modal").addEventListener("click", function (e) {
      if (e.target === this) closeCollectorModal();
    });

    document.getElementById("voice-play-btn").addEventListener("click", toggleVoicePlayer);
    document.getElementById("generate-poster-btn").addEventListener("click", generateKeepsakePoster);
    document.getElementById("poster-modal-close").addEventListener("click", closePosterModal);
    document.getElementById("poster-modal").addEventListener("click", function (e) {
      if (e.target === this) closePosterModal();
    });
  }

  function checkTime() {
    if (state.mode === "countdown") {
      renderCountdownClock();
      if (getNowTs() >= ANNIVERSARY_TS) {
        closeNoteModal();
        document.getElementById("tease-overlay").classList.add("hidden");
        document.getElementById("toast").classList.add("hidden");
        window.scrollTo(0, 0);
        syncMode();
        document.body.classList.add("midnight-celebration");
        launchFireworkSalvo(6);
        setTimeout(function () {
          document.body.classList.remove("midnight-celebration");
        }, 4500);
      } else if (countUnlockedStars() !== lastStarCount) {
        renderConstellation();
      }
    } else if (getNowTs() < ANNIVERSARY_TS) {
      window.location.reload();
    }
  }

  function boot() {
    loadPersistedState();
    resizeCanvas();
    initParticles();
    bindEvents();
    syncMode();
    rafId = window.requestAnimationFrame(drawFrame);

    setInterval(checkTime, 1000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
