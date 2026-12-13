'use client';

import Image from 'next/image';
import Link from 'next/link';
import styled, { useTheme } from 'styled-components';
import { FiArrowRight, FiArrowUpRight, FiBookOpen, FiGithub, FiPenTool, FiStar, FiUser } from 'react-icons/fi';
import Annotation from '@/components/Annotation';
import Layout from '@/components/Layout';
import { Wrapper, InfoStarter, imageFadeIn } from '@/styles/pages.sc';
import useDelayedAnimation from '@/hooks/useDelayedAnimation';
import { TATTOO_URL } from '@/lib/links';

const EMAIL = 'mailto:lorenz.weis@gmail.com?subject=Hi%20Lorenz';
const GITHUB = 'https://github.com/loweisz';

const Page = styled.div`
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  padding: 32px 24px 72px;
  box-sizing: border-box;
  text-align: start;
  color: ${({ theme }) => theme.black};
  @media screen and (max-width: 800px) { padding: 8px 16px 56px; }
`;

const Hero = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
  gap: 48px;
  align-items: center;
  @media screen and (max-width: 700px) {
    grid-template-columns: 1fr;
    gap: 24px;
  }
`;

const Greeting = styled.h1`
  margin: 0 0 24px;
  font-family: Mosk, sans-serif;
  font-weight: 900;
  font-size: 88px;
  line-height: 1;
  @media screen and (max-width: 1000px) { font-size: 64px; }
  @media screen and (max-width: 700px) { font-size: 52px; }
`;

const Intro = styled.p`
  margin: 0;
  max-width: 600px;
  font-family: Mosk, sans-serif;
  font-weight: 700;
  font-size: 34px;
  line-height: 1.35;
  @media screen and (max-width: 1000px) { font-size: 28px; }
  @media screen and (max-width: 700px) { font-size: 24px; }
`;

const Side = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 36px;
  @media screen and (max-width: 700px) {
    order: -1;
    flex-direction: row;
    justify-content: flex-start;
    gap: 24px;
  }
`;

const Portrait = styled.div`
  position: relative;
  width: 260px;
  height: 260px;
  border-radius: 50%;
  overflow: hidden;
  border: 4px solid ${({ theme }) => theme.black};
  background: ${({ theme }) => theme.red};
  box-shadow: 8px 8px 0 ${({ theme }) => theme.black};
  animation: ${imageFadeIn} 350ms ease-in-out;
  @media screen and (max-width: 1000px) { width: 200px; height: 200px; }
  @media screen and (max-width: 700px) { width: 96px; height: 96px; box-shadow: 4px 4px 0 ${({ theme }) => theme.black}; }
`;

const SayHi = styled.a`
  display: inline-block;
  padding: 10px 26px;
  font-family: Mosk, sans-serif;
  font-weight: 900;
  font-size: 56px;
  line-height: 1;
  color: ${({ theme }) => theme.black};
  text-decoration: none;
  transition: transform 150ms ease;
  &:hover { transform: rotate(-4deg) scale(1.05); }
  @media screen and (max-width: 1000px) { font-size: 44px; }
  @media screen and (max-width: 700px) { font-size: 32px; padding: 8px 18px; }
`;

const NextSteps = styled.nav`
  margin-top: 80px;
  @media screen and (max-width: 700px) { margin-top: 48px; }
`;

const NextTitle = styled.h2`
  margin: 0 0 20px;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.link};
`;

const Cards = styled.ul`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 20px;
  margin: 0;
  padding: 0;
  list-style: none;
  @media screen and (max-width: 1000px) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  @media screen and (max-width: 500px) { grid-template-columns: 1fr; }
`;

const Card = styled(Link)`
  display: flex;
  flex-direction: column;
  gap: 8px;
  height: 100%;
  box-sizing: border-box;
  padding: 20px;
  border: 3px solid ${({ theme }) => theme.black};
  border-radius: 12px;
  background: ${({ theme }) => theme.white};
  box-shadow: 5px 5px 0 ${({ theme }) => theme.black};
  color: ${({ theme }) => theme.black};
  text-decoration: none;
  transition: transform 150ms ease, box-shadow 150ms ease;
  &:hover {
    transform: translate(-2px, -2px);
    box-shadow: 7px 7px 0 ${({ theme }) => theme.black};
  }
  svg { font-size: 22px; color: ${({ theme }) => theme.link}; }
  strong {
    display: flex;
    align-items: center;
    gap: 6px;
    font-family: Mosk, sans-serif;
    font-weight: 900;
    font-size: 21px;
  }
  strong svg { font-size: 16px; color: inherit; }
  span { font-size: 15px; line-height: 1.45; opacity: 0.8; }
`;

