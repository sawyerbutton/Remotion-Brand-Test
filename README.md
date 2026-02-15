# Remotion-Brand-Test

Remotion 制作 Stüssy 品牌故事艺术宣传片。

## 快速开始

```bash
# 安装依赖
npm install

# 启动预览
npm start
# 或
npx remotion studio

# 导出视频
npm run build
# 输出到 out/stussy-story.mp4
```

## 项目结构

```
Remotion-Brand-Test/
├── public/
│   ├── bgm.mp3                      # 背景音乐
│   ├── vo/                           # AI 生成的旁白音频（6 段）
│   │   ├── scene1.mp3 ~ scene6.mp3
│   └── textures/                     # 纹理资源
├── scripts/
│   └── generate-voiceover.ts         # MiniMax TTS 旁白生成脚本
├── src/
│   ├── Root.tsx                      # Composition 注册
│   ├── StussyStory.tsx               # 主编排（TransitionSeries）
│   ├── index.ts                      # 入口
│   ├── styles/
│   │   └── theme.ts                  # 色彩、字体、设计常量
│   ├── scenes/                       # 6 个场景
│   │   ├── Scene1-Origin.tsx         # 起点：1980 冲浪板签名
│   │   ├── Scene2-Turning.tsx        # 转折：后备箱卖 T 恤
│   │   ├── Scene3-Tribe.tsx          # 部落：IST 全球扩张
│   │   ├── Scene4-Secrets.tsx        # 彩蛋：双S logo 与 Supreme
│   │   ├── Scene5-Exit.tsx           # 退场：1996 巅峰离场
│   │   └── Scene6-Legacy.tsx         # 意义：文化土壤里长出来的
│   └── components/                   # 可复用视觉组件
│       ├── SignatureReveal.tsx        # Stüssy 签名手写动画（Pacifico 字体）
│       ├── AudioWaveform.tsx          # 音频频谱可视化 + Bass 光晕
│       ├── ThreeParticleField.tsx     # 3D 粒子场（@remotion/three）
│       ├── ParticleBurst.tsx          # Canvas 2D 粒子爆发
│       ├── FloatingParticles.tsx      # Noise 驱动浮动粒子
│       ├── FilmGrain.tsx             # 胶片颗粒效果（Noise 增强）
│       ├── GlitchText.tsx            # 故障文字效果
│       ├── NarrativeText.tsx         # 叙事文字逐行显现
│       ├── PhotoFrame.tsx            # 照片展示框（Ken Burns）
│       ├── StreetTitle.tsx           # 街头风格标题
│       └── YearStamp.tsx             # 年份印章动画
├── package.json
└── tsconfig.json
```

## 技术栈

| 技术 | 用途 |
|------|------|
| **Remotion 4.0.422** | React 视频框架 |
| **@remotion/transitions** | 场景转场（slide / fade / wipe） |
| **@remotion/motion-blur** | Trail 运动模糊 |
| **@remotion/noise** | Perlin Noise 有机动画 |
| **@remotion/paths** | evolvePath SVG 路径动画 |
| **@remotion/media-utils** | 音频数据分析 & 可视化 |
| **@remotion/light-leaks** | 胶片光泄漏叠加 |
| **@remotion/three** | Three.js 3D 粒子场 |
| **@remotion/google-fonts** | Noto Sans SC / Noto Serif SC / Oswald / Pacifico |
| **React Three Fiber 9** | React 声明式 Three.js |
| **MiniMax TTS API** | 中文旁白语音合成 |

## 视频参数

- **分辨率**：1920 x 1080
- **帧率**：30fps
- **总时长**：~78 秒（2360 帧）
- **场景数**：6 个场景 + 5 个转场

## 视觉风格

- 深色背景 + 暖白文字，高对比度
- 胶片颗粒 + Noise 驱动的有机质感
- 照片使用 Ken Burns 缓慢推移 + duotone 滤镜
- 文字略微倾斜（涂鸦/stencil 手写感）
- 音频频谱跟随 BGM 脉动

## 旁白生成

旁白使用 MiniMax T2A API 生成，需要 `MINIMAX_API_KEY` 环境变量：

```bash
export MINIMAX_API_KEY=your_key_here
npm run generate:vo
```

生成的音频保存到 `public/vo/` 目录。

---

## 参考故事

