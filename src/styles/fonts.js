import { css } from 'styled-components';

// Register PPNeueBit (WOFF2 first, then WOFF fallback)
import PPNeueBitBoldWoff2 from '@fonts/ppneuebit-bold/ppneuebit-bold.woff2';
import PPNeueBitBoldWoff from '@fonts/ppneuebit-bold/ppneuebit-bold.woff';

const Fonts = css`
  @font-face {
    font-family: 'PPNeueBit';
    src: url(${PPNeueBitBoldWoff2}) format('woff2'), url(${PPNeueBitBoldWoff}) format('woff');
    font-weight: 400;
    font-style: normal;
    font-display: swap;
  }

  @font-face {
    font-family: 'PPNeueBit';
    src: url(${PPNeueBitBoldWoff2}) format('woff2'), url(${PPNeueBitBoldWoff}) format('woff');
    font-weight: 700;
    font-style: normal;
    font-display: swap;
  }
`;

export default Fonts;
