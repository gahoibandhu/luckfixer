'use client';
import { useEffect } from 'react';
export default function Track({ name }) {
  useEffect(() => { navigator.sendBeacon?.('/api/track', name); }, [name]);
  return null;
}
