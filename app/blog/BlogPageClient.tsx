'use client';

import { useMemo, useState } from 'react';
import styled from 'styled-components';
import Layout from '@/components/Layout';
import BlogPart from '@/components/blog/BlogPart';
import FeaturedPost from '@/components/blog/FeaturedPost';
import { Wrapper, InfoStarter, Blogs } from '@/styles/pages.sc';
import type { BlogListItem } from '@/lib/posts';

const Page = styled.div`
  width: 100%;
  max-width: 1200px;
  padding: 24px 0 40px;
  box-sizing: border-box;
  text-align: start;
  color: ${({ theme }) => theme.black};
  @media screen and (max-width: 800px) { padding-top: 8px; }
`;

const Header = styled.header`
  margin-bottom: 40px;
`;

const Eyebrow = styled.p`
  margin: 0 0 8px;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.link};
`;

const Title = styled.h1`
  margin: 0;
  font-family: Mosk, sans-serif;
  font-weight: 900;
  font-size: 72px;
  line-height: 1.05;
  @media screen and (max-width: 800px) { font-size: 46px; }
`;

const Intro = styled.p`
  max-width: 640px;
  margin: 16px 0 0;
  font-size: 20px;
  line-height: 1.55;
  @media screen and (max-width: 800px) { font-size: 18px; }
`;

const Stats = styled.p`
  margin: 16px 0 0;
  font-size: 15px;
  font-weight: 700;
  opacity: 0.75;
`;

const Filters = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 0 0 32px;
`;

const Chip = styled.button<{ $active: boolean }>`
  padding: 8px 16px;
  border: 3px solid ${({ theme }) => theme.black};
  border-radius: 999px;
  background: ${({ theme, $active }) => ($active ? theme.black : theme.white)};
  color: ${({ theme, $active }) => ($active ? theme.white : theme.black)};
  box-shadow: ${({ theme, $active }) => ($active ? 'none' : `3px 3px 0 ${theme.black}`)};
  transform: ${({ $active }) => ($active ? 'translate(2px, 2px)' : 'none')};
  font: inherit;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  transition: transform 120ms ease, box-shadow 120ms ease;
  &:hover { transform: ${({ $active }) => ($active ? 'translate(2px, 2px)' : 'translate(-1px, -1px)')}; }
  small { margin-inline-start: 6px; font-size: 12px; opacity: 0.7; }
`;

const Featured = styled.div`
  margin-bottom: 56px;
`;

const SectionTitle = styled.h2`
  margin: 0 0 28px;
  font-family: Mosk, sans-serif;
  font-weight: 900;
  font-size: 34px;
`;

const ALL = 'All';

export default function BlogPageClient({ posts }: { posts: BlogListItem[] }) {
  const [topic, setTopic] = useState(ALL);

  const topics = useMemo(() => {
    const counts = new Map<string, number>();
    posts.forEach((p) => p.tags.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1)));
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [posts]);

  const stats = useMemo(() => {
    const minutes = posts.reduce((sum, p) => sum + p.timeToRead, 0);
    return `${posts.length} posts · ${minutes} minutes of reading`;
  }, [posts]);

  const showAll = topic === ALL;
  // The post marked `featured` in its front matter (the most popular one), else the first.
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const shown = showAll ? posts.filter((p) => p !== featured) : posts.filter((p) => p.tags.includes(topic));

  return (
    <Layout>
      <Wrapper>
        <InfoStarter>
          <Page>
            <Header>
              <Eyebrow>The blog</Eyebrow>
              <Title>Notes from the keyboard</Title>
              <Intro>
                Ideas, explanations and lessons learned from working as a software developer: mostly React and
                JavaScript, sometimes the human side of the job.
              </Intro>
              <Stats>{stats}</Stats>
            </Header>

            {topics.length > 0 && (
              <Filters role="group" aria-label="Filter posts by topic">
                <Chip type="button" $active={showAll} aria-pressed={showAll} onClick={() => setTopic(ALL)}>
                  All<small>{posts.length}</small>
                </Chip>
                {topics.map(([name, count]) => (
                  <Chip
                    key={name}
                    type="button"
                    $active={topic === name}
                    aria-pressed={topic === name}
                    onClick={() => setTopic(name)}
                  >
                    {name}<small>{count}</small>
                  </Chip>
                ))}
              </Filters>
            )}

            {showAll && featured && (
              <Featured>
                <FeaturedPost post={featured} />
              </Featured>
            )}

            <SectionTitle aria-live="polite">
              {showAll ? 'More posts' : `${shown.length} ${shown.length === 1 ? 'post' : 'posts'} about ${topic}`}
            </SectionTitle>
            <Blogs>
              {shown.map((node, index) => (
                <BlogPart key={node.slug} node={node} index={index} />
              ))}
            </Blogs>
          </Page>
        </InfoStarter>
      </Wrapper>
    </Layout>
  );
}
