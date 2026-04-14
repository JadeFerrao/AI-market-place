'use client';

import React from 'react';
import { ThemeProvider as SCThemeProvider } from 'styled-components';
import GlobalStyles, { theme } from './GlobalStyles';

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SCThemeProvider theme={theme}>
      <GlobalStyles />
      {children}
    </SCThemeProvider>
  );
}