/** The other side of me: a wide, inverted banner under the cards that leads to the tattoo gallery. */
const TattooBanner = styled.a`
  display: flex;
  align-items: center;
  gap: 24px;
  margin-top: 40px;
  padding: 28px 32px;
  border: 3px solid ${({ theme }) => theme.black};
  border-radius: 16px;
  background: ${({ theme }) => theme.black};
  box-shadow: 6px 6px 0 ${({ theme }) => theme.red};
  color: ${({ theme }) => theme.white};
  text-decoration: none;
  transition: transform 150ms ease, box-shadow 150ms ease;
  &:hover {
    transform: translate(-2px, -2px) rotate(-0.5deg);
    box-shadow: 8px 8px 0 ${({ theme }) => theme.red};
  }
  &:focus-visible {
    outline: 3px dashed ${({ theme }) => theme.black};
    outline-offset: 4px;
  }
  @media (prefers-reduced-motion: reduce) {
    transition: none;
    &:hover { transform: none; }
  }
  @media screen and (max-width: 700px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
    padding: 24px 20px;
  }
`;

const TattooIcon = styled.span`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: ${({ theme }) => theme.red};
  color: ${({ theme }) => theme.black};
  font-size: 30px;
  transform: rotate(-12deg);
`;

const TattooText = styled.span`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
  strong {
    font-family: Mosk, sans-serif;
    font-weight: 900;
    font-size: 28px;
    line-height: 1.15;
  }
  @media screen and (max-width: 700px) { strong { font-size: 24px; } }
`;

const TattooCta = styled.span`
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 10px 20px;
  border-radius: 50px;
  background: ${({ theme }) => theme.white};
  color: ${({ theme }) => theme.black};
  font-family: Mosk, sans-serif;
  font-weight: 900;
  font-size: 18px;
  white-space: nowrap;
`;

interface Props {
  job: { title: string; company: string; location: string } | null;
  popular: { title: string; url: string } | null;
}

export default function LandingPageClient({ job, popular }: Props) {
  const show = useDelayedAnimation(400);
  const theme = useTheme();

  return (
    <Layout>
      <Wrapper>
        <InfoStarter>
          <Page>
            <Hero>
              <div>
                <Greeting>
                  <Annotation type="underline" strokeWidth={4} color={theme.black} show={show}>
                    Hey there,
                  </Annotation>
                </Greeting>
                <Intro>
                  I&apos;m Lorenz{job ? `, ${job.title} at ${job.company}` : ''}. I live in{' '}
                  {job?.location ?? 'Berlin'},{' '}
                  <Annotation type="highlight" color={theme.red} show={show} animationDelay={600} multiline>
                    build things for the web
                  </Annotation>{' '}
                  and every now and then write about it.
                </Intro>
              </div>
              <Side>
                <Portrait>
                  <Image
                    src="/images/data/avatar.png"
                    alt="Illustrated portrait of Lorenz"
                    fill
                    priority
                    sizes="(max-width: 700px) 96px, 260px"
                    style={{ objectFit: 'cover' }}
                  />
                </Portrait>
                <Annotation type="circle" strokeWidth={4} color={theme.black} show={show} animationDelay={1200}>
                  <SayHi href={EMAIL}>Say Hi</SayHi>
                </Annotation>
              </Side>
            </Hero>

            <NextSteps aria-labelledby="next-steps">
              <NextTitle id="next-steps">Where to next?</NextTitle>
              <Cards>
                <li>
                  <Card href="/dev">
                    <FiUser aria-hidden />
                    <strong>About me <FiArrowRight aria-hidden /></strong>
                    <span>Where I&apos;ve worked, what I use and how I got here.</span>
                  </Card>
                </li>
                {popular && (
                  <li>
                    <Card href={popular.url}>
                      <FiStar aria-hidden />
                      <strong>Most read <FiArrowRight aria-hidden /></strong>
                      <span>{popular.title}</span>
                    </Card>
                  </li>
                )}
                <li>
                  <Card href="/blog">
                    <FiBookOpen aria-hidden />
                    <strong>The blog <FiArrowRight aria-hidden /></strong>
                    <span>Notes on React, JavaScript and working as a developer.</span>
                  </Card>
                </li>
                <li>
                  <Card href={GITHUB} target="_blank" rel="noopener noreferrer">
                    <FiGithub aria-hidden />
                    <strong>GitHub <FiArrowRight aria-hidden /></strong>
                    <span>Code, experiments and side projects.</span>
                  </Card>
                </li>
              </Cards>
            </NextSteps>

            <TattooBanner href={TATTOO_URL} target="_blank" rel="noopener">
              <TattooIcon aria-hidden>
                <FiPenTool />
              </TattooIcon>
              <TattooText>
                <strong>Away from the keyboard, I tattoo.</strong>
              </TattooText>
              <TattooCta>
                See my tattoos <FiArrowUpRight aria-hidden />
              </TattooCta>
            </TattooBanner>
          </Page>
        </InfoStarter>
      </Wrapper>
    </Layout>
  );
}
