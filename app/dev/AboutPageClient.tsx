'use client';

import Image from 'next/image';
import Link from 'next/link';
import styled from 'styled-components';
import { FiArrowRight, FiExternalLink, FiGithub, FiLinkedin, FiMapPin } from 'react-icons/fi';
import Layout from '@/components/Layout';
import type { ExperiencePost } from '@/lib/posts';

const LINKEDIN = 'https://www.linkedin.com/in/lorenz-wei%C3%9F-032689165/';
const GITHUB = 'https://github.com/loweisz';

interface Props {
  jobs: ExperiencePost[];
  education: ExperiencePost[];
  stats: { years: number; companies: number; posts: number };
}

/* ---------- shared bits ---------- */

const Page = styled.div`
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  padding: 24px 24px 80px;
  box-sizing: border-box;
  text-align: start;
  color: ${({ theme }) => theme.black};
  @media screen and (max-width: 800px) { padding: 8px 16px 64px; }
`;

const Section = styled.section`
  margin-top: 96px;
  @media screen and (max-width: 800px) { margin-top: 64px; }
`;

const Eyebrow = styled.p`
  margin: 0 0 8px;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.link};
`;

const SectionTitle = styled.h2`
  margin: 0 0 32px;
  font-family: Mosk, sans-serif;
  font-weight: 900;
  font-size: 48px;
  line-height: 1.1;
  @media screen and (max-width: 800px) { font-size: 34px; margin-bottom: 24px; }
`;

const cardStyle = ({ theme }: { theme: { black: string; white: string } }) => `
  border: 3px solid ${theme.black};
  border-radius: 12px;
  background: ${theme.white};
  box-shadow: 6px 6px 0 ${theme.black};
`;

