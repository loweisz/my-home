'use client';

import styled from 'styled-components';
import CubeElement from './CubeElement';

const CubeContainer = styled.div`
  transition: all 400ms ease-in-out;
  &:hover {
    transform: scale(1.5) translateX(-6px) translateY(-6px);
  }
`;

export default function SimpleAutoCube() {
  return (
    <CubeContainer>
      <CubeElement size="small" automated />
    </CubeContainer>
  );
}
