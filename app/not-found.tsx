'use client';

import Link from 'next/link';
import styled, { keyframes } from 'styled-components';
import Layout from '@/components/Layout';

const bob = keyframes`
  0%, 100% { transform: translateY(0) rotate(-6deg); }
  50% { transform: translateY(-10px) rotate(6deg); }
`;

const Container = styled.main`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 70vh;
  padding: 40px 20px;
  text-align: center;
  color: ${({ theme }) => theme.black};
`;

const Beach = styled.div`
  font-size: 64px;
  line-height: 1;
  animation: ${bob} 3s ease-in-out infinite;
  @media (prefers-reduced-motion: reduce) { animation: none; }
`;

const Title = styled.h1`
  font-family: Mosk, sans-serif;
  font-size: 120px;
  font-weight: 900;
  line-height: 1;
  margin: 16px 0 8px;
  @media screen and (max-width: 800px) { font-size: 88px; }
`;

const SubTitle = styled.p`
  font-family: Mosk, sans-serif;
  font-size: 26px;
  font-weight: 700;
  margin: 0 0 8px;
`;

const Note = styled.p`
  max-width: 460px;
  margin: 0 0 32px;
  font-size: 17px;
  line-height: 1.6;
  opacity: 0.85;
`;

const Actions = styled.div`
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  justify-content: center;
`;

const Button = styled(Link)<{ $primary?: boolean }>`
  padding: 12px 24px;
  border: 3px solid ${({ theme }) => theme.black};
  border-radius: 10px;
  background: ${({ theme, $primary }) => ($primary ? theme.red : theme.white)};
  color: ${({ theme }) => theme.black};
  box-shadow: 4px 4px 0 ${({ theme }) => theme.black};
  font-size: 17px;
  font-weight: 700;
  text-decoration: none;
  transition: transform 150ms ease, box-shadow 150ms ease;
  &:hover { transform: translate(-2px, -2px); box-shadow: 6px 6px 0 ${({ theme }) => theme.black}; }
  @media (prefers-reduced-motion: reduce) { transition: none; &:hover { transform: none; } }
`;

export default function NotFound() {
  return (
    <Layout>
      <Container>
        <Beach aria-hidden="true">🏖️</Beach>
        <Title>404</Title>
        <SubTitle>This page has retired.</SubTitle>
        <Note>
          It followed the Twitter bird to the beach and isn&apos;t coming back. Maybe one of these is
          what you were looking for:
        </Note>
        <Actions>
          <Button href="/" $primary>
            Back home
          </Button>
          <Button href="/blog">Read the blog</Button>
        </Actions>
      </Container>
    </Layout>
  );
}
