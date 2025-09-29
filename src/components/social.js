import React from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { socialMedia } from '@config';
import { Side } from '@components';
import { Icon } from '@components/icons';

const StyledSocialList = styled.ul`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 0;
  padding: 0;
  list-style: none;

  &:after {
    content: '';
    display: block;
    width: 1px;
    height: 90px;
    margin: 0 auto;
    background-color: var(--light-slate);
  }

  li {
    &:last-of-type {
      margin-bottom: 20px;
    }

    a {
      padding: 10px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s ease;

      &:hover,
      &:focus {
        transform: translateY(-3px);
        width: 26px;
        height: 26px;
        background: var(--navy);
        border: 1px solid var(--light-slate);
        padding: 0;

        svg {
          background: white;
          width: 24px;
          height: 24px;
          color: var(--navy);
        }
      }

      svg {
        width: 20px;
        height: 20px;
        transition: all 0.3s ease;
        color: var(--light-slate);
      }
    }
  }
`;

const Social = ({ isHome }) => (
  <Side isHome={isHome} orientation="left">
    <StyledSocialList>
      {socialMedia &&
        socialMedia.map(({ url, name }, i) => (
          <li key={i}>
            <a href={url} aria-label={name} target="_blank" rel="noreferrer">
              <Icon name={name} />
            </a>
          </li>
        ))}
    </StyledSocialList>
  </Side>
);

Social.propTypes = {
  isHome: PropTypes.bool,
};

export default Social;
