'use client';

import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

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
  background: radial-gradient(ellipse 70% 50% at 50% 0%, rgba(0,255,170,0.06) 0%, transparent 70%);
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
  font-size: clamp(2.8rem, 7vw, 5rem);
  font-weight: 900;
  letter-spacing: -0.04em;
  color: #fff;
  line-height: 1.05;
  margin-bottom: 1.25rem;
  span { color: ${({ theme }) => theme.colors.accent}; }
`;

const HeroSub = styled(motion.p)`
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.textMuted};
  max-width: 480px;
  margin: 0 auto;
  line-height: 1.75;
`;

const LastUpdated = styled(motion.p)`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.textDim};
  margin-top: 1rem;
`;

/* ── summary cards ── */
const SummarySection = styled.section`
  max-width: 1100px;
  margin: 0 auto;
  padding: 3rem 2rem;
`;

const SummaryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
`;

const SummaryCard = styled(motion.div)`
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 14px;
  padding: 1.5rem;
  display: flex;
  gap: 1rem;
  align-items: flex-start;
`;

const SummaryIcon = styled.div`
  font-size: 1.5rem;
  flex-shrink: 0;
`;

const SummaryText = styled.div``;

const SummaryTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.9rem;
  font-weight: 700;
  color: #fff;
  margin-bottom: 0.25rem;
`;

const SummaryDesc = styled.p`
  font-size: 0.78rem;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.55;
`;

/* ── accordion ── */
const ContentSection = styled.section`
  max-width: 780px;
  margin: 0 auto;
  padding: 2rem 2rem 6rem;
`;

const SectionLabel = styled.div`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.accent};
  margin-bottom: 2rem;
`;

const AccordionItem = styled.div`
  border-bottom: 1px solid rgba(255,255,255,0.07);
`;

const AccordionHeader = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.25rem 0;
  background: transparent;
  cursor: pointer;
  text-align: left;
  gap: 1rem;
`;

const AccordionTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1rem;
  font-weight: 700;
  color: #fff;
`;

const AccordionChevron = styled(motion.span)`
  color: ${({ theme }) => theme.colors.accent};
  font-size: 1.1rem;
  flex-shrink: 0;
`;

const AccordionBody = styled(motion.div)`
  overflow: hidden;
`;

const AccordionContent = styled.div`
  padding-bottom: 1.5rem;
  font-size: 0.88rem;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.8;
  p { margin-bottom: 0.75rem; }
  p:last-child { margin-bottom: 0; }
  ul { padding-left: 1.25rem; list-style: disc; }
  li { margin-bottom: 0.4rem; }
`;

const SUMMARY = [
  { icon: '✅', title: 'Free to use', desc: 'Creating an account and browsing the marketplace is always free.' },
  { icon: '💰', title: '85% to creators', desc: 'Creators keep 85% of all revenue. Aether takes a 15% platform fee.' },
  { icon: '🚫', title: 'No harmful content', desc: 'Tools that cause harm, spread misinformation, or violate rights are prohibited.' },
  { icon: '⚖️', title: 'Dispute resolution', desc: 'We offer mediation for creator-buyer disputes before any account action.' },
];

const SECTIONS = [
  {
    title: '1. Acceptance of terms',
    content: `<p>By accessing or using the Aether platform, you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree, please do not use the platform.</p>
<p>We may update these terms from time to time. Continued use of the platform after changes constitutes acceptance of the new terms. We will notify you of material changes via email or in-app notification.</p>`,
  },
  {
    title: '2. Eligibility',
    content: `<p>You must be at least 13 years old to use Aether. If you are under 18, you must have parental or guardian consent. By using the platform, you represent that you meet these requirements.</p>
<p>Aether is not available in jurisdictions where it is prohibited by law. You are responsible for compliance with local laws.</p>`,
  },
  {
    title: '3. Creator accounts',
    content: `<p>To publish tools on the marketplace, you must create a Creator account and agree to the Creator Agreement. As a creator, you:</p>
