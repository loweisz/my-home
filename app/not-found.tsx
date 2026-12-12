'use client';

import Link from 'next/link';
import LayoutBackground from '@/components/LayoutBackground';
import styled from 'styled-components';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  font-family: Mosk, sans-serif;
  color: ${({ theme }) => theme.black};
`;

const Title = styled.h1`
  font-size: 80px;
  font-weight: 900;
  margin: 0;
`;

const SubTitle = styled.p`
  font-size: 24px;
  margin: 20px 0;
`;

const BackLink = styled(Link)`
  padding: 14px 28px;
  background: ${({ theme }) => theme.darkRed};
  color: white;
  border-radius: 8px;
  font-size: 18px;
  font-weight: 700;
  text-decoration: none;
  &:hover { opacity: 0.85; }
`;

export default function NotFound() {
  return (
    <LayoutBackground>
      <Container>
        <Title>404</Title>
        <SubTitle>Page not found</SubTitle>
        <BackLink href="/">Back home</BackLink>
      </Container>
    </LayoutBackground>
  );
}
