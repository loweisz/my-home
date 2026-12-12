'use client';

import Layout from '@/components/Layout';
import BlogPart from '@/components/blog/BlogPart';
import Newsletter from '@/components/newsletter/Newsletter';
import { Wrapper, InfoStarter, TextBlock, HeaderText, TextSection, Blogs } from '@/styles/pages.sc';
import type { BlogListItem } from '@/lib/posts';

export default function BlogPageClient({ posts }: { posts: BlogListItem[] }) {
  return (
    <Layout>
      <Wrapper>
        <InfoStarter>
          <TextSection>
            <TextBlock>
              <HeaderText>Here are some of my recent ideas and thoughts:</HeaderText>
            </TextBlock>
          </TextSection>
          <TextSection>
            <Blogs>
              {posts.map((node, index) => (
                <BlogPart key={node.slug} node={node} index={index} />
              ))}
            </Blogs>
          </TextSection>
          <Newsletter />
        </InfoStarter>
      </Wrapper>
    </Layout>
  );
}
