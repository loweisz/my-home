'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { socialIcons } from '../cubeNavigation/SocialElement';
import { Greetings, JumpItem } from './cubeMenu.styles';
import CubeElement from './CubeElement';
import { AvatarImage } from '../header/header.sc';

interface CubeMenuProps {
  hovered?: string | null;
  isSelected: boolean;
}

export default function CubeMenu({ hovered, isSelected }: CubeMenuProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState('0');
  const [rotateY, setRotateY] = useState('0');
  const [hideText, setHideText] = useState(false);

  useEffect(() => {
    document.addEventListener('mouseleave', left);
    document.addEventListener('mousemove', trackMousePosition);
    return () => {
      document.removeEventListener('mousemove', trackMousePosition);
      document.removeEventListener('mouseleave', left);
    };
  }, []);

  useEffect(() => {
    if (isSelected) {
      document.removeEventListener('mousemove', trackMousePosition);
    }
  }, [isSelected]);

  useEffect(() => {
    if (isSelected) {
      setTimeout(() => setHideText(true), 1000);
    }
  }, [isSelected]);

  const left = () => {
    setRotateX('0');
    setRotateY('0');
  };

  const trackMousePosition = (e: MouseEvent) => {
    if (wrapperRef.current) {
      const scene = wrapperRef.current.getBoundingClientRect();
      const cubeDistXLeft = scene.left + scene.width / 2;
      const cubeDistYTop = scene.top + scene.height / 2;
      const cubeDistXRight = window.innerWidth - cubeDistXLeft;
      const cubeDistYBottom = window.innerHeight - cubeDistYTop;
      const relMousePosY = e.clientY - cubeDistYTop;
      const relMousePosX = e.clientX - cubeDistXLeft;
      let percY = relMousePosY / (cubeDistYBottom - 75);
      let percX = relMousePosX / (cubeDistXRight - 150);
      if (relMousePosY / cubeDistYBottom < 0) percY = relMousePosY / (cubeDistYTop - 75);
      if (relMousePosX / cubeDistXRight < 0) percX = relMousePosX / (cubeDistXLeft - 150);
      setRotateY(`${percY * 90}deg`);
      setRotateX(`${percX * 90}deg`);
    }
  };

  const faces = useMemo(
    () => ({
      right: <div>Feel free to meet me.<br /></div>,
      left: <div>From time to time I write about some topics, that I&apos;m interested in.</div>,
      bottom: (
        <div>
          {hovered
            ? socialIcons.map((icon) => icon === hovered && <JumpItem key={icon}>{icon === 'twitter' ? 'retired 🏖️' : icon}</JumpItem>)
            : 'Social'}
        </div>
      ),
      front: !hideText && (
        <Greetings>
          <AvatarImage
            style={{ height: '130px', width: '130px', marginBottom: '-115px' }}
          >
            <Image src="/images/data/avatar.png" alt="Avatar" width={130} height={130} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }} />
          </AvatarImage>
          <span>
            Hi there{' '}
            <span role="img" aria-label="wave-hand">👋</span>
            <br />
            <span>I&apos;m Lorenz.</span>
            <br />I write code and think about stuff
          </span>
        </Greetings>
      ),
      top: <div>Currently I&apos;m a Senior Software Engineer at Contentful</div>,
    }),
    [hovered, hideText],
  );

  return (
    <CubeElement
      wrapperRef={wrapperRef}
      rotateX={rotateX}
      rotateY={rotateY}
      hideText={hideText}
      isSelected={isSelected}
      faces={faces}
    />
  );
}
