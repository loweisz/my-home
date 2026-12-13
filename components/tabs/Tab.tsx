'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FiArrowUpRight } from 'react-icons/fi';
import Annotation from '../Annotation';
import { TabInner, TabElement, ExternalIcon, VisuallyHidden } from './tabs.sc';

interface TabProps {
  /** `external` links open in a new tab and get an ↗ icon. */
  route: { url: string; name: string; external?: boolean };
}

export default function Tab({ route }: TabProps) {
  const [hovered, setHovered] = useState(false);

  const content = (
    <TabElement onMouseOver={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <Annotation strokeWidth={4} type="box" show={hovered}>
        <TabInner>
          <span>{route.name}</span>
          {route.external && (
            <>
              <ExternalIcon aria-hidden>
                <FiArrowUpRight />
              </ExternalIcon>
              <VisuallyHidden> (opens in a new tab)</VisuallyHidden>
            </>
          )}
        </TabInner>
      </Annotation>
    </TabElement>
  );

  return route.external ? (
    <a href={route.url} target="_blank" rel="noopener">
      {content}
    </a>
  ) : (
    <Link href={route.url}>{content}</Link>
  );
}
