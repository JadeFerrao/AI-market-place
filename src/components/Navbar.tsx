'use client';

import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

const MotionLink = motion.create(Link);

const NavWrapper = styled(motion.nav)<{ $scrolled: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 0 1.5rem;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  background: ${({ $scrolled, theme }) =>
    $scrolled ? 'rgba(5, 5, 5, 0.75)' : 'transparent'};
  backdrop-filter: ${({ $scrolled }) =>
    $scrolled ? 'blur(20px) saturate(180%)' : 'none'};
  border-bottom: 1px solid
    ${({ $scrolled, theme }) =>
      $scrolled ? theme.colors.borderGlass : 'transparent'};
`;

const NavInner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 68px;
  gap: 1rem;
`;

const Logo = styled(MotionLink)`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.3rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.colors.white};
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
  min-width: 0;
`;

const BetaBadge = styled.span`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.58rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.accent};
  border: 1px solid rgba(0,255,170,0.3);
  background: rgba(0,255,170,0.07);
  border-radius: 999px;
  padding: 0.2rem 0.55rem;
  white-space: nowrap;

  @media (max-width: 400px) {
    display: none;
  }
`;

const CTAButton = styled(MotionLink)`
  display: inline-block;
  text-align: center;
  text-decoration: none;
  padding: 0.55rem 1.25rem;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.85rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.bg};
  background: ${({ theme }) => theme.colors.accent};
  border-radius: ${({ theme }) => theme.radii.full};
  letter-spacing: 0.01em;
  flex-shrink: 0;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.25) 0%, transparent 50%);
    opacity: 0;
    transition: opacity 0.3s ease;
  }
  &:hover::before { opacity: 1; }
`;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <NavWrapper
      $scrolled={scrolled}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <NavInner>
        <Logo href="/" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Image src="/logo.png" alt="Aether" width={28} height={28} style={{ borderRadius: '6px', flexShrink: 0 }} />
          ÆTHER
          <BetaBadge>Public Beta</BetaBadge>
        </Logo>

        <CTAButton
          href="/login"
          whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0,255,170,0.4)' }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
        >
          Login
        </CTAButton>
      </NavInner>
    </NavWrapper>
  );
}
