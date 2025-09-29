import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import styled from 'styled-components';
import { srConfig } from '@config';
import sr from '@utils/sr';
import { usePrefersReducedMotion } from '@hooks';
import { GatsbyImage } from 'gatsby-plugin-image';
import { useStaticQuery, graphql } from 'gatsby';

const StyledAboutSection = styled.section`
  width: 100%;
  background: rgba(23, 23, 23, 0.5);
  backdrop-filter: blur(10px) saturate(120%);
  -webkit-backdrop-filter: blur(10px) saturate(120%);

  .inner {
    max-width: 900px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 3fr 2fr;
    grid-gap: 50px;

    @media (max-width: 768px) {
      display: block;
    }
  }
`;
const StyledText = styled.div`
  /* Narrower column for a more condensed look */
  max-width: 520px;

  /* General paragraph styling to feel denser */
  p {
    font-size: 22px;
    line-height: 1.35;
    margin: 0 0 14px;
    letter-spacing: 0.01em;
  }

  /* Emphasized first paragraph with left border */
  p:first-of-type {
    border-left: 3px solid var(--lightest-slate);
    padding-left: 16px;
    margin-left: 4px;
    margin-bottom: 16px;
  }

  .resume-cta {
    margin-top: 24px;
  }

  .resume-cta .resume-button {
    ${({ theme }) => theme.mixins.smallButton};
    text-transform: uppercase;
    letter-spacing: 0.03em;
  }
`;

const StyledPic = styled.div`
  position: relative;
  max-width: 300px;

  @media (max-width: 768px) {
    margin: 50px auto 0;
    width: 100%;
  }

  .wrapper {
    ${({ theme }) => theme.mixins.boxShadow};
    display: block;
    position: relative;
    width: 100%;
    border-radius: var(--border-radius);
    background-color: var(--rose);

    &:hover,
    &:focus {
      outline: 0;

      &:after {
        top: 15px;
        left: 15px;
      }

      .img {
        filter: none;
        mix-blend-mode: normal;
      }
    }

    .img {
      position: relative;
      border-radius: var(--border-radius);
      transition: var(--transition);
    }

    &:before,
    &:after {
      content: '';
      display: block;
      position: absolute;
      width: 100%;
      height: 100%;
      border-radius: var(--border-radius);
      transition: var(--transition);
    }

    &:before {
      top: 0;
      left: 0;
      background-color: var(--navy);
      mix-blend-mode: screen;
    }
  }
`;

const About = () => {
  const revealContainer = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const IMAGE_OFFSET = 10;
  const SCALE_FACTOR = 0.06;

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

  const defaultImages = data.allFile.edges
    .filter(image => {
      const imageData = image.node.childImageSharp?.gatsbyImageData;
      if (!imageData) {
        return false;
      }

      const imageSrc = imageData.images.fallback.src;
      const n = imageSrc.lastIndexOf('/');
      const imageFileName = imageSrc.substring(n + 1);
      const baseName = imageFileName.split('.')[0].toLowerCase();

      // Exclude specific images regardless of extension
      if (baseName === 'me-5' || baseName === 'ups-shot') {
        return false;
      }

      return imageFileName.startsWith('me');
    })
    .toSorted((a, b) => {
      const getImageOrder = image => {
        const imageData = image.node.childImageSharp?.gatsbyImageData;
        const imageSrc = imageData.images.fallback.src;
        const n = imageSrc.lastIndexOf('-');
        const imageOrder = imageSrc.substring(n + 1);
        return parseInt(imageOrder);
      };

      return getImageOrder(a) - getImageOrder(b);
    });

  const [images, setImages] = useState(defaultImages);

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    sr.reveal(revealContainer.current, srConfig());
  }, []);

  const nextImage = () => {
    setImages(prevCards => {
      const newArray = [...prevCards];
      newArray.unshift(newArray.pop());
      return newArray;
    });
  };

  return (
    <StyledAboutSection id="about" ref={revealContainer}>
      <h2 className="numbered-heading">About Me</h2>

      <div className="inner">
        <StyledText>
          <div>
            <p>
              I am an Electrical and Electronics enthusiast specializing in robotics, motor control, sensor integration, and IoT power management. Pursuing a BSc in Computer Science and Engineering at United International University, I blend academic knowledge with hands-on skills in microcontrollers (ESP32, Arduino), circuit design, and PCB layout to create robotics projects like line-following and soccer bots.
            </p>
            <p>
              As a UIU Robotics Club member, I actively contribute to robotics and IoT initiatives. Alongside this, I work as a junior backend developer and technical content writer, leveraging my technical expertise and communication skills.
            </p>
            <div className="resume-cta">
              <a className="resume-button" href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                Download Resume
              </a>
            </div>
          </div>
        </StyledText>
        <div style={{ position: 'relative', height: '544px', width: '434px' }}>
          {images?.map((image, index) => (
            <motion.div
              key={image.node.childImageSharp.gatsbyImageData.images.fallback.src}
              style={{
                transformOrigin: 'top center',
                position: 'absolute',

                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
              animate={{
                top: index * -IMAGE_OFFSET,
                scale: 1 - index * SCALE_FACTOR, // decrease scale for cards that are behind
                zIndex: images.length - index, //  decrease z-index for the cards that are behind
              }}
              onClick={nextImage}>
              <StyledPic>
                <div className="wrapper">
                  <GatsbyImage
                    className="img"
                    style={{
                      height: '360px',
                    }}
                    image={image.node.childImageSharp.gatsbyImageData}
                    alt="Headshot"
                  />
                </div>
              </StyledPic>
            </motion.div>
          ))}
        </div>
      </div>

    </StyledAboutSection>
  );
};

export default About;
