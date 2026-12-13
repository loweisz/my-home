import styled, { keyframes } from 'styled-components';
import { moveFadeIn, opacIn } from './animations';

export const imageFadeIn = keyframes`
  from {
    opacity: 0;
    transform: scale(0);
  }
`;

export const InfoStarter = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  overflow: auto;
  &::-webkit-scrollbar {
    display: none;
  }
  @media screen and (max-width: 1100px) {
    width: 100%;
    overflow: initial;
  }
`;

export const Wrapper = styled.div`
  display: flex;
  width: 100%;
  animation: ${moveFadeIn} 200ms ease-in;
`;

export const PageHeader = styled.h1`
  color: ${({ theme }) => theme.black};
  text-align: start;
  animation: ${opacIn} 150ms ease-in;
  font-family: 'Mosk';
  font-weight: 900;
  width: 100%;
  max-width: 1200px;
`;

export const TextSection = styled.div`
  position: relative;
  max-width: 1200px;
  width: 100%;
  padding-bottom: 20px;
`;

export const HeaderText = styled.div`
  font-family: 'Mosk', sans-serif;
  color: ${({ theme }) => theme.black};
  font-size: 60px;
  line-height: 75px;
  font-weight: 900;
  display: grid;
  justify-items: center;
  @media screen and (max-width: 800px) {
    font-size: 36px;
    line-height: 48px;
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
  }
`;

export const TextBlock = styled.div`
  margin-top: 30px;
  text-align: start;
  font-size: 29px;
  font-weight: 300;
  line-height: 45px;
  border-radius: 5px;
  > span {
    color: ${({ theme }) => theme.black};
    > a {
      color: ${({ theme }) => theme.darkRed};
    }
  }
  @media screen and (max-width: 800px) {
    margin-top: 0;
    font-size: 24px;
    line-height: 36px;
    grid-template-columns: 1fr 1fr;
    justify-items: center;
  }
`;

export const PageContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100vw;
  height: 100vh;
  z-index: 3;
  background: ${({ theme }) => theme.background};
  overflow: hidden;
  position: relative;
  @media screen and (max-width: 800px) {
    flex-direction: column;
    overflow: auto;
  }
`;

export const MobileImage = styled.div`
  display: none;
  @media screen and (max-width: 800px) {
    display: block;
  }
  > img {
    width: 100px;
    height: 100px;
  }
`;

const Menu = styled.div`
  position: absolute;
  z-index: 2;
  font-size: 50px;
  color: white;
  cursor: pointer;
  @media screen and (max-width: 800px) {
    position: initial;
    margin-top: 30px;
    font-size: 40px;
  }
  div {
    margin-left: 20px;
    text-decoration: none;
    @media screen and (max-width: 800px) {
      margin-left: 0px;
    }
  }
  &.blob {
    position: absolute;
    svg {
      height: 200px;
      width: 200px;
    }
  }
`;

export const MenuTop = styled(Menu)`
  top: 50px;
  width: 100%;
  .blob > svg {
    top: -500px;
  }
`;

export const MenuLeft = styled(Menu)`
  left: 50px;
  .blob > svg {
    left: -500px;
  }
`;

export const MenuRight = styled(Menu)`
  right: 50px;
  .blob > svg {
    right: -500px;
  }
`;

export const MenuBottom = styled(Menu)`
  bottom: 50px;
  width: 100%;
  @media screen and (max-width: 800px) {
    position: initial;
    margin-top: 60px;
    font-size: 40px;
  }
`;

export const Blogs = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  grid-gap: 48px;
  width: 100%;
  @media screen and (max-width: 1200px) {
    grid-template-columns: 1fr 1fr;
  }
  @media screen and (max-width: 800px) {
    grid-template-columns: 1fr;
  }
`;
