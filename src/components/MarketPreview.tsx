'use client';

import React from 'react';
import styled, { keyframes } from 'styled-components';
import { motion } from 'framer-motion';

const shimmer = keyframes`
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
`;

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

const CardsRow = styled(motion.div)`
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

const ProductCard = styled(motion.div)<{ $featured?: boolean }>`
  position: relative;
  background: ${({ theme }) => theme.colors.bgGlass};
  border: 1px solid
    ${({ $featured, theme }) =>
      $featured ? 'rgba(0, 255, 170, 0.25)' : theme.colors.borderGlass};
  border-radius: ${({ theme }) => theme.radii.lg};
  overflow: hidden;
  cursor: pointer;
  transition: border-color 0.3s ease;

  ${({ $featured }) =>
    $featured &&
    `
    &::after {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: inherit;
      background: radial-gradient(
        ellipse at 50% 0%,
        rgba(0, 255, 170, 0.08) 0%,
        transparent 60%
      );
      pointer-events: none;
    }
  `}

  &:hover {
    border-color: rgba(0, 255, 170, 0.2);
  }
`;

const CardImageArea = styled.div`
  width: 100%;
  height: 180px;
  background: linear-gradient(
    135deg,
    rgba(0, 255, 170, 0.05) 0%,
    rgba(0, 212, 255, 0.05) 50%,
    rgba(112, 0, 255, 0.05) 100%
  );
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
`;

const CardImagePattern = styled.div`
  position: absolute;
  inset: 0;
  background-image:
    radial-gradient(circle at 20% 50%, rgba(0, 255, 170, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 80% 50%, rgba(112, 0, 255, 0.08) 0%, transparent 50%);
`;

const CardImageIcon = styled.div`
  font-size: 3rem;
  z-index: 1;
`;

const FeaturedBadge = styled.div`
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 0.3rem 0.75rem;
  background: rgba(0, 255, 170, 0.15);
  border: 1px solid rgba(0, 255, 170, 0.3);
  border-radius: ${({ theme }) => theme.radii.full};
  font-size: 0.7rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.accent};
  text-transform: uppercase;
  letter-spacing: 0.1em;
  z-index: 2;
`;

const CardBody = styled.div`
  padding: 1.5rem;
`;

const CardMeta = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
`;

const CreatorAvatar = styled.div`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.accent}, #00d4ff);
`;

const CreatorName = styled.span`
  font-size: 0.8rem;
  color: ${({ theme }) => theme.colors.textMuted};
  font-weight: 500;
`;

const CardTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.15rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.white};
  margin-bottom: 0.5rem;
`;

const CardDescription = styled.p`
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.6;
  margin-bottom: 1.25rem;
`;

const CardFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Price = styled.div`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.25rem;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.white};

  span {
    font-size: 0.8rem;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.textMuted};
    margin-left: 0.25rem;
  }
`;

const BuyButton = styled(motion.button)<{ $primary?: boolean }>`
  padding: 0.5rem 1.25rem;
  font-size: 0.8rem;
  font-weight: 600;
  border-radius: ${({ theme }) => theme.radii.full};
  color: ${({ $primary, theme }) => ($primary ? theme.colors.bg : theme.colors.text)};
  background: ${({ $primary, theme }) =>
    $primary ? theme.colors.accent : 'transparent'};
  border: 1px solid
    ${({ $primary, theme }) =>
      $primary ? 'transparent' : theme.colors.borderGlass};

  &:hover {
    ${({ $primary, theme }) =>
      !$primary &&
      `
      border-color: ${theme.colors.textDim};
      background: ${theme.colors.bgGlass};
    `}
  }
`;

const RatingStars = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  margin-bottom: 1rem;
`;

const Star = styled.span<{ $filled: boolean }>`
  color: ${({ $filled }) => ($filled ? '#ffc107' : 'rgba(255, 255, 255, 0.1)')};
  font-size: 0.85rem;
`;

const RatingCount = styled.span`
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.textDim};
  margin-left: 0.25rem;
`;

const products = [
  {
    icon: <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>,
    title: 'NeuroCanvas Pro',
    creator: 'synthwave.ai',
    description:
      'Transform text prompts into stunning high-resolution artwork using a custom fine-tuned diffusion model.',
    price: '$24',
    period: '/mo',
    rating: 4.8,
    reviews: 342,
    featured: true,
  },
  {
    icon: <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><path d="M8 16h.01M16 16h.01"/></svg>,
    title: 'TaskPilot Agent',
    creator: 'autodev_labs',
    description:
      'An autonomous agent that breaks down complex tasks, writes code, and self-corrects in real time.',
    price: '$12',
    period: '/mo',
    rating: 4.6,
    reviews: 189,
    featured: false,
  },
  {
    icon: <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 12h4M8 10v4M15 13h.01M18 11h.01"/></svg>,
    title: 'DungeonMind AI',
    creator: 'pixel_forge',
    description:
      'AI-powered dungeon master that generates infinite storylines, NPCs, and battles dynamically.',
    price: '$8',
    period: 'one-time',
    rating: 4.9,
    reviews: 567,
    featured: false,
  },
];

const containerVariants: any = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants: any = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

const ExploreMoreBtn = styled(motion.button)`
  display: block;
  margin: 4rem auto 0;
  padding: 1rem 3rem;
  font-size: 1.1rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.bg};
  background: ${({ theme }) => theme.colors.accent};
  border-radius: ${({ theme }) => theme.radii.full};
  cursor: pointer;
  border: none;
`;

export default function MarketPreview() {
  return (
    <Section id="explore">
      <SectionHeader>
        <SectionTag
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.4 }}
        >
          Marketplace
        </SectionTag>
        <SectionTitle
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Featured AI Tools
        </SectionTitle>
        <SectionSubtitle
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Handpicked by the community. The best tools trending this week.
        </SectionSubtitle>
      </SectionHeader>

      <CardsRow
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, margin: '-80px' }}
      >
        {products.map((product) => (
          <ProductCard
            key={product.title}
            $featured={product.featured}
            variants={cardVariants}
            whileHover={{
              scale: 1.02,
              y: -6,
              transition: { duration: 0.25, ease: 'easeOut' },
            }}
          >
            <CardImageArea>
              <CardImagePattern />
              {product.featured && <FeaturedBadge>Featured</FeaturedBadge>}
              <CardImageIcon>{product.icon}</CardImageIcon>
            </CardImageArea>

            <CardBody>
              <CardMeta>
                <CreatorAvatar />
                <CreatorName>@{product.creator}</CreatorName>
              </CardMeta>

              <CardTitle>{product.title}</CardTitle>
              <CardDescription>{product.description}</CardDescription>

              <RatingStars>
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} $filled={star <= Math.round(product.rating)}>
                    ★
                  </Star>
                ))}
                <RatingCount>({product.reviews})</RatingCount>
              </RatingStars>

              <CardFooter>
                <Price>
                  {product.price}
                  <span>{product.period}</span>
                </Price>
                <BuyButton
                  $primary={product.featured}
                  whileHover={{
                    scale: 1.05,
                    ...(product.featured
                      ? { boxShadow: '0 0 25px rgba(0, 255, 170, 0.35)' }
                      : {}),
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  {product.featured ? 'Buy Now' : 'View'}
                </BuyButton>
              </CardFooter>
            </CardBody>
          </ProductCard>
        ))}
      </CardsRow>
    </Section>
  );
}
