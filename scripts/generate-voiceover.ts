/**
 * MiniMax T2A 配音生成脚本
 *
 * 用法:
 *   MINIMAX_API_KEY=你的key npx ts-node scripts/generate-voiceover.ts
 *
 * 会在 public/vo/ 下生成 scene1.mp3 ~ scene6.mp3
 */

import fs from 'fs';
import path from 'path';
import https from 'https';

const API_KEY = process.env.MINIMAX_API_KEY;
if (!API_KEY) {
  console.error('❌ 请设置环境变量 MINIMAX_API_KEY');
  process.exit(1);
}

const OUTPUT_DIR = path.resolve(__dirname, '../public/vo');

// 每个场景的配音文案（精简版，控制在 60-80 字）
const SCENES: {id: string; text: string}[] = [
  {
    id: 'scene1',
    text: '1980年，加州拉古纳海滩。冲浪少年 Shawn Stussy，在自己削的冲浪板上签名。那个潦草的签名，后来成了街头文化最具辨识度的符号。',
  },
  {
    id: 'scene2',
    text: '朋友们想把签名印在T恤上，Shawn 就从后备箱开始卖。没有商业计划，没有投资人。1984年，Stüssy 正式成立。',
  },
  {
    id: 'scene3',
    text: 'Stüssy 从不打广告。Shawn 把T恤寄给世界各地的DJ、滑手、艺术家。东京、伦敦、纽约，他们组成了 International Stüssy Tribe。靠一群人，跨越国界。',
  },
  {
    id: 'scene4',
    text: '两个彩蛋。双S logo 的灵感，来自 Chanel 的双C设计。而 Supreme 创始人 James Jebbia，曾是 Stüssy 纽约门店的普通员工。没有 Stüssy，就没有 Supreme。',
  },
  {
    id: 'scene5',
    text: '1996年，品牌如日中天。Shawn Stussy 却选择离开，把股份卖给合伙人，回到海边。他说：我只想冲浪和做冲浪板。',
  },
  {
    id: 'scene6',
    text: '在"街头服饰"这个词被发明之前，Stüssy 就已经在做这件事了。最有生命力的品牌，不是被设计出来的，而是从真实的文化土壤里，长出来的。',
  },
];

const VOICE_ID = 'Chinese (Mandarin)_Radio_Host';
const MODEL = 'speech-2.6-hd';

async function generateAudio(
  text: string,
  outputPath: string,
): Promise<void> {
  const body = JSON.stringify({
    model: MODEL,
    text,
    voice_setting: {
      voice_id: VOICE_ID,
      speed: 1.0,
      vol: 1,
      pitch: 0,
      emotion: 'calm',
    },
    audio_setting: {
      sample_rate: 44100,
      bitrate: 128000,
      format: 'mp3',
      channel: 1,
    },
    language_boost: 'Chinese',
  });

  return new Promise((resolve, reject) => {
    const req = https.request(
      {
        hostname: 'api.minimax.io',
        path: '/v1/t2a_v2',
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${API_KEY}`,
        },
      },
      (res) => {
        if (res.statusCode !== 200) {
          let data = '';
          res.on('data', (chunk) => (data += chunk));
          res.on('end', () => {
            reject(new Error(`API error ${res.statusCode}: ${data}`));
          });
          return;
        }

        // Response is JSON with hex-encoded audio or base64
        let rawData = '';
        res.on('data', (chunk) => (rawData += chunk));
        res.on('end', () => {
          try {
            const json = JSON.parse(rawData);
            if (json.data && json.data.audio) {
              // audio is hex-encoded
              const audioBuffer = Buffer.from(json.data.audio, 'hex');
              fs.writeFileSync(outputPath, audioBuffer);
              console.log(`✅ ${path.basename(outputPath)} (${(audioBuffer.length / 1024).toFixed(0)} KB)`);
              resolve();
            } else if (json.base_resp && json.base_resp.status_code !== 0) {
              reject(new Error(`API error: ${json.base_resp.status_msg}`));
            } else {
              reject(new Error(`Unexpected response: ${rawData.substring(0, 200)}`));
            }
          } catch (e) {
            // Maybe the response is raw audio binary
            const audioBuffer = Buffer.from(rawData, 'binary');
            fs.writeFileSync(outputPath, audioBuffer);
            console.log(`✅ ${path.basename(outputPath)} (${(audioBuffer.length / 1024).toFixed(0)} KB)`);
            resolve();
          }
        });
      },
    );

    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

async function main() {
  // Create output directory
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, {recursive: true});
  }

  console.log('🎙️  开始生成配音...');
  console.log(`   音色: ${VOICE_ID}`);
  console.log(`   模型: ${MODEL}`);
  console.log(`   场景数: ${SCENES.length}`);
  console.log('');

  for (const scene of SCENES) {
    const outputPath = path.join(OUTPUT_DIR, `${scene.id}.mp3`);
    console.log(`⏳ 生成 ${scene.id}... (${scene.text.length} 字)`);
    try {
      await generateAudio(scene.text, outputPath);
    } catch (err) {
      console.error(`❌ ${scene.id} 失败:`, (err as Error).message);
    }
  }

  console.log('\n🎬 配音生成完毕！文件在 public/vo/ 目录下。');
}

main();
