'use client';

import React from 'react';
import styled, { keyframes, css } from 'styled-components';
import { motion } from 'framer-motion';
import { SplineScene } from '@/components/ui/SplineScene';

const glow = keyframes`
  0%, 100% { text-shadow: 0 0 40px rgba(0,255,170,0.5), 0 0 80px rgba(0,255,170,0.2); }
  50% { text-shadow: 0 0 80px rgba(0,255,170,0.8), 0 0 160px rgba(0,255,170,0.35); }
`;

const rotateSlow = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const Wrap = styled.section`
  position: relative;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: #060608;
  padding: 20vh 1.5rem 0;
`;

const DotGrid = styled.div`
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px);
  background-size: 36px 36px;
  mask-image: radial-gradient(ellipse 70% 70% at 50% 50%, black 30%, transparent 100%);
  pointer-events: none;
`;

const Ring = styled.div<{ $size: string; $opacity: number; $speed: string }>`
  position: absolute;
  top: 50%;
  left: 50%;
  width: ${p => p.$size};
  height: ${p => p.$size};
  margin-left: calc(${p => p.$size} / -2);
  margin-top: calc(${p => p.$size} / -2);
  border-radius: 50%;
  border: 1px solid rgba(0,255,170,${p => p.$opacity});
  animation: ${rotateSlow} ${p => p.$speed} linear infinite;
  pointer-events: none;
`;


const SplineBg = styled.div`
  position: absolute;
  inset: -10% -20%;
  opacity: 0.85;
  pointer-events: none;
`;

const Content = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  max-width: 700px;
  width: 100%;
`;

const Pill = styled(motion.span)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 1rem;
  border-radius: 999px;
  border: 1px solid rgba(0,255,170,0.25);
  background: rgba(0,255,170,0.06);
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.accent};
  margin-bottom: 1rem;
`;

const PillDot = styled.span`
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.accent};
  box-shadow: 0 0 6px ${({ theme }) => theme.colors.accent};
`;

const Headline = styled.h1`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(1.8rem, 4vw, 3.2rem);
  font-weight: 900;
  line-height: 1.1;
  letter-spacing: -0.03em;
  color: #fff;
`;

const GlowLine = styled.span`
  display: block;
  color: ${({ theme }) => theme.colors.accent};
  animation: ${glow} 3s ease-in-out infinite;
`;

const OutlineText = styled.span`
  display: block;
  -webkit-text-stroke: 1.5px rgba(255,255,255,0.22);
  color: white;
`;

const Sub = styled(motion.p)`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.7;
  max-width: 460px;
  margin: 1rem auto 1.75rem;
`;

const CTARow = styled(motion.div)`
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
  justify-content: center;
  margin-bottom: 2rem;
`;

const BtnPrimary = styled(motion.button)`
  position: relative;
  padding: 0.85rem 2rem;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.9rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: #060608;
  background: ${({ theme }) => theme.colors.accent};
  border-radius: 12px;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(120deg, rgba(255,255,255,0.3) 0%, transparent 55%);
    opacity: 0;
    transition: opacity 0.2s;
  }
  &:hover::before { opacity: 1; }
`;

const BtnOutline = styled(motion.button)`
  padding: 0.85rem 2rem;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.9rem;
  font-weight: 600;
  color: rgba(255,255,255,0.55);
  border: 1px solid rgba(255,255,255,0.12);
  border-radius: 12px;
  background: transparent;
  transition: color 0.2s, border-color 0.2s, background 0.2s;

  &:hover {
    color: #fff;
    border-color: rgba(255,255,255,0.3);
    background: rgba(255,255,255,0.04);
  }
`;


const StatStrip = styled(motion.div)`
  display: flex;
  align-items: stretch;
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 16px;
  overflow: hidden;
  background: rgba(255,255,255,0.02);
  backdrop-filter: blur(12px);
`;

const StatCell = styled.div<{ $accent?: boolean }>`
  padding: 1.25rem 2.25rem;
  text-align: center;
  border-right: 1px solid rgba(255,255,255,0.07);
  &:last-child { border-right: none; }
  ${p => p.$accent && css`background: rgba(0,255,170,0.05);`}

  @media (max-width: 480px) {
    padding: 1rem 1.25rem;
  }
`;

const StatNum = styled.div`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.6rem;
  font-weight: 800;
  color: #fff;
  letter-spacing: -0.03em;
`;

const StatKey = styled.div`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.68rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: ${({ theme }) => theme.colors.textDim};
  margin-top: 0.3rem;
`;

const ScrollCue = styled(motion.div)`
  position: absolute;
  bottom: 2.25rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
`;

const Mouse = styled.div`
  width: 22px;
  height: 34px;
  border: 1.5px solid rgba(255,255,255,0.2);
  border-radius: 11px;
  display: flex;
  justify-content: center;
  padding-top: 6px;
`;

const Wheel = styled(motion.div)`
  width: 3px;
  height: 6px;
  border-radius: 2px;
  background: ${({ theme }) => theme.colors.accent};
`;

export default function Hero() {
  return (
    <Wrap id="hero">
      <DotGrid />
      <Ring $size="700px" $opacity={0.04} $speed="40s" />
      <Ring $size="480px" $opacity={0.06} $speed="26s" />
      <Ring $size="300px" $opacity={0.1} $speed="16s" />

      <SplineBg>
        <SplineScene scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode" />
      </SplineBg>

      <Content>
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.23, duration: 0.7 }}
        >
          <Headline>
            <OutlineText>Creator</OutlineText>
            <GlowLine>Powered</GlowLine>
            <span style={{ display: 'block' }}>AI Market</span>
          </Headline>
        </motion.div>

        <Sub
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.36, duration: 0.6 }}
        >
          Discover, publish, and monetize small AI tools, games, and experiments.
          Aether puts ownership back in the hands of the people who build.
        </Sub>

        <CTARow
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.49, duration: 0.5 }}
        >
          <BtnPrimary
            whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(0,255,170,0.45)' }}
            whileTap={{ scale: 0.95 }}
          >
            Start Building
          </BtnPrimary>
          <BtnOutline whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            Browse Market
          </BtnOutline>
        </CTARow>

        {/* <StatStrip
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.62, duration: 0.5 }}
        >
          <StatCell>
            <StatNum>12K+</StatNum>
            <StatKey>AI Tools</StatKey>
          </StatCell>
          <StatCell $accent>
            <StatNum>4.2K</StatNum>
            <StatKey>Creators</StatKey>
          </StatCell>
          <StatCell>
            <StatNum>$1.8M</StatNum>
            <StatKey>Earned</StatKey>
          </StatCell>
        </StatStrip> */}
      </Content>

      <ScrollCue
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <Mouse>
          <Wheel
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </Mouse>
      </ScrollCue>
    </Wrap>
  );
}
