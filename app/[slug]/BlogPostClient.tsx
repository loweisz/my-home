'use client';

import Image from 'next/image';
import Layout from '@/components/Layout';
import { InfoStarter } from '@/styles/pages.sc';
import ShareWidget from '@/components/shareWidget/ShareWidget';
import BlogFooter from '@/components/blogFooter/BlogFooter';
import Newsletter from '@/components/newsletter/Newsletter';
import { FiCalendar, FiClock } from 'react-icons/fi';
import styled from 'styled-components';
import Link from 'next/link';
import ContinueReading from '@/components/continueReading/ContinueReading';
import type { BlogPost, PostSummary } from '@/lib/posts';

const PostTextSection = styled.div`
  max-width: 970px;
  width: 100%;
  padding-bottom: 20px;
`;

const Title = styled.h1`
  font-family: Mosk, sans-serif;
  font-size: 57px;
  font-weight: 900;
  line-height: 67px;
  margin: 10px 0 30px 0;
  color: ${({ theme }) => theme.black};
  @media screen and (max-width: 800px) {
    font-size: 32px;
    line-height: 38px;
  }
`;

const SubTitle = styled.span`
  color: ${({ theme }) => theme.link};
  padding-bottom: 40px;
  font-size: 24px;
  line-height: 28px;
`;

const Info = styled.div`
  margin-top: 24px;
  color: ${({ theme }) => theme.black};
  font-size: 18px;
  display: flex;
  > div {
    display: flex;
    align-items: center;
    margin-right: 20px;
    > span { margin-left: 5px; }
  }
`;

const BlogPostBox = styled.article`
  overflow: hidden;
  border-radius: 5px;
  line-height: 1.5;
  text-align: start;
  display: flex;
  flex-direction: column;
  margin-top: 15px;
  flex: 1;
  a { color: ${({ theme }) => theme.black}; text-decoration: none; }
  hr { display: none; }
`;

const HeroImage = styled.div`
  max-height: 400px;
  overflow: hidden;
  border-radius: 10px;
  margin-bottom: 45px;
  position: relative;
  height: 400px;
`;

const BlogHeader = styled.header`
  margin-top: 32px;
  margin-bottom: 32px;
  @media screen and (max-width: 800px) { margin-top: 0; }
`;

const DataText = styled.div`
  font-size: 17px;
  line-height: 1.7;
  color: ${({ theme }) => theme.black};
  p, ul, ol { margin: 0 0 1.25em; }
  li + li { margin-top: 0.4em; }
  a {
    color: ${({ theme }) => theme.link} !important;
    text-decoration: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 3px;
    font-weight: 500;
  }
  a:hover { text-decoration-thickness: 2px; }
  h1, h2, h3 {
    color: ${({ theme }) => theme.black};
    font-family: Mosk, sans-serif;
    font-weight: 900;
    line-height: 1.25;
    margin: 1.8em 0 0.6em;
  }
  h2 { font-size: 30px; }
  h3 { font-size: 23px; }
  /* gatsby-remark-autolink-headers (isIconAfterHeader) */
  h1, h2 { scroll-margin-top: 200px; }
  .anchor.after { padding-left: 4px; visibility: hidden; color: inherit !important; text-decoration: none; }
  h1:hover .anchor, h2:hover .anchor, .anchor:focus { visibility: visible; }
  .anchor svg { vertical-align: middle; }
  blockquote {
    margin: 0 0 1.5em; padding: 24px; font-style: italic;
    background-color: ${({ theme }) => theme.darkRed}60; border-radius: 6px; position: relative;
    border-left: 4px solid ${({ theme }) => theme.red};
    > p { margin: 0; }
  }
  img { max-width: 100%; }
  .post-media { display: block; max-width: 100%; height: auto; margin: 0 auto; }

  /* Inline code */
  :not(pre) > code {
    color: ${({ theme }) => theme.link};
    background: ${({ theme }) => theme.darkRed}26;
    border-radius: 0.3em;
    padding: 0.1em 0.35em;
    white-space: normal;
    font-family: Consolas, Menlo, Monaco, source-code-pro, Courier New, monospace;
    font-size: 0.88em;
  }

  /* Code blocks (markup from lib/remark-plugins.ts, styles ported from the Gatsby site) */
  ul, ol { padding-left: 1.4em; }
  li::marker { color: ${({ theme }) => theme.link}; font-weight: 700; }
  .post-media { border-radius: 10px; }
  .gatsby-highlight {
    position: relative;
    margin-bottom: 1.75rem;
    border-radius: 10px;
    background: #1b1b1b;
    border: 1px solid ${({ theme }) => theme.black};
    border-left: 6px solid ${({ theme }) => theme.darkRed};
    -webkit-overflow-scrolling: touch;
    overflow: auto;
    @media (max-width: 672px) { border-radius: 0; }
  }
  .gatsby-highlight pre[class*='language-'] {
    float: left;
    min-width: 100%;
  }
  /* Language label in the corner of each code block (from data-language). */
  .gatsby-highlight[data-language]:not([data-language=''])::before {
    content: attr(data-language);
    position: absolute;
    top: 0;
    right: 14px;
    padding: 2px 8px 3px;
    border-radius: 0 0 6px 6px;
    background: ${({ theme }) => theme.darkRed};
    color: #fff;
    font: 700 11px/1.4 Consolas, Menlo, Monaco, monospace;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    z-index: 1;
  }
  code[class*='language-'],
  pre[class*='language-'] {
    color: white;
    background: none;
    font-family: Consolas, Menlo, Monaco, source-code-pro, Courier New, monospace;
    text-align: left;
    white-space: pre;
    word-spacing: normal;
    word-break: normal;
    word-wrap: normal;
    line-height: 1.5;
    tab-size: 4;
    hyphens: none;
  }
  pre[class*='language-'] {
    overflow: auto;
    padding: 1rem;
    margin: 0;
  }
  pre[class*='language-']::selection,
  pre[class*='language-'] ::selection {
    background: hsla(0, 0%, 100%, 0.15);
  }
  .gatsby-highlight-code-line {
    background-color: hsla(0, 0%, 80%, 0.1);
    display: block;
    padding-right: 1em;
    padding-left: 1.25em;
    margin-left: -1.25em;
  }
  .token.attr-name { color: rgb(173, 219, 103); font-style: italic; }
  .token.comment { color: rgb(128, 147, 147); }
  .token.string, .token.url { color: rgb(173, 219, 103); }
  .token.variable { color: rgb(214, 222, 235); }
  .token.number { color: rgb(247, 140, 108); }
  .token.builtin, .token.char, .token.constant, .token.function { color: rgb(130, 170, 255); }
  .token.punctuation, .token.selector, .token.doctype { color: rgb(199, 146, 234); }
  .token.class-name { color: rgb(255, 203, 139); }
  .token.tag, .token.operator, .token.keyword { color: #ba6e73; }
  .token.boolean { color: rgb(255, 88, 116); }
  .token.property { color: rgb(128, 203, 196); }
  .token.namespace { color: rgb(178, 204, 214); }
`;

