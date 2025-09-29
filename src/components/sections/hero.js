import React, { useState, useEffect } from 'react';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import styled from 'styled-components';
import { navDelay, loaderDelay } from '@utils';
import { usePrefersReducedMotion } from '@hooks';
import { GatsbyImage } from 'gatsby-plugin-image';
import { useStaticQuery, graphql } from 'gatsby';
import { socialMedia } from '@config';
import { Icon } from '@components/icons';

const StyledHeroSection = styled.section`
  ${({ theme }) => theme.mixins.flexCenter};
  flex-direction: column;
  align-items: center;
  text-align: center;
  min-height: 100vh;
  padding: 0;

  @media (max-width: 480px) and (min-height: 700px) {
    padding-bottom: 10vh;
  }

  h1 {
    margin: 0 0 30px 0px;
    color: var(--rose);
    font-family: var(--font-mono);
    font-size: clamp(var(--fz-sm), 5vw, var(--fz-md));
    font-weight: 400;

    @media (max-width: 860px) {
      margin: 0 0 16px 0;
    }

    @media (max-width: 480px) {
      margin: 0 0 4px 0;
    }
  }

  h3 {
    margin-top: 10px;
    margin-bottom: 30px;
    color: var(--slate);
    line-height: 0.9;
  }

  p {
    margin: 20px 0 0;
    max-width: 540px;
  }

  div {
    display: flex;
    align-items: end;
  }

  /* Hero avatar and typography */
  .avatar {
    position: relative;
    width: clamp(140px, 18vw, 200px);
    height: clamp(140px, 18vw, 200px);
    margin-bottom: 32px;
  }

  /* decorative layers */
  .halo {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: radial-gradient(60% 60% at 50% 50%, rgba(255, 255, 255, 0.06) 0%, rgba(255, 255, 255, 0.03) 40%, transparent 70%);
    filter: blur(20px);
    opacity: 0;
    transition: opacity 300ms ease;
  }
  .avatar:hover .halo {
    opacity: 0.95;
  }

  .pulse-ring {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    border: 4px solid var(--rose);
    opacity: 0.5;
    animation: pulseRing 2.4s ease-in-out infinite, glowPulse 2.4s ease-in-out infinite;
    transition: all 300ms ease;
  }
  @keyframes pulseRing {
    0%, 100% { transform: scale(1); opacity: 0.5; }
    50% { transform: scale(1.04); opacity: 0.75; }
  }

  @keyframes glowPulse {
    0%, 100% {
      box-shadow: 0 0 10px 2px rgba(238, 170, 170, 0.5);
    }
    50% {
      box-shadow: 0 0 20px 6px rgba(238, 170, 170, 0.8);
    }
  }

  .inner-ring {
    position: absolute;
    inset: 8px;
    border-radius: 50%;
    border: 2px solid var(--rose);
    transition: all 300ms ease;
  }
  .avatar:hover .inner-ring {
    box-shadow: 0 0 12px 2px var(--rose-tint);
  }

  .img-container {
    position: absolute;
    inset: 16px;
    border-radius: 50%;
    overflow: hidden;
    background: linear-gradient(135deg, var(--navy) 0%, var(--navy) 50%, var(--navy) 100%);
  }
  .img-overlay {
    position: absolute;
    inset: 0;
    pointer-events: none;
    mix-blend-mode: overlay;
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.06), transparent 50%, rgba(255, 255, 255, 0.04));
  }

  /* legacy frame not used */
  .avatar-frame { display: none; }

  .avatar-img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    overflow: hidden;
  }

  .sq {
    position: absolute;
    width: 10px;
    height: 10px;
    border: 2px solid var(--rose);
    transition: all 300ms ease;
  }
  .sq.tl { top: -12px; left: -12px; animation: bounce 2s infinite; }
  .sq.tr { top: -12px; right: -12px; animation: bounce 2s 0.3s infinite; }
  .sq.bl { bottom: -12px; left: -12px; animation: bounce 2s 0.6s infinite; }
  .sq.br { bottom: -12px; right: -12px; animation: bounce 2s 0.9s infinite; }
  .avatar:hover .sq { box-shadow: 0 0 10px var(--rose-tint); }

  @keyframes bounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-6px); }
  }

  .hero-name {
    font-family: var(--font-display);
    font-size: clamp(40px, 8vw, 90px);
    font-weight: 700;
    letter-spacing: 0.03em;
    margin: 8px 0 12px 0;
    color: var(--lightest-slate);
  }

  .divider {
    width: 90px;
    height: 6px;
    background-color: var(--lightest-slate);
    margin: 12px auto 16px;
    border-radius: 3px;
  }

  .role {
    text-transform: uppercase;
    font-size: 24px; /* ensure 24px as requested */
    letter-spacing: 0.2em;
    color: var(--slate);
    margin-top: 8px;
    font-weight: 700;
  }

  .tagline {
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: var(--lightest-slate);
    font-size: 24px; /* increased to 24px */
    font-weight: 800; /* bolder tagline */
    margin-top: 10px;
    max-width: none;
  }

  .email-link {
    ${({ theme }) => theme.mixins.bigButton};
    margin-top: 50px;
  }

  .wave {
    font-size: 4vw;
    animation-name: wave-animation;
    animation-duration: 3s;
    animation-iteration-count: 1;
    transform-origin: 70% 70%;
    display: inline-block;
  }

  @keyframes wave-animation {
    0% {
      transform: rotate(0deg);
    }
    10% {
      transform: rotate(14deg);
    } /* The following five values can be played with to make the waving more or less extreme */
    20% {
      transform: rotate(-8deg);
    }
    30% {
      transform: rotate(14deg);
    }
    40% {
      transform: rotate(-4deg);
    }
    50% {
      transform: rotate(10deg);
    }
    60% {
      transform: rotate(0deg);
    } /* Reset for the last half to pause */
    100% {
      transform: rotate(0deg);
    }
  }
`;

