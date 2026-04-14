'use client';

import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import Link from 'next/link';

const MotionLink = motion.create(Link);

const LoginWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ theme }) => theme.colors.bg};
  padding: 2rem;
  position: relative;
  overflow: hidden;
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
  opacity: 0.5;
`;

const LoginCard = styled(motion.div)`
  width: 100%;
  max-width: 450px;
  padding: 3rem;
  background: ${({ theme }) => theme.colors.bgGlass};
  backdrop-filter: blur(20px);
  border: 1px solid ${({ theme }) => theme.colors.borderGlass};
  border-radius: ${({ theme }) => theme.radii.xl};
  z-index: 1;
`;

const LogoArea = styled.div`
  text-align: center;
  margin-bottom: 2.5rem;
`;

const Title = styled.h1`
  font-size: 2rem;
  margin-bottom: 0.5rem;
  font-family: ${({ theme }) => theme.fonts.heading};
`;

const Subtitle = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 0.9rem;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Label = styled.label`
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const Input = styled.input`
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid ${({ theme }) => theme.colors.borderGlass};
  padding: 0.875rem;
  border-radius: ${({ theme }) => theme.radii.md};
  color: white;
  font-family: inherit;
  transition: all 0.2s ease;

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.accent};
    background: rgba(255, 255, 255, 0.06);
  }
`;

const SubmitButton = styled(MotionLink)`
  display: block;
  text-align: center;
  text-decoration: none;
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.bg};
  padding: 1rem;
  border-radius: ${({ theme }) => theme.radii.full};
  font-weight: 700;
  margin-top: 1rem;
`;

const Divider = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin: 1.5rem 0;
  color: ${({ theme }) => theme.colors.textDim};
  font-size: 0.8rem;

  &::before, &::after {
    content: '';
    flex: 1;
    height: 1px;
    background: ${({ theme }) => theme.colors.borderGlass};
  }
`;

const SocialButton = styled(motion.button)`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 0.875rem;
  background: transparent;
  border: 1px solid ${({ theme }) => theme.colors.borderGlass};
  border-radius: ${({ theme }) => theme.radii.md};
  font-weight: 500;
  color: ${({ theme }) => theme.colors.text};

  &:hover {
    background: ${({ theme }) => theme.colors.bgGlass};
  }
`;

const FooterText = styled.p`
  margin-top: 2rem;
  text-align: center;
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textDim};

  span {
    color: ${({ theme }) => theme.colors.accent};
    cursor: pointer;
    font-weight: 500;
    
    &:hover {
      text-decoration: underline;
    }
  }
`;

export default function LoginPage() {
  return (
    <LoginWrapper>
      <Glow />
      <LoginCard
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <LogoArea>
          <Title>Welcome Back</Title>
          <Subtitle>Enter your credentials to access Aether</Subtitle>
        </LogoArea>

        <Form onSubmit={(e) => e.preventDefault()}>
          <FormGroup>
            <Label>Email Address</Label>
            <Input type="email" placeholder="name@company.com" />
          </FormGroup>
          <FormGroup>
            <Label>Password</Label>
            <Input type="password" placeholder="••••••••" />
          </FormGroup>
          <SubmitButton
            href="/dashboard"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Sign In
          </SubmitButton>
        </Form>

        <Divider>or continue with</Divider>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <SocialButton whileHover={{ y: -2 }}>
            <span>Connect Wallet (Web3)</span>
          </SocialButton>
          <SocialButton whileHover={{ y: -2 }}>
            <span>GitHub</span>
          </SocialButton>
        </div>

        <FooterText>
          Don't have an account? <span>Create one</span>
        </FooterText>
      </LoginCard>
    </LoginWrapper>
  );
}
