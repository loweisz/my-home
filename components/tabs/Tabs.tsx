'use client';

import { TabSection, InfoTabBar } from './tabs.sc';
import Tab from './Tab';
import { TATTOO_URL } from '@/lib/links';

const routes = [
  { url: '/landing', name: 'Hello' },
  { url: '/dev', name: 'About' },
  { url: '/blog', name: 'Blog' },
  { url: TATTOO_URL, name: 'Tattoos', external: true },
];

interface TabsProps {
  offset?: number;
}

export default function Tabs({ offset = 0 }: TabsProps) {
  const percentageScrolled = (offset % 95) / 94;
  return (
    <TabSection>
      <InfoTabBar
        style={{
          fontSize: `${30 - percentageScrolled * 5}px`,
          height: `${70 - percentageScrolled * 10}px`,
        }}
      >
        {routes.map((route) => (
          <Tab key={route.url} route={route} />
        ))}
      </InfoTabBar>
    </TabSection>
  );
}
