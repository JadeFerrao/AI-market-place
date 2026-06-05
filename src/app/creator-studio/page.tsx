'use client';

import React, { useState, useRef, useEffect } from 'react';
import styled, { keyframes, css } from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

const shimmer = keyframes`
  0% { background-position: -250% center; }
  100% { background-position: 250% center; }
`;

const pulse = keyframes`
  0%, 100% { opacity: 0.6; }
  50% { opacity: 1; filter: drop-shadow(0 0 6px rgba(0, 255, 170, 0.8)); }
`;

const flowAnim = keyframes`
  to {
    stroke-dashoffset: -20;
  }
`;

/* ── LAYOUT & PAGE WRAPPERS ── */
const Container = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100vw;
  background: #050505;
  color: #f0f0f0;
  font-family: var(--font-inter), sans-serif;
  overflow: hidden;
`;

const WorkspaceHeader = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
  padding: 0 1.5rem;
  background: rgba(10, 10, 10, 0.85);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  z-index: 100;
  flex-shrink: 0;
`;

const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 1.25rem;
`;

const LogoLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-syne), sans-serif;
  font-weight: 800;
  font-size: 1.15rem;
  color: #fff;
  letter-spacing: -0.02em;
  
  img {
    border-radius: 6px;
  }
`;

const Separator = styled.div`
  height: 20px;
  width: 1px;
  background: rgba(255, 255, 255, 0.15);
`;

const ProjectInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const ProjectNameInput = styled.input`
  background: transparent;
  border: 1px solid transparent;
  color: #fff;
  font-family: var(--font-syne), sans-serif;
  font-weight: 700;
  font-size: 0.95rem;
  padding: 0.25rem 0.5rem;
  border-radius: 6px;
  width: 160px;
  transition: all 0.2s;

  &:hover {
    background: rgba(255, 255, 255, 0.04);
    border-color: rgba(255, 255, 255, 0.1);
  }

  &:focus {
    outline: none;
    background: rgba(0, 0, 0, 0.5);
    border-color: #00ffaa;
    box-shadow: 0 0 10px rgba(0, 255, 170, 0.2);
  }
`;

const StatusBadge = styled.span`
  background: rgba(0, 255, 170, 0.08);
  border: 1px solid rgba(0, 255, 170, 0.2);
  color: #00ffaa;
  font-size: 0.65rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 0.15rem 0.45rem;
  border-radius: 99px;
`;

const HeaderRight = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const DeployButton = styled(motion.button)`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: #00ffaa;
  color: #050505;
  font-family: var(--font-syne), sans-serif;
  font-weight: 700;
  font-size: 0.85rem;
  padding: 0.55rem 1.25rem;
  border-radius: 99px;
  cursor: pointer;
  box-shadow: 0 0 20px rgba(0, 255, 170, 0.2);

  &:hover {
    box-shadow: 0 0 30px rgba(0, 255, 170, 0.4);
  }
`;

const ActionButton = styled.button<{ $secondary?: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.4rem;
  background: ${({ $secondary }) => $secondary ? 'transparent' : 'rgba(255, 255, 255, 0.05)'};
  border: 1px solid rgba(255, 255, 255, ${({ $secondary }) => $secondary ? '0.1' : '0.08'}) ;
  color: ${({ $secondary }) => $secondary ? '#aaa' : '#fff'};
  font-size: 0.82rem;
  font-weight: 600;
  padding: 0.5rem 1rem;
  border-radius: 99px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: rgba(255, 255, 255, 0.08);
    color: #fff;
    border-color: rgba(255, 255, 255, 0.2);
  }
`;

/* ── WORKSPACE BODY ── */
const WorkspaceBody = styled.div`
  display: flex;
  flex: 1;
  width: 100vw;
  overflow: hidden;
  position: relative;
`;

/* ── SIDEBARS ── */
const Sidebar = styled.aside`
  width: 280px;
  background: rgba(10, 10, 10, 0.95);
  border-right: 1px solid rgba(255, 255, 255, 0.06);
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  z-index: 10;
`;

const SidebarTitle = styled.h3`
  font-family: var(--font-syne), sans-serif;
  font-size: 0.85rem;
  font-weight: 700;
  color: #fff;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 1.25rem 1.25rem 0.5rem;
  margin-bottom: 0.5rem;
`;

const SidebarScroll = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 0 0.75rem 1.5rem;

  &::-webkit-scrollbar {
    width: 4px;
  }
`;

const CategoryLabel = styled.div`
  font-size: 0.7rem;
  font-weight: 600;
  color: #555;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin: 1.25rem 0.5rem 0.5rem;
`;

const LibraryCard = styled.div`
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 10px;
  padding: 0.75rem;
  margin-bottom: 0.5rem;
  cursor: grab;
  transition: all 0.2s;
  display: flex;
  gap: 0.75rem;
  align-items: center;

  &:hover {
    background: rgba(255, 255, 255, 0.05);
    border-color: rgba(0, 255, 170, 0.3);
    transform: translateY(-1px);
  }

  &:active {
    cursor: grabbing;
  }
`;

const LibraryIcon = styled.div<{ $cat: string }>`
  width: 34px;
  height: 34px;
  border-radius: 6px;
  background: ${({ $cat }) => 
    $cat === 'input' ? 'rgba(0, 204, 255, 0.08)' :
    $cat === 'model' ? 'rgba(112, 0, 255, 0.08)' :
    $cat === 'logic' ? 'rgba(255, 150, 0, 0.08)' :
    'rgba(0, 255, 170, 0.08)'
  };
  border: 1px solid ${({ $cat }) => 
    $cat === 'input' ? 'rgba(0, 204, 255, 0.2)' :
    $cat === 'model' ? 'rgba(112, 0, 255, 0.2)' :
    $cat === 'logic' ? 'rgba(255, 150, 0, 0.2)' :
    'rgba(0, 255, 170, 0.2)'
  };
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.05rem;
  flex-shrink: 0;
`;

const LibraryInfo = styled.div`
  flex: 1;
  min-width: 0;
`;

const LibraryName = styled.h4`
  font-size: 0.8rem;
  font-weight: 600;
  color: #fff;
  margin-bottom: 0.1rem;
`;

const LibraryDesc = styled.p`
  font-size: 0.68rem;
  color: #888;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const AddBtn = styled.button`
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 4px;
  width: 22px;
  height: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #aaa;
  font-size: 0.85rem;
  transition: all 0.2s;

  &:hover {
    background: #00ffaa;
    color: #050505;
    border-color: #00ffaa;
  }
`;

/* ── CANVAS AREA ── */
const CanvasWrapper = styled.div`
  flex: 1;
  background-color: #080808;
  background-image: radial-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px);
  background-size: 24px 24px;
  position: relative;
  overflow: hidden;
  user-select: none;
  /* Ensure children absolutely positioned nodes are clipped to this boundary */
  isolation: isolate;
