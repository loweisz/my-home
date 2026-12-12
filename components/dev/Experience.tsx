'use client';

import { useEffect, useRef, useCallback } from 'react';
import { FiCalendar, FiExternalLink, FiMapPin } from 'react-icons/fi';
import styled from 'styled-components';
import { Box } from '@/styles/shared';
import { ExperiencePost } from '@/lib/posts';
import { useTheme } from '@/lib/ThemeContext';

const Wrapper = styled.div`
  display: flex;
  align-items: stretch;
  margin-top: 30px;
`;

// Fades and slides in once scrolled into view; spacing stays fixed so nothing below jumps.
const ExperienceBox = styled(Box)`
  text-align: start;
  display: flex;
  flex-direction: column;
  gap: 16px;
  flex: 1;
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 400ms ease-in, transform 400ms ease-out;
  &.shown { opacity: 1; transform: none; }
  &.shown:hover { transform: none; }
`;

const Header = styled.header`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const Role = styled.h2`
  margin: 0;
  font-family: Mosk, sans-serif;
  font-weight: 900;
  font-size: 32px;
  line-height: 36px;
  color: ${({ theme }) => theme.black};
  @media screen and (max-width: 800px) { font-size: 26px; line-height: 30px; }
`;

const Meta = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 14px;
  font-size: 16px;
  font-weight: 600;
  color: ${({ theme }) => theme.black};
`;

const Company = styled.a`
  padding: 2px 10px;
  background: ${({ theme }) => theme.darkRed};
  color: ${({ theme }) => theme.white} !important;
  box-shadow: 3px 3px 0 0 ${({ theme }) => theme.black};
  border: 3px solid ${({ theme }) => theme.black};
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  font-family: Mosk, sans-serif;
  font-size: 18px;
  transition: transform 150ms ease, box-shadow 150ms ease;
  > svg { height: 15px; width: 15px; margin-left: 6px; }
  &:hover { transform: translate(-2px, -2px); box-shadow: 5px 5px 0 0 ${({ theme }) => theme.black}; }
`;

const MetaItem = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  > svg { flex-shrink: 0; }
`;

const Badge = styled.span`
  padding: 1px 8px;
  border: 2px solid ${({ theme }) => theme.black};
  border-radius: 20px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
`;

const DataText = styled.div`
  line-height: 1.55;
  color: ${({ theme }) => theme.black};
  font-size: 17px;
  > p:first-child {
    margin: 0 0 4px;
    font-size: 19px;
    font-weight: 600;
  }
  ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 8px; }
  li { padding-left: 1.3em; }
  li:before {
    content: '';
    width: 6px;
    height: 6px;
    background: ${({ theme }) => theme.white};
    border: 4px solid ${({ theme }) => theme.black};
    border-radius: 10px;
    display: inline-block;
    margin-left: -1.3em;
    margin-right: 0.3em;
  }
`;

const Footer = styled.footer`
  padding-top: 14px;
  border-top: 2px solid ${({ theme }) => theme.black}33;
`;

const StackTitle = styled.span`
  display: block;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.black};
  margin-bottom: 8px;
`;

const TechStack = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  list-style: none;
  margin: 0;
  padding: 0;
`;

const TechItem = styled.li`
  background: ${({ theme }) => theme.black};
  color: ${({ theme }) => theme.white};
  border: 2px solid ${({ theme }) => theme.black};
  box-shadow: 2px 2px 0 0 ${({ theme }) => theme.white};
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 14px;
  line-height: 1.4;
`;

interface ExperienceProps {
  node: ExperiencePost;
  observer?: IntersectionObserver | 'not_available' | null;
}

export default function Experience({ node, observer }: ExperienceProps) {
  const el = useRef<HTMLDivElement>(null);
  const { isDark } = useTheme();

  const observeIntersection = useCallback(() => {
    if (!observer || !el.current) return;
    if (observer === 'not_available') {
      el.current.classList.add('shown');
      return;
    }
    observer.observe(el.current);
  }, [observer]);

  useEffect(() => {
    observeIntersection();
  }, [observeIntersection, isDark]);

  return (
    <Wrapper>
      <ExperienceBox ref={el}>
        <Header>
          <Role>{node.title}</Role>
          <Meta>
            <Company target="_blank" rel="noopener noreferrer" href={`https://${node.website}`}>
              <span>{node.company}</span>
              <FiExternalLink aria-hidden />
            </Company>
            <MetaItem>
              <FiMapPin aria-hidden /> {node.location}
            </MetaItem>
            <MetaItem>
              <FiCalendar aria-hidden /> {node.startDate} – {node.endDate || 'present'}
            </MetaItem>
            {node.type === 'edu' && <Badge>Education</Badge>}
          </Meta>
        </Header>
        <DataText dangerouslySetInnerHTML={{ __html: node.html }} />
        {node.techStack?.length > 0 && (
          <Footer>
            <StackTitle>Technologies</StackTitle>
            <TechStack>
              {node.techStack.map((tech) => (
                <TechItem key={tech}>{tech}</TechItem>
              ))}
            </TechStack>
          </Footer>
        )}
      </ExperienceBox>
    </Wrapper>
  );
}