const PostNav = styled.nav`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  margin-top: 48px;
  @media screen and (max-width: 800px) { grid-template-columns: 1fr; }
`;

const PostNavLink = styled(Link)<{ $align: 'start' | 'end' }>`
  display: flex;
  flex-direction: column;
  gap: 6px;
  box-sizing: border-box;
  height: 100%;
  padding: 18px 22px;
  text-align: ${({ $align }) => $align};
  @media screen and (max-width: 800px) { text-align: start; }
  border: 3px solid ${({ theme }) => theme.black};
  border-radius: 10px;
  background: ${({ theme }) => theme.red};
  color: ${({ theme }) => theme.black} !important;
  box-shadow: 4px 4px 0 ${({ theme }) => theme.black};
  transition: transform 150ms ease, box-shadow 150ms ease;
  &:hover { transform: translate(-2px, -2px); box-shadow: 6px 6px 0 ${({ theme }) => theme.black}; }
  small { font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; opacity: 0.75; }
  span { font-family: Mosk, sans-serif; font-weight: 900; font-size: 20px; line-height: 1.25; }
  @media (prefers-reduced-motion: reduce) { transition: none; &:hover { transform: none; } }
`;

interface Props {
  post: BlogPost;
  previous: PostSummary | null;
  next: PostSummary | null;
  others: PostSummary[];
}

export default function BlogPostClient({ post, previous, next, others }: Props) {
  const parts = post.html.split('NEWSLETTER');

  return (
    <Layout fixed={false}>
      <InfoStarter>
        <PostTextSection>
          <BlogPostBox>
            <ShareWidget />
            <article>
              <BlogHeader>
                <Title>{post.title}</Title>
                <SubTitle>{post.abstract}</SubTitle>
                <Info>
                  <div>
                    <FiCalendar /> <span>{post.date}</span>
                  </div>
                  <div>
                    <FiClock /> <span>{post.timeToRead}min</span>
                  </div>
                </Info>
              </BlogHeader>
              {post.heroImage && (
                <HeroImage>
                  <Image
                    src={post.heroImage}
                    alt={post.title}
                    fill
                    sizes="(max-width: 1000px) 100vw, 970px"
                    loading="eager"
                    style={{ objectFit: 'cover' }}
                  />
                </HeroImage>
              )}
              <DataText dangerouslySetInnerHTML={{ __html: parts[0] }} />
              <Newsletter />
              {parts[1] && <DataText dangerouslySetInnerHTML={{ __html: parts[1] }} />}
              <BlogFooter post={post} />
              <PostNav aria-label="More posts">
                <div>
                  {previous && (
                    <PostNavLink href={previous.url} rel="prev" $align="start">
                      <small>← Previous post</small>
                      <span>{previous.title}</span>
                    </PostNavLink>
                  )}
                </div>
                <div>
                  {next && (
                    <PostNavLink href={next.url} rel="next" $align="end">
                      <small>Next post →</small>
                      <span>{next.title}</span>
                    </PostNavLink>
                  )}
                </div>
              </PostNav>
              <ContinueReading posts={others} />
            </article>
          </BlogPostBox>
        </PostTextSection>
      </InfoStarter>
    </Layout>
  );
}
