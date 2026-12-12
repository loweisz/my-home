'use client';

import { useState } from 'react';
import Link from 'next/link';
import Annotation from '../Annotation';
import { TabInner, TabElement } from './tabs.sc';

interface TabProps {
  route: { url: string; name: string };
}

export default function Tab({ route }: TabProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link href={route.url}>
      <TabElement onMouseOver={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
        <Annotation strokeWidth={4} type="box" show={hovered}>
          <TabInner>
            <span>{route.name}</span>
          </TabInner>
        </Annotation>
      </TabElement>
    </Link>
  );
}
