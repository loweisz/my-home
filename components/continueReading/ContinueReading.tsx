'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styled from 'styled-components';
import type { PostSummary } from '@/lib/posts';

const Wrapper = styled.div`
  margin-top: 48px;
`;

const Title = styled.h1`
  margin: 0 0 8px;
  font-size: 32px;
  color: ${({ theme }) => theme.darkRed};
`;

const ArticleLinks = styled.div`
  padding: 16px 0;
  margin-bottom: 32px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-gap: 72px;
  @media screen and (max-width: 800px) {
    grid-template-columns: 1fr;
    grid-gap: 32px;
  }
`;

const ArticleBox = styled.div`
  border-radius: 12px;
  overflow: hidden;
  border: 4px solid ${({ theme }) => theme.black};
  background: ${({ theme }) => theme.white};
  a { cursor: pointer; color: ${({ theme }) => theme.black}; text-decoration: none; }
`;

const ImageWrapper = styled.div`
  position: relative;
  height: 200px;
  overflow: hidden;
`;

const ArticleContent = styled.div`
  padding: 25px;
`;

const LinkTitle = styled.h2`
  margin: 0 0 12px;
  text-decoration: underline;
`;

function ArticleElement({ article }: { article?: PostSummary }) {
  if (!article) return null;
  return (
    <ArticleBox>
      <Link href={article.url}>
        {article.heroImage && (
          <ImageWrapper>
            <Image src={article.heroImage} alt={article.title} fill sizes="(max-width: 800px) 100vw, 450px" style={{ objectFit: 'cover' }} />
          </ImageWrapper>
        )}
        <ArticleContent>
          <LinkTitle>{article.title}</LinkTitle>
          <span>{article.abstract}</span>
        </ArticleContent>
      </Link>
    </ArticleBox>
  );
}

/** Two random consecutive posts (wrapping), like the Gatsby version. Picked after mount to avoid hydration mismatch. */
export default function ContinueReading({ posts }: { posts: PostSummary[] }) {
  const [picked, setPicked] = useState<PostSummary[]>(() => posts.slice(0, 2));

  useEffect(() => {
    if (posts.length < 2) return;
    const i = Math.floor(Math.random() * posts.length);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPicked([posts[i], posts[(i + 1) % posts.length]]);
  }, [posts]);

  if (!picked.length) return null;
  return (
    <Wrapper>
      <Title>Continue Reading?</Title>
      <ArticleLinks>
        {picked.map((p) => (
          <ArticleElement key={p.slug} article={p} />
        ))}
      </ArticleLinks>
    </Wrapper>
  );
}
