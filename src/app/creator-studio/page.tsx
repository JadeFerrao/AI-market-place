'use client';

import React from 'react';
import styled, { keyframes } from 'styled-components';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const shimmer = keyframes`
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
`;

const Page = styled.div`
  min-height: 100vh;
  background: ${({ theme }) => theme.colors.bg};
`;

const Hero = styled.section`
  position: relative;
  padding: 10rem 2rem 6rem;
  text-align: center;
  overflow: hidden;
`;

const HeroBg = styled.div`
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse 70% 50% at 50% 0%, rgba(0,255,170,0.08) 0%, transparent 70%);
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

const HeroTitle = styled(motion.h1)`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(2.8rem, 7vw, 5.5rem);
  font-weight: 900;
  letter-spacing: -0.04em;
  color: #fff;
  line-height: 1.05;
  margin-bottom: 1.25rem;
  .accent {
    background: linear-gradient(90deg, #00ffaa, #00ccff, #00ffaa);
    background-size: 200% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: ${shimmer} 3s linear infinite;
  }
`;

const HeroSub = styled(motion.p)`
  font-size: 1.05rem;
  color: ${({ theme }) => theme.colors.textMuted};
  max-width: 520px;
  margin: 0 auto 2.5rem;
  line-height: 1.75;
`;

const CTARow = styled(motion.div)`
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
`;

const BtnPrimary = styled(motion.button)`
  padding: 0.9rem 2.2rem;
  background: ${({ theme }) => theme.colors.accent};
  color: #050505;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.9rem;
  font-weight: 700;
  border-radius: 12px;
  cursor: pointer;
`;

const BtnOutline = styled(motion.button)`
  padding: 0.9rem 2.2rem;
  background: transparent;
  color: rgba(255,255,255,0.6);
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.9rem;
  font-weight: 600;
  border-radius: 12px;
  border: 1px solid rgba(255,255,255,0.12);
  cursor: pointer;
  transition: color 0.2s, border-color 0.2s;
  &:hover { color: #fff; border-color: rgba(255,255,255,0.3); }
`;

/* ── steps ── */
const StepsSection = styled.section`
  max-width: 1100px;
  margin: 0 auto;
  padding: 4rem 2rem;
`;

const SectionLabel = styled.div`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.accent};
  margin-bottom: 0.75rem;
  text-align: center;
`;

const SectionTitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(1.8rem, 4vw, 2.8rem);
  font-weight: 900;
  color: #fff;
  text-align: center;
  margin-bottom: 3.5rem;
  letter-spacing: -0.03em;
`;

const StepsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.5rem;
`;

const StepCard = styled(motion.div)`
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 16px;
  padding: 2rem 1.5rem;
  position: relative;
  overflow: hidden;
  &::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, rgba(0,255,170,0.5), transparent);
    opacity: 0;
    transition: opacity 0.3s;
  }
  &:hover::before { opacity: 1; }
`;

const StepNum = styled.div`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: ${({ theme }) => theme.colors.accent};
  margin-bottom: 1rem;
`;

const StepIcon = styled.div`
  font-size: 2rem;
  margin-bottom: 1rem;
`;

const StepTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.05rem;
  font-weight: 700;
  color: #fff;
  margin-bottom: 0.5rem;
`;

const StepDesc = styled.p`
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.6;
`;

/* ── features ── */
const FeaturesSection = styled.section`
  max-width: 1100px;
  margin: 0 auto;
  padding: 2rem 2rem 6rem;
`;

const FeatGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.25rem;
`;

const FeatCard = styled(motion.div)`
  background: rgba(255,255,255,0.02);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 16px;
  padding: 1.75rem;
  display: flex;
  gap: 1.25rem;
  align-items: flex-start;
  transition: border-color 0.25s;
  &:hover { border-color: rgba(0,255,170,0.2); }
`;

const FeatIcon = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: rgba(0,255,170,0.08);
  border: 1px solid rgba(0,255,170,0.15);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
  flex-shrink: 0;
`;

const FeatText = styled.div``;

const FeatTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.95rem;
  font-weight: 700;
  color: #fff;
  margin-bottom: 0.35rem;
`;

const FeatDesc = styled.p`
  font-size: 0.82rem;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.6;
`;

/* ── earnings banner ── */
const EarningsBanner = styled(motion.div)`
  max-width: 1100px;
  margin: 0 auto 6rem;
  padding: 0 2rem;
