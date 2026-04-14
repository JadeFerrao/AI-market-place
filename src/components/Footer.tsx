'use client';

import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const FooterWrapper = styled.footer`
  position: relative;
  border-top: 1px solid ${({ theme }) => theme.colors.borderGlass};
  padding: 4rem 2rem 2rem;
  margin-top: 4rem;
`;

const FooterInner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const FooterTop = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 3rem;
  margin-bottom: 3rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const FooterBrand = styled.div``;

const FooterLogo = styled.div`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.35rem;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.white};
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const FooterLogoDot = styled.span`
  display: inline-block;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.accent};
  box-shadow: 0 0 10px ${({ theme }) => theme.colors.accentGlow};
`;

const FooterDescription = styled.p`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.textDim};
  line-height: 1.7;
  max-width: 280px;
`;

const FooterColumn = styled.div``;

const FooterColumnTitle = styled.h4`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.85rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: 1.25rem;
`;

const FooterLink = styled(motion.a)`
  display: block;
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.textDim};
  margin-bottom: 0.75rem;
  cursor: pointer;
  transition: color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
  }
`;

const FooterBottom = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 2rem;
  border-top: 1px solid ${({ theme }) => theme.colors.borderGlass};

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }
`;

const Copyright = styled.p`
  font-size: 0.8rem;
  color: ${({ theme }) => theme.colors.textDim};
`;

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
`;

const SocialLink = styled(motion.a)`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid ${({ theme }) => theme.colors.borderGlass};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textDim};
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
    border-color: rgba(0, 255, 170, 0.3);
    background: rgba(0, 255, 170, 0.05);
  }
`;

export default function Footer() {
  return (
    <FooterWrapper>
      <FooterInner>
        <FooterTop>
          <FooterBrand>
            <FooterLogo>
              Aether <FooterLogoDot />
            </FooterLogo>
            <FooterDescription>
              The open marketplace for creator-powered AI. Build, discover, and
              monetize intelligence.
            </FooterDescription>
          </FooterBrand>

          <FooterColumn>
            <FooterColumnTitle>Product</FooterColumnTitle>
            <FooterLink whileHover={{ x: 3 }}>Marketplace</FooterLink>
            <FooterLink whileHover={{ x: 3 }}>Pricing</FooterLink>
            <FooterLink whileHover={{ x: 3 }}>Creator Studio</FooterLink>
            <FooterLink whileHover={{ x: 3 }}>API Access</FooterLink>
          </FooterColumn>

          <FooterColumn>
            <FooterColumnTitle>Resources</FooterColumnTitle>
            <FooterLink whileHover={{ x: 3 }}>Documentation</FooterLink>
            <FooterLink whileHover={{ x: 3 }}>Tutorials</FooterLink>
            <FooterLink whileHover={{ x: 3 }}>Blog</FooterLink>
            <FooterLink whileHover={{ x: 3 }}>Changelog</FooterLink>
          </FooterColumn>

          <FooterColumn>
            <FooterColumnTitle>Company</FooterColumnTitle>
            <FooterLink whileHover={{ x: 3 }}>About</FooterLink>
            <FooterLink whileHover={{ x: 3 }}>Careers</FooterLink>
            <FooterLink whileHover={{ x: 3 }}>Privacy</FooterLink>
            <FooterLink whileHover={{ x: 3 }}>Terms</FooterLink>
          </FooterColumn>
        </FooterTop>

        <FooterBottom>
          <Copyright>© 2026 Aether. All rights reserved.</Copyright>
          <SocialLinks>
            <SocialLink
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              href="#"
              aria-label="Twitter"
            >
              𝕏
            </SocialLink>
            <SocialLink
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              href="#"
              aria-label="GitHub"
            >
              ◉
            </SocialLink>
            <SocialLink
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              href="#"
              aria-label="Discord"
            >
              ◈
            </SocialLink>
          </SocialLinks>
        </FooterBottom>
      </FooterInner>
    </FooterWrapper>
  );
}