const Hero = () => {
  const [isMounted, setIsMounted] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const timeout = setTimeout(() => setIsMounted(true), navDelay);
    return () => clearTimeout(timeout);
  }, []);

  const data = useStaticQuery(graphql`
    query {
      allFile(filter: { sourceInstanceName: { eq: "images" } }) {
        edges {
          node {
            childImageSharp {
              gatsbyImageData(placeholder: BLURRED)
            }
          }
        }
      }
    }
  `);

  const avatarEdge = data.allFile.edges.find(edge => {
    const img = edge.node.childImageSharp?.gatsbyImageData;
    if (!img) {return false;}
    const src = img.images.fallback?.src || '';
    const fileName = src.substring(src.lastIndexOf('/') + 1).toLowerCase();
    return fileName.startsWith('me');
  });

  const avatarImage = avatarEdge?.node.childImageSharp?.gatsbyImageData;

  const name = 'Redwan Ahmmed';
  const roleLine = 'Robotics & IoT | Backend Developer';
  const tagline = 'Building through hands-on R&D, research, and community';

  const StyledHeroButtons = styled.div`
    display: flex;
    gap: 12px;
    margin-top: 30px;
    justify-content: center;

    a {
      width: 40px;
      height: 40px;
      background: var(--navy);
      border: 1px solid var(--light-slate);
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s ease;
      cursor: pointer;

      &:hover,
      &:focus {
        width: 32px;
        height: 32px;
        background: var(--navy);

        svg {
          background: white;
          width: 32px;
          height: 32px;
          color: var(--navy);
        }
      }

      svg {
        width: 24px;
        height: 24px;
        color: var(--light-slate);
        transition: all 0.3s ease;
      }
    }
  `;

  const heroSocials = socialMedia.filter(({ name }) => ['GitHub', 'Linkedin', 'Twitter'].includes(name));

  const heroButtons = (
    <StyledHeroButtons>
      {heroSocials.map(({ url, name }, i) => (
        <a key={i} href={url} aria-label={name} target="_blank" rel="noreferrer">
          <Icon name={name} />
        </a>
      ))}
    </StyledHeroButtons>
  );

  const avatar = (
    <div className="avatar" aria-label="Profile picture">
      <div className="halo" />
      <div className="pulse-ring" />
      <div className="inner-ring" />
      <div className="img-container">
        {avatarImage ? (
          <GatsbyImage className="avatar-img" image={avatarImage} alt="Profile" />
        ) : (
          <div
            className="avatar-img"
            style={{
              background: 'var(--navy)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--lightest-slate)',
            }}>
            {name
              .split(' ')
              .map(n => n[0])
              .join('')}
          </div>
        )}
        <div className="img-overlay" />
      </div>
      <span className="sq tl" />
      <span className="sq tr" />
      <span className="sq bl" />
      <span className="sq br" />
    </div>
  );

  const headingName = <h2 className="hero-name">{name}</h2>;
  const divider = <div className="divider" />;
  const role = <p className="role">{roleLine}</p>;
  const tag = <p className="tagline">{tagline}</p>;

  const items = [avatar, headingName, divider, role, tag, heroButtons];

  return (
    <StyledHeroSection id="hero">
      {prefersReducedMotion ? (
        <>
          {items.map((item, i) => (
            <div key={i}>{item}</div>
          ))}
        </>
      ) : (
        <TransitionGroup component={null}>
          {isMounted &&
            items.map((item, i) => (
              <CSSTransition key={i} classNames="fadeup" timeout={loaderDelay}>
                <div style={{ transitionDelay: `${i * 100 + 300}ms` }}>{item}</div>
              </CSSTransition>
            ))}
        </TransitionGroup>
      )}
    </StyledHeroSection>
  );
};

export default Hero;