`;

const BannerInner = styled.div`
  background: linear-gradient(135deg, rgba(0,255,170,0.07) 0%, rgba(0,204,255,0.05) 100%);
  border: 1px solid rgba(0,255,170,0.2);
  border-radius: 20px;
  padding: 3rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  flex-wrap: wrap;
`;

const BannerText = styled.div``;

const BannerTitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(1.5rem, 3vw, 2.2rem);
  font-weight: 900;
  color: #fff;
  margin-bottom: 0.5rem;
  letter-spacing: -0.03em;
`;

const BannerSub = styled.p`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const BannerStats = styled.div`
  display: flex;
  gap: 2.5rem;
  flex-wrap: wrap;
`;

const Stat = styled.div`
  text-align: center;
`;

const StatNum = styled.div`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 2rem;
  font-weight: 900;
  color: ${({ theme }) => theme.colors.accent};
  letter-spacing: -0.03em;
`;

const StatLabel = styled.div`
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.textDim};
  margin-top: 0.2rem;
`;

const STEPS = [
  { num: '01', icon: '💡', title: 'Build your idea', desc: 'Use our no-code builder or bring your own model. Any AI tool, game, or experiment qualifies.' },
  { num: '02', icon: '🚀', title: 'Publish in minutes', desc: 'One-click deploy with automatic hosting, versioning, and a shareable link.' },
  { num: '03', icon: '💰', title: 'Set your price', desc: 'Free, one-time, or subscription — you decide. We handle payments and payouts.' },
  { num: '04', icon: '📈', title: 'Grow your audience', desc: 'Built-in analytics, discovery features, and a community of 4K+ active creators.' },
];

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
  show: { transition: { staggerChildren: 0.08 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

export default function CreatorStudioPage() {
  return (
    <Page>
      <Navbar />
      <Hero>
        <HeroBg />
        <DotGrid />
        <Tag initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          ✦ Product
        </Tag>
        <HeroTitle initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }}>
          Creator<br /><span className="accent">Studio</span>
        </HeroTitle>
        <HeroSub initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.5 }}>
          Build, publish, and monetize your AI tools. Everything you need to go from idea to income — in one place.
        </HeroSub>
        <CTARow initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.5 }}>
          <BtnPrimary whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(0,255,170,0.4)' }} whileTap={{ scale: 0.95 }}>
            Start Building Free
          </BtnPrimary>
          <BtnOutline whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            Watch Demo
          </BtnOutline>
        </CTARow>
      </Hero>

      <StepsSection>
        <SectionLabel>How it works</SectionLabel>
        <SectionTitle>From idea to income in 4 steps</SectionTitle>
        <StepsGrid as={motion.div} variants={containerVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
          {STEPS.map(s => (
            <StepCard key={s.num} variants={itemVariants} whileHover={{ y: -4 }}>
              <StepNum>STEP {s.num}</StepNum>
              <StepIcon>{s.icon}</StepIcon>
              <StepTitle>{s.title}</StepTitle>
              <StepDesc>{s.desc}</StepDesc>
            </StepCard>
          ))}
        </StepsGrid>
      </StepsSection>

      <FeaturesSection>
        <SectionLabel>Features</SectionLabel>
        <SectionTitle>Everything a creator needs</SectionTitle>
        <FeatGrid as={motion.div} variants={containerVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
          {FEATURES.map(f => (
            <FeatCard key={f.title} variants={itemVariants}>
              <FeatIcon>{f.icon}</FeatIcon>
              <FeatText>
                <FeatTitle>{f.title}</FeatTitle>
                <FeatDesc>{f.desc}</FeatDesc>
              </FeatText>
            </FeatCard>
          ))}
        </FeatGrid>
      </FeaturesSection>

      <EarningsBanner initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        <BannerInner>
          <BannerText>
            <BannerTitle>Creators are already earning</BannerTitle>
            <BannerSub>Join 4,200+ builders turning their AI ideas into real income.</BannerSub>
          </BannerText>
          <BannerStats>
            <Stat><StatNum>$1.8M</StatNum><StatLabel>Total earned</StatLabel></Stat>
            <Stat><StatNum>85%</StatNum><StatLabel>Revenue share</StatLabel></Stat>
            <Stat><StatNum>4.2K</StatNum><StatLabel>Active creators</StatLabel></Stat>
          </BannerStats>
        </BannerInner>
      </EarningsBanner>

      <Footer />
    </Page>
  );
}
