'use client';

import { useEffect, useState } from 'react';
import styled, { createGlobalStyle } from 'styled-components';
import Header from './header/Header';
import Tabs from './tabs/Tabs';
import Footer from './footer/Footer';
import LayoutBackground from './LayoutBackground';
import SocialElement from './cubeNavigation/SocialElement';
import SmallCubeMenu from './cubeMenu/SmallCubeMenu';

const GlobalStyle = createGlobalStyle``;

const LayoutWrapper = styled.div`
  z-index: 2;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  text-align: center;
  position: relative;
`;

const TopSection = styled.header`
  @media screen and (max-width: 800px) {
    position: initial;
  }
  position: fixed;
  height: 100px;
  width: 100vw;
  z-index: 10;
`;

const MobileSocial = styled.div`
  margin-top: -40px;
  margin-bottom: 20px;
  display: none;
  @media screen and (max-width: 800px) {
    display: block;
  }
`;

const BodySection = styled.main<{ $fixed?: boolean }>`
  margin-top: ${({ $fixed }) => ($fixed ? '140px' : '60px')};
  padding: 15px 15px 50px 15px;
  flex: 1;
  z-index: 5;
  @media screen and (max-width: 800px) {
    margin-top: 60px;
    padding: 15px 15px 100px 15px;
  }
`;

const Wave = styled.div<{ $fixed?: boolean }>`
  margin-top: 100px;
  position: ${({ $fixed }) => ($fixed ? 'fixed' : 'initial')};
  z-index: 4;
  width: 100%;
  height: 0px;
  color: ${({ theme }) => theme.white};
  @media screen and (max-width: 800px) {
    margin-top: -30px;
    position: initial;
  }
`;

interface LayoutProps {
  children: React.ReactNode;
  fixed?: boolean;
}

export default function Layout({ children, fixed = true }: LayoutProps) {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const scrollFunc = (e: Event) => {
      const target = e.target as Document;
      const internOffset = Math.abs(target.body.getBoundingClientRect().top);
      if (internOffset <= 94 * 2) {
        setOffset(internOffset / 2);
      } else {
        setOffset(94);
      }
    };
    window.document.addEventListener('scroll', scrollFunc);
    return () => window.document.removeEventListener('scroll', scrollFunc);
  }, []);

  return (
    <LayoutBackground>
      <GlobalStyle />
      <LayoutWrapper>
        <TopSection>
          <Header offset={offset} />
          <Tabs offset={offset} />
        </TopSection>
        <Wave $fixed={fixed}>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
            <path
              fill="currentColor"
              d="M0,256L40,240C80,224,160,192,240,192C320,192,400,224,480,202.7C560,181,640,107,720,106.7C800,107,880,181,960,181.3C1040,181,1120,107,1200,80C1280,53,1360,75,1400,85.3L1440,96L1440,0L1400,0C1360,0,1280,0,1200,0C1120,0,1040,0,960,0C880,0,800,0,720,0C640,0,560,0,480,0C400,0,320,0,240,0C160,0,80,0,40,0L0,0Z"
            />
          </svg>
        </Wave>
        <BodySection $fixed={fixed}>
          <MobileSocial>
            <SocialElement />
          </MobileSocial>
          {children}
        </BodySection>
        <SmallCubeMenu />
        <Footer />
      </LayoutWrapper>
    </LayoutBackground>
  );
}
