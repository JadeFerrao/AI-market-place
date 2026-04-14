'use client';

import React, { useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

/* ── animations ── */
const float = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-8px); }
`;
const pulse = keyframes`
  0%, 100% { opacity: 0.4; }
  50% { opacity: 1; }
`;

/* ── layout ── */
const Page = styled.div`
  min-height: 100vh;
  background: ${({ theme }) => theme.colors.bg};
`;

const Hero = styled.section`
  position: relative;
  padding: 10rem 2rem 5rem;
  text-align: center;
  overflow: hidden;
`;

const HeroBg = styled.div`
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse 80% 60% at 50% 0%, rgba(0,255,170,0.07) 0%, transparent 70%);
  pointer-events: none;
`;

const DotGrid = styled.div`
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px);
  background-size: 32px 32px;
  mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 20%, transparent 100%);
  pointer-events: none;
`;

const Tag = styled(motion.span)`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.35rem 0.9rem;
  border-radius: 999px;
  border: 1px solid rgba(0,255,170,0.25);
  background: rgba(0,255,170,0.06);
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.accent};
  margin-bottom: 1.25rem;
`;

const Dot = styled.span`
  width: 5px; height: 5px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.accent};
  box-shadow: 0 0 6px ${({ theme }) => theme.colors.accent};
  animation: ${pulse} 2s ease-in-out infinite;
`;

const HeroTitle = styled(motion.h1)`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(2.8rem, 7vw, 5.5rem);
  font-weight: 900;
  letter-spacing: -0.04em;
  color: #fff;
  line-height: 1.05;
  margin-bottom: 1.25rem;
  span { color: ${({ theme }) => theme.colors.accent}; }
`;

const HeroSub = styled(motion.p)`
  font-size: 1.05rem;
  color: ${({ theme }) => theme.colors.textMuted};
  max-width: 520px;
  margin: 0 auto 2.5rem;
  line-height: 1.75;
`;

const SearchBar = styled(motion.div)`
  display: flex;
  align-items: center;
  max-width: 540px;
  margin: 0 auto 1.5rem;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 14px;
  overflow: hidden;
  transition: border-color 0.2s;
  &:focus-within { border-color: rgba(0,255,170,0.4); }
`;

const SearchInput = styled.input`
  flex: 1;
  padding: 0.9rem 1.25rem;
  background: transparent;
  border: none;
  outline: none;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.9rem;
  color: #fff;
  &::placeholder { color: ${({ theme }) => theme.colors.textDim}; }
`;

const SearchBtn = styled.button`
  padding: 0.9rem 1.5rem;
  background: ${({ theme }) => theme.colors.accent};
  color: #050505;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;
  transition: opacity 0.2s;
  &:hover { opacity: 0.85; }
`;

const FilterRow = styled(motion.div)`
  display: flex;
  gap: 0.6rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 1rem;
`;

const FilterChip = styled.button<{ $active?: boolean }>`
  padding: 0.4rem 1rem;
  border-radius: 999px;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  cursor: pointer;
  transition: all 0.2s;
  border: 1px solid ${({ $active, theme }) => $active ? theme.colors.accent : 'rgba(255,255,255,0.1)'};
  background: ${({ $active, theme }) => $active ? 'rgba(0,255,170,0.1)' : 'transparent'};
  color: ${({ $active, theme }) => $active ? theme.colors.accent : theme.colors.textMuted};
  &:hover { border-color: rgba(0,255,170,0.4); color: ${({ theme }) => theme.colors.accent}; }
`;

/* ── grid ── */
const Section = styled.section`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 2rem 6rem;
`;

const SectionHeader = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 2rem;
`;

const SectionTitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.4rem;
  font-weight: 800;
  color: #fff;
`;

const SeeAll = styled(Link)`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.8rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.accent};
  opacity: 0.8;
  transition: opacity 0.2s;
  &:hover { opacity: 1; }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.25rem;
`;

const Card = styled(motion.div)`
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  transition: border-color 0.25s, background 0.25s;
  &:hover {
    border-color: rgba(0,255,170,0.2);
    background: rgba(255,255,255,0.05);
  }
`;

const CardThumb = styled.div<{ $color: string }>`
  height: 140px;
  background: ${({ $color }) => $color};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.8rem;
  position: relative;
  overflow: hidden;
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(to bottom, transparent 50%, rgba(5,5,5,0.6) 100%);
  }
`;

const CardBody = styled.div`
  padding: 1rem 1.1rem 1.2rem;
`;

const CardMeta = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.5rem;
`;

const CardCategory = styled.span`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.accent};
`;

const CardRating = styled.span`
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const CardTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1rem;
  font-weight: 700;
  color: #fff;
  margin-bottom: 0.35rem;
`;

const CardDesc = styled.p`
  font-size: 0.8rem;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.55;
  margin-bottom: 0.9rem;
`;

const CardFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const CardPrice = styled.span`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.9rem;
  font-weight: 800;
  color: #fff;
`;

const CardBtn = styled.button`
  padding: 0.35rem 0.9rem;
  border-radius: 8px;
  background: rgba(0,255,170,0.1);
  border: 1px solid rgba(0,255,170,0.25);
  color: ${({ theme }) => theme.colors.accent};
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
  &:hover { background: rgba(0,255,170,0.18); }
`;

/* ── data ── */
const CATEGORIES = ['All', 'Tools', 'Games', 'Art', 'Audio', 'Writing', 'Code'];

const TOOLS = [
  { id: 1, emoji: '🧠', color: 'linear-gradient(135deg,#0d1f2d,#1a3a4a)', category: 'Tools', title: 'MindMap AI', desc: 'Turn any idea into a structured mind map in seconds.', price: '$4.99', rating: '★ 4.8' },
  { id: 2, emoji: '🎮', color: 'linear-gradient(135deg,#1a0d2e,#2d1a4a)', category: 'Games', title: 'Dungeon GPT', desc: 'Infinite AI-generated dungeon crawler with dynamic lore.', price: '$2.99', rating: '★ 4.6' },
  { id: 3, emoji: '🎨', color: 'linear-gradient(135deg,#1f0d0d,#3a1a1a)', category: 'Art', title: 'PaletteGen', desc: 'Generate harmonious color palettes from mood descriptions.', price: 'Free', rating: '★ 4.9' },
  { id: 4, emoji: '✍️', color: 'linear-gradient(135deg,#0d1a0d,#1a3a1a)', category: 'Writing', title: 'StoryForge', desc: 'AI co-writer that adapts to your style and genre.', price: '$6.99', rating: '★ 4.7' },
  { id: 5, emoji: '🎵', color: 'linear-gradient(135deg,#1a1a0d,#3a3a1a)', category: 'Audio', title: 'BeatCraft', desc: 'Describe a vibe, get a full beat in under 10 seconds.', price: '$3.49', rating: '★ 4.5' },
  { id: 6, emoji: '💻', color: 'linear-gradient(135deg,#0d0d1f,#1a1a3a)', category: 'Code', title: 'RefactorBot', desc: 'Paste messy code, get clean, documented output instantly.', price: '$5.99', rating: '★ 4.8' },
  { id: 7, emoji: '🔮', color: 'linear-gradient(135deg,#1f0d1f,#3a1a3a)', category: 'Tools', title: 'FutureScope', desc: 'AI trend forecasting for any industry or niche.', price: '$9.99', rating: '★ 4.4' },
  { id: 8, emoji: '🌍', color: 'linear-gradient(135deg,#0d1f1a,#1a3a30)', category: 'Tools', title: 'TranslatePro', desc: 'Context-aware translation that preserves tone and nuance.', price: 'Free', rating: '★ 4.9' },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

export default function MarketplacePage() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? TOOLS : TOOLS.filter(t => t.category === active);

  return (
    <Page>
      <Navbar />
      <Hero>
        <HeroBg />
        <DotGrid />
        <Tag initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <Dot /> Product
        </Tag>
        <HeroTitle initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }}>
          The AI <span>Marketplace</span>
        </HeroTitle>
        <HeroSub initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.5 }}>
          Browse thousands of AI tools, games, and experiments built by creators worldwide. Find your next obsession.
        </HeroSub>
        <SearchBar initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.5 }}>
          <SearchInput placeholder="Search tools, games, creators…" />
          <SearchBtn>Search</SearchBtn>
        </SearchBar>
        <FilterRow initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.5 }}>
          {CATEGORIES.map(c => (
            <FilterChip key={c} $active={active === c} onClick={() => setActive(c)}>{c}</FilterChip>
          ))}
        </FilterRow>
      </Hero>

      <Section>
        <SectionHeader>
          <SectionTitle>{active === 'All' ? 'Featured Tools' : active}</SectionTitle>
          <SeeAll href="#">See all →</SeeAll>
        </SectionHeader>
        <Grid as={motion.div} variants={containerVariants} initial="hidden" animate="show">
          {filtered.map(tool => (
            <Card key={tool.id} variants={itemVariants} whileHover={{ y: -4 }}>
              <CardThumb $color={tool.color}>{tool.emoji}</CardThumb>
              <CardBody>
                <CardMeta>
                  <CardCategory>{tool.category}</CardCategory>
                  <CardRating>{tool.rating}</CardRating>
                </CardMeta>
                <CardTitle>{tool.title}</CardTitle>
                <CardDesc>{tool.desc}</CardDesc>
                <CardFooter>
                  <CardPrice>{tool.price}</CardPrice>
                  <CardBtn>Get it</CardBtn>
                </CardFooter>
              </CardBody>
            </Card>
          ))}
        </Grid>
      </Section>
      <Footer />
    </Page>
  );
}
