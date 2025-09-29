import { css } from 'styled-components';

const button = css`
  color: var(--rose);
  background-color: transparent;
  border: 1px solid var(--rose);
  border-radius: var(--border-radius);
  font-size: var(--fz-xs);
  font-family: var(--font-mono);
  line-height: 1;
  text-decoration: none;
  cursor: pointer;
  transition: var(--transition);
  padding: 1.25rem 1.75rem;

  &:hover:not(.active):not(.current),
  &:focus:not(.active):not(.current),
  &:active:not(.active):not(.current) {
    background-color: #ffffff;
    outline: none;
    color: #000000;
    box-shadow: 0 0 8px 2px #0a0a23;
    border-color: #ffffff;
  }
  &:after {
    display: none !important;
  }
`;

const mixins = {
  flexCenter: css`
    display: flex;
    justify-content: center;
    align-items: center;
  `,

  flexBetween: css`
    display: flex;
    justify-content: space-between;
    align-items: center;
  `,

  link: css`
    display: inline-block;
    text-decoration: none;
    text-decoration-skip-ink: auto;
    color: inherit;
    position: relative;
    transition: var(--transition);
  &:hover:not(.active):not(.current),
  &:active:not(.active):not(.current),
  &:focus:not(.active):not(.current) {
    color: black;
    outline: 0;
    background: none !important;
    box-shadow: none !important;
  }
  &:hover:not(.active):not(.current),
  &:focus:not(.active):not(.current),
  &:active:not(.active):not(.current) {
    color: black;
    background-color: transparent !important;
    box-shadow: none !important;
    text-shadow: none;
  }
  `,

  inlineLink: css`
    display: inline-block;
    text-decoration: none;
    text-decoration-skip-ink: auto;
    position: relative;
    transition: var(--transition);
    color: var(--rose);
    &:hover:not(.active):not(.current),
    &:focus:not(.active):not(.current),
    &:active:not(.active):not(.current) {
      color: var(--ash);
      outline: 0;
      &:after {
        width: 100%;
      }
      & > * {
        color: var(--ash) !important;
        transition: var(--transition);
      }
    }
    &:after {
      content: '';
      display: block;
      width: 0;
      height: 1px;
      position: relative;
      bottom: 0.25em;
      background-color: var(--ash);
      transition: var(--transition);
      opacity: 0.5;
    }
  `,

  button,

  smallButton: css`
    color: var(--rose);
    background-color: transparent;
    border: 1px solid var(--rose);
    border-radius: var(--border-radius);
    padding: 0.75rem 1rem;
    font-size: var(--fz-xs);
    font-family: var(--font-mono);
    line-height: 1;
    text-decoration: none;
    cursor: pointer;
    transition: var(--transition);
  &:hover:not(.active):not(.current),
  &:focus:not(.active):not(.current),
  &:active:not(.active):not(.current) {
    background-color: #ffffff !important;
    outline: none;
    color: #000000 !important;
    box-shadow: none !important;
    border-color: #ffffff !important;
  }
  &:after {
    display: none !important;
  }
  `,

  bigButton: css`
  color: var(--rose);
  background-color: transparent;
  border: 1px solid var(--rose);
  border-radius: var(--border-radius);
  padding: 1.25rem 1.75rem;
  font-size: var(--fz-sm);
  font-family: var(--font-mono);
  line-height: 1;
  text-decoration: none;
  cursor: pointer;
  transition: var(--transition);
  &:hover:not(.active):not(.current),
  &:focus:not(.active):not(.current),
  &:active:not(.active):not(.current) {
    background-color: #ffffff !important;
    outline: none;
    color: #000000 !important;
    box-shadow: none !important;
    border-color: #ffffff !important;
  }
  &:after {
    display: none !important;
  }
  `,

  boxShadow: css`
    box-shadow: 0 10px 30px -15px var(--navy-shadow);
    transition: var(--transition);

    &:hover,
    &:focus {
      box-shadow: 0 20px 30px -15px var(--navy-shadow);
    }
  `,

  fancyList: css`
    padding: 0;
    margin: 0;
    list-style: none;
    font-size: var(--fz-lg);
    li {
      position: relative;
      padding-left: 30px;
      margin-bottom: 10px;
      &:before {
        content: '▹';
        position: absolute;
        left: 0;
        color: var(--rose);
      }
    }
  `,

  resetList: css`
    list-style: none;
    padding: 0;
    margin: 0;
  `,

  glassmorphism: css`
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
  `,
};

export default mixins;
