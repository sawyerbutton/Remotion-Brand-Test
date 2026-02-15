# Remotion 品牌故事视频：设计思路复盘与方法论

> 基于 Stüssy 品牌故事宣传片项目的完整经验总结，适用于未来所有 Remotion 视频项目。

---

## 一、整体方法论：从叙事到工程的四层架构

```
叙事层 → 视觉设计层 → 工程架构层 → 效果增强层
```

### 1. 叙事层

先有完整的品牌故事文案，将其切分为多个有情感节奏的场景。每个场景有明确的情绪基调。

本项目分为 6 幕：

| 幕 | 情绪 | 核心视觉 |
|----|------|----------|
| 起点 | 怀旧、安静 | 冲浪照片 + 手写签名 |
| 转折 | 惊喜、转变 | 分屏对比（冲浪板 vs T恤） |
| 扩张 | 热血、全球化 | 地图 + 照片墙 |
| 彩蛋 | 趣味、揭秘 | 符号对比（CC vs SS） |
| 退场 | 沉思、留白 | 黑白照片 + 大字 |
| 升华 | 庄重、收束 | 纯排版 + 3D 粒子 |

**关键原则**：每一幕只讲一件事，情绪曲线要有起伏（不能 6 幕全高能）。

### 2. 视觉设计层

在写任何场景代码之前，先定义 `theme.ts`：

```ts
// 色彩：3-5 个即可
export const COLORS = {
  black: '#0A0A0A',      // 主背景
  white: '#F5F0EB',      // 暖白（非纯白，偏复古）
  accent: '#E63946',     // 强调色（红色，街头感）
  secondary: '#F4A261',  // 次要色（暖橙）
  muted: '#6B705C',      // 低调色（灰绿）
};

// 字体：2-3 套
export const FONTS = {
  title: 'Noto Sans SC',   // 标题（粗体）
  body: 'Noto Serif SC',   // 正文（叙事）
  english: 'Oswald',       // 英文点缀（海报感）
};
```

**设计系统的价值**：改一处全局生效，保证视觉一致性。视频也需要设计系统。

### 3. 工程架构层

```
src/
├── Root.tsx              # Composition 注册（尺寸、帧率、时长）
├── StussyStory.tsx       # 主编排（TransitionSeries 串联所有场景）
├── styles/theme.ts       # 设计系统
├── scenes/               # 每幕一个独立组件
└── components/           # 可复用视觉组件库
```

**核心模式**：

- `TransitionSeries` 编排所有场景和转场
- 每个场景是独立的 React 组件，内部用 `useCurrentFrame()` 驱动一切动画
- 音频时间轴用数组配置（`VO_TIMELINE` 模式），不硬编码
- BGM ducking：旁白播放时自动降低背景音乐

### 4. 效果增强层

在可用基础版上，分 Phase 逐步叠加：

| Phase | 复杂度 | 内容 | 效果 |
|-------|--------|------|------|
| 基础版 | 低 | 场景 + 文字 + 图片 + 转场 | 完整可交付 |
| Phase 1 | 低 | evolvePath + 音频可视化 + 运动模糊 + noise | 质感提升 |
| Phase 2 | 中 | Light Leaks + 浮动粒子 + 动画图形 | 氛围增强 |
| Phase 3 | 高 | 3D 粒子场 + Canvas 粒子爆发 | 高级视觉 |

**关键原则**：任何时刻都有一个可运行的版本。新效果出问题不影响基础版。

---

## 二、可复用的组件库参考

### 文字类

| 组件 | 用途 | 关键参数 |
|------|------|----------|
| `NarrativeText` | 多行文字逐行淡入 | `lines`, `fontSize`, `lineDelay`, `highlightWords` |
| `GlitchText` | 数字故障文字效果 | `text`, `fontSize`, `glitchStart`, `glitchEnd` |
| `StreetTitle` | 街头风格标题（弹入） | `text`, `fontSize` |
| `YearStamp` | 年份印章（spring 弹入） | `year`, `fontSize`, `delay` |

### 氛围类

