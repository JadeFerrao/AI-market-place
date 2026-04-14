'use client';

import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const PageWrapper = styled.div`
  background: ${({ theme }) => theme.colors.bg};
  min-height: 100vh;
  padding-top: 100px;
`;

const Content = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
`;

const BrowseHeader = styled.div`
  margin-bottom: 4rem;
  text-align: center;
`;

const SearchBarWrapper = styled.div`
  max-width: 600px;
  margin: 2rem auto;
  position: relative;
`;

const SearchInput = styled.input`
  width: 100%;
  background: ${({ theme }) => theme.colors.bgGlass};
  border: 1px solid ${({ theme }) => theme.colors.borderGlass};
  padding: 1rem 1.5rem;
  padding-right: 4rem;
  border-radius: ${({ theme }) => theme.radii.full};
  color: ${({ theme }) => theme.colors.white};
  font-family: inherit;
  font-size: 1rem;
  backdrop-filter: blur(10px);

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.accent};
  }
`;

const SearchIcon = styled.div`
  position: absolute;
  right: 1.5rem;
  top: 50%;
  transform: translateY(-50%);
  color: ${({ theme }) => theme.colors.textMuted};
`;

const FilterRow = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 3rem;
  overflow-x: auto;
  padding-bottom: 1rem;
  justify-content: center;

  &::-webkit-scrollbar {
    display: none;
  }
`;

const FilterChip = styled.button<{ $active?: boolean }>`
  padding: 0.6rem 1.25rem;
  border-radius: ${({ theme }) => theme.radii.full};
  border: 1px solid ${({ $active, theme }) => ($active ? theme.colors.accent : theme.colors.borderGlass)};
  background: ${({ $active, theme }) => ($active ? theme.colors.accentDim : 'transparent')};
  color: ${({ $active, theme }) => ($active ? theme.colors.accent : theme.colors.textMuted)};
  font-size: 0.85rem;
  font-weight: 600;
  white-space: nowrap;
  transition: all 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.accent};
  }
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2rem;
  margin-bottom: 6rem;
`;

const ProductCard = styled(motion.div)`
  background: ${({ theme }) => theme.colors.bgGlass};
  border: 1px solid ${({ theme }) => theme.colors.borderGlass};
  border-radius: ${({ theme }) => theme.radii.xl};
  overflow: hidden;
  display: flex;
  flex-direction: column;
`;

const ImageArea = styled.div`
  height: 220px;
  background: linear-gradient(135deg, #111, #0a0a0a);
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 4rem;
`;

const CardBody = styled.div`
  padding: 1.5rem;
  flex: 1;
  display: flex;
  flex-direction: column;
`;

const Category = styled.span`
  font-size: 0.75rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.accent};
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: 0.5rem;
`;

const Title = styled.h3`
  font-size: 1.4rem;
  font-family: ${({ theme }) => theme.fonts.heading};
  margin-bottom: 0.75rem;
`;

const Desc = styled.p`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.6;
  margin-bottom: 1.5rem;
  flex: 1;
`;

const FooterBox = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 1.25rem;
  border-top: 1px solid ${({ theme }) => theme.colors.borderGlass};
`;

const Price = styled.div`
  font-size: 1.25rem;
  font-weight: 800;
  font-family: ${({ theme }) => theme.fonts.heading};
`;

const BuyBtn = styled(motion.button)`
  background: white;
  color: black;
  padding: 0.6rem 1.5rem;
  border-radius: ${({ theme }) => theme.radii.full};
  font-weight: 700;
  font-size: 0.85rem;
`;

const products = [
  { id: 1, title: 'PixelCraft AI', category: 'Image Gen', price: '$29', icon: '🎨', desc: 'State-of-the-art pixel art generator for game developers.' },
  { id: 2, title: 'ChatLogic XL', category: 'Logic Bot', price: '$49', icon: '🧠', desc: 'Complex reasoning engine for data-heavy applications.' },
  { id: 3, title: 'SoundSphere', category: 'Audio', price: '$19', icon: '🔊', desc: 'Ambient soundscape generator for focused work environments.' },
  { id: 4, title: 'StoryForge', category: 'Content', price: '$35', icon: '📖', desc: 'AI writing assistant optimized for fantasy world-building.' },
  { id: 5, title: 'DataPulse', category: 'Research', price: '$89', icon: '📊', desc: 'Real-time market sentiment analysis via neural networks.' },
  { id: 6, title: 'GameMind v2', category: 'AI Gaming', price: '$65', icon: '🎮', desc: 'Dynamic NPC behavior tree generator for Unity/Unreal.' },
];

export default function ExplorePage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const filters = ['All', 'Image Gen', 'Logic Bot', 'Audio', 'Content', 'Research', 'AI Gaming'];

  return (
    <PageWrapper>
      <Navbar />
      <Content>
        <BrowseHeader>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ fontSize: '3.5rem' }}
          >
            Aether Marketplace
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            style={{ color: '#888', marginTop: '1rem' }}
          >
            Browse high-quality AI tools built by specialized creators.
          </motion.p>

          <SearchBarWrapper>
            <SearchInput placeholder="Search bots, tools, games..." />
            <SearchIcon>🔍</SearchIcon>
          </SearchBarWrapper>
        </BrowseHeader>

        <FilterRow>
          {filters.map((f) => (
            <FilterChip 
              key={f} 
              $active={activeFilter === f}
              onClick={() => setActiveFilter(f)}
            >
              {f}
            </FilterChip>
          ))}
        </FilterRow>

        <ProductGrid>
          {products.map((p, i) => (
            <ProductCard
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10, borderColor: 'rgba(255,255,255,0.2)' }}
            >
              <ImageArea>
                {p.icon}
              </ImageArea>
              <CardBody>
                <Category>{p.category}</Category>
                <Title>{p.title}</Title>
                <Desc>{p.desc}</Desc>
                <FooterBox>
                  <Price>{p.price}</Price>
                  <BuyBtn whileTap={{ scale: 0.95 }}>Explore</BuyBtn>
                </FooterBox>
              </CardBody>
            </ProductCard>
          ))}
        </ProductGrid>
      </Content>
      <Footer />
    </PageWrapper>
  );
}
