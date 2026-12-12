'use client';

import { FiChevronsRight } from 'react-icons/fi';
import { Blob, Text, MenuText } from './navigationElement.styles';

interface NavigationElementProps {
  blob: React.ReactNode;
  isSelected?: boolean;
  name: string;
  select: (url: string) => void;
  url: string;
  icon: React.ReactNode;
}

export default function NavigationElement({ blob, isSelected, name, select, url }: NavigationElementProps) {
  return (
    <Blob className="blob" $isSelected={isSelected} onClick={() => select(url)}>
      <Text>
        <FiChevronsRight className="icon" />
        <MenuText>{name}</MenuText>
      </Text>
      {blob}
    </Blob>
  );
}