const Button = styled.a<{ $primary?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 20px;
  border: 3px solid ${({ theme }) => theme.black};
  border-radius: 10px;
  background: ${({ theme, $primary }) => ($primary ? theme.red : theme.white)};
  color: ${({ theme }) => theme.black};
  box-shadow: 4px 4px 0 ${({ theme }) => theme.black};
  font-size: 16px;
  font-weight: 700;
  text-decoration: none;
  transition: transform 150ms ease, box-shadow 150ms ease;
  &:hover { transform: translate(-2px, -2px); box-shadow: 6px 6px 0 ${({ theme }) => theme.black}; }
  @media (prefers-reduced-motion: reduce) { transition: none; &:hover { transform: none; } }
`;

const Buttons = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
`;

/* ---------- hero ---------- */

const Hero = styled.section`
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 64px;
  align-items: center;
  margin-top: 40px;
  @media screen and (max-width: 900px) {
    grid-template-columns: 1fr;
    gap: 40px;
    margin-top: 16px;
  }
`;

const HeroTitle = styled.h1`
  margin: 0 0 20px;
  font-family: Mosk, sans-serif;
  font-weight: 900;
  font-size: 80px;
  line-height: 1;
  @media screen and (max-width: 800px) { font-size: 52px; }
`;

const Lead = styled.p`
  margin: 0 0 16px;
  font-family: Mosk, sans-serif;
  font-weight: 700;
  font-size: 26px;
  line-height: 1.3;
  strong { color: ${({ theme }) => theme.link}; }
  @media screen and (max-width: 800px) { font-size: 22px; }
`;

const Bio = styled.p`
  margin: 0 0 28px;
  max-width: 560px;
  font-size: 18px;
  line-height: 1.7;
`;

const Portrait = styled.div`
  position: relative;
  justify-self: center;
  width: 100%;
  max-width: 340px;
  aspect-ratio: 1;
  @media screen and (max-width: 900px) { max-width: 260px; order: -1; }
`;

const PortraitBack = styled.div`
  position: absolute;
  inset: 0;
  border-radius: 16px;
  background: ${({ theme }) => theme.black};
  transform: rotate(6deg);
`;

const PortraitCard = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  border: 4px solid ${({ theme }) => theme.black};
  border-radius: 16px;
  background: ${({ theme }) => theme.red};
  transform: rotate(-2deg);
  transition: transform 300ms ease;
  ${Portrait}:hover & { transform: rotate(2deg); }
  @media (prefers-reduced-motion: reduce) { transition: none; }
`;

const Sticker = styled.span`
  position: absolute;
  bottom: -14px;
  left: -14px;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  border: 3px solid ${({ theme }) => theme.black};
  border-radius: 999px;
  background: ${({ theme }) => theme.white};
  box-shadow: 3px 3px 0 ${({ theme }) => theme.black};
  font-weight: 700;
  font-size: 15px;
  transform: rotate(-4deg);
`;

/* ---------- stats ---------- */

const Stats = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin-top: 80px;
  @media screen and (max-width: 700px) { grid-template-columns: 1fr; gap: 16px; margin-top: 56px; }
`;

const Stat = styled.div`
  ${cardStyle}
  padding: 22px 26px;
  strong {
    display: block;
    font-family: Mosk, sans-serif;
    font-weight: 900;
    font-size: 56px;
    line-height: 1;
    color: ${({ theme }) => theme.link};
  }
  span { display: block; margin-top: 8px; font-size: 17px; font-weight: 600; }
`;

/* ---------- timeline ---------- */

const Timeline = styled.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  position: relative;
  /* the line */
  &::before {
    content: '';
    position: absolute;
    top: 8px;
    bottom: 8px;
    left: 230px;
    width: 4px;
    border-radius: 4px;
    background: ${({ theme }) => theme.black};
    @media screen and (max-width: 800px) { left: 8px; }
  }
`;

const Entry = styled.li`
  position: relative;
  display: grid;
  grid-template-columns: 200px 1fr;
  gap: 64px;
  & + & { margin-top: 40px; }
  @media screen and (max-width: 800px) {
    grid-template-columns: 1fr;
    gap: 10px;
    padding-left: 40px;
  }
`;

const Dot = styled.span<{ $now?: boolean }>`
  position: absolute;
  top: 6px;
  left: 222px;
  width: 16px;
  height: 16px;
  border: 4px solid ${({ theme }) => theme.black};
  border-radius: 50%;
  background: ${({ theme, $now }) => ($now ? theme.red : theme.white)};
  @media screen and (max-width: 800px) { left: -2px; }
`;

const When = styled.div`
  text-align: end;
  padding-top: 2px;
  font-family: Mosk, sans-serif;
  font-weight: 900;
  font-size: 19px;
  line-height: 1.3;
  white-space: nowrap;
  small {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: 4px;
    margin-top: 6px;
    font-family: inherit;
    font-weight: 600;
    font-size: 15px;
    opacity: 0.8;
  }
  @media screen and (max-width: 800px) {
    text-align: start;
    small { justify-content: flex-start; }
  }
`;

const NowBadge = styled.span`
  display: inline-block;
  margin-left: 8px;
  padding: 1px 8px 2px;
  border: 2px solid ${({ theme }) => theme.black};
  border-radius: 999px;
  background: ${({ theme }) => theme.red};
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  vertical-align: middle;
`;

const JobCard = styled.article<{ $now?: boolean }>`
  ${cardStyle}
  padding: 26px 30px;
  ${({ theme, $now }) => ($now ? `background: ${theme.red};` : '')}
  @media screen and (max-width: 800px) { padding: 20px; }
`;

const Role = styled.h3`
  margin: 0 0 8px;
  font-family: Mosk, sans-serif;
  font-weight: 900;
  font-size: 28px;
  line-height: 1.2;
  @media screen and (max-width: 800px) { font-size: 23px; }
`;

const CompanyLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: Mosk, sans-serif;
  font-weight: 900;
  font-size: 19px;
  color: ${({ theme }) => theme.link};
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 4px;
  svg { width: 15px; height: 15px; }
`;

const Body = styled.div`
  margin-top: 14px;
  font-size: 17px;
  line-height: 1.65;
  p { margin: 0 0 12px; font-weight: 600; }
  ul { margin: 0; padding: 0; list-style: none; display: grid; gap: 8px; }
  li { position: relative; padding-left: 22px; }
  li::before {
    content: '';
    position: absolute;
    left: 2px;
    top: 0.62em;
    width: 8px;
    height: 8px;
    border-radius: 2px;
    background: ${({ theme }) => theme.black};
    transform: rotate(45deg);
  }
`;

const Pills = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 18px 0 0;
  padding: 0;
  list-style: none;
`;

const Pill = styled.li<{ $big?: boolean; $filled?: boolean }>`
  padding: ${({ $big }) => ($big ? '7px 14px' : '3px 10px')};
  border: 2px solid ${({ theme }) => theme.black};
  border-radius: 999px;
  background: ${({ theme, $filled }) => ($filled ? theme.red : 'transparent')};
  font-size: ${({ $big }) => ($big ? '17px' : '14px')};
  font-weight: 600;
`;

/* ---------- toolbox / education / contact ---------- */

const Toolbox = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  @media screen and (max-width: 800px) { grid-template-columns: 1fr; }
`;

const ToolCard = styled.div`
  ${cardStyle}
  padding: 24px 28px;
  h3 { margin: 0; font-family: Mosk, sans-serif; font-weight: 900; font-size: 24px; }
  p { margin: 6px 0 0; font-size: 16px; opacity: 0.85; }
`;

const EduCard = styled.article`
  ${cardStyle}
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 24px;
  align-items: start;
  padding: 26px 30px;
  @media screen and (max-width: 800px) { grid-template-columns: 1fr; gap: 12px; padding: 20px; }
`;

const EduIcon = styled.span`
  font-size: 48px;
  line-height: 1;
`;

const Contact = styled.section`
  ${cardStyle}
  margin-top: 96px;
  padding: 48px;
  text-align: center;
  background: ${({ theme }) => theme.red};
  h2 { margin: 0 0 12px; font-family: Mosk, sans-serif; font-weight: 900; font-size: 48px; line-height: 1.1; }
  p { margin: 0 auto 28px; max-width: 520px; font-size: 18px; line-height: 1.6; }
  ${Buttons} { justify-content: center; }
  @media screen and (max-width: 800px) {
    margin-top: 64px;
    padding: 32px 20px;
    h2 { font-size: 34px; }
  }
`;

/* ---------- helpers ---------- */

const withProtocol = (site: string) => (site.startsWith('http') ? site : `https://${site}`);

function JobEntry({ job }: { job: ExperiencePost }) {
  const now = !job.endDate;
  return (
    <Entry>
      <Dot $now={now} aria-hidden="true" />
      <When>
        {job.startDate} – {job.endDate ?? 'Now'}
        <small>
          <FiMapPin aria-hidden="true" /> {job.location}
        </small>
      </When>
      <JobCard $now={now}>
        <Role>
          {job.title}
          {now && <NowBadge>Now</NowBadge>}
        </Role>
        <CompanyLink href={withProtocol(job.website)} target="_blank" rel="noopener noreferrer">
          {job.company} <FiExternalLink aria-hidden="true" />
        </CompanyLink>
        <Body dangerouslySetInnerHTML={{ __html: job.html }} />
        <Pills aria-label="Technologies">
          {job.techStack.map((tech) => (
            <Pill key={tech}>{tech}</Pill>
          ))}
        </Pills>
      </JobCard>
    </Entry>
  );
}

/* ---------- page ---------- */

export default function AboutPageClient({ jobs, education, stats }: Props) {
  const current = jobs.find((j) => !j.endDate) ?? jobs[0];
  const currentStack = current?.techStack ?? [];
  const earlierStack = [...new Set(jobs.flatMap((j) => j.techStack))].filter((t) => !currentStack.includes(t));

  return (
    <Layout>
      <Page>
        <Hero>
          <div>
            <Eyebrow>About me</Eyebrow>
            <HeroTitle>Hi, I&apos;m Lorenz.</HeroTitle>
            <Lead>
              {current?.title} at <strong>{current?.company}</strong>, based in {current?.location}.
            </Lead>
            <Bio>
              I&apos;ve been building for the web since {new Date().getFullYear() - stats.years}: customer-facing
              apps, developer tools and, most recently, a visual website builder with AI features. React and
              TypeScript are my everyday tools, and on this site I write about what I learn along the way.
            </Bio>
            <Buttons>
              <Button href={LINKEDIN} target="_blank" rel="noopener noreferrer" $primary>
                <FiLinkedin aria-hidden="true" /> LinkedIn
              </Button>
              <Button href={GITHUB} target="_blank" rel="noopener noreferrer">
                <FiGithub aria-hidden="true" /> GitHub
              </Button>
              <Button as={Link} href="/blog">
                Read the blog <FiArrowRight aria-hidden="true" />
              </Button>
            </Buttons>
          </div>
          <Portrait>
            <PortraitBack />
            <PortraitCard>
              <Image
                src="/images/data/avatar.png"
                alt="Illustrated portrait of Lorenz"
                fill
                sizes="(max-width: 900px) 260px, 340px"
                priority
                style={{ objectFit: 'cover' }}
              />
            </PortraitCard>
            <Sticker>
              <FiMapPin aria-hidden="true" /> {current?.location}
            </Sticker>
          </Portrait>
        </Hero>

        <Stats>
          <Stat>
            <strong>{stats.years}+</strong>
            <span>years building for the web</span>
          </Stat>
          <Stat>
            <strong>{stats.companies}</strong>
            <span>product companies</span>
          </Stat>
          <Stat>
            <strong>{stats.posts}</strong>
            <span>blog posts written</span>
          </Stat>
        </Stats>

        <Section aria-labelledby="experience">
          <Eyebrow>Where I&apos;ve worked</Eyebrow>
          <SectionTitle id="experience">Experience</SectionTitle>
          <Timeline>
            {jobs.map((job) => (
              <JobEntry key={job.company} job={job} />
            ))}
          </Timeline>
        </Section>

        <Section aria-labelledby="toolbox">
          <Eyebrow>What I work with</Eyebrow>
          <SectionTitle id="toolbox">Toolbox</SectionTitle>
          <Toolbox>
            <ToolCard>
              <h3>Using right now</h3>
              <p>My stack at {current?.company}.</p>
              <Pills>
                {currentStack.map((tech) => (
                  <Pill key={tech} $big $filled>
                    {tech}
                  </Pill>
                ))}
              </Pills>
            </ToolCard>
            <ToolCard>
              <h3>Worked with before</h3>
              <p>From earlier roles and projects.</p>
              <Pills>
                {earlierStack.map((tech) => (
                  <Pill key={tech}>{tech}</Pill>
                ))}
              </Pills>
            </ToolCard>
          </Toolbox>
        </Section>

        {education.length > 0 && (
          <Section aria-labelledby="education">
            <Eyebrow>Where it started</Eyebrow>
            <SectionTitle id="education">Education</SectionTitle>
            {education.map((edu) => (
              <EduCard key={edu.company}>
                <EduIcon aria-hidden="true">🎓</EduIcon>
                <div>
                  <Role>{edu.title}</Role>
                  <CompanyLink href={withProtocol(edu.website)} target="_blank" rel="noopener noreferrer">
                    {edu.company} <FiExternalLink aria-hidden="true" />
                  </CompanyLink>
                  <When as="p" style={{ textAlign: 'start', fontSize: 17, margin: '10px 0 0' }}>
                    {edu.startDate} – {edu.endDate} · {edu.location}
                  </When>
                  <Body dangerouslySetInnerHTML={{ __html: edu.html }} />
                </div>
              </EduCard>
            ))}
          </Section>
        )}

        <Contact aria-labelledby="contact">
          <h2 id="contact">Say hi 👋</h2>
          <p>
            The bird has retired 🏖️, so LinkedIn is the best place to reach me. Or have a look at what I&apos;m
            building on GitHub.
          </p>
          <Buttons>
            <Button href={LINKEDIN} target="_blank" rel="noopener noreferrer">
              <FiLinkedin aria-hidden="true" /> Message me on LinkedIn
            </Button>
            <Button href={GITHUB} target="_blank" rel="noopener noreferrer">
              <FiGithub aria-hidden="true" /> GitHub
            </Button>
          </Buttons>
        </Contact>
      </Page>
    </Layout>
  );
}
