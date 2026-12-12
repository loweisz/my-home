'use client';

import Layout from '@/components/Layout';
import { Wrapper, InfoStarter, TextBlock, HeaderText, TextSection } from '@/styles/pages.sc';

export default function ProjectsPageClient() {
  return (
    <Layout>
      <Wrapper>
        <InfoStarter>
          <TextSection>
            <TextBlock>
              <HeaderText>Here are some of my projects:</HeaderText>
            </TextBlock>
          </TextSection>
          <TextSection></TextSection>
        </InfoStarter>
      </Wrapper>
    </Layout>
  );
}
