import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { Layout } from '@components';

const StyledMainContainer = styled.main`
  counter-reset: section;
  padding-top: var(--nav-height);
`;

const Section = styled.section`
  max-width: 1000px;
  margin: 0 auto;

  h2 {
    font-size: clamp(24px, 5vw, 32px);
  }

  ul {
    margin-top: 20px;
  }

  li + li {
    margin-top: 12px;
  }

  strong {
    color: var(--rose);
  }
`;

const AchievementsPage = ({ location }) => {
  return (
    <Layout location={location}>
      <StyledMainContainer>
        <Section>
          <h2 className="numbered-heading">Achievements</h2>
          <p>
            Add your achievements here. You can <strong>bold</strong> key keywords to highlight them.
          </p>
          <ul>
            <li>
              <strong>Hackathon Winner</strong> — Built an end‑to‑end AI prototype in 24h; led a team of 4.
            </li>
            <li>
              <strong>Open‑source Contributor</strong> — Merged PRs to improve docs and performance.
            </li>
            <li>
              <strong>Speaker</strong> — Gave lightning talks on React and Developer Experience.
            </li>
          </ul>
        </Section>
      </StyledMainContainer>
    </Layout>
  );
};

AchievementsPage.propTypes = {
  location: PropTypes.object.isRequired,
};

export default AchievementsPage;