| 组件 | 用途 | 关键技术 |
|------|------|----------|
| `FilmGrain` | 胶片颗粒覆盖层 | `noise2D` 驱动位移 + 闪烁 |
| `FloatingParticles` | 浮动粒子背景 | `noise2D` 有机运动轨迹 |
| `ParticleBurst` | 粒子爆发效果 | Canvas 2D + 重力 + 渐隐 |
| `ThreeParticleField` | 3D 粒子场 | `@remotion/three` + Additive Blending |

### 媒体类

| 组件 | 用途 | 关键技术 |
|------|------|----------|
| `PhotoFrame` | 照片展示（Ken Burns） | `<Img>` + `interpolate` scale |
| `AudioWaveform` | 频谱可视化 | `visualizeAudio()` + bars（必须 2 的幂） |
| `BassReactiveGlow` | 低频驱动光晕 | `visualizeAudio()` 取低频段 |
| `SignatureReveal` | 手写签名动画 | 字体 + `strokeDashoffset` |

---

## 三、关键经验与教训

### 做得好的

#### 1. 设计系统先行
`theme.ts` 统一了整个视频的视觉语言。所有场景共享颜色和字体常量，改一处全局生效。

#### 2. 组件化思维
11 个独立组件，每个职责单一。场景文件保持 200-300 行的可读性，效果可跨场景复用（如 `FloatingParticles` 用在 4 个场景，参数各不同）。

#### 3. 渐进增强的分层策略
先在 `main` 交付基础版，再在 `feat/advanced-effects` 分支分 Phase 叠加效果。每个 Phase 独立可回滚。

#### 4. 音频架构
BGM ducking + `VO_TIMELINE` 数组管理音频时间轴，可配置、可调试。

#### 5. 严格的帧驱动动画
所有动画用 `useCurrentFrame()` + `interpolate` / `spring` 驱动。禁止 CSS animation、`useFrame()`、`requestAnimationFrame`。这保证了时间轴可拖拽、渲染确定性。

### 做得不好的

#### 1. 旁白文案长度估算失误

**问题**：第一版旁白每段 100-160 字，生成后语音时长远超场景时长。

**根因**：没有在文案阶段做「字数 → 秒数」换算。

**经验法则**：
```
中文旁白正常语速 ≈ 4-5 字/秒
12 秒场景 → 旁白上限 50-60 字
16 秒场景 → 旁白上限 65-80 字
```

**正确流程**：写文案 → 估算秒数 → 确认不超场景时长 → 再生成语音。

#### 2. 视觉比重缺乏审视

**问题**：Scene2 的红色竖线 + 红色箭头在深色背景上非常刺眼。

**根因**：代码逻辑没问题，但没有在 1920x1080 画面中全屏审视。

**经验**：每完成一个场景都应该在 Studio 全屏预览 3-5 秒，而不是只看代码。对于「小元素」（线、箭头、图标），要特别注意它在大屏上的实际视觉比重。

#### 3. 手写体动画方向错误

**问题**：第一版 SignatureReveal 用贝塞尔曲线手动模拟手写字，完全不像目标字体。

**经验**：
```
手写体/签名动画的优先级：
1. 真实字体 + strokeDashoffset 描边动画（最靠谱）
2. 从 Illustrator/Figma 导出精确 SVG 路径 + evolvePath
3. 手动画贝塞尔曲线（几乎不可能出好效果，避免）
```

#### 4. 图片素材依赖外部 URL

**问题**：所有照片用 Unsplash 在线链接，渲染时网络不稳定会导致失败。

**经验**：生产环境应下载图片到 `public/images/`，用 `staticFile()` 引用。在线 URL 只适合原型阶段。

#### 5. 转场多样性有余，统一性不足

**问题**：5 个转场用了 4 种不同效果（slide、fade、wipe、slide-bottom），略显凌乱。

**经验**：2-3 种转场足够。建议模式：
```
常规转场：fade（默认）
叙事推进：slide(from-right)
高潮/特殊：wipe 或 LightLeak（只用 1 次）
```

---

## 四、Remotion 核心 API 速查

### 动画驱动

```tsx
// 线性插值
const opacity = interpolate(frame, [0, 30], [0, 1], {
  extrapolateRight: 'clamp',
});

// 弹簧动画
const scale = spring({frame: frame - 20, fps, config: {damping: 15, stiffness: 80}});

// Easing 曲线
interpolate(frame, [0, 60], [0, 1], {easing: Easing.inOut(Easing.cubic)});
```

