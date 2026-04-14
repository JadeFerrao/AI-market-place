'use client';

import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

const DashboardWrapper = styled.div`
  display: flex;
  min-height: 100vh;
  background: ${({ theme }) => theme.colors.bg};
`;

const Sidebar = styled.aside`
  width: 260px;
  background: ${({ theme }) => theme.colors.bgElevated};
  border-right: 1px solid ${({ theme }) => theme.colors.borderGlass};
  display: flex;
  flex-direction: column;
  padding: 2rem 1.5rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    display: none;
  }
`;

const NavLogo = styled.div`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.5rem;
  font-weight: 800;
  margin-bottom: 3rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const SidebarNav = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  flex: 1;
`;

const NavItem = styled(motion.div)<{ $active?: boolean }>`
  padding: 0.75rem 1rem;
  border-radius: ${({ theme }) => theme.radii.md};
  color: ${({ $active, theme }) => ($active ? theme.colors.white : theme.colors.textMuted)};
  background: ${({ $active, theme }) => ($active ? theme.colors.bgGlass : 'transparent')};
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 0.75rem;

  &:hover {
    color: white;
    background: ${({ theme }) => theme.colors.bgGlass};
  }
`;

const MotionLink = motion.create(Link);

const NavItemLink = styled(MotionLink)<{ $active?: boolean }>`
  padding: 0.75rem 1rem;
  border-radius: ${({ theme }) => theme.radii.md};
  color: ${({ $active, theme }) => ($active ? theme.colors.white : theme.colors.textMuted)};
  background: ${({ $active, theme }) => ($active ? theme.colors.bgGlass : 'transparent')};
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;

  &:hover {
    color: white;
    background: ${({ theme }) => theme.colors.bgGlass};
  }
`;

const MainContent = styled.main`
  flex: 1;
  padding: 2.5rem;
  overflow-y: auto;
`;

const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 3rem;
`;

const Greeting = styled.div`
  h2 {
    font-size: 1.75rem;
    font-family: ${({ theme }) => theme.fonts.heading};
    margin-bottom: 0.25rem;
  }
  p {
    color: ${({ theme }) => theme.colors.textMuted};
    font-size: 0.9rem;
  }
`;

const UserMenu = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
`;

const Avatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.accent}, #00d4ff);
  border: 2px solid ${({ theme }) => theme.colors.borderGlass};
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
`;

const StatCard = styled.div`
  padding: 1.5rem;
  background: ${({ theme }) => theme.colors.bgGlass};
  border: 1px solid ${({ theme }) => theme.colors.borderGlass};
  border-radius: ${({ theme }) => theme.radii.lg};

  .label {
    font-size: 0.8rem;
    color: ${({ theme }) => theme.colors.textMuted};
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 0.5rem;
  }
  .value {
    font-size: 1.5rem;
    font-weight: 700;
    font-family: ${({ theme }) => theme.fonts.heading};
  }
`;

const SectionTitle = styled.h3`
  font-size: 1.25rem;
  font-family: ${({ theme }) => theme.fonts.heading};
  margin-bottom: 1.5rem;
`;

const ToolList = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
`;

const ToolCard = styled.div`
  background: ${({ theme }) => theme.colors.bgElevated};
  border: 1px solid ${({ theme }) => theme.colors.borderGlass};
  border-radius: ${({ theme }) => theme.radii.md};
  padding: 1.25rem;
  display: flex;
  align-items: center;
  gap: 1rem;

  .icon {
    width: 50px;
    height: 50px;
    background: ${({ theme }) => theme.colors.bgGlass};
    border-radius: ${({ theme }) => theme.radii.md};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
  }

  .info {
    flex: 1;
    h4 { font-size: 1rem; margin-bottom: 0.2rem; }
    p { font-size: 0.8rem; color: ${({ theme }) => theme.colors.textMuted}; }
  }

  .status {
    font-size: 0.75rem;
    padding: 0.25rem 0.6rem;
    border-radius: ${({ theme }) => theme.radii.full};
    background: ${({ theme }) => theme.colors.accentDim};
    color: ${({ theme }) => theme.colors.accent};
    font-weight: 600;
  }
`;