`;

const CanvasInstructions = styled.div`
  position: absolute;
  top: 1.25rem;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(10, 10, 10, 0.9);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 99px;
  padding: 0.5rem 1.5rem;
  font-size: 0.78rem;
  color: #aaa;
  pointer-events: none;
  z-index: 5;
  white-space: nowrap;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);

  span {
    font-weight: 700;
  }
`;

const ConnectionSVG = styled.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
`;

const ConnectionGroup = styled.g`
  cursor: pointer;
  pointer-events: auto;

  .flow-wire {
    animation: ${flowAnim} 0.9s linear infinite;
    transition: stroke 0.2s, filter 0.2s;
  }

  &:hover {
    .flow-wire {
      stroke: #ff4d4d !important;
      filter: drop-shadow(0 0 6px rgba(255, 77, 77, 0.8));
    }
    .flow-particle {
      fill: #ff4d4d;
    }
  }
`;

/* ── INTERACTIVE CANVAS NODE ── */
const NodeCard = styled(motion.div)<{ $selected: boolean; $cat: string }>`
  position: absolute;
  width: 210px;
  height: 100px;
  background: rgba(10, 10, 10, 0.92);
  border: 1px solid ${({ $selected }) => $selected ? '#00ffaa' : 'rgba(255, 255, 255, 0.08)'};
  border-left: 4px solid ${({ $cat }) => 
    $cat === 'input' ? '#00ccff' :
    $cat === 'model' ? '#7000ff' :
    $cat === 'logic' ? '#ff9600' :
    '#00ffaa'
  };
  box-shadow: ${({ $selected }) => $selected ? '0 0 25px rgba(0, 255, 170, 0.15)' : '0 10px 30px rgba(0,0,0,0.5)'};
  border-radius: 12px;
  padding: 0.85rem;
  cursor: grab;
  z-index: ${({ $selected }) => $selected ? 5 : 2};
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: border-color 0.2s, box-shadow 0.2s;

  &:active {
    cursor: grabbing;
  }
`;

const NodeHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const NodeTitleArea = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-syne), sans-serif;
  font-weight: 700;
  font-size: 0.82rem;
  color: #fff;

  .icon {
    font-size: 1rem;
  }
`;

const DeleteNodeBtn = styled.button`
  opacity: 0.3;
  color: #ff4d4d;
  font-size: 0.75rem;
  transition: opacity 0.2s;
  padding: 0.2rem;
  border-radius: 4px;

  &:hover {
    opacity: 1;
    background: rgba(255, 77, 77, 0.1);
  }
`;

const NodeBody = styled.div`
  font-size: 0.7rem;
  color: #888;
  line-height: 1.4;
  word-break: break-word;
  font-family: var(--font-inter), sans-serif;
  margin-top: 0.2rem;
`;

/* ── PORT HANDLES (EDGES) ── */
const InputPortHandle = styled.div<{ $connected: boolean }>`
  position: absolute;
  left: -8px;
  top: calc(50% - 8px);
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: ${({ $connected }) => $connected ? '#00ccff' : '#101010'};
  border: 2.5px solid ${({ $connected }) => $connected ? '#00ccff' : '#555'};
  z-index: 10;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: #00ccff;
    border-color: #00ccff;
    box-shadow: 0 0 10px rgba(0, 204, 255, 0.6);
    transform: scale(1.25);
  }
`;

const OutputPortHandle = styled.div<{ $connected: boolean; $connecting: boolean }>`
  position: absolute;
  right: -8px;
  top: calc(50% - 8px);
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: ${({ $connected }) => $connected ? '#00ffaa' : '#101010'};
  border: 2.5px solid ${({ $connected }) => $connected ? '#00ffaa' : '#555'};
  z-index: 10;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: #00ffaa;
    border-color: #00ffaa;
    box-shadow: 0 0 10px rgba(0, 255, 170, 0.6);
    transform: scale(1.25);
  }

  ${({ $connecting }) => $connecting && css`
    animation: ${pulse} 1s infinite alternate;
    background: #00ffaa;
    border-color: #00ffaa;
  `}
`;

/* ── PREVIEW PANEL (RIGHT) ── */
const PreviewPanel = styled.aside`
  width: 380px;
  background: rgba(10, 10, 10, 0.95);
  border-left: 1px solid rgba(255, 255, 255, 0.06);
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  z-index: 10;
`;

const TabContainer = styled.div`
  display: flex;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  background: rgba(0, 0, 0, 0.3);
`;

const Tab = styled.button<{ $active: boolean }>`
  flex: 1;
  text-align: center;
  padding: 1rem 0;
  font-family: var(--font-syne), sans-serif;
  font-size: 0.8rem;
  font-weight: 700;
  color: ${({ $active }) => $active ? '#00ffaa' : '#888'};
  border-bottom: 2px solid ${({ $active }) => $active ? '#00ffaa' : 'transparent'};
  transition: all 0.2s;

  &:hover {
    color: #fff;
  }
`;

const TabContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

/* ── LIVE PREVIEW CONTENT ── */
const SimulatorWrapper = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 1rem;
  overflow: hidden;
`;

const SimulatorHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.75rem;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  padding: 0.5rem 0.75rem;
`;

const SimTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.75rem;
  font-weight: 600;
  color: #fff;

  &::before {
    content: '';
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #00ffaa;
  }
`;

const ChatArea = styled.div`
  flex: 1;
  background: rgba(0,0,0,0.2);
  border: 1px solid rgba(255, 255, 255, 0.04);
  border-radius: 12px;
  padding: 0.75rem;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 0.75rem;

  &::-webkit-scrollbar {
    width: 4px;
  }
`;

const Message = styled.div<{ $isUser: boolean }>`
  align-self: ${({ $isUser }) => $isUser ? 'flex-end' : 'flex-start'};
  max-width: 85%;
  background: ${({ $isUser }) => $isUser ? 'rgba(0, 255, 170, 0.08)' : 'rgba(255,255,255,0.03)'};
  border: 1px solid ${({ $isUser }) => $isUser ? 'rgba(0, 255, 170, 0.15)' : 'rgba(255,255,255,0.06)'};
  padding: 0.6rem 0.85rem;
  border-radius: 10px;
  font-size: 0.8rem;
  line-height: 1.4;
  color: #fff;

  .author {
    font-size: 0.6rem;
    font-weight: 700;
    color: ${({ $isUser }) => $isUser ? '#00ffaa' : '#00ccff'};
    margin-bottom: 0.2rem;
  }
`;

const InputRow = styled.form`
  display: flex;
  gap: 0.5rem;
`;

const SimInput = styled.input`
  flex: 1;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 8px;
  padding: 0.6rem 0.75rem;
  font-size: 0.8rem;
  color: #fff;
  outline: none;
  transition: all 0.2s;

  &:focus {
    border-color: #00ffaa;
  }
`;

