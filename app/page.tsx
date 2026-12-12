'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { FiBox, FiUser, FiFile } from 'react-icons/fi';
import LayoutBackground from '@/components/LayoutBackground';
import { PageContainer, MobileImage, MenuTop, MenuLeft, MenuRight, MenuBottom } from '@/styles/pages.sc';
import NavigationElement from '@/components/cubeNavigation/NavigationElement';
import SocialElement from '@/components/cubeNavigation/SocialElement';
import ThemeToggle from '@/components/themeToggle/ThemeToggle';
import CubeMenu from '@/components/cubeMenu/CubeMenu';
import BlobOne from '@/components/blobs/BlobOne';
import BlobTwo from '@/components/blobs/BlobTwo';
import { CubeAvatarImage } from '@/components/header/header.sc';

export const SELECT_ANIMATION_TIME = 1500;

export default function StartPage() {
  const router = useRouter();
  const [isSelected, setIsSelected] = useState<string | null>(null);
  const [isNavigated, setIsNavigated] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  const select = (loc: string) => {
    setIsSelected(loc);
    if (window.innerWidth < 800) {
      setIsNavigated(true);
      router.push(loc);
    } else {
      setTimeout(() => {
        router.push(loc);
        setIsNavigated(true);
      }, SELECT_ANIMATION_TIME);
    }
  };

  return (
    <LayoutBackground>
      <PageContainer>
        <MobileImage>
          <CubeAvatarImage>
            <Image src="/images/data/avatar.png" alt="avatar" width={100} height={100} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
          </CubeAvatarImage>
        </MobileImage>
        {!isNavigated && (
          <>
            <MenuTop>
              <NavigationElement
                select={select}
                blob={<BlobOne />}
                icon={<FiBox />}
                isSelected={isSelected === '/dev'}
                url="/dev"
                name="About"
              />
            </MenuTop>
            <MenuLeft>
              <NavigationElement
                select={select}
                blob={<BlobTwo />}
                icon={<FiUser />}
                isSelected={isSelected === '/landing'}
                url="/landing"
                name="Hello"
              />
            </MenuLeft>
            <MenuRight>
              <NavigationElement
                select={select}
                blob={<BlobTwo />}
                icon={<FiFile />}
                isSelected={isSelected === '/blog'}
                url="/blog"
                name="Blog"
              />
            </MenuRight>
            <MenuBottom>
              <SocialElement centered setHovered={(icon) => setHovered(icon)} resetHovered={() => setHovered(null)} />
            </MenuBottom>
            <ThemeToggle />
            <CubeMenu hovered={hovered} isSelected={!!isSelected} />
          </>
        )}
      </PageContainer>
    </LayoutBackground>
  );
}
