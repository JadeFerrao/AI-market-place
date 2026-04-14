'use client';

import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const Section = styled.section`
  position: relative;
  padding: 6rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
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

const SectionSubtitle = styled(motion.p)`
  font-size: 1.05rem;
  color: ${({ theme }) => theme.colors.textMuted};
  max-width: 500px;
  margin: 0 auto;
  line-height: 1.7;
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
  transition: border-color 0.3s ease;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(
      circle at 50% 0%,
      rgba(0, 255, 170, 0.06) 0%,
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

const CardIcon = styled.div<{ $gradient: string }>`
  width: 48px;
  height: 48px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ $gradient }) => $gradient};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  margin-bottom: 1.25rem;
`;

const CardTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.2rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.white};
  margin-bottom: 0.5rem;
`;

const CardDescription = styled.p`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.65;
`;

const CardCount = styled.span`
  display: inline-block;
  margin-top: 1rem;
  font-size: 0.75rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.accent};
  text-transform: uppercase;
  letter-spacing: 0.1em;
`;

const categories = [
  {
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>,
    gradient: 'linear-gradient(135deg, rgba(0, 255, 170, 0.2), rgba(0, 212, 255, 0.1))',
    title: 'Image Generation',
    description:
      'Create stunning visuals with AI-powered generators. From art styles to photorealistic renders.',
    count: '2,400+ Tools',
  },
  {
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>,
    gradient: 'linear-gradient(135deg, rgba(255, 200, 0, 0.2), rgba(255, 100, 0, 0.1))',
    title: 'Logic Bots',
    description:
      'Intelligent automation tools that reason, plan, and execute complex multi-step workflows.',
    count: '1,800+ Tools',
  },
  {
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 12h4M8 10v4M15 13h.01M18 11h.01"/></svg>,
    gradient: 'linear-gradient(135deg, rgba(112, 0, 255, 0.2), rgba(200, 0, 255, 0.1))',
    title: 'AI Gaming',
    description:
      'Play and build games powered by neural networks. Dynamic NPCs, procedural worlds, and more.',
    count: '950+ Tools',
  },
  {
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>,
    gradient: 'linear-gradient(135deg, rgba(0, 150, 255, 0.2), rgba(0, 255, 200, 0.1))',
    title: 'Research Tools',
    description:
      'Accelerate discovery with AI-driven analysis, data synthesis, and hypothesis generation.',
    count: '3,100+ Tools',
  },
  {
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>,
    gradient: 'linear-gradient(135deg, rgba(255, 100, 150, 0.2), rgba(255, 50, 100, 0.1))',
    title: 'Content & Copy',
    description:
      'Generate, refine, and transform text at scale. Blog posts, marketing copy, and beyond.',
    count: '2,800+ Tools',
  },
  {
    icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10 2v7.31"/><path d="M14 9.3V1.99"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 1 1-4 0"/><path d="M5.52 16h12.96"/></svg>,
    gradient: 'linear-gradient(135deg, rgba(0, 255, 100, 0.2), rgba(100, 255, 0, 0.1))',
    title: 'Experimental',
    description:
      'The bleeding edge. Novel AI experiments, prototypes, and ideas from the community.',
    count: '680+ Tools',
  },
];

const containerVariants: any = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants: any = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function FeatureGrid() {
  return (
    <Section id="categories">
      <SectionHeader>
        <SectionTag
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.4 }}
        >
          Tool Categories
        </SectionTag>
        <SectionTitle
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Explore the Ecosystem
        </SectionTitle>
        <SectionSubtitle
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          From generative art to autonomous agents — find the perfect AI tool
          or publish your own.
        </SectionSubtitle>
      </SectionHeader>

      <Grid
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: '-100px' }}
      >
        {categories.map((cat, i) => (
          <Card
            key={cat.title}
            variants={cardVariants}
            whileHover={{
              scale: 1.03,
              y: -4,
              transition: { duration: 0.25, ease: 'easeOut' },
            }}
          >
            <CardIcon $gradient={cat.gradient}>{cat.icon}</CardIcon>
            <CardTitle>{cat.title}</CardTitle>
            <CardDescription>{cat.description}</CardDescription>
            <CardCount>{cat.count}</CardCount>
          </Card>
        ))}
      </Grid>
    </Section>
  );
}
