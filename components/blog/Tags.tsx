'use client';

import styled from 'styled-components';

export const TagList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 0;
  padding: 0;
  list-style: none;
`;

export const Tag = styled.li`
  padding: 2px 10px;
  border: 2px solid ${({ theme }) => theme.black};
  border-radius: 999px;
  font-size: 13px;
  font-weight: 700;
  line-height: 1.5;
  color: ${({ theme }) => theme.black};
`;
