'use client';

import { useEffect, useState, useCallback } from 'react';
import Layout from '@/components/Layout';
import Experience from '@/components/dev/Experience';
import Newsletter from '@/components/newsletter/Newsletter';
import { Wrapper, InfoStarter, TextSection, HeaderText, TextBlock } from '@/styles/pages.sc';
import { ExperiencePost } from '@/lib/posts';

export default function DevPageClient({ experience }: { experience: ExperiencePost[] }) {
  const [obs, setObs] = useState<IntersectionObserver | 'not_available' | null>(null);

  const createObserver = useCallback(() => {
    return new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((change) => {
          if (change.intersectionRatio > 0) {
            (change.target as HTMLElement).classList.add('shown');
            observer.unobserve(change.target);
          }
        });
      },
      { root: null, rootMargin: '0px', threshold: 0.3 },
    );
  }, []);

  useEffect(() => {
    setObs('IntersectionObserver' in window ? createObserver() : 'not_available');
  }, [createObserver]);

  return (
    <Layout>
      <Wrapper>
        <InfoStarter>
          <TextSection>
            <TextBlock>
              <HeaderText>The past and present of my journey as a Software engineer</HeaderText>
            </TextBlock>
            {experience.map((node) => (
              <Experience key={node.company} observer={obs} node={node} />
            ))}
          </TextSection>
          <Newsletter />
        </InfoStarter>
      </Wrapper>
    </Layout>
  );
}
