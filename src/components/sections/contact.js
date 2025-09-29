import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { srConfig, email, socialMedia } from '@config';
import sr from '@utils/sr';
import { usePrefersReducedMotion } from '@hooks';

const StyledContactSection = styled.section`
  max-width: 100%;
  margin: 0 auto;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  position: relative;

  @media (max-width: 768px) {
    margin: 0 auto 50px;
    height: 90vh;
  }

  .title {
    color: #fff;
    text-transform: uppercase;
    font-weight: bold;
    font-size: clamp(48px, 8vw, 72px);
    margin-bottom: 20px;
  }

  .divider {
    width: 90px;
    height: 6px;
    background-color: var(--lightest-slate);
    margin: 12px auto 16px;
    border-radius: 3px;
  }

  .paragraph {
    color: #fff;
    font-size: 26px;
    margin: 20px 0;
    text-align: center;
    max-width: 600px;
    padding: 0 20px;
  }

  .button-group {
    display: flex;
    justify-content: center;
    gap: 20px;
    margin: 40px 0;

    @media (max-width: 768px) {
      flex-direction: column;
      align-items: center;
      gap: 10px;
    }
  }

  .button {
    background: #000;
    color: #fff;
    padding: 12px 24px;
    border: 1px solid #fff;
    text-transform: uppercase;
    font-family: var(--font-mono);
    font-size: var(--fz-sm);
    text-decoration: none;
    border-radius: 0;
    transition: all 0.3s ease;

    &:hover,
    &:focus {
      background: #fff;
      color: #000
    }
  }

  .footer {
    position: absolute;
    bottom: 20px;
    left: 0;
    right: 0;
    text-align: center;
    color: #fff;
    font-size: var(--fz-xs);
    font-family: var(--font-mono);
  }
`;

const Contact = () => {
  const revealContainer = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    sr.reveal(revealContainer.current, srConfig());
  }, []);

  return (
    <StyledContactSection id="contact" ref={revealContainer}>
      <h2 className="title">CONTACT</h2>
      <div className="divider"></div>

      <p className="paragraph">I'm always interested in new opportunities in CS Problems, IoT Projects, and PCB Designing.
        Let's build intelligent solutions together.</p>

      <div className="button-group">
        <a className="button" href={`mailto:${email}`}>
          SEND EMAIL
        </a>
        <a className="button" href="https://wa.me/8801754550297" target="_blank" rel="noopener noreferrer">
          CALL
        </a>
        {socialMedia
          .filter(({ name }) => name === 'Linkedin' || name === 'GitHub')
          .map(({ name, url }) => (
            <a
              key={name}
              className="button"
              href={url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {name}
            </a>
          ))}
      </div>

      <div className="footer">
        © 2024 Redwan Ahmmed
      </div>
    </StyledContactSection>
  );
};

export default Contact;
