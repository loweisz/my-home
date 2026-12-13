'use client';

import Image from 'next/image';
import Link from 'next/link';
import styled from 'styled-components';
import { FiClock } from 'react-icons/fi';
import { Box } from '@/styles/shared';
import type { BlogListItem } from '@/lib/posts';
import { TagList, Tag } from './Tags';

const ImagePreview = styled.div`
  height: 200px;
  overflow: hidden;
  margin-bottom: 24px;
  margin-left: -25px;
  margin-top: -25px;
  margin-right: -25px;
  position: relative;
`;

const AdditionalInfo = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 10px;
`;

const DateEl = styled.div`
  display: flex;
  align-items: center;
  color: ${({ theme }) => theme.black};
  font-size: 14px;
  span { margin-left: 10px; }
`;

const Abstract = styled.div`
  margin-top: 12px;
  font-size: 18px;
  line-height: 24px;
  color: ${({ theme }) => theme.black};
  opacity: 0.85;
`;

const BlogBox = styled.div`
  height: 100%;
  text-align: start;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Background = styled.div<{ $tilt: number }>`
  background: ${({ theme }) => theme.black};
  width: 100%;
  height: 100%;
  z-index: -1;
  transition: all 300ms ease;
  transform: rotate(${({ $tilt }) => $tilt * 4}deg);
  border-radius: 8px;
  position: absolute;
`;

const WrapperBG = styled.div<{ $tilt: number }>`
  position: relative;
  &:hover ${Background} {
    transform: rotate(${({ $tilt }) => -$tilt * 4}deg);
  }
`;

const TextSection = styled.div`
  display: flex;
  height: 100%;
  justify-content: space-between;
  flex-direction: column;
`;

const Title = styled.h3`
  margin: 0;
  font-size: 28px;
  font-family: Mosk, sans-serif;
  font-weight: 900;
  line-height: 1.2;
`;

const CardTags = styled(TagList)`
  margin-bottom: 12px;
`;

// Cards alternate their tilt by position. Math.random() here rendered differently on server and client.
export default function BlogPart({ node, index }: { node: BlogListItem; index: number }) {
  const tilt = index % 2 === 0 ? 1 : -1;
  return (
    <WrapperBG $tilt={tilt}>
      <Background $tilt={tilt} />
      <Box>
        <Link href={node.url}>
          <BlogBox>
            <TextSection>
              {node.heroImage && (
                <ImagePreview>
                  <Image
                    src={node.heroImage}
                    alt=""
                    fill
                    sizes="(max-width: 800px) 100vw, 400px"
                    loading={index < 3 ? 'eager' : 'lazy'}
                    style={{ objectFit: 'cover' }}
                  />
                </ImagePreview>
              )}
              {node.tags.length > 0 && (
                <CardTags>
                  {node.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}
                </CardTags>
              )}
              <Title>{node.title}</Title>
              <Abstract>{node.abstract}</Abstract>
              <AdditionalInfo>
                <DateEl>
                  <FiClock />
                  <span>{node.timeToRead} min read</span>
                </DateEl>
              </AdditionalInfo>
            </TextSection>
          </BlogBox>
        </Link>
      </Box>
    </WrapperBG>
  );
}