<details>
<summary>展开查看完整故事参考</summary>

Stüssy 的故事，本质上是一个冲浪手无意间创造了整个"街头服饰"概念的故事。

**起点：一个在冲浪板上写名字的人**

1980年，南加州 Laguna Beach。一个叫 Shawn Stussy 的年轻人（1954年出生，瑞士移民后裔）在当地做冲浪板。他不是什么商业天才，就是一个住在类似嬉皮社区里、靠玻璃纤维手工做板子的匠人。他有个习惯——用粗头马克笔在每块板子上潦草地签上自己的姓氏"Stüssy"。这个签名的灵感来自他叔叔 Jan Stussy，一位抽象派画家，字体风格又带着涂鸦和街头标签的味道。

就是这个签名，后来成了全世界最具辨识度的街头品牌标志之一。

**从冲浪板到T恤：一个意外的转折**

Shawn 发现，很多人对他板子上那个签名 logo 的兴趣，甚至超过了对板子本身的兴趣。于是他开始把这个 logo 印在T恤、短裤和棒球帽上，就在 Laguna Beach 的停车场里，从自己车后备箱开始卖。没有商业计划，没有品牌策略，就是一个冲浪手顺手做的事。

1984年是关键转折点——Shawn 和他的朋友 Frank Sinatra Jr.（跟那个唱歌的 Frank Sinatra 没有任何关系）合伙，正式把 Stüssy 从一个"卖T恤的冲浪手"变成了一家真正的服装公司。

**征服世界的方式：不是营销，是部落**

Stüssy 从创立之初就没有雇佣过广告公司或创意顾问，所有的拍摄和推广都是自己做的。这在那个时代是极其罕见的。没有社交媒体、没有网红带货的年代，Stüssy 的传播完全靠真实的人际网络。

90年代初，Shawn 开始周游世界，在东京、伦敦、纽约等城市结识了一批志同道合的人——包括日本的藤原浩（Fragment Design 创始人）、伦敦的 Michael Kopelman，甚至还有 The Clash 乐队的 Mick Jones。这些人共同组成了传奇性的 **International Stüssy Tribe（IST）**——一个横跨冲浪、滑板、嘻哈、朋克等各种亚文化的全球社群。IST 的成员会收到限量的 Varsity 夹克，这些夹克至今仍是收藏界的圣杯级单品。

在还没有"粉丝经济"概念的年代，Stüssy 就已经建立了一套基于真实关系的口碑传播体系。

**两个关键彩蛋**

第一个：Stüssy 那个双S互扣的标志性 logo，灵感直接来自 Chanel。Shawn 借鉴了 Chanel 双C互扣的设计，把字母换成了自己名字的首字母S。这个举动本身就代表了 Stüssy 的野心——它从来不甘于只做冲浪品牌，它要把街头和高级时装的界限打破。

第二个：Supreme 的创始人 James Jebbia，最早就是在 Stüssy 纽约店工作的。可以说没有 Stüssy，可能就没有后来的 Supreme。据报道藤原浩也曾说 Shawn Stussy 是启发他创立自己第一个品牌 GOODENOUGH 的人。

**创始人的离场：最酷的退出方式**

1996年，在品牌如日中天的时候，Shawn Stussy 做了一个让所有人意外的决定——他辞去了总裁职务，把自己的股份卖给了合伙人 Frank Sinatra Jr.，搬去了夏威夷，陪妻子和儿子。他说他想过更简单的生活。

一个创造了整个街头文化品牌范式的人，在最巅峰的时候选择走开。他后来继续做冲浪板，2008年还低调地创立了一个小品牌叫 S/Double，主要在日本销售，规模很小，完全是随心所欲地做。如今他在法国、西班牙和夏威夷之间生活。

**为什么 Stüssy 重要？**

Stüssy 的意义不只是一个品牌的成功故事。它重要在于——在"streetwear"这个词还不存在的年代，Stüssy 就已经在做 streetwear 了。Shawn 自己在1992年的一次采访中说过一句很经典的话：大家管它叫冲浪装、城市街头装、朋克风……但他故意不给它命名。

它证明了一件事：最有生命力的品牌，不是被设计出来的，而是从真实的文化土壤里长出来的。从 Laguna Beach 停车场后备箱里的T恤，到全球街头文化的教父级品牌——Stüssy 的故事就是这么一回事。

</details>
