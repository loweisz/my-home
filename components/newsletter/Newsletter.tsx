'use client';

import { useState } from 'react';
import Image from 'next/image';
import styled, { keyframes } from 'styled-components';

const NewsletterBox = styled.div`
  background: ${({ theme }) => theme.black};
  width: 100%;
  max-width: 700px;
  overflow: hidden;
  margin: 12px;
  display: grid;
  border: 5px solid ${({ theme }) => theme.white};
  box-shadow: 6px 6px 0 0 ${({ theme }) => theme.white};
  border-radius: 50px;
  line-height: 1.5;
`;

const AvatarImageWrap = styled.div`
  right: 0;
  overflow: hidden;
  margin-top: 30px;
  height: 230px;
  width: 230px;
  border-radius: 50%;
  @media screen and (max-width: 800px) {
    display: none;
  }
`;

const Wrapper = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
`;

const Header = styled.div`
  padding: 25px;
  background: ${({ theme }) => theme.red};
  color: ${({ theme }) => theme.black};
`;

const Subline = styled.span``;

const Welcome = styled.h2`
  margin: 0;
`;

const NewsLetterForm = styled.form`
  padding: 25px;
  display: flex;
  color: ${({ theme }) => theme.white};
  flex-direction: column;
`;

const FormInput = styled.input`
  padding: 10px;
  font-size: 16px;
  border-radius: 5px;
  border: 2px solid ${({ theme }) => theme.white};
  margin-left: 6px;
  margin-right: 6px;
  flex: 1;
  &[type='email'] { flex: 2; }
  @media screen and (max-width: 800px) {
    margin-left: 0;
    margin-right: 0;
    &:not(:first-child) { margin-top: 12px; }
  }
  &:focus, &:hover {
    outline: none;
    border: 2px solid ${({ theme }) => theme.lightRed};
  }
`;

const InputFields = styled.div`
  width: 100%;
  display: flex;
  @media screen and (max-width: 800px) {
    flex-direction: column;
  }
`;

const SubmitButton = styled.button`
  padding: 10px;
  font-size: 16px;
  background: ${({ theme }) => theme.red};
  border: none;
  margin-top: 12px;
  color: ${({ theme }) => theme.black};
  border-radius: 50px;
  cursor: pointer;
  &:focus { outline: none; }
  &:hover { opacity: 0.8; }
`;

const FORM_ID = '1434820';
const FORM_URL = `https://app.convertkit.com/forms/${FORM_ID}/subscriptions`;

function NewsletterForm() {
  const [status, setStatus] = useState<'SUCCESS' | 'ERROR' | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    try {
      const response = await fetch(FORM_URL, {
        method: 'post',
        body: formData,
        headers: { accept: 'application/json' },
      });
      const json = await response.json();
      setStatus(json.status === 'success' ? 'SUCCESS' : 'ERROR');
    } catch {
      setStatus('ERROR');
    }
  };

  return (
    <NewsLetterForm onSubmit={handleSubmit} action={FORM_URL} method="post">
      {status === 'SUCCESS' ? (
        <div>
          <Welcome>Wow thank you! 🚀</Welcome>
          <span>Check your inbox to confirm your subscription!</span>
        </div>
      ) : (
        <InputFields>
          <FormInput type="text" aria-label="How should I call you?" name="fields[first_name]" placeholder="How should I call you?" required />
          <FormInput type="email" aria-label="Your email" name="email_address" placeholder="Your email" required />
        </InputFields>
      )}
      {status !== 'SUCCESS' && <SubmitButton type="submit">Subscribe!</SubmitButton>}
      {status === 'ERROR' && <p>Something went wrong, please try again.</p>}
    </NewsLetterForm>
  );
}

/** Flip to true to bring the real ConvertKit signup back. */
const NEWSLETTER_ENABLED = false;

const tapeWiggle = keyframes`
  0%, 100% { transform: translate(-50%, -50%) rotate(-8deg); }
  50% { transform: translate(-50%, -50%) rotate(-6deg); }
`;

const OutOfOrderArea = styled.div`
  position: relative;
  padding: 25px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  color: ${({ theme }) => theme.white};
  text-align: start;
`;

const StruckWelcome = styled(Welcome)`
  text-decoration: line-through;
  text-decoration-thickness: 3px;
  opacity: 0.6;
`;

const Notice = styled.p`
  margin: 0;
  line-height: 1.5;
`;

const DeadInput = styled(FormInput)`
  opacity: 0.4;
  cursor: not-allowed;
  &:hover, &:focus { border: 2px solid ${({ theme }) => theme.white}; }
`;

const DeadButton = styled(SubmitButton)`
  opacity: 0.4;
  cursor: not-allowed;
  &:hover { opacity: 0.4; }
`;

const CautionTape = styled.div`
  position: absolute;
  top: 62%;
  left: 50%;
  width: 130%;
  transform: translate(-50%, -50%) rotate(-8deg);
  padding: 6px 0;
  background: repeating-linear-gradient(-45deg, #f5c518 0 22px, #1d2a3a 22px 44px);
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.35);
  pointer-events: none;
  animation: ${tapeWiggle} 4s ease-in-out infinite;
  @media (prefers-reduced-motion: reduce) { animation: none; }
  span {
    display: block;
    background: #f5c518;
    color: #1d2a3a;
    font-family: Mosk, sans-serif;
    font-weight: 900;
    font-size: 20px;
    letter-spacing: 0.12em;
    text-align: center;
    white-space: nowrap;
  }
`;

const SmallPrint = styled.small`
  font-size: 12px;
  opacity: 0.7;
  margin-top: 8px;
`;

function OutOfOrder() {
  return (
    <OutOfOrderArea>
      <Notice>
        <strong>🐦 The newsletter pigeons are on strike.</strong> Their demands: more breadcrumbs, fewer
        inboxes, and a dental plan. Negotiations are ongoing.
      </Notice>
      <InputFields aria-hidden>
        <DeadInput type="text" placeholder="Pigeon unavailable" disabled tabIndex={-1} />
        <DeadInput type="email" placeholder="Seriously, they won't fly" disabled tabIndex={-1} />
      </InputFields>
      <DeadButton type="button" disabled aria-hidden tabIndex={-1}>
        Subscribe!
      </DeadButton>
      <SmallPrint>Please come back later. Or don&apos;t. The pigeons respect either choice.</SmallPrint>
      <CautionTape aria-hidden>
        <span>OUT OF ORDER · OUT OF ORDER · OUT OF ORDER · OUT OF ORDER</span>
      </CautionTape>
    </OutOfOrderArea>
  );
}

export default function Newsletter() {
  return (
    <Wrapper>
      <AvatarImageWrap>
        <Image src="/images/data/avatar.png" alt="Lorenz" width={230} height={230} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </AvatarImageWrap>
      <NewsletterBox>
        {NEWSLETTER_ENABLED ? (
          <>
            <Header>
              <Welcome>Get Content, helpful articles and links.</Welcome>
              <Subline>
                Usually I sent out 1-2 mails per months. No spam or ads I promise{' '}
                <span role="img" aria-label="fingers-crossed">🤞</span>
              </Subline>
            </Header>
            <NewsletterForm />
          </>
        ) : (
          <>
            <Header>
              <StruckWelcome>Get Content, helpful articles and links.</StruckWelcome>
              <Subline>Temporarily out of service 🔧 (the &quot;temporarily&quot; is doing a lot of work here)</Subline>
            </Header>
            <OutOfOrder />
          </>
        )}
      </NewsletterBox>
    </Wrapper>
  );
}
