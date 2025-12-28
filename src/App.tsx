import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import { PortfolioPage } from './pages/PortfolioPage';
export function App() {
  return (
    <>
      <PortfolioPage />
      <Analytics />
    </>
  );
}