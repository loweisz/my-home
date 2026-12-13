'use client';

import Image from 'next/image';
import Link from 'next/link';
import styled from 'styled-components';
import { FiArrowRight, FiClock } from 'react-icons/fi';
import type { BlogListItem } from '@/lib/posts';
import { TagList, Tag } from './Tags';

const Card = styled(Link)`
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  box-sizing: border-box;
  border: 4px solid ${({ theme }) => theme.black};
  border-radius: 12px;
  overflow: hidden;
  background: ${({ theme }) => theme.red};
  color: ${({ theme }) => theme.black};
  text-decoration: none;
  text-align: start;
  box-shadow: 8px 8px 0 ${({ theme }) => theme.black};
  transition: transform 200ms ease, box-shadow 200ms ease;
  &:hover {
    transform: translate(-3px, -3px);
    box-shadow: 11px 11px 0 ${({ theme }) => theme.black};
  }
  &:hover img { transform: scale(1.04); }
  @media screen and (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const Media = styled.div`
  position: relative;
  min-height: 320px;
  border-right: 4px solid ${({ theme }) => theme.black};
  overflow: hidden;
  img { transition: transform 400ms ease; }
  @media screen and (max-width: 900px) {
    min-height: 220px;
    border-right: none;
    border-bottom: 4px solid ${({ theme }) => theme.black};
  }
`;

const Body = styled.div`
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  @media screen and (max-width: 800px) { padding: 22px; }
`;

const Badge = styled.span`
  align-self: flex-start;
  padding: 4px 12px;
  border-radius: 999px;
  background: ${({ theme }) => theme.black};
  color: ${({ theme }) => theme.white};
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
`;

const Title = styled.h2`
  margin: 0;
  font-family: Mosk, sans-serif;
  font-weight: 900;
  font-size: 40px;
  line-height: 1.1;
  @media screen and (max-width: 800px) { font-size: 30px; }
`;

const Abstract = styled.p`
  margin: 0;
  font-size: 18px;
  line-height: 1.55;
  opacity: 0.85;
`;

const Meta = styled.div`
  margin-top: auto;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 20px;
  font-size: 14px;
  span { display: inline-flex; align-items: center; gap: 8px; }
`;

const ReadMore = styled.span`
  margin-inline-start: auto;
  font-weight: 700;
  font-size: 16px;
`;

export default function FeaturedPost({ post }: { post: BlogListItem }) {
  return (
    <Card href={post.url}>
      {post.heroImage && (
        <Media>
          <Image
            src={post.heroImage}
            alt=""
            fill
            priority
            sizes="(max-width: 900px) 100vw, 640px"
            style={{ objectFit: 'cover' }}
          />
        </Media>
      )}
      <Body>
        <Badge>Most popular</Badge>
        <Title>{post.title}</Title>
        <Abstract>{post.abstract}</Abstract>
        {post.tags.length > 0 && (
          <TagList>
            {post.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}
          </TagList>
        )}
        <Meta>
          <span><FiClock aria-hidden /> {post.timeToRead} min read</span>
          <ReadMore>Read it <FiArrowRight aria-hidden /></ReadMore>
        </Meta>
      </Body>
    </Card>
  );
}
