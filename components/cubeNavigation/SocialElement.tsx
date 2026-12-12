'use client';

import { IoLogoGithub, IoLogoTwitter, IoLogoLinkedin } from 'react-icons/io';
import RetiredBird from '../retiredBird/RetiredBird';
import { MenuText, SocialIcon } from './navigationElement.styles';

export const socialIcons = ['linkedIn', 'twitter', 'github'] as const;

interface SocialLink {
  name: string;
  icon: typeof IoLogoGithub;
  /** No link means the account is retired (see RetiredBird). */
  link?: string;
}

export const iconsObj: Record<'linkedIn' | 'twitter' | 'github', SocialLink> = {
  linkedIn: {
    name: 'Social link to linkedIn',
    icon: IoLogoLinkedin,
    link: 'https://www.linkedin.com/in/lorenz-wei%C3%9F-032689165/',
  },
  twitter: {
    name: 'Twitter (retired)',
    icon: IoLogoTwitter,
  },
  github: {
    name: 'Social link to github',
    icon: IoLogoGithub,
    link: 'https://github.com/loweisz',
  },
};

type IconKey = keyof typeof iconsObj;

interface IconElementProps {
  icon: IconKey;
  centered?: boolean;
  setHovered?: (icon: IconKey) => void;
  resetHovered?: () => void;
}

function IconElement({ setHovered, resetHovered, icon, centered }: IconElementProps) {
  const { icon: IconComp, link } = iconsObj[icon];
  return (
    <SocialIcon
      onMouseEnter={() => setHovered?.(icon)}
      onMouseLeave={() => resetHovered?.()}
    >
      {!link ? (
        // On the home page the icons sit at the bottom, elsewhere just under the header.
        <RetiredBird placement={centered ? 'top' : 'bottom'} />
      ) : (
        <a aria-label={iconsObj[icon].name} href={link} target="_blank" rel="noopener noreferrer">
          <IconComp />
        </a>
      )}
    </SocialIcon>
  );
}

interface SocialElementProps {
  centered?: boolean;
  setHovered?: (icon: IconKey) => void;
  resetHovered?: () => void;
}

export default function SocialElement(props: SocialElementProps) {
  return (
    <MenuText $centered={props.centered}>
      {socialIcons.map((icon) => (
        <IconElement key={icon} icon={icon} {...props} />
      ))}
    </MenuText>
  );
}
