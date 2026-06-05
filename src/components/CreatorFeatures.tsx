'use client';

import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const Section = styled.section`
  position: relative;
  padding: 6rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
  overflow: hidden;
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 4rem;
`;

const SectionTag = styled(motion.span)`
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: ${({ theme }) => theme.colors.accent};
  margin-bottom: 1rem;
`;

const SectionTitle = styled(motion.h2)`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 800;
  color: ${({ theme }) => theme.colors.white};
  letter-spacing: -0.02em;
  margin-bottom: 1rem;
`;

const Grid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.lg}) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled(motion.div)`
  position: relative;
  padding: 2rem;
  background: ${({ theme }) => theme.colors.bgGlass};
  border: 1px solid ${({ theme }) => theme.colors.borderGlass};
  border-radius: ${({ theme }) => theme.radii.lg};
  cursor: pointer;
  overflow: hidden;
  display: flex;
  gap: 1.25rem;
  align-items: flex-start;
  transition: border-color 0.3s ease;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(
      circle at 20% 20%,
      rgba(0, 255, 170, 0.05) 0%,
      transparent 60%
    );
    opacity: 0;
    transition: opacity 0.4s ease;
  }

  &:hover {
    border-color: rgba(0, 255, 170, 0.2);

    &::before {
      opacity: 1;
    }
  }
`;

const CardIcon = styled.div`
  width: 44px;
  height: 44px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: rgba(0, 255, 170, 0.06);
  border: 1px solid rgba(0, 255, 170, 0.12);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  flex-shrink: 0;
`;

const CardText = styled.div`
  display: flex;
  flex-direction: column;
`;

const CardTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.1rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.white};
  margin-bottom: 0.35rem;
`;

const CardDescription = styled.p`
  font-size: 0.88rem;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.6;
`;

const FEATURES = [
  { icon: '🛠️', title: 'No-code builder', desc: 'Drag-and-drop interface to wire up any AI model without writing a line of code.' },
  { icon: '🔌', title: 'Bring your own model', desc: 'Connect OpenAI, Anthropic, Replicate, or any custom API endpoint.' },
  { icon: '📊', title: 'Real-time analytics', desc: 'Track usage, revenue, and user retention with a clean dashboard.' },
  { icon: '💳', title: 'Instant payouts', desc: '85% revenue share, paid weekly. No minimums, no hidden fees.' },
  { icon: '🔒', title: 'API key protection', desc: 'Your keys stay encrypted. Users never see your backend credentials.' },
  { icon: '🌐', title: 'Global CDN', desc: 'Sub-100ms response times worldwide with automatic scaling.' },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06 },
  },
};

const cardVariants: any = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

export default function CreatorFeatures() {
  return (
    <Section id="creator-features">
      <SectionHeader>
        <SectionTag
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          Features
        </SectionTag>
        <SectionTitle
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Everything a creator needs
        </SectionTitle>
      </SectionHeader>

      <Grid
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        {FEATURES.map((feat) => (
          <Card
            key={feat.title}
            variants={cardVariants}
            whileHover={{
              y: -4,
              transition: { duration: 0.2 },
            }}
          >
            <CardIcon>{feat.icon}</CardIcon>
            <CardText>
              <CardTitle>{feat.title}</CardTitle>
              <CardDescription>{feat.desc}</CardDescription>
            </CardText>
          </Card>
        ))}
      </Grid>
    </Section>
  );
}
