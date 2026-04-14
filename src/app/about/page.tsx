'use client';

import styled from 'styled-components';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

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
  background: radial-gradient(ellipse 70% 50% at 50% 0%, rgba(0,255,170,0.07) 0%, transparent 70%);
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
  span { color: ${({ theme }) => theme.colors.accent}; }
`;

const HeroSub = styled(motion.p)`
  font-size: 1.05rem;
  color: ${({ theme }) => theme.colors.textMuted};
  max-width: 560px;
  margin: 0 auto;
  line-height: 1.75;
`;

const MissionSection = styled.section`
  max-width: 800px;
  margin: 0 auto;
  padding: 5rem 2rem;
  text-align: center;
`;

const MissionQuote = styled(motion.p)`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(1.4rem, 3vw, 2rem);
  font-weight: 800;
  color: #fff;
  line-height: 1.4;
  letter-spacing: -0.02em;
  margin-bottom: 1.5rem;
  span { color: ${({ theme }) => theme.colors.accent}; }
`;

const MissionBody = styled(motion.p)`
  font-size: 0.95rem;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.8;
  max-width: 600px;
  margin: 0 auto;
`;

const ValuesSection = styled.section`
  max-width: 1100px;
  margin: 0 auto;
  padding: 2rem 2rem 8rem;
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
  margin-bottom: 3rem;
  letter-spacing: -0.03em;
`;

const ValuesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.25rem;
`;

const ValueCard = styled(motion.div)`
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 16px;
  padding: 2rem 1.5rem;
  transition: border-color 0.25s;
  &:hover { border-color: rgba(0,255,170,0.2); }
`;

const ValueIcon = styled.div`
  font-size: 2rem;
  margin-bottom: 1rem;
`;

const ValueTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1rem;
  font-weight: 700;
  color: #fff;
  margin-bottom: 0.5rem;
`;

const ValueDesc = styled.p`
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.65;
`;

const VALUES = [
  { icon: '🔓', title: 'Open by default', desc: 'AI tools should be accessible to everyone, not locked behind enterprise paywalls.' },
  { icon: '🤝', title: 'Creator-first', desc: 'Every product decision starts with: does this help creators earn more?' },
  { icon: '🔬', title: 'Experiment freely', desc: 'The best ideas come from play. We celebrate weird, niche, and experimental AI.' },
  { icon: '🌱', title: 'Sustainable growth', desc: 'We grow with our community, not at their expense.' },
];

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

export default function AboutPage() {
  return (
    <Page>
      <Navbar />
      <Hero>
        <HeroBg />
        <DotGrid />
        <Tag initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          ✦ Company
        </Tag>
        <HeroTitle initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }}>
          We are building the<br /><span>open AI market</span>
        </HeroTitle>
        <HeroSub initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.5 }}>
          Aether is a small team with a big belief: intelligence should be owned by the people who build it.
        </HeroSub>
      </Hero>

      <MissionSection>
        <MissionQuote
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          The next wave of AI will not come from labs — it will come from <span>creators</span>.
        </MissionQuote>
        <MissionBody
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.5 }}
        >
          We started Aether because brilliant AI experiments kept dying in GitHub repos with zero stars.
          The tools to build were there. The audience was there. What was missing was the marketplace.
        </MissionBody>
      </MissionSection>

      <ValuesSection>
        <SectionLabel>What we believe</SectionLabel>
        <SectionTitle>Our values</SectionTitle>
        <ValuesGrid as={motion.div} variants={containerVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
          {VALUES.map(v => (
            <ValueCard key={v.title} variants={itemVariants} whileHover={{ y: -4 }}>
              <ValueIcon>{v.icon}</ValueIcon>
              <ValueTitle>{v.title}</ValueTitle>
              <ValueDesc>{v.desc}</ValueDesc>
            </ValueCard>
          ))}
        </ValuesGrid>
      </ValuesSection>

      <Footer />
    </Page>
  );
}
