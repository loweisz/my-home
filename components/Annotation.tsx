'use client';

import React from 'react';
import { RoughNotation, RoughNotationProps } from 'react-rough-notation';

export default function Annotation({ children, ...props }: RoughNotationProps) {
  const [hydrated, setHydrated] = React.useState(false);
  React.useEffect(() => setHydrated(true), []);

  if (!hydrated) return <>{children}</>;
  return <RoughNotation {...props}>{children}</RoughNotation>;
}
