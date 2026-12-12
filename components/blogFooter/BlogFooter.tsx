'use client';

import { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { FiCheck, FiLink } from 'react-icons/fi';
import RetiredBird from '../retiredBird/RetiredBird';
import { BlogPost } from '@/lib/posts';

const Wrapper = styled.div`
  margin-top: 40px;
  padding: 20px;
  text-align: center;
  color: ${({ theme }) => theme.black};
`;

const Title = styled.h3`
  font-family: Mosk, sans-serif;
  font-size: 28px;
`;

const SubTitle = styled.p`
  font-weight: 600;
`;

const BirdSpot = styled.div`
  font-size: 60px;
  color: #1da1f2;
  margin: 8px 0 16px;
`;

const CopyButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 18px;
  font-size: 16px;
  font-weight: 600;
  color: ${({ theme }) => theme.white};
  background: ${({ theme }) => theme.black};
  border: 3px solid ${({ theme }) => theme.black};
  border-radius: 50px;
  box-shadow: 3px 3px 0 0 ${({ theme }) => theme.darkRed};
  cursor: pointer;
  transition: transform 150ms ease, box-shadow 150ms ease;
  &:hover {
    transform: translate(-2px, -2px);
    box-shadow: 5px 5px 0 0 ${({ theme }) => theme.darkRed};
  }
`;

interface BlogFooterProps {
  post: BlogPost;
}

export default function BlogFooter({ post }: BlogFooterProps) {
  const [copied, setCopied] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timeout.current) clearTimeout(timeout.current); }, []);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText('https://www.lorenzweiss.de' + post.url);
      setCopied(true);
      timeout.current = setTimeout(() => setCopied(false), 3000);
    } catch {
      // Clipboard can be unavailable (e.g. insecure context); the button just does nothing then.
    }
  };

  return (
    <Wrapper>
      <Title>Hey! Thank you for reading!</Title>
      <span>
        You liked, hated or even loved this post? I&apos;d tell you to share it on Twitter, but the little bird has
        retired. It handed in its feathers, bought a tiny beach chair and stopped answering my calls.
      </span>
      <BirdSpot>
        <RetiredBird placement="top" />
      </BirdSpot>
      <SubTitle>So we&apos;re doing it the old-fashioned way:</SubTitle>
      <CopyButton type="button" onClick={copyLink}>
        {copied ? <FiCheck aria-hidden /> : <FiLink aria-hidden />}
        {copied ? 'Copied! Now go tell a human.' : 'Copy the link'}
      </CopyButton>
    </Wrapper>
  );
}
