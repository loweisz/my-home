'use client';

import { IoLogoTwitter } from 'react-icons/io';
import styled, { css } from 'styled-components';

export const RETIRED_BIRD_MESSAGE = 'This bird has retired 🏖️';

type Placement = 'top' | 'bottom' | 'right';

const Tooltip = styled.span<{ $placement: Placement }>`
  position: absolute;
  z-index: 20;
  width: max-content;
  max-width: 220px;
  padding: 8px 10px;
  border-radius: 6px;
  background: ${({ theme }) => theme.black};
  color: ${({ theme }) => theme.white};
  font-family: -apple-system, system-ui, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.4;
  text-align: left;
  white-space: normal;
  pointer-events: none;
  opacity: 0;
  transition: opacity 150ms ease, transform 150ms ease;
  ${({ $placement }) =>
    $placement === 'top'
      ? css`
          bottom: calc(100% + 10px);
          left: 50%;
          transform: translate(-50%, 4px);
        `
      : $placement === 'bottom'
        ? css`
            /* Left-aligned: the birds that use this sit near the left edge of the screen. */
            top: calc(100% + 10px);
            left: -6px;
            transform: translateY(-4px);
          `
        : css`
            left: calc(100% + 12px);
            top: 50%;
            transform: translate(-4px, -50%);
          `}
`;

const Wrapper = styled.span`
  position: relative;
  display: inline-flex;
  cursor: help;
  outline: none;

  /* Show the tooltip (hover, keyboard focus, or a tap on touch screens) and slide it into place. */
  &:hover ${Tooltip}, &:focus ${Tooltip} {
    opacity: 1;
  }
  &:hover ${Tooltip}[data-placement='top'],
  &:focus ${Tooltip}[data-placement='top'] {
    transform: translateX(-50%);
  }
  &:hover ${Tooltip}[data-placement='bottom'],
  &:focus ${Tooltip}[data-placement='bottom'] {
    transform: none;
  }
  &:hover ${Tooltip}[data-placement='right'],
  &:focus ${Tooltip}[data-placement='right'] {
    transform: translateY(-50%);
  }
  &:focus-visible {
    outline: 2px dashed currentColor;
    outline-offset: 3px;
    border-radius: 4px;
  }
`;

// The bird itself: greyed out, leaning back in its beach chair.
const Bird = styled.span`
  position: relative;
  display: inline-flex;
  opacity: 0.45;
  transform: rotate(-18deg);
  transition: transform 300ms ease, opacity 300ms ease;
  ${Wrapper}:hover & {
    opacity: 0.8;
    transform: rotate(-28deg) translateY(2px);
  }
  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

const Umbrella = styled.span`
  position: absolute;
  right: -0.35em;
  bottom: -0.2em;
  font-size: 0.5em;
  line-height: 1;
  transform: rotate(18deg);
`;

interface RetiredBirdProps {
  placement?: Placement;
  className?: string;
  style?: React.CSSProperties;
}

/** Stand-in for every Twitter link: the bird is retired, the link is gone. */
export default function RetiredBird({ placement = 'top', className, style }: RetiredBirdProps) {
  return (
    <Wrapper className={className} style={style} tabIndex={0} role="img" aria-label={`Twitter: ${RETIRED_BIRD_MESSAGE}`}>
      <Bird aria-hidden>
        <IoLogoTwitter />
        <Umbrella>🏖️</Umbrella>
      </Bird>
      <Tooltip $placement={placement} data-placement={placement} aria-hidden>
        {RETIRED_BIRD_MESSAGE}
      </Tooltip>
    </Wrapper>
  );
}