const SendBtn = styled.button`
  background: #00ffaa;
  color: #050505;
  font-weight: 700;
  font-size: 0.8rem;
  padding: 0.6rem 1rem;
  border-radius: 8px;
  transition: all 0.2s;

  &:hover {
    box-shadow: 0 0 10px rgba(0, 255, 170, 0.3);
  }
`;

const ImagePreview = styled.div`
  width: 100%;
  height: 140px;
  border-radius: 8px;
  background: linear-gradient(135deg, #111, #222);
  border: 1px dashed rgba(255,255,255,0.1);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #888;
  font-size: 0.75rem;
  gap: 0.5rem;
  margin-top: 0.25rem;
  overflow: hidden;
  position: relative;
`;

const SimulatedGameScreen = styled.div`
  flex: 1;
  background: #08080c;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  margin-bottom: 0.75rem;
`;

const GameHeader = styled.div`
  background: rgba(255,255,255,0.02);
  padding: 0.4rem 0.75rem;
  border-bottom: 1px solid rgba(255,255,255,0.06);
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.68rem;
  color: #aaa;
`;

const GameScore = styled.div`
  color: #00ffaa;
  font-weight: 700;
`;

const GameContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  text-align: center;
  position: relative;
`;

const GameTarget = styled(motion.button)`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, #00ffaa, #008855);
  box-shadow: 0 0 20px rgba(0, 255, 170, 0.4);
  cursor: pointer;
  outline: none;
`;

const GameInstructions = styled.p`
  font-size: 0.7rem;
  color: #666;
  margin-top: 1.5rem;
  max-width: 200px;
`;

/* ── CONFIG PROPERTIES CONTENT ── */
const PropertiesWrapper = styled.div`
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  overflow-y: auto;
  height: 100%;
`;

const PropHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  border-bottom: 1px solid rgba(255,255,255,0.06);
  padding-bottom: 0.75rem;
  margin-bottom: 0.25rem;
`;

const PropIcon = styled.div`
  font-size: 1.3rem;
`;

const PropTitle = styled.div`
  h4 {
    font-size: 0.85rem;
    font-weight: 700;
    color: #fff;
    margin-bottom: 0.1rem;
  }
  span {
    font-size: 0.65rem;
    color: #00ffaa;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
`;

const PropGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`;

const PropLabel = styled.label`
  font-size: 0.7rem;
  font-weight: 600;
  color: #aaa;
  text-transform: uppercase;
  letter-spacing: 0.02em;
`;

const PropInput = styled.input`
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 6px;
  padding: 0.5rem 0.75rem;
  font-size: 0.8rem;
  color: #fff;
  outline: none;

  &:focus {
    border-color: #00ffaa;
  }
`;

const PropTextarea = styled.textarea`
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 6px;
  padding: 0.5rem 0.75rem;
  font-size: 0.8rem;
  color: #fff;
  outline: none;
  resize: vertical;
  min-height: 100px;
  font-family: inherit;

  &:focus {
    border-color: #00ffaa;
  }
`;

const PropSelect = styled.select`
  background: rgba(10, 10, 10, 0.95);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 6px;
  padding: 0.5rem 0.75rem;
  font-size: 0.8rem;
  color: #fff;
  outline: none;

  &:focus {
    border-color: #00ffaa;
  }
`;

const SliderRow = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  font-size: 0.8rem;
  color: #fff;
`;

const PropSlider = styled.input`
  flex: 1;
  accent-color: #00ffaa;
`;

const EmptyPropState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 60%;
  color: #555;
  text-align: center;
  padding: 2rem;
  font-size: 0.8rem;
  gap: 0.5rem;
`;

/* ── STATUS BAR (FOOTER) ── */
const StatusBar = styled.footer`
  height: 28px;
  background: #080808;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1rem;
  font-size: 0.65rem;
  color: #666;
  z-index: 10;
  flex-shrink: 0;
`;

const StatusLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const StatusItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.3rem;
  
  &.ok {
    color: #00ffaa;
  }
`;

/* ── DEPLOY MODAL ── */
const ModalOverlay = styled(motion.div)`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.85);
  backdrop-filter: blur(8px);
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
`;

const ModalCard = styled(motion.div)`
  background: #0a0a0a;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 20px;
  width: 100%;
  max-width: 480px;
  padding: 2.25rem;
  position: relative;
  overflow: hidden;
  box-shadow: 0 10px 40px rgba(0,0,0,0.8);
`;

const GlowingOrbs = styled.div`
  position: absolute;
  top: -50px; left: -50px;
  width: 150px; height: 150px;
  border-radius: 50%;
  background: rgba(0, 255, 170, 0.1);
  filter: blur(40px);
  pointer-events: none;
`;

const ModalTitle = styled.h2`
  font-family: var(--font-syne), sans-serif;
  font-size: 1.5rem;
  font-weight: 900;
  color: #fff;
  margin-bottom: 0.5rem;
  letter-spacing: -0.02em;
  text-align: center;
`;

const ModalSub = styled.p`
  font-size: 0.85rem;
  color: #888;
  text-align: center;
  margin-bottom: 2rem;
`;

const DeploySteps = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
`;

const DeployStepRow = styled.div<{ $active: boolean; $done: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: ${({ $done, $active }) => $done ? '#fff' : $active ? '#00ffaa' : '#555'};
  font-size: 0.85rem;
  transition: color 0.3s;
`;

const StepCircle = styled.div<{ $active: boolean; $done: boolean }>`
  width: 22px;
  height: 22px;
  border-radius: 50%;
  border: 1.5px solid ${({ $done, $active }) => $done ? '#00ffaa' : $active ? '#00ffaa' : '#333'};
  background: ${({ $done, $active }) => $done ? '#00ffaa' : $active ? 'rgba(0, 255, 170, 0.1)' : 'transparent'};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.6rem;
  color: ${({ $done }) => $done ? '#000' : '#fff'};
  transition: all 0.3s;
`;

const LoadingSpinner = styled.div`
  width: 10px;
  height: 10px;
  border: 1.5px solid #00ffaa;
  border-top-color: transparent;
  border-radius: 50%;
  animation: rotate 0.8s linear infinite;

  @keyframes rotate {
    to { transform: rotate(360deg); }
  }
`;

const SuccessPanel = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`;

const SuccessIcon = styled(motion.div)`
  font-size: 3.5rem;
  margin-bottom: 1rem;
`;

const ShareBox = styled.div`
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 10px;
  padding: 0.6rem 0.85rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  margin-bottom: 1.5rem;
  font-size: 0.8rem;
`;

const ShareLink = styled.span`
  color: #00ffaa;
  font-family: monospace;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const CopyButton = styled.button`
  background: rgba(0, 255, 170, 0.1);
  border: 1px solid rgba(0, 255, 170, 0.2);
  color: #00ffaa;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.3rem 0.75rem;
  border-radius: 6px;
  transition: all 0.2s;

  &:hover {
    background: #00ffaa;
    color: #000;
  }
`;

