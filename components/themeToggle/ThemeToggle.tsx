'use client';

import styled from 'styled-components';
import { FiMoon, FiSun } from 'react-icons/fi';
import { useTheme } from '@/lib/ThemeContext';

const IconContainer = styled.div<{ $shown: boolean }>`
  height: 60px;
  width: 60px;
  flex: 1;
  position: relative;
  > svg {
    position: absolute;
    transition: all 500ms ease;
    left: 14px;
  }
  .moon {
    margin-top: ${({ $shown }) => ($shown ? '-60px' : '12px')};
  }
  .sun {
    margin-top: ${({ $shown }) => (!$shown ? '-60px' : '12px')};
  }
`;

const ThemeButton = styled.button`
  position: fixed;
  z-index: 99;
  bottom: 16px;
  left: 0;
  border: none;
  font-size: 34px;
  margin-left: 24px;
  background: ${({ theme }) => theme.black};
  transition: background 500ms ease;
  border-radius: 50%;
  height: 60px;
  width: 60px;
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  color: ${({ theme }) => theme.white};
  cursor: pointer;
  overflow: hidden;
  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.link};
    outline-offset: 3px;
  }
  @media screen and (max-width: 800px) {
    bottom: 22px;
  }
`;

export default function ThemeToggle() {
  const { isDark, toggleDark } = useTheme();
  return (
    <ThemeButton aria-label="theme toggle" onClick={toggleDark}>
      <IconContainer $shown={isDark}>
        <FiSun className="sun" />
        <FiMoon className="moon" />
      </IconContainer>
    </ThemeButton>
  );
}
