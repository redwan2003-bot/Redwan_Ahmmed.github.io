import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { srConfig } from '@config';
import sr from '@utils/sr';
import { usePrefersReducedMotion } from '@hooks';
import { Icon } from '@components/icons';

const StyledSkillsSection = styled.section`
  max-width: 1100px;
  margin: 0 auto;
  text-align: center;

  h1 {
    font-family: var(--font-display), var(--font-sans);
    text-transform: uppercase;
    letter-spacing: 0.12em;
    margin-bottom: 24px;
  }
`;
const StyledText = styled.div`
  .skills-list {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 28px 48px;
    padding: 10px 0 18px;
  }

  .skill-icon-name {
    font-size: 12px;
    font-family: var(--font-mono);
    opacity: 1;
    position: static;
    margin-top: 8px;
    transition: color 0.3s ease;
    white-space: nowrap;
    color: var(--lightest-slate);
    text-align: center;
  }

  .skill-icon:hover {
    .skill-icon-name {
      opacity: 1;
    }

    &:hover {
      color: var(--rose);
    }
  }

  .skill-icon {
    align-items: center;
    display: flex;
    flex-direction: column;
    height: 80px;
    justify-content: center;
    margin-bottom: 1.5rem;
    margin-right: 0;
    position: relative;
    width: 80px;
    z-index: 0;
    max-height: 80px;
    max-width: 80px;
    transition: all 0.3s ease;
    cursor: pointer;

    &:hover {
      background: rgba(255, 255, 255, 0.05);
      border-radius: 12px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      transform: translateY(-5px);
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
      background: rgba(255, 255, 255, 0.1);
    }
  }

  /* Force all icon graphics to fill the container */
  .skill-icon svg,
  .skill-icon img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    display: block;
  }

  .skill-heading {
    font-size: var(--fz-sm);
    text-align: center;
    color: var(--lightest-slate);
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.15em;
    margin: 24px 0 12px;
  }

  .skill-heading:before {
    content: '';
  }

  ul {
    list-style: none;
  }
`;

const Skills = () => {
  const revealContainer = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    sr.reveal(revealContainer.current, srConfig());
  }, []);

  const languages = [
    'TypeScript',
    'JavaScript',
    'Python',
    'Java',
    'HTML',
    'CSS',
    'C#',
    'C++',
    'SQL',
  ];
  const frameworks = [
    'React',
    'Next.js',
    'Tailwind',
    'Flutter',
    'Supabase',
    'mongoDB',
    'Git',
    'Figma',
  ];

  const software = [
    'VS Code',
    'Arduino IDE',
    'GitHub Desktop',
    'EasyEDA',
    'Adobe Illustrator',
    'Adobe Photoshop',
    'Notion',
    'Figma',
  ];

  const hardware = [
    'Arduino',
    'Raspberry Pi',
  ];

  return (
    <StyledSkillsSection id="skills" ref={revealContainer}>
      <h1>TECH & STACK</h1>      <StyledText>

        <ul>
          <li className="skill-heading">PROGRAMMING LANGUAGES</li>
          <div className="skills-list">
            {languages?.map(skill => (
              <div className="skill-icon" key={skill}>
                <Icon name={skill} />
                <div className="skill-icon-name">{skill}</div>
              </div>
            ))}
          </div>

          <li className="skill-heading">FRAMEWORKS & TOOLS</li>
          <div className="skills-list">
            {frameworks?.map(skill => (
              <div className="skill-icon" key={skill}>
                <Icon name={skill} />
                <div className="skill-icon-name">{skill}</div>
              </div>
            ))}
          </div>

          <li className="skill-heading">SOFTWARE</li>
          <div className="skills-list">
            {software?.map(skill => (
              <div className="skill-icon" key={skill}>
                <Icon name={skill} />
                <div className="skill-icon-name">{skill}</div>
              </div>
            ))}
          </div>

          <li className="skill-heading">HARDWARE & IoT</li>
          <div className="skills-list">
            {hardware?.map(skill => (
              <div className="skill-icon" key={skill}>
                <Icon name={skill} />
                <div className="skill-icon-name">{skill}</div>
              </div>
            ))}
          </div>
        </ul>
      </StyledText>
    </StyledSkillsSection>
  );
};

export default Skills;
