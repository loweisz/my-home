'use client';

import Link from 'next/link';
import styled from 'styled-components';
import SimpleAutoCube from './SimpleAutoCube';

const CubeWrapper = styled(Link)`
  position: fixed;
  display: block;
  bottom: 10px;
  right: 10px;
  z-index: 10;
  height: 90px;
  width: 90px;
  @media screen and (max-width: 800px) {
    display: none;
  }
`;

export default function SmallCubeMenu() {
  return (
    <CubeWrapper href="/">
      <SimpleAutoCube />
    </CubeWrapper>
  );
}