/* ── PREDEFINED TOOLBOX DATA ── */
const TOOLBOX_ITEMS = [
  { id: 't-input', type: 'input', title: 'User Message', icon: '📥', category: 'input', desc: 'Captures direct user input/text.' },
  { id: 't-voice', type: 'voice', title: 'Voice Input', icon: '🎙️', category: 'input', desc: 'Audio recording transcription.' },
  { id: 't-gemini', type: 'model', title: 'Gemini 1.5 Pro', icon: '🧠', category: 'model', desc: 'Advanced multimodal intelligence.' },
  { id: 't-imagen', type: 'model-img', title: 'Imagen 3', icon: '🎨', category: 'model', desc: 'Text-to-image generator.' },
  { id: 't-prompt', type: 'prompt', title: 'System Prompt', icon: '⚙️', category: 'logic', desc: 'Format instruction templates.' },
  { id: 't-js', type: 'js', title: 'JS Code Block', icon: '⚙️', category: 'logic', desc: 'Run custom scripts/calculations.' },
  { id: 't-chat', type: 'output', title: 'Chat UI Output', icon: '📺', category: 'output', desc: 'Render chatbot interface.' },
  { id: 't-game', type: 'output-game', title: 'Game Canvas', icon: '📺', category: 'output', desc: 'Playable 2D gaming window.' },
];

/* ── INITIAL CANVAS STATE ── */
const INITIAL_NODES = [
  { id: '1', type: 'input',  title: 'User Message',   icon: '📥', category: 'input',  x: 40,  y: 180, properties: {} },
  { id: '2', type: 'prompt', title: 'System Prompt',   icon: '⚙️', category: 'logic',  x: 290, y: 80,  properties: { template: 'You are a pirate AI assistant. Always reply with pirate terminology, starting with Ahoy or Arrr! be brief.' } },
  { id: '3', type: 'model',  title: 'Gemini 1.5 Pro', icon: '🧠', category: 'model',  x: 290, y: 260, properties: { model: 'gemini-1.5-pro', temperature: 0.7 } },
  { id: '4', type: 'output', title: 'Chat UI Output',  icon: '📺', category: 'output', x: 540, y: 180, properties: {} },
];

const INITIAL_CONNECTIONS = [
  { from: '1', to: '3' },
  { from: '2', to: '3' },
  { from: '3', to: '4' }
];

