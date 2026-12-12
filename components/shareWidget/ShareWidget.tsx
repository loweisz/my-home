'use client';

import { useState, useRef, useEffect } from 'react';
import { FiLink } from 'react-icons/fi';
import styled, { keyframes } from 'styled-components';
import RetiredBird from '../retiredBird/RetiredBird';

// Styles match the Gatsby site: floats at the left edge of the viewport, hidden on mobile.
const ShareBoard = styled.div`
  position: fixed;
  left: 0;
  padding: 20px;
  top: 50%;
  font-size: 32px;
  display: flex;
  flex-direction: column;
  color: ${({ theme }) => theme.black};
  @media screen and (max-width: 800px) {
    display: none;
  }
`;

const CopyElement = styled.div`
  position: relative;
  cursor: pointer;
`;

const fadeIn = keyframes`
  from {
    top: 28px;
    opacity: 0;
  }
`;

const SuccessBox = styled.div`
  position: absolute;
  width: 140px;
  background: ${({ theme }) => theme.black};
  color: ${({ theme }) => theme.background};
  font-size: 12px;
  right: -162px;
  border-radius: 4px;
  text-align: center;
  top: 8px;
  padding: 4px;
  opacity: 0.8;
  animation: ${fadeIn} 200ms ease-in;
`;

export default function ShareWidget() {
  const [isSuccess, setIsSuccess] = useState(false);
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timeout.current) clearTimeout(timeout.current); }, []);

  const copyToClipboard = () => {
    try {
      navigator.clipboard.writeText(window.location.href);
      setIsSuccess(true);
      timeout.current = setTimeout(() => setIsSuccess(false), 3000);
    } catch {
      console.log("couldn't copy");
    }
  };

  return (
    <ShareBoard>
      <RetiredBird placement="right" />
      <CopyElement>
        <FiLink onClick={copyToClipboard} />
        {isSuccess && <SuccessBox>Copied to the clipboard</SuccessBox>}
      </CopyElement>
    </ShareBoard>
  );
}
