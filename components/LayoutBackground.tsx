'use client';

import styled from 'styled-components';

const Background = styled.div`
  background: ${({ theme }) => theme.background};
  min-height: 100vh;
`;

export default Background;
