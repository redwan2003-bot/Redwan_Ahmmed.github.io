import { css } from 'styled-components';

const variables = css`
  :root {
    --dark-navy: #0d0d0d;
    --navy: #171717;
    --light-navy: rgba(27, 27, 27, 0.8);
    --lightest-navy: #4e4e4e;
    --navy-shadow: rgba(13, 13, 13, 0.7);
    --dark-slate: #495670;
    --slate: #9b9b9b;
    --light-slate: #9ea3b0;
    --lightest-slate: #e7e7e7;
    --white: #e6f1ff;
    --ash: #d3d3d3;
    --rose: #f8f8fa;
    --rose-tint: rgba(248, 248, 250, 0.1);
    --pink: #f57dff;
    --blue: #57cbff;

    --font-sans: 'PPNeueBit', 'Sans', 'DM Sans', 'Nunito', 'Inter', 'San Francisco', 'SF Pro Text', -apple-system,
      system-ui, sans-serif;
    --font-mono: 'PPNeueBit', 'Mono', 'Nova Mono', 'SF Mono', 'Fira Code', 'Fira Mono', 'Roboto Mono', monospace;
    --font-display: 'PPNeueBit', var(--font-mono);

    --fz-xxs: 13px;
    --fz-xs: 14px;
    --fz-sm: 16px;
    --fz-md: 18px;
    --fz-lg: 22px;
    --fz-xl: 24px;
    --fz-xxl: 28px;
    --fz-heading: 40px;

    --border-radius: 6px;
    --nav-height: 100px;
    --nav-scroll-height: 70px;

    --tab-height: 42px;
    --tab-width: 120px;

    --easing: cubic-bezier(0.645, 0.045, 0.355, 1);
    --transition: all 0.25s cubic-bezier(0.645, 0.045, 0.355, 1);

    --hamburger-width: 30px;

    --ham-before: top 0.1s ease-in 0.25s, opacity 0.1s ease-in;
    --ham-before-active: top 0.1s ease-out, opacity 0.1s ease-out 0.12s;
    --ham-after: bottom 0.1s ease-in 0.25s, transform 0.22s cubic-bezier(0.55, 0.055, 0.675, 0.19);
    --ham-after-active: bottom 0.1s ease-out,
      transform 0.22s cubic-bezier(0.215, 0.61, 0.355, 1) 0.12s;
  }
`;

export default variables;