export default function DashboardPage() {
  const [view, setView] = useState<'buyer' | 'seller'>('buyer');

  return (
    <DashboardWrapper>
      <Sidebar>
        <NavLogo>
          Aether <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#00ffaa' }} />
        </NavLogo>
        <SidebarNav>
          <NavItem $active={true}>Overview</NavItem>
          <NavItem>My Assets</NavItem>
          <NavItem>Creator Studio</NavItem>
          <NavItem>Settings</NavItem>
          <NavItem>Help Center</NavItem>
        </SidebarNav>
        <SidebarNav style={{ flex: 0, marginTop: '2rem' }}>
          <NavItemLink href="/">Logout</NavItemLink>
        </SidebarNav>
      </Sidebar>

      <MainContent>
        <Header>
          <Greeting>
            <h2>Hello, Creator</h2>
            <p>Welcome to your personal AI hub.</p>
          </Greeting>
          <UserMenu>
             <div style={{ display: 'flex', background: '#0a0a0a', padding: '4px', borderRadius: '40px', border: '1px solid rgba(255,255,255,0.1)' }}>
                <button
                  onClick={() => setView('buyer')}
                  style={{
                    padding: '8px 20px',
                    borderRadius: '30px',
                    background: view === 'buyer' ? '#00ffaa' : 'transparent',
                    color: view === 'buyer' ? '#050505' : '#888',
                    fontSize: '0.8rem',
                    fontWeight: 600
                  }}
                >
                  Buyer
                </button>
                <button
                  onClick={() => setView('seller')}
                  style={{
                    padding: '8px 20px',
                    borderRadius: '30px',
                    background: view === 'seller' ? '#00ffaa' : 'transparent',
                    color: view === 'seller' ? '#050505' : '#888',
                    fontSize: '0.8rem',
                    fontWeight: 600
                  }}
                >
                  Seller
                </button>
             </div>
             <Avatar />
          </UserMenu>
        </Header>

        {view === 'buyer' ? (
          <>
            <StatsGrid>
              <StatCard>
                <div className="label">Total Spent</div>
                <div className="value">$428.50</div>
              </StatCard>
              <StatCard>
                <div className="label">Owned Assets</div>
                <div className="value">14 Tools</div>
              </StatCard>
              <StatCard>
                <div className="label">Active Credits</div>
                <div className="value">2,450</div>
              </StatCard>
            </StatsGrid>

            <SectionTitle>My AI Collection</SectionTitle>
            <ToolList>
              {[1, 2, 3, 4].map((i) => (
                <ToolCard key={i}>
                  <div className="icon">◈</div>
                  <div className="info">
                    <h4>VisionBot v{i}.0</h4>
                    <p>Purchased 3 days ago</p>
                  </div>
                  <div className="status">Active</div>
                </ToolCard>
              ))}
            </ToolList>
          </>
        ) : (
          <>
            <StatsGrid>
              <StatCard>
                <div className="label">Total Revenue</div>
                <div className="value">$2,140.00</div>
              </StatCard>
              <StatCard>
                <div className="label">Active Listings</div>
                <div className="value">3 Tools</div>
              </StatCard>
              <StatCard>
                <div className="label">Total Sales</div>
                <div className="value">124</div>
              </StatCard>
            </StatsGrid>

            <SectionTitle>My Published Tools</SectionTitle>
            <ToolList>
              <ToolCard>
                <div className="icon">✦</div>
                <div className="info">
                  <h4>NeuroCanvas Pro</h4>
                  <p>84 sales this month</p>
                </div>
                <div className="status">Trending</div>
              </ToolCard>
              <ToolCard>
                <div className="icon">⚡</div>
                <div className="info">
                  <h4>LogicFlow Engine</h4>
                  <p>42 sales this month</p>
                </div>
                <div className="status">Live</div>
              </ToolCard>
            </ToolList>
          </>
        )}
      </MainContent>
    </DashboardWrapper>
  );
}
