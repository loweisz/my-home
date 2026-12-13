'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { FiArrowUpRight } from 'react-icons/fi';
import { TATTOO_URL } from '@/lib/links';
import styled, { keyframes, css } from 'styled-components';
import { ExternalIcon, VisuallyHidden } from '../tabs/tabs.sc';

const jumpIn = keyframes`
  0% { transform: scale(0); }
  80% { transform: scale(1.2); }
  100% { transform: scale(1); }
`;

const twist = keyframes`to { transform: rotate(90deg); }`;
const twistReverse = keyframes`to { transform: rotate(-90deg); }`;

const Bubble = styled.div<{ $selected: boolean }>`
  height: 80px;
  width: 80px;
  position: relative;
  border-radius: 50%;
  background-color: ${({ theme }) => theme.white};
  box-shadow: 0 0 30px rgba(0, 0, 0, 0.29);
  ${({ $selected }) =>
    $selected &&
    css`
      box-shadow: none;
    `}
  cursor: pointer;
  animation: ${({ $selected }) => ($selected ? twist : twistReverse)} 500ms ease-in-out;
  animation-direction: ${({ $selected }) => ($selected ? 'initial' : 'reverse')};
  -webkit-tap-highlight-color: transparent;
  &:focus { outline: none; }
`;

const Wrapper = styled.div`
  position: fixed;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  right: 13px;
  bottom: 13px;
  animation: ${jumpIn} 500ms ease-in-out;
`;

const BurgerMenu = styled.div<{ $selected: boolean }>`
  display: flex;
  flex-direction: column;
  padding: ${({ $selected }) => ($selected ? '17px' : '20px')} 15px;
  justify-content: center;
  align-items: center;
  height: 100%;
  box-sizing: border-box;
`;

const Bar = styled.div<{ $selected: boolean }>`
  height: 8px;
  flex-shrink: 0;
  width: 100%;
  background-color: ${({ theme }) => theme.black};
  margin-top: ${({ $selected }) => ($selected ? '17px' : '6px')};
  border-radius: 20px;
  transition: all 0.3s ease;
  &:first-child { margin-top: ${({ $selected }) => ($selected ? '10px' : '0')}; }
`;

const BreadOne = styled(Bar)`
  transform: ${({ $selected }) => ($selected ? 'translateY(20px) rotate(45deg)' : 'none')};
`;
const BreadTwo = styled(Bar)`
  transform: ${({ $selected }) => ($selected ? 'translateY(-30px) rotate(-45deg)' : 'none')};
`;
const Patty = styled(Bar)`
  opacity: ${({ $selected }) => ($selected ? '0' : '1')};
`;

const SubMenuBackground = styled.div`
  background-color: ${({ theme }) => theme.white};
  width: 500px;
  height: 500px;
  border-radius: 50%;
  margin-bottom: -348px;
  margin-right: -228px;
  opacity: 0.9;
`;

const fadeIn = keyframes`
  from { opacity: 0; top: 80px; }
`;

const SubMenu = styled.div`
  position: fixed;
  height: 100vh;
  width: 100vw;
  top: 0;
  left: 0;
  font-size: 60px;
  font-weight: 900;
  letter-spacing: 2px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  animation: ${fadeIn} 500ms ease;
  a {
    padding: 18px;
    min-width: 200px;
    text-decoration: none;
    width: 100%;
    box-sizing: border-box;
    color: ${({ theme }) => theme.black};
    &:hover { text-decoration: underline; }
  }
`;

export default function BubbleBurgerMenu() {
  const [selected, setSelected] = useState(false);

  return (
    <Wrapper>
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ transform: 'scale(0.1)', transformOrigin: '390px 345px' }}
            animate={{ transform: 'scale(5)' }}
            exit={{ transform: 'scale(0.1)' }}
          >
            <SubMenuBackground onClick={() => setSelected(false)} />
          </motion.div>
        )}
      </AnimatePresence>
      {selected && (
        <SubMenu>
          <Link href="/landing"><span>Hello</span></Link>
          <Link href="/dev"><span>About</span></Link>
          <Link href="/blog"><span>Blog</span></Link>
          <a href={TATTOO_URL} target="_blank" rel="noopener">
            <span>Tattoos</span>
            <ExternalIcon aria-hidden>
              <FiArrowUpRight />
            </ExternalIcon>
            <VisuallyHidden> (opens in a new tab)</VisuallyHidden>
          </a>
        </SubMenu>
      )}
      <Bubble $selected={selected} onClick={() => setSelected((s) => !s)}>
        <BurgerMenu $selected={selected}>
          <BreadOne $selected={selected} />
          <Patty $selected={selected} />
          <BreadTwo $selected={selected} />
        </BurgerMenu>
      </Bubble>
    </Wrapper>
  );
}