<ul>
<li>Retain full ownership of your intellectual property</li>
<li>Grant Aether a non-exclusive license to host and distribute your tools</li>
<li>Are responsible for the accuracy of your tool descriptions</li>
<li>Must not publish tools that violate third-party rights or our content policy</li>
</ul>
<p>Aether reserves the right to remove tools that violate these terms without prior notice.</p>`,
  },
  {
    title: '4. Payments and fees',
    content: `<p>Aether processes payments via Stripe. Creators receive 85% of gross revenue from tool sales. The 15% platform fee covers hosting, payment processing, discovery, and support.</p>
<p>Payouts are processed weekly to verified bank accounts or PayPal. Minimum payout threshold is $10. Aether is not responsible for delays caused by payment processors or banking institutions.</p>
<p>All prices are in USD unless otherwise stated. Buyers are responsible for any applicable taxes in their jurisdiction.</p>`,
  },
  {
    title: '5. Prohibited content',
    content: `<p>The following types of tools and content are strictly prohibited on Aether:</p>
<ul>
<li>Tools designed to generate misinformation, deepfakes, or deceptive content</li>
<li>Content that is sexually explicit, violent, or harmful to minors</li>
<li>Tools that facilitate illegal activities</li>
<li>Malware, spyware, or tools designed to compromise security</li>
<li>Content that infringes on intellectual property rights</li>
</ul>
<p>Violations may result in immediate account termination and legal action where applicable.</p>`,
  },
  {
    title: '6. Refunds and disputes',
    content: `<p>Buyers may request a refund within 48 hours of purchase if the tool does not function as described. Refund requests are reviewed within 3 business days.</p>
<p>For disputes between creators and buyers, Aether offers mediation. We will attempt to resolve disputes fairly before taking any account action. Aether's decision in mediated disputes is final.</p>`,
  },
  {
    title: '7. Limitation of liability',
    content: `<p>Aether is provided "as is" without warranties of any kind. We are not liable for any indirect, incidental, or consequential damages arising from your use of the platform.</p>
<p>Our total liability to you for any claim arising from these terms shall not exceed the amount you paid to Aether in the 12 months preceding the claim.</p>`,
  },
  {
    title: '8. Termination',
    content: `<p>You may delete your account at any time from your account settings. Aether may suspend or terminate accounts that violate these terms, with or without notice depending on severity.</p>
<p>Upon termination, your right to use the platform ceases immediately. Creator earnings accrued before termination will be paid out on the next scheduled payout date, subject to any outstanding disputes.</p>`,
  },
  {
    title: '9. Contact',
    content: `<p>For questions about these terms, contact our legal team at legal@aether.so or write to Aether Inc., 340 Pine Street, San Francisco, CA 94104.</p>`,
  },
];

function AccordionSection({ title, content }: { title: string; content: string }) {
  const [open, setOpen] = useState(false);
  return (
    <AccordionItem>
      <AccordionHeader onClick={() => setOpen(o => !o)} aria-expanded={open}>
        <AccordionTitle>{title}</AccordionTitle>
        <AccordionChevron animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.2 }}>+</AccordionChevron>
      </AccordionHeader>
      <AnimatePresence initial={false}>
        {open && (
          <AccordionBody
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <AccordionContent dangerouslySetInnerHTML={{ __html: content }} />
          </AccordionBody>
        )}
      </AnimatePresence>
    </AccordionItem>
  );
}

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function TermsPage() {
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
          Terms of <span>Service</span>
        </HeroTitle>
        <HeroSub initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.5 }}>
          The rules that govern your use of the Aether platform. Plain language, no surprises.
        </HeroSub>
        <LastUpdated initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35, duration: 0.5 }}>
          Last updated: April 1, 2026
        </LastUpdated>
      </Hero>

      <SummarySection>
        <SummaryGrid as={motion.div} variants={containerVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
          {SUMMARY.map(s => (
            <SummaryCard key={s.title} variants={itemVariants}>
              <SummaryIcon>{s.icon}</SummaryIcon>
              <SummaryText>
                <SummaryTitle>{s.title}</SummaryTitle>
                <SummaryDesc>{s.desc}</SummaryDesc>
              </SummaryText>
            </SummaryCard>
          ))}
        </SummaryGrid>
      </SummarySection>

      <ContentSection>
        <SectionLabel>Full terms</SectionLabel>
        {SECTIONS.map(s => (
          <AccordionSection key={s.title} title={s.title} content={s.content} />
        ))}
      </ContentSection>

      <Footer />
    </Page>
  );
}
