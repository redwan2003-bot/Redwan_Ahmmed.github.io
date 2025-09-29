import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import styled from 'styled-components';
import { ArrowUp } from '@components/icons';

const StyledScrollToTop = styled.button`
  position: fixed;
  bottom: 20px;
  left: 20px;
  z-index: 1000;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background-color: var(--navy);
  border: none;
  cursor: pointer;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease-in-out;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover,
  &:focus {
    background-color: var(--navy);
    transform: scale(1.1);
  }

  svg {
    width: 20px;
    height: 20px;
    color: var(--light-slate);
  }

  &.visible {
    opacity: 1;
    visibility: visible;
  }

  @media (max-width: 768px) {
    bottom: 15px;
    left: 15px;
    width: 45px;
    height: 45px;

    svg {
      width: 18px;
      height: 18px;
    }
  }
`;

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <StyledScrollToTop
      className={isVisible ? 'visible' : ''}
      onClick={scrollToTop}
      aria-label="Scroll to top"
    >
      <ArrowUp />
    </StyledScrollToTop>
  );
};

ScrollToTop.propTypes = {
  // No props
};

export default ScrollToTop;