### 时间控制

```tsx
// 延迟出现
<Sequence from={30}>{/* 从第 30 帧开始 */}</Sequence>

// 场景编排
<TransitionSeries>
  <TransitionSeries.Sequence durationInFrames={360}>
    <MyScene />
  </TransitionSeries.Sequence>
  <TransitionSeries.Transition
    presentation={slide({direction: 'from-right'})}
    timing={springTiming({config: {damping: 200}, durationInFrames: 20})}
  />
</TransitionSeries>
```

### 音频

```tsx
// BGM + 循环
<Audio src={staticFile('bgm.mp3')} volume={0.35} loop />

// 音频可视化（bars 必须是 2 的幂：32, 64, 128）
const audioData = useAudioData(audioSrc);
const visualization = visualizeAudio({
  fps, frame, audioData, numberOfSamples: 64, optimizeFor: 'speed',
});
```

### 3D 场景

```tsx
// 必须用 ThreeCanvas，必须传 width/height
<ThreeCanvas width={width} height={height} camera={{position: [0, 0, 5], fov: 60}}>
  <ambientLight intensity={0.3} />
  {/* 禁止 useFrame()，必须用 useCurrentFrame() */}
</ThreeCanvas>

// Sequence 在 ThreeCanvas 内部必须加 layout="none"
<Sequence layout="none">{/* ... */}</Sequence>
```

### Noise 有机动画

```tsx
import {noise2D} from '@remotion/noise';

// 每帧生成不同的偏移量，模拟有机运动
const offsetX = noise2D('seed', frame * 0.02, 0) * 10;
const offsetY = noise2D('seed', 0, frame * 0.02) * 10;
```

---

## 五、新项目启动清单

开始一个新的 Remotion 视频项目时，按以下顺序执行：

### Step 1: 叙事规划
- [ ] 写完整故事文案
- [ ] 切分为 N 幕，每幕标注情绪词
- [ ] 每幕的旁白文案控制在 `场景秒数 × 4` 字以内
- [ ] 确定每幕的 1-2 个核心视觉元素

### Step 2: 设计系统
- [ ] 定义 3-5 个颜色（背景、文字、强调、次要、低调）
- [ ] 选定 2-3 套字体（中文标题/正文、英文点缀）
- [ ] 创建 `theme.ts`

### Step 3: 基础组件
- [ ] 创建必需的基础组件（文字动画、胶片颗粒等）
- [ ] 每个组件职责单一，通过 props 配置差异

### Step 4: 场景实现
- [ ] 先实现第 1 幕作为风格模板
- [ ] 全屏预览确认视觉风格
- [ ] 再逐幕实现剩余场景
- [ ] 每幕完成后全屏预览 3-5 秒

### Step 5: 编排
- [ ] 用 TransitionSeries 串联所有场景
- [ ] 转场控制在 2-3 种
- [ ] 添加音频（BGM + 旁白 + ducking）

### Step 6: 增强（可选）
- [ ] 评估是否需要高级效果
- [ ] 在独立分支上分 Phase 叠加
- [ ] 每个 Phase 完成后预览 + 提交

### Step 7: 交付
- [ ] 图片素材下载到本地 `public/`
- [ ] `npx remotion render` 导出成品
- [ ] 检查总时长、音画同步

---

## 六、未来待探索方向

| 方向 | 说明 |
|------|------|
| **参数化视频** | Zod schema + `calculateMetadata`，一套模板生成多品牌视频 |
| **字幕系统** | `@remotion/captions` 精确时间戳字幕，替代手动 NarrativeText |
| **音频驱动帧数** | `getAudioDurationInSeconds()` 自动计算场景时长 |
| **预渲染重型场景** | 3D 场景用 `<OffthreadVideo>` 预渲染为视频片段再嵌入 |
| **视觉回归测试** | `renderStill()` 对关键帧做 snapshot 测试 |
| **云端渲染** | GitHub Actions + `@remotion/lambda` 或 `@remotion/cloudrun` |
| **Lottie 动画** | `@remotion/lottie` 嵌入 After Effects 导出的动画 |
| **动态地图** | Mapbox + `@remotion/maps` 实现地理扩张动画 |