export default function CreatorStudioPage() {
  const [projName, setProjName] = useState('My AI Assistant');
  const [activeTab, setActiveTab] = useState<'preview' | 'properties'>('preview');
  
  // Canvas State
  const [nodes, setNodes] = useState<any[]>(INITIAL_NODES);
  const [connections, setConnections] = useState(INITIAL_CONNECTIONS);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>('2');
  
  // Connection Mode State
  const [connectingFromId, setConnectingFromId] = useState<string | null>(null);
  const [tempMousePos, setTempMousePos] = useState<{ x: number, y: number } | null>(null);

  // Chat Simulator State
  const [chatMessages, setChatMessages] = useState<Array<{ sender: string; text: string; isUser: boolean; isImage?: boolean }>>([
    { sender: 'AI Assistant', text: 'Arrr, matey! Welcome to Creator Studio preview. Type something below to test me!', isUser: false }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [mockGeneratedImage, setMockGeneratedImage] = useState<string | null>(null);

  // Game Simulator State
  const [gameScore, setGameScore] = useState(0);
  const [targetPos, setTargetPos] = useState({ x: 50, y: 50 });

  // Deployment State
  const [isDeploying, setIsDeploying] = useState(false);
  const [deployStep, setDeployStep] = useState(0); // 0: weights, 1: CDN, 2: marketplace, 3: done
  const [copiedLink, setCopiedLink] = useState(false);

  const canvasRef = useRef<HTMLDivElement>(null);

  // Trigger response in simulator when prompt template changes
  const activePromptTemplate = nodes.find(n => n.type === 'prompt')?.properties?.template || '';
  const activeModelType = nodes.find(n => n.category === 'model')?.type || '';

  // Custom Mouse Drag Handler
  const startDrag = (nodeId: string, e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    // Don't drag if clicking buttons, inputs, dropdowns, or port handles
    if (
      target.closest('button') || 
      target.closest('input') || 
      target.closest('select') || 
      target.closest('textarea') || 
      target.closest('.port-node')
    ) {
      return;
    }
    
    e.preventDefault();
    setSelectedNodeId(nodeId);
    setActiveTab('properties');

    const startX = e.clientX;
    const startY = e.clientY;
    const node = nodes.find(n => n.id === nodeId);
    if (!node) return;
    
    const initialX = node.x;
    const initialY = node.y;

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const dx = moveEvent.clientX - startX;
      const dy = moveEvent.clientY - startY;
      
      setNodes(prev => prev.map(n => {
        if (n.id === nodeId) {
          return {
            ...n,
            // Constrain coordinates so nodes don't fly off screen
            x: Math.max(10, Math.min(1500, initialX + dx)),
            y: Math.max(10, Math.min(800, initialY + dy))
          };
        }
        return n;
      }));
    };

    const handleMouseUp = () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  // Canvas Mouse Move for drawing temp wire
  const handleCanvasMouseMove = (e: React.MouseEvent) => {
    if (connectingFromId && canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      setTempMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      });
    }
  };

  // Select Node
  const handleSelectNode = (id: string) => {
    setSelectedNodeId(id);
    setActiveTab('properties');
  };

  // Add node from library
  const handleAddNode = (item: typeof TOOLBOX_ITEMS[0]) => {
    const newId = String(Date.now());
    
    // Position node nicely offset from last added node
    let maxX = 80;
    let averageY = 160;
    if (nodes.length > 0) {
      maxX = Math.max(...nodes.map(n => n.x)) + 240;
      const ys = nodes.map(n => n.y);
      averageY = ys.reduce((a, b) => a + b, 0) / ys.length;
    }
    if (maxX > 900) {
      maxX = 200;
      averageY += 150;
    }

    const defaultProperties: any = {};
    if (item.type === 'prompt') {
      defaultProperties.template = 'You are a sarcastic assistant. Keep responses short.';
    } else if (item.type === 'model') {
      defaultProperties.model = 'gemini-1.5-pro';
      defaultProperties.temperature = 0.7;
    } else if (item.type === 'model-img') {
      defaultProperties.style = 'photorealistic';
      defaultProperties.aspectRatio = '1:1';
    } else if (item.type === 'js') {
      defaultProperties.code = 'const input = data.input;\nreturn input.toUpperCase();';
    }

    const newNode = {
      id: newId,
      type: item.type,
      title: item.title,
      icon: item.icon,
      category: item.category,
      x: maxX,
      y: averageY,
      properties: defaultProperties
    };

    setNodes(prev => [...prev, newNode]);
    setSelectedNodeId(newId);
    setActiveTab('properties');

    // Auto connect sensible sequence if possible
    if (nodes.length > 0) {
      const lastNode = nodes[nodes.length - 1];
      // Avoid making illegal connections (e.g. from output nodes or to input nodes)
      if (lastNode.category !== 'output' && item.category !== 'input') {
        setConnections(prev => [...prev, { from: lastNode.id, to: newId }]);
      }
    }
  };

  // Delete Node
  const handleDeleteNode = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setNodes(prev => prev.filter(n => n.id !== id));
    setConnections(prev => prev.filter(c => c.from !== id && c.to !== id));
    if (selectedNodeId === id) {
      setSelectedNodeId(null);
      setActiveTab('preview');
    }
  };

  // Handle port connection clicks
  const handlePortClick = (nodeId: string, type: 'in' | 'out', e: React.MouseEvent) => {
    e.stopPropagation();
    if (type === 'out') {
      if (connectingFromId === nodeId) {
        setConnectingFromId(null);
        setTempMousePos(null);
      } else {
        setConnectingFromId(nodeId);
      }
    } else if (type === 'in' && connectingFromId) {
      if (connectingFromId === nodeId) {
        setConnectingFromId(null);
        setTempMousePos(null);
        return;
      }
      // Create connection if not already present
      const exists = connections.some(c => c.from === connectingFromId && c.to === nodeId);
      if (!exists) {
        setConnections(prev => [...prev, { from: connectingFromId, to: nodeId }]);
      }
      setConnectingFromId(null);
      setTempMousePos(null);
    }
  };

  // Clear all connections
  const handleClearConnections = () => {
    setConnections([]);
    setConnectingFromId(null);
    setTempMousePos(null);
  };

  // Properties form change handler
  const handlePropertyChange = (nodeId: string, key: string, value: any) => {
    setNodes(prev => prev.map(n => {
      if (n.id === nodeId) {
        return {
          ...n,
          properties: {
            ...n.properties,
            [key]: value
          }
        };
      }
      return n;
    }));
  };

  // Chat Submission Simulator
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput.trim();
    setChatMessages(prev => [...prev, { sender: 'You', text: userMsg, isUser: true }]);
    setChatInput('');
    setIsTyping(true);

    // Simulate reply logic based on canvas nodes
    setTimeout(() => {
      setIsTyping(false);
      
      const containsImageGen = nodes.some(n => n.type === 'model-img');
      const containsPrompt = nodes.some(n => n.type === 'prompt');
      const systemPrompt = nodes.find(n => n.type === 'prompt')?.properties?.template || '';

      let replyText = "I received your message! (Connect a Prompt and Gemini node to change how I reply).";
      let generateImage = false;

      if (containsImageGen) {
        generateImage = true;
        replyText = `Generating image for prompt: "${userMsg}"...`;
      } else if (containsPrompt) {
        const lowerPrompt = systemPrompt.toLowerCase();
        if (lowerPrompt.includes('pirate')) {
          replyText = `Arrr! Shiver me timbers, matey! ye spoke of "${userMsg}". By Blackbeard's ghost, we shall set sail!`;
        } else if (lowerPrompt.includes('sarcastic')) {
          replyText = `Oh, wow. "${userMsg}". How original. Truly, your intellect is towering. What else do you want me to write, your highness?`;
        } else if (lowerPrompt.includes('french') || lowerPrompt.includes('paris')) {
          replyText = `Bonjour! Ah, "${userMsg}"... C'est magnifique! Comment puis-je vous aider aujourd'hui?`;
        } else {
          replyText = `[System instructions applied]: I am answering based on: "${systemPrompt.substring(0, 40)}...". You said "${userMsg}". Let's code it!`;
        }
      } else {
        replyText = `Standard API response: I received: "${userMsg}". Build a pipeline to customize this response!`;
      }

      setChatMessages(prev => [...prev, { sender: 'AI Bot', text: replyText, isUser: false }]);

      if (generateImage) {
        // Show mock image load
        setTimeout(() => {
          setMockGeneratedImage('/mock-image'); // trigger mock render
          setChatMessages(prev => [...prev, { 
            sender: 'Imagen 3', 
            text: '🎨 Image generated successfully! [1024x1024 - Photorealistic]', 
            isUser: false,
            isImage: true 
          }]);
        }, 1200);
      }
    }, 1000);
  };

  // Game clicker simulation
  const handleGameTargetClick = () => {
    setGameScore(prev => prev + 10);
    // Move target randomly
    setTargetPos({
      x: 10 + Math.random() * 80,
      y: 10 + Math.random() * 80,
    });
  };

  // Deployment Steps simulator
  const handleStartDeploy = () => {
    setIsDeploying(true);
    setDeployStep(0);
  };

  useEffect(() => {
    if (!isDeploying) return;
    
    const timers = [
      setTimeout(() => setDeployStep(1), 1000),
      setTimeout(() => setDeployStep(2), 2200),
      setTimeout(() => setDeployStep(3), 3500),
    ];

    return () => timers.forEach(clearTimeout);
  }, [isDeploying]);

  const handleCopyLink = () => {
    setCopiedLink(true);
    navigator.clipboard.writeText(`https://aether.dev/marketplace/${projName.toLowerCase().replace(/\s+/g, '-')}`);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  // Check if escape key resets port connection mode
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setConnectingFromId(null);
        setTempMousePos(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Determine if Canvas holds Game elements
  const hasGameUI = nodes.some(n => n.type === 'output-game');

  return (
    <Container>
      {/* ── HEADER ── */}
      <WorkspaceHeader>
        <HeaderLeft>
          <LogoLink href="/">
            <Image src="/logo.png" alt="Aether" width={24} height={24} />
            ÆTHER
          </LogoLink>
          <Separator />
          <ProjectInfo>
            <ProjectNameInput 
              type="text" 
              value={projName} 
              onChange={(e) => setProjName(e.target.value)} 
              title="Click to rename project"
            />
            <StatusBadge>editing</StatusBadge>
          </ProjectInfo>
        </HeaderLeft>

        <HeaderRight>
          <ActionButton $secondary onClick={handleClearConnections}>Clear Connections</ActionButton>
          <ActionButton onClick={() => {
            // Restore default workspace nodes
            setNodes(INITIAL_NODES);
            setConnections(INITIAL_CONNECTIONS);
            setSelectedNodeId('2');
            setConnectingFromId(null);
            setTempMousePos(null);
          }}>Reset Workspace</ActionButton>
          <DeployButton 
            onClick={handleStartDeploy}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            🚀 Deploy Bot
          </DeployButton>
        </HeaderRight>
      </WorkspaceHeader>

      {/* ── WORKSPACE BODY ── */}
      <WorkspaceBody>
        
        {/* ── LEFT LIBRARY PANEL ── */}
        <Sidebar>
          <SidebarTitle>Toolbox Library</SidebarTitle>
          <SidebarScroll>
            <CategoryLabel>Inputs</CategoryLabel>
            {TOOLBOX_ITEMS.filter(item => item.category === 'input').map(item => (
              <LibraryCard key={item.id}>
                <LibraryIcon $cat="input">{item.icon}</LibraryIcon>
                <LibraryInfo>
                  <LibraryName>{item.title}</LibraryName>
                  <LibraryDesc>{item.desc}</LibraryDesc>
                </LibraryInfo>
                <AddBtn title="Add to Canvas" onClick={() => handleAddNode(item)}>+</AddBtn>
              </LibraryCard>
            ))}

            <CategoryLabel>AI Engines</CategoryLabel>
            {TOOLBOX_ITEMS.filter(item => item.category === 'model').map(item => (
              <LibraryIcon $cat="model" style={{ display: 'none' }} />
              /* Hidden element is for type mapping references */
            ))}
            {TOOLBOX_ITEMS.filter(item => item.category === 'model').map(item => (
              <LibraryCard key={item.id}>
                <LibraryIcon $cat="model">{item.icon}</LibraryIcon>
                <LibraryInfo>
                  <LibraryName>{item.title}</LibraryName>
                  <LibraryDesc>{item.desc}</LibraryDesc>
                </LibraryInfo>
                <AddBtn title="Add to Canvas" onClick={() => handleAddNode(item)}>+</AddBtn>
              </LibraryCard>
            ))}

            <CategoryLabel>Custom Logic</CategoryLabel>
            {TOOLBOX_ITEMS.filter(item => item.category === 'logic').map(item => (
              <LibraryCard key={item.id}>
                <LibraryIcon $cat="logic">{item.icon}</LibraryIcon>
                <LibraryInfo>
                  <LibraryName>{item.title}</LibraryName>
                  <LibraryDesc>{item.desc}</LibraryDesc>
                </LibraryInfo>
                <AddBtn title="Add to Canvas" onClick={() => handleAddNode(item)}>+</AddBtn>
              </LibraryCard>
            ))}

            <CategoryLabel>Outputs / UIs</CategoryLabel>
            {TOOLBOX_ITEMS.filter(item => item.category === 'output').map(item => (
              <LibraryCard key={item.id}>
                <LibraryIcon $cat="output">{item.icon}</LibraryIcon>
                <LibraryInfo>
                  <LibraryName>{item.title}</LibraryName>
                  <LibraryDesc>{item.desc}</LibraryDesc>
                </LibraryInfo>
                <AddBtn title="Add to Canvas" onClick={() => handleAddNode(item)}>+</AddBtn>
              </LibraryCard>
            ))}
          </SidebarScroll>
        </Sidebar>

        {/* ── MIDDLE CANVAS AREA ── */}
        <CanvasWrapper 
          ref={canvasRef}
          onMouseMove={handleCanvasMouseMove}
        >
          <CanvasInstructions>
            {connectingFromId ? (
              <span>🔗 Click a blue <span style={{ color: '#00ccff' }}>Input Port (○)</span> to complete the data connection.</span>
            ) : (
              <span>💡 Drag cards to organize, click green <span style={{ color: '#00ffaa' }}>Output (●)</span> then blue <span style={{ color: '#00ccff' }}>Input (○)</span> to connect.</span>
            )}
          </CanvasInstructions>

          {/* Connection Lines (SVG) */}
          <ConnectionSVG>
            {connections.map((conn, idx) => {
              const source = nodes.find(n => n.id === conn.from);
              const target = nodes.find(n => n.id === conn.to);
              
              if (!source || !target) return null;
              
              // Wires connect precisely at center-left and center-right edges of the card
              // Source Output Handle: Center Right (x + 210, y + 50)
              const x1 = source.x + 210;
              const y1 = source.y + 50;
              
              // Target Input Handle: Center Left (x, y + 50)
              const x2 = target.x;
              const y2 = target.y + 50;
              
              // Control points for smooth bezier curve
              const dx = Math.abs(x2 - x1) * 0.5;
              const pathStr = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;

              return (
                <ConnectionGroup 
                  key={idx}
                  onClick={() => {
                    setConnections(prev => prev.filter((_, i) => i !== idx));
                  }}
                >
                  {/* Glowing background path */}
                  <path
                    d={pathStr}
                    fill="none"
                    stroke="rgba(0, 255, 170, 0.08)"
                    strokeWidth="6"
                  />
                  {/* Animated flowing data dashed wire */}
                  <path
                    d={pathStr}
                    className="flow-wire"
                    fill="none"
                    stroke="#00ffaa"
                    strokeWidth="2.2"
                    strokeDasharray="6 6"
                  />
                  {/* Visual sliding light particle */}
                  <circle className="flow-particle" r="3.5" fill="#00ffaa" style={{ transition: 'fill 0.2s' }}>
                    <animateMotion dur="2.8s" repeatCount="indefinite" path={pathStr} />
                  </circle>
                  {/* Invisible thicker selection path for easy hover/clicking */}
                  <path
                    d={pathStr}
                    fill="none"
                    stroke="transparent"
                    strokeWidth="12"
                  />
                </ConnectionGroup>
              );
            })}

            {/* Temporary wire drawn to cursor during connection mode */}
            {connectingFromId && tempMousePos && (() => {
              const source = nodes.find(n => n.id === connectingFromId);
              if (!source) return null;
              const x1 = source.x + 210;
              const y1 = source.y + 50;
              const x2 = tempMousePos.x;
              const y2 = tempMousePos.y;
              const dx = Math.abs(x2 - x1) * 0.5;
              const pathStr = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
              return (
                <path
                  d={pathStr}
                  fill="none"
                  stroke="#00ffaa"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  style={{ opacity: 0.6 }}
                />
              );
            })()}
          </ConnectionSVG>

          {/* Render Active Nodes */}
          <AnimatePresence>
            {nodes.map((node) => {
              const isSelected = selectedNodeId === node.id;
              
              // Check port connections
              const isOutputConnected = connections.some(c => c.from === node.id);
              const isInputConnected = connections.some(c => c.to === node.id);
              
              const isConnectingSource = connectingFromId === node.id;

              return (
                <NodeCard
                  key={node.id}
                  $selected={isSelected}
                  $cat={node.category}
                  onMouseDown={(e) => startDrag(node.id, e)}
                  style={{ left: node.x, top: node.y }}
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.85, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 22 }}
                >
                  {/* Edge Plugs (Ports) - Absolutely positioned on edges */}
                  {node.category !== 'input' && (
                    <InputPortHandle
                      className="port-node"
                      $connected={isInputConnected}
                      onClick={(e) => handlePortClick(node.id, 'in', e)}
                      title="Input Port (○)"
                    />
                  )}
                  {node.category !== 'output' && (
                    <OutputPortHandle
                      className="port-node"
                      $connected={isOutputConnected}
                      $connecting={isConnectingSource}
                      onClick={(e) => handlePortClick(node.id, 'out', e)}
                      title="Output Port (●)"
                    />
                  )}

                  <NodeHeader>
                    <NodeTitleArea>
                      <span className="icon">{node.icon}</span>
                      <span className="title">{node.title}</span>
                    </NodeTitleArea>
                    <DeleteNodeBtn title="Delete node" onClick={(e) => handleDeleteNode(node.id, e)}>
                      ✕
                    </DeleteNodeBtn>
                  </NodeHeader>
                  <NodeBody>
                    {node.type === 'prompt' && (
                      <div style={{ fontStyle: 'italic', color: '#666' }}>
                        "{node.properties.template ? node.properties.template.substring(0, 45) + '...' : 'Configure prompt...'}"
                      </div>
                    )}
                    {node.type === 'model' && (
                      <div>Model: {node.properties.model}<br />Temp: {node.properties.temperature}</div>
                    )}
                    {node.type === 'model-img' && (
                      <div>Style: {node.properties.style}<br />Ratio: {node.properties.aspectRatio}</div>
                    )}
                    {node.type === 'js' && (
                      <code style={{ fontSize: '0.62rem', color: '#00ccff', fontFamily: 'monospace' }}>custom_script.sh</code>
                    )}
                    {node.type === 'input' && <div>Listens on client query</div>}
                    {node.type === 'voice' && <div>Listens on mic stream</div>}
                    {node.type === 'output' && <div>Mounts Chat Box UI</div>}
                    {node.type === 'output-game' && <div>Mounts WebGL Canvas</div>}
                  </NodeBody>
                </NodeCard>
              );
            })}
          </AnimatePresence>
        </CanvasWrapper>

        {/* ── RIGHT PREVIEW / PROPERTIES PANEL ── */}
        <PreviewPanel>
          <TabContainer>
            <Tab $active={activeTab === 'preview'} onClick={() => setActiveTab('preview')}>
              Live Sandbox
            </Tab>
            <Tab $active={activeTab === 'properties'} onClick={() => setActiveTab('properties')}>
              Node Editor
            </Tab>
          </TabContainer>

          <TabContent>
            {/* Tab 1: Live Simulator */}
            {activeTab === 'preview' && (
              <SimulatorWrapper>
                <SimulatorHeader>
                  <SimTitle>{hasGameUI ? 'Mini-Game Sandbox' : 'Agent Simulator'}</SimTitle>
                  <span style={{ fontSize: '0.65rem', color: '#666' }}>Active preview</span>
                </SimulatorHeader>

                {hasGameUI ? (
                  /* GAME PREVIEW */
                  <SimulatedGameScreen>
                    <GameHeader>
                      <div>Aether Engine v2d</div>
                      <GameScore>Score: {gameScore}</GameScore>
                    </GameHeader>
                    <GameContent>
                      <GameTarget 
                        onClick={handleGameTargetClick}
                        animate={{ left: `${targetPos.x}%`, top: `${targetPos.y}%` }}
                        style={{ position: 'absolute' }}
                        whileTap={{ scale: 0.85 }}
                      />
                      <GameInstructions>
                        This game is connected dynamically to your editor. Click the green target to test!
                      </GameInstructions>
                    </GameContent>
                  </SimulatedGameScreen>
                ) : (
                  /* CHAT PREVIEW */
                  <>
                    <ChatArea>
                      {chatMessages.map((msg, i) => (
                        <Message key={i} $isUser={msg.isUser}>
                          <div className="author">{msg.sender}</div>
                          <div>{msg.text}</div>
                          {msg.isImage && mockGeneratedImage && (
                            <ImagePreview>
                              <div style={{ zIndex: 2 }}>Mock AI Generated Graphic</div>
                              <div style={{ opacity: 0.15, fontSize: '2.5rem', zIndex: 1 }}>🎨</div>
                            </ImagePreview>
                          )}
                        </Message>
                      ))}
                      {isTyping && (
                        <Message $isUser={false}>
                          <div className="author">AI Bot</div>
                          <div style={{ fontStyle: 'italic', color: '#555' }}>writing response...</div>
                        </Message>
                      )}
                    </ChatArea>
                    <InputRow onSubmit={handleSendMessage}>
                      <SimInput 
                        type="text" 
                        placeholder={activeModelType === 'model-img' ? 'Prompt an image... (e.g. Neon city)' : 'Send message to preview...'} 
                        value={chatInput} 
                        onChange={(e) => setChatInput(e.target.value)} 
                      />
                      <SendBtn type="submit">Send</SendBtn>
                    </InputRow>
                  </>
                )}
              </SimulatorWrapper>
            )}

            {/* Tab 2: Node Settings Editor */}
            {activeTab === 'properties' && (
              <PropertiesWrapper>
                {selectedNodeId ? (
                  (() => {
                    const node = nodes.find(n => n.id === selectedNodeId);
                    if (!node) return <EmptyPropState>Node not found</EmptyPropState>;

                    return (
                      <>
                        <PropHeader>
                          <PropIcon>{node.icon}</PropIcon>
                          <PropTitle>
                            <h4>{node.title}</h4>
                            <span>Category: {node.category}</span>
                          </PropTitle>
                        </PropHeader>

                        {/* Prompt Node Fields */}
                        {node.type === 'prompt' && (
                          <PropGroup>
                            <PropLabel>System prompt template</PropLabel>
                            <PropTextarea 
                              value={node.properties.template || ''} 
                              onChange={(e) => handlePropertyChange(node.id, 'template', e.target.value)}
                              placeholder="e.g. You are a helpful assistant..."
                            />
                            <span style={{ fontSize: '0.65rem', color: '#666', lineHeight: 1.4 }}>
                              Use placeholders like {"{input}"} to parse queries. Changing this will immediately modify the chatbot responses in the Live Sandbox.
                            </span>
                          </PropGroup>
                        )}

                        {/* Model Node Fields */}
                        {node.type === 'model' && (
                          <>
                            <PropGroup>
                              <PropLabel>Engine model version</PropLabel>
                              <PropSelect 
                                value={node.properties.model || 'gemini-1.5-pro'} 
                                onChange={(e) => handlePropertyChange(node.id, 'model', e.target.value)}
                              >
                                <option value="gemini-1.5-pro">Gemini 1.5 Pro (Standard)</option>
                                <option value="gemini-1.5-flash">Gemini 1.5 Flash (Fast)</option>
                                <option value="gpt-4o">GPT-4o (Reasoning)</option>
                                <option value="claude-3-5-sonnet">Claude 3.5 Sonnet</option>
                              </PropSelect>
                            </PropGroup>
                            
                            <PropGroup>
                              <PropLabel>Temperature ({node.properties.temperature || 0.7})</PropLabel>
                              <SliderRow>
                                <span>Precise</span>
                                <PropSlider 
                                  type="range" 
                                  min="0" 
                                  max="1" 
                                  step="0.1" 
                                  value={node.properties.temperature || 0.7} 
                                  onChange={(e) => handlePropertyChange(node.id, 'temperature', parseFloat(e.target.value))} 
                                />
                                <span>Creative</span>
                              </SliderRow>
                            </PropGroup>
                          </>
                        )}

                        {/* Image Model Node Fields */}
                        {node.type === 'model-img' && (
                          <>
                            <PropGroup>
                              <PropLabel>Render style</PropLabel>
                              <PropSelect 
                                value={node.properties.style || 'photorealistic'} 
                                onChange={(e) => handlePropertyChange(node.id, 'style', e.target.value)}
                              >
                                <option value="photorealistic">Photorealistic</option>
                                <option value="cyberpunk">Cyberpunk / Neon</option>
                                <option value="anime">Anime / Manga Sketch</option>
                                <option value="3d-render">3D Glassmorphic</option>
                              </PropSelect>
                            </PropGroup>
                            
                            <PropGroup>
                              <PropLabel>Aspect ratio</PropLabel>
                              <PropSelect 
                                value={node.properties.aspectRatio || '1:1'} 
                                onChange={(e) => handlePropertyChange(node.id, 'aspectRatio', e.target.value)}
                              >
                                <option value="1:1">1:1 Square</option>
                                <option value="16:9">16:9 Landscape</option>
                                <option value="9:16">9:16 Portrait</option>
                              </PropSelect>
                            </PropGroup>
                          </>
                        )}

                        {/* JS Code Block Fields */}
                        {node.type === 'js' && (
                          <PropGroup>
                            <PropLabel>Custom sandboxed JavaScript</PropLabel>
                            <PropTextarea 
                              style={{ fontFamily: 'monospace', fontSize: '0.75rem' }}
                              value={node.properties.code || ''} 
                              onChange={(e) => handlePropertyChange(node.id, 'code', e.target.value)}
                            />
                            <span style={{ fontSize: '0.65rem', color: '#666' }}>
                              Runs inside secure VM. Access query params using context variables.
                            </span>
                          </PropGroup>
                        )}

                        {/* Standard Inputs/Outputs Fields */}
                        {(node.type === 'input' || node.type === 'output' || node.type === 'output-game' || node.type === 'voice') && (
                          <div style={{ fontSize: '0.75rem', color: '#888', background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.04)', padding: '0.85rem', borderRadius: '8px' }}>
                            💡 This is a standard system node. You do not need to configure any special properties. Wire it to other engines and custom templates to process data flow.
                          </div>
                        )}
                      </>
                    );
                  })()
                ) : (
                  <EmptyPropState>
                    <span>🛠️</span>
                    <span>No node selected</span>
                    <p style={{ fontSize: '0.7rem', color: '#555', marginTop: '0.25rem' }}>
                      Click on any node in the canvas area to customize its execution templates and configurations here.
                    </p>
                  </EmptyPropState>
                )}
              </PropertiesWrapper>
            )}
          </TabContent>
        </PreviewPanel>

      </WorkspaceBody>

      {/* ── STATUS BAR ── */}
      <StatusBar>
        <StatusLeft>
          <StatusItem className="ok">● Connected to Engine</StatusItem>
          <div>Nodes: {nodes.length}</div>
          <div>Wires: {connections.length}</div>
        </StatusLeft>
        <div>Press Deploy to publish draft to public index.</div>
      </StatusBar>

      {/* ── DEPLOY PROGRESS MODAL ── */}
      <AnimatePresence>
        {isDeploying && (
          <ModalOverlay
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <ModalCard
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            >
              <GlowingOrbs />
              
              {deployStep < 3 ? (
                /* LOADING SEQUENCE */
                <>
                  <ModalTitle>Deploying App Instance</ModalTitle>
                  <ModalSub>Finalizing and publishing "{projName}" to the edge network...</ModalSub>

                  <DeploySteps>
                    <DeployStepRow $active={deployStep === 0} $done={deployStep > 0}>
                      <StepCircle $active={deployStep === 0} $done={deployStep > 0}>
                        {deployStep > 0 ? '✓' : <LoadingSpinner />}
                      </StepCircle>
                      Packaging node variables & routing endpoints
                    </DeployStepRow>
                    
                    <DeployStepRow $active={deployStep === 1} $done={deployStep > 1}>
                      <StepCircle $active={deployStep === 1} $done={deployStep > 1}>
                        {deployStep > 1 ? '✓' : deployStep === 1 ? <LoadingSpinner /> : '2'}
                      </StepCircle>
                      Provisioning edge cloud instances on global CDN
                    </DeployStepRow>
                    
                    <DeployStepRow $active={deployStep === 2} $done={deployStep > 2}>
                      <StepCircle $active={deployStep === 2} $done={deployStep > 2}>
                        {deployStep > 2 ? '✓' : deployStep === 2 ? <LoadingSpinner /> : '3'}
                      </StepCircle>
                      Registering contract listing on Aether Marketplace
                    </DeployStepRow>
                  </DeploySteps>
                </>
              ) : (
                /* SUCCESS SCREEN */
                <SuccessPanel>
                  <SuccessIcon
                    initial={{ scale: 0 }}
                    animate={{ scale: [0, 1.2, 1] }}
                    transition={{ duration: 0.5 }}
                  >
                    🚀
                  </SuccessIcon>
                  <ModalTitle>Your Bot is Live!</ModalTitle>
                  <ModalSub style={{ marginBottom: '1.5rem' }}>
                    Congratulations! "{projName}" is now fully compiled and accessible to developers worldwide.
                  </ModalSub>

                  <ShareBox>
                    <ShareLink>
                      aether.dev/marketplace/{projName.toLowerCase().replace(/\s+/g, '-')}
                    </ShareLink>
                    <CopyButton onClick={handleCopyLink}>
                      {copiedLink ? 'Copied!' : 'Copy'}
                    </CopyButton>
                  </ShareBox>

                  <div style={{ display: 'flex', gap: '0.75rem', width: '100%' }}>
                    <ActionButton 
                      $secondary 
                      style={{ flex: 1, justifyContent: 'center' }} 
                      onClick={() => setIsDeploying(false)}
                    >
                      Close Window
                    </ActionButton>
                    <Link href="/marketplace" style={{ flex: 1 }}>
                      <DeployButton 
                        style={{ width: '100%', justifyContent: 'center', boxShadow: 'none' }}
                      >
                        View Marketplace
                      </DeployButton>
                    </Link>
                  </div>
                </SuccessPanel>
              )}
            </ModalCard>
          </ModalOverlay>
        )}
      </AnimatePresence>
    </Container>
  );
}
