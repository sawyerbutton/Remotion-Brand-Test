import {loadFont as loadNotoSansSC} from '@remotion/google-fonts/NotoSansSC';
import {loadFont as loadNotoSerifSC} from '@remotion/google-fonts/NotoSerifSC';
import {loadFont as loadOswald} from '@remotion/google-fonts/Oswald';

const notoSans = loadNotoSansSC('normal', {
  weights: ['400', '700', '900'],
  subsets: ['latin'],
  ignoreTooManyRequestsWarning: true,
});
const notoSerif = loadNotoSerifSC('normal', {
  weights: ['400', '700', '900'],
  subsets: ['latin'],
  ignoreTooManyRequestsWarning: true,
});
const oswald = loadOswald('normal', {
  weights: ['400', '700'],
  subsets: ['latin'],
});

export const COLORS = {
  black: '#0A0A0A',
  white: '#F5F0EB',
  accent: '#E63946',
  secondary: '#F4A261',
  muted: '#6B705C',
  grain: 'rgba(255,255,255,0.03)',
};

export const FONTS = {
  title: notoSans.fontFamily,
  body: notoSerif.fontFamily,
  english: oswald.fontFamily,
};

export const VIDEO = {
  width: 1920,
  height: 1080,
  fps: 30,
};
