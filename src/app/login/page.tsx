'use client';
// trigger hmr

import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

const Wrap = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ theme }) => theme.colors.bg};
  padding: 2rem;
  position: relative;
  overflow: hidden;
  cursor: pointer;
`;

const Glow = styled.div`
  position: absolute;
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, ${({ theme }) => theme.colors.accentDim} 0%, transparent 70%);
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  pointer-events: none;
  opacity: 0.4;
`;

const Card = styled(motion.div)`
  width: 100%;
  max-width: 400px;
  padding: 3rem 2.5rem;
  background: ${({ theme }) => theme.colors.bgGlass};
  backdrop-filter: blur(20px);
  border: 1px solid ${({ theme }) => theme.colors.borderGlass};
  border-radius: ${({ theme }) => theme.radii.xl};
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  cursor: default;
`;

const LogoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 2rem;
`;

const LogoName = styled.span`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.3rem;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.white};
  letter-spacing: -0.02em;
`;

const Title = styled.h1`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.75rem;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.white};
  margin-bottom: 0.5rem;
`;

const Sub = styled.p`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-bottom: 2.5rem;
  line-height: 1.6;
`;

const GoogleBtn = styled(motion.button)`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 0.9rem 1.5rem;
  background: #fff;
  border-radius: 12px;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.95rem;
  font-weight: 600;
  color: #1a1a1a;
  border: none;
  cursor: pointer;
  transition: box-shadow 0.2s;

  &:hover {
    box-shadow: 0 4px 24px rgba(255,255,255,0.15);
  }
`;

const Terms = styled.p`
  margin-top: 1.75rem;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.72rem;
  color: ${({ theme }) => theme.colors.textDim};
  line-height: 1.6;

  a {
    color: ${({ theme }) => theme.colors.accent};
    text-decoration: none;
    &:hover { text-decoration: underline; }
  }
`;

// Google G SVG
function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
      <path fill="none" d="M0 0h48v48H0z"/>
    </svg>
  );
}

export default function LoginPage() {
  const router = useRouter();

  const handleGoogleSignIn = () => {
    // TODO: wire up Google OAuth
    console.log('Google sign in');
  };

  return (
    <Wrap onClick={() => router.back()}>
      <Glow />
      <Card
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <LogoRow>
          <Image src="/logo.png" alt="Aether" width={28} height={28} style={{ borderRadius: '6px' }} />
          <LogoName>ÆTHER</LogoName>
        </LogoRow>

        <Title>Welcome</Title>
        <Sub>Sign in to start building and selling<br />AI tools on Aether.</Sub>

        <GoogleBtn
          onClick={handleGoogleSignIn}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
        >
          <GoogleIcon />
          Continue with Google
        </GoogleBtn>

        <Terms>
          By continuing, you agree to our{' '}
          <a href="#">Terms of Service</a> and{' '}
          <a href="#">Privacy Policy</a>.
        </Terms>
      </Card>
    </Wrap>
  );
}
