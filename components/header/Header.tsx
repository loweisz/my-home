'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  AvatarImage,
  HeaderSection,
  ImageContainer,
  InfoHeader,
  LinkContainer,
  Mobile,
} from './header.sc';
import { iconsObj } from '../cubeNavigation/SocialElement';
import RetiredBird from '../retiredBird/RetiredBird';
import TitleText from './Title';
import BubbleBurgerMenu from '../bubbleBurgerMenu/BubbleBurgerMenu';

interface HeaderProps {
  offset: number;
}

export default function Header({ offset }: HeaderProps) {
  const percentageScrolled = (offset % 95) / 94;
  const pathname = usePathname();

  return (
    <InfoHeader style={{ height: `${40 - 30 * percentageScrolled}px` }}>
      <Mobile>
        <BubbleBurgerMenu />
      </Mobile>
      <HeaderSection $onlyDesktop>
        <LinkContainer>
          {Object.values(iconsObj).map((obj) => {
            const Icon = obj.icon;
            const fontSize = `${35 - 10 * percentageScrolled}px`;
            if (!obj.link) {
              return <RetiredBird key={obj.name} placement="bottom" style={{ fontSize, margin: '10px', color: '#eee' }} />;
            }
            return (
              <a
                key={obj.link}
                aria-label={obj.name}
                style={{ fontSize }}
                href={obj.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon />
              </a>
            );
          })}
        </LinkContainer>
      </HeaderSection>
      <HeaderSection>
        <Link href="/">
          <TitleText />
        </Link>
      </HeaderSection>
      <HeaderSection>
        <ImageContainer style={{ marginTop: `${140 - percentageScrolled * 55}px` }}>
          {!['/landing', '/landing/'].includes(pathname) && (
            <AvatarImage
              style={{
                height: `${130 - percentageScrolled * 50}px`,
                width: `${130 - percentageScrolled * 50}px`,
                marginTop: `${70 - percentageScrolled * 35}px`,
              }}
            >
              <Image
                src="/images/data/avatar.png"
                alt="Avatar"
                width={130}
                height={130}
                loading="eager"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </AvatarImage>
          )}
        </ImageContainer>
      </HeaderSection>
    </InfoHeader>
  );
}
