'use client';

import Image from 'next/image';
import { RoughNotationGroup } from 'react-rough-notation';
import Annotation from '@/components/Annotation';
import Layout from '@/components/Layout';
import {
  Wrapper,
  InfoStarter,
  TextSection,
  IntroText,
  HiLink,
  AvatarImage,
  LandingHeaderText,
  HiContainer,
  Greetings,
  LandingTextBlock,
} from '@/styles/pages.sc';
import useDelayedAnimation from '@/hooks/useDelayedAnimation';

export default function LandingPage() {
  const showAnimation = useDelayedAnimation(400);

  return (
    <Layout>
      <Wrapper>
        <InfoStarter>
          <TextSection>
            <LandingTextBlock>
              <IntroText>
                <RoughNotationGroup show={showAnimation}>
                  <Greetings>
                    <span>
                      <Annotation strokeWidth={4} type="underline">
                        Hey there,
                      </Annotation>
                    </span>
                  </Greetings>
                  Nice to meet you.
                  <br />
                  My name is{' '}
                  <Annotation strokeWidth={4} type="underline">
                    Lorenz
                  </Annotation>
                  <br />
                  I&apos;m a frontend focused
                  <br />
                  <Annotation strokeWidth={4} type="underline">
                    Web Engineer
                  </Annotation>{' '}
                  living in <br />
                  <Annotation strokeWidth={4} type="underline">
                    Berlin.
                  </Annotation>
                  <br />
                  <br />
                </RoughNotationGroup>
              </IntroText>
              <LandingHeaderText>
                <AvatarImage>
                  <Image
                    src="/images/data/avatar.png"
                    alt="Avatar"
                    width={230}
                    height={230}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </AvatarImage>
                <HiContainer>
                  <Annotation strokeWidth={4} type="circle" show={showAnimation}>
                    <HiLink href="mailto:lorenz.weis@gmail.com?subject=Contact&body=Hi Lorenz">
                      Say Hi
                    </HiLink>
                  </Annotation>
                </HiContainer>
              </LandingHeaderText>
            </LandingTextBlock>
          </TextSection>
        </InfoStarter>
      </Wrapper>
    </Layout>
  );
}
