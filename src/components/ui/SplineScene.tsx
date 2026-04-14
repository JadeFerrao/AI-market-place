'use client';

import React, { Suspense, lazy } from 'react';
import styled, { keyframes } from 'styled-components';

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

const LoaderWrap = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Loader = styled.span`
  width: 32px;
  height: 32px;
  border: 2px solid rgba(255, 255, 255, 0.1);
  border-top-color: ${({ theme }) => theme.colors.accent};
  border-radius: 50%;
  animation: ${spin} 0.8s linear infinite;
`;

// Explicitly pull the default export so lazy() gets a proper React component
const Spline = lazy(() =>
  import('@splinetool/react-spline').then((mod) => ({ default: mod.default }))
);

interface SplineSceneProps {
  scene: string;
}

export function SplineScene({ scene }: SplineSceneProps) {
  return (
    <Suspense fallback={<LoaderWrap><Loader /></LoaderWrap>}>
      <Spline
        scene={scene}
        style={{ width: '100%', height: '100%' } as React.CSSProperties}
      />
    </Suspense>
  );
}
