'use client'

import { useState, useEffect } from 'react';

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Email modal functionality removed
  return (
    <>
      {children}
    </>
  );
}
