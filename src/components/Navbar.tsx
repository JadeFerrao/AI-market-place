'use client';

import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

const MotionLink = motion.create(Link);

const NavWrapper = styled(motion.nav)<{ $scrolled: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 0 2rem;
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
  height: 72px;
`;

const Logo = styled(MotionLink)`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.5rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.colors.white};
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const BetaBadge = styled.span`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.accent};
  border: 1px solid rgba(0,255,170,0.3);
  background: rgba(0,255,170,0.07);
  border-radius: 999px;
  padding: 0.2rem 0.6rem;
  white-space: nowrap;
`;

const LogoDot = styled.span`
  display: none;
`;

const NavLinks = styled.ul`
  display: flex;
  align-items: center;
  gap: 2.5rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    display: none;
  }
`;

const NavLink = styled(MotionLink)`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.875rem;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.textMuted};
  letter-spacing: 0.02em;
  cursor: pointer;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 0;
    width: 0%;
    height: 1px;
    background: ${({ theme }) => theme.colors.accent};
    transition: width 0.3s ease;
  }

  &:hover {
    color: ${({ theme }) => theme.colors.text};

    &::after {
      width: 100%;
    }
  }
`;

const CTAButton = styled(MotionLink)`
  display: inline-block;
  text-align: center;
  text-decoration: none;
  padding: 0.625rem 1.5rem;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.875rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.bg};
  background: ${({ theme }) => theme.colors.accent};
  border-radius: ${({ theme }) => theme.radii.full};
  letter-spacing: 0.01em;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      135deg,
      rgba(255, 255, 255, 0.25) 0%,
      transparent 50%
    );
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  &:hover::before {
    opacity: 1;
  }
`;

const MobileMenuButton = styled(motion.button)`
  display: none;
  flex-direction: column;
  gap: 5px;
  padding: 4px;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    display: flex;
  }
`;

const MenuBar = styled.span<{ $open: boolean; $index: number }>`
  display: block;
  width: 22px;
  height: 2px;
  background: ${({ theme }) => theme.colors.text};
  border-radius: 2px;
  transition: all 0.3s ease;
  transform: ${({ $open, $index }) => {
    if (!$open) return 'none';
    if ($index === 0) return 'translateY(7px) rotate(45deg)';
    if ($index === 1) return 'scaleX(0)';
    return 'translateY(-7px) rotate(-45deg)';
  }};
`;

const MobileMenu = styled(motion.div)`
  position: fixed;
  top: 72px;
  left: 0;
  right: 0;
  background: rgba(5, 5, 5, 0.95);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid ${({ theme }) => theme.colors.borderGlass};
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  @media (min-width: ${({ theme }) => theme.breakpoints.md}) {
    display: none;
  }
`;

const MobileNavLink = styled(MotionLink)`
  font-size: 1.125rem;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.textMuted};
  cursor: pointer;

  &:hover {
    color: ${({ theme }) => theme.colors.text};
  }
`;

import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { name: string; path: string }[] = [];

  return (
    <>
      <NavWrapper
        $scrolled={scrolled}
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <NavInner>
          <Logo
            href="/"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Image src="/logo.png" alt="Aether" width={32} height={32} style={{ borderRadius: '6px' }} />
            ÆTHER
            <BetaBadge>Public Beta</BetaBadge>
          </Logo>

          <NavLinks>
            {navLinks.map((link, i) => (
              <li key={link.name}>
                <NavLink
                  href={link.path}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.05, duration: 0.4 }}
                  style={{ color: pathname === link.path ? '#00ffaa' : undefined }}
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </NavLinks>

          <CTAButton
            href="/login"
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0, 255, 170, 0.4)' }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.4 }}
          >
            Login
          </CTAButton>

          <MobileMenuButton
            onClick={() => setMobileOpen(!mobileOpen)}
            whileTap={{ scale: 0.9 }}
          >
            {[0, 1, 2].map((i) => (
              <MenuBar key={i} $open={mobileOpen} $index={i} />
            ))}
          </MobileMenuButton>
        </NavInner>
      </NavWrapper>

      <AnimatePresence>
        {mobileOpen && (
          <MobileMenu
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {navLinks.map((link, i) => (
              <MobileNavLink
                key={link.name}
                href={link.path}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setMobileOpen(false)}
              >
                {link.name}
              </MobileNavLink>
            ))}
            <MobileNavLink href="/login" onClick={() => setMobileOpen(false)} style={{ color: '#00ffaa' }}>
              Login
            </MobileNavLink>
          </MobileMenu>
        )}
      </AnimatePresence>
    </>
  );
}
