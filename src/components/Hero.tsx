'use client';

import React from 'react';
import styled, { keyframes } from 'styled-components';
import { motion } from 'framer-motion';

const gradientMove = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

const pulseGlow = keyframes`
  0%, 100% { opacity: 0.4; transform: scale(1); }
  50% { opacity: 0.7; transform: scale(1.05); }
`;

const HeroSection = styled.section`
  position: relative;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 8rem 2rem 6rem;
  overflow: hidden;
`;

const GlowOrb = styled.div<{ $top: string; $left: string; $size: string; $color: string; $delay: string }>`
  position: absolute;
  top: ${({ $top }) => $top};
  left: ${({ $left }) => $left};
  width: ${({ $size }) => $size};
  height: ${({ $size }) => $size};
  border-radius: 50%;
  background: ${({ $color }) => $color};
  filter: blur(120px);
  animation: ${pulseGlow} 6s ease-in-out infinite;
  animation-delay: ${({ $delay }) => $delay};
  pointer-events: none;
  z-index: 0;
`;

const GridOverlay = styled.div`
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
  background-size: 60px 60px;
  mask-image: radial-gradient(ellipse 60% 50% at 50% 50%, black 20%, transparent 70%);
  pointer-events: none;
  z-index: 0;
`;

const HeroContent = styled.div`
  position: relative;
  z-index: 1;
  max-width: 900px;
`;

const Badge = styled(motion.div)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1.25rem;
  background: ${({ theme }) => theme.colors.bgGlass};
  border: 1px solid ${({ theme }) => theme.colors.borderGlass};
  border-radius: ${({ theme }) => theme.radii.full};
  font-size: 0.8rem;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-bottom: 2rem;
  backdrop-filter: blur(8px);
`;

const BadgeDot = styled.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.accent};
  box-shadow: 0 0 8px ${({ theme }) => theme.colors.accentGlow};
`;

const Heading = styled.h1`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(3rem, 8vw, 5.5rem);
  font-weight: 800;
  letter-spacing: -0.03em;
  line-height: 1.05;
  color: ${({ theme }) => theme.colors.white};
  margin-bottom: 1.5rem;
`;

const GradientWord = styled.span`
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.colors.accent} 0%,
    #00d4ff 50%,
    ${({ theme }) => theme.colors.accent} 100%
  );
  background-size: 200% 200%;
  animation: ${gradientMove} 4s ease-in-out infinite;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const SubHeading = styled(motion.p)`
  font-size: clamp(1rem, 2vw, 1.25rem);
  color: ${({ theme }) => theme.colors.textMuted};
  max-width: 600px;
  margin: 0 auto 3rem;
  line-height: 1.7;
`;

const ButtonGroup = styled(motion.div)`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
`;

const PrimaryButton = styled(motion.button)`
  padding: 0.875rem 2.25rem;
  font-size: 1rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.bg};
  background: ${({ theme }) => theme.colors.accent};
  border-radius: ${({ theme }) => theme.radii.full};
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      135deg,
      rgba(255, 255, 255, 0.3) 0%,
      transparent 50%
    );
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  &:hover::before {
    opacity: 1;
  }
`;

const SecondaryButton = styled(motion.button)`
  padding: 0.875rem 2.25rem;
  font-size: 1rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
  background: transparent;
  border: 1px solid ${({ theme }) => theme.colors.borderGlass};
  border-radius: ${({ theme }) => theme.radii.full};
  backdrop-filter: blur(8px);

  &:hover {
    border-color: ${({ theme }) => theme.colors.textDim};
    background: ${({ theme }) => theme.colors.bgGlass};
  }
`;

const Stats = styled(motion.div)`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 3rem;
  margin-top: 4rem;
  padding-top: 3rem;
  border-top: 1px solid ${({ theme }) => theme.colors.borderGlass};

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    gap: 1.5rem;
    flex-direction: column;
  }
`;

const StatItem = styled.div`
  text-align: center;
`;

const StatNumber = styled.div`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.75rem;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.white};
  letter-spacing: -0.02em;
`;

const StatLabel = styled.div`
  font-size: 0.8rem;
  color: ${({ theme }) => theme.colors.textDim};
  margin-top: 0.25rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
`;

// Animation variants
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.3 },
  },
};

const wordVariants = {
  hidden: { opacity: 0, y: 40, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Hero() {
  const headingWords = ['The', 'Future', 'of'];
  const accentWords = ['AI'];
  const trailingWords = ['is', 'Creator-Owned'];

  return (
    <HeroSection id="hero">
      {/* Animated gradient glow orbs */}
      <GlowOrb $top="-10%" $left="20%" $size="500px" $color="rgba(0, 255, 170, 0.12)" $delay="0s" />
      <GlowOrb $top="30%" $left="70%" $size="400px" $color="rgba(0, 212, 255, 0.08)" $delay="2s" />
      <GlowOrb $top="60%" $left="10%" $size="350px" $color="rgba(112, 0, 255, 0.08)" $delay="4s" />

      {/* Subtle grid */}
      <GridOverlay />

      <HeroContent>
        <Badge
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <BadgeDot /> Now in Public Beta
        </Badge>

        <Heading
          as={motion.h1}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {headingWords.map((word, i) => (
            <motion.span
              key={i}
              variants={wordVariants}
              style={{ display: 'inline-block', marginRight: '0.3em' }}
            >
              {word}
            </motion.span>
          ))}
          {accentWords.map((word, i) => (
            <motion.span
              key={`accent-${i}`}
              variants={wordVariants}
              style={{ display: 'inline-block', marginRight: '0.3em' }}
            >
              <GradientWord>{word}</GradientWord>
            </motion.span>
          ))}
          <br />
          {trailingWords.map((word, i) => (
            <motion.span
              key={`trail-${i}`}
              variants={wordVariants}
              style={{ display: 'inline-block', marginRight: '0.3em' }}
            >
              {word}
            </motion.span>
          ))}
        </Heading>

        <SubHeading
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          Discover, build, and sell small AI tools, games, and experimental
          ideas. Aether is the marketplace where creator intelligence meets
          real demand.
        </SubHeading>

        <ButtonGroup
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          <PrimaryButton
            whileHover={{
              scale: 1.05,
              boxShadow: '0 0 40px rgba(0, 255, 170, 0.4)',
            }}
            whileTap={{ scale: 0.95 }}
          >
            Start Building →
          </PrimaryButton>
          <SecondaryButton
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Explore Market
          </SecondaryButton>
        </ButtonGroup>

        <Stats
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          <StatItem>
            <StatNumber>12K+</StatNumber>
            <StatLabel>AI Tools</StatLabel>
          </StatItem>
          <StatItem>
            <StatNumber>4.2K</StatNumber>
            <StatLabel>Creators</StatLabel>
          </StatItem>
          <StatItem>
            <StatNumber>$1.8M</StatNumber>
            <StatLabel>Earned by Creators</StatLabel>
          </StatItem>
        </Stats>
      </HeroContent>
    </HeroSection>
  );
}
