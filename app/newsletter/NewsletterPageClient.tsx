'use client';

import Layout from '@/components/Layout';
import Newsletter from '@/components/newsletter/Newsletter';
import { Wrapper, InfoStarter, TextSection } from '@/styles/pages.sc';

export default function NewsletterPageClient() {
  return (
    <Layout>
      <Wrapper>
        <InfoStarter>
          <TextSection>
            <Newsletter />
          </TextSection>
        </InfoStarter>
      </Wrapper>
    </Layout>
  );
}
