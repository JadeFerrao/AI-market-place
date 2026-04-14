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

/* ── highlights ── */
const HighlightsSection = styled.section`
  max-width: 1100px;
  margin: 0 auto;
  padding: 3rem 2rem;
`;

const HighlightsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
`;

const HighlightCard = styled(motion.div)`
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 14px;
  padding: 1.5rem;
  display: flex;
  gap: 1rem;
  align-items: flex-start;
`;

const HighlightIcon = styled.div`
  font-size: 1.5rem;
  flex-shrink: 0;
`;

const HighlightText = styled.div``;

const HighlightTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.9rem;
  font-weight: 700;
  color: #fff;
  margin-bottom: 0.25rem;
`;

const HighlightDesc = styled.p`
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

const HIGHLIGHTS = [
  { icon: '🔒', title: 'No data selling', desc: 'We never sell your personal data to third parties. Period.' },
  { icon: '🗑️', title: 'Delete anytime', desc: 'Request full account and data deletion at any time, no questions asked.' },
  { icon: '🔐', title: 'Encrypted at rest', desc: 'All sensitive data is AES-256 encrypted in storage and in transit.' },
  { icon: '🌍', title: 'GDPR compliant', desc: 'Full compliance with GDPR, CCPA, and other major privacy regulations.' },
];

const SECTIONS = [
  {
    title: '1. What data we collect',
    content: `<p>We collect information you provide directly, such as your name, email address, and payment details when you create an account or make a purchase.</p>
<p>We also collect usage data automatically, including:</p>
<ul>
<li>Pages visited and features used</li>
<li>Device type, browser, and operating system</li>
<li>IP address and approximate location</li>
<li>Referral source and session duration</li>
</ul>
<p>We do not collect biometric data, health information, or any sensitive personal categories.</p>`,
  },
  {
    title: '2. How we use your data',
    content: `<p>Your data is used to provide and improve the Aether platform, including:</p>
<ul>
<li>Processing transactions and sending receipts</li>
<li>Personalizing your marketplace experience</li>
<li>Sending product updates and creator earnings reports</li>
<li>Detecting and preventing fraud or abuse</li>
</ul>
<p>We will never use your data to train AI models without your explicit consent.</p>`,
  },
  {
    title: '3. Data sharing',
    content: `<p>We share data only with trusted service providers who help us operate the platform (e.g., payment processors, cloud hosting). All providers are contractually bound to protect your data.</p>
<p>We may disclose data if required by law or to protect the rights and safety of our users. We will notify you of any such disclosure where legally permitted.</p>`,
  },
  {
    title: '4. Cookies',
    content: `<p>We use essential cookies to keep you logged in and remember your preferences. We use analytics cookies (with your consent) to understand how the platform is used.</p>
<p>You can manage cookie preferences at any time through your account settings or browser controls.</p>`,
  },
  {
    title: '5. Your rights',
    content: `<p>Depending on your location, you have the right to:</p>
<ul>
<li>Access the personal data we hold about you</li>
<li>Correct inaccurate data</li>
<li>Request deletion of your data</li>
<li>Object to or restrict certain processing</li>
<li>Data portability (receive your data in a machine-readable format)</li>
</ul>
<p>To exercise any of these rights, contact us at privacy@aether.so.</p>`,
  },
  {
    title: '6. Data retention',
    content: `<p>We retain your data for as long as your account is active or as needed to provide services. After account deletion, we purge personal data within 30 days, except where retention is required by law (e.g., financial records for 7 years).</p>`,
  },
  {
    title: '7. Contact us',
    content: `<p>For any privacy-related questions or requests, reach out to our Data Protection Officer at privacy@aether.so or write to us at Aether Inc., 340 Pine Street, San Francisco, CA 94104.</p>`,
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

export default function PrivacyPage() {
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
          Privacy <span>Policy</span>
        </HeroTitle>
        <HeroSub initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.5 }}>
          We take your privacy seriously. Here is exactly how we collect, use, and protect your data.
        </HeroSub>
        <LastUpdated initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35, duration: 0.5 }}>
          Last updated: April 1, 2026
        </LastUpdated>
      </Hero>

      <HighlightsSection>
        <HighlightsGrid as={motion.div} variants={containerVariants} initial="hidden" whileInView="show" viewport={{ once: true }}>
          {HIGHLIGHTS.map(h => (
            <HighlightCard key={h.title} variants={itemVariants}>
              <HighlightIcon>{h.icon}</HighlightIcon>
              <HighlightText>
                <HighlightTitle>{h.title}</HighlightTitle>
                <HighlightDesc>{h.desc}</HighlightDesc>
              </HighlightText>
            </HighlightCard>
          ))}
        </HighlightsGrid>
      </HighlightsSection>

      <ContentSection>
        <SectionLabel>Full policy</SectionLabel>
        {SECTIONS.map(s => (
          <AccordionSection key={s.title} title={s.title} content={s.content} />
        ))}
      </ContentSection>

      <Footer />
    </Page>
  );
}
