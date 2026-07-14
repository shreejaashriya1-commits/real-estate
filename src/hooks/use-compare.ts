"use client";
import { useState, useEffect } from 'react';
import type { CompactProperty } from '@/features/properties/components/recently-viewed-tracker';

export function useCompare() {
  const [compared, setCompared] = useState<CompactProperty[]>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const load = () => {
      try {
        const raw = localStorage.getItem('haven_compare');
        if (raw) setCompared(JSON.parse(raw));
      } catch {}
    };
    load();
    const handle = () => load();
    window.addEventListener('haven_compare_updated', handle);
    return () => window.removeEventListener('haven_compare_updated', handle);
  }, []);

  const toggleCompare = (prop: CompactProperty) => {
    try {
      const raw = localStorage.getItem('haven_compare');
      let arr: CompactProperty[] = raw ? JSON.parse(raw) : [];
      if (arr.find(p => p.slug === prop.slug)) {
        arr = arr.filter(p => p.slug !== prop.slug);
      } else {
        if (arr.length >= 4) {
           alert("Maximum 4 properties allowed for comparison. Remove one to add another.");
           return;
        }
        arr.push(prop);
      }
      localStorage.setItem('haven_compare', JSON.stringify(arr));
      window.dispatchEvent(new Event('haven_compare_updated'));
      setCompared(arr);
    } catch {}
  };

  const clearCompare = () => {
    localStorage.removeItem('haven_compare');
    window.dispatchEvent(new Event('haven_compare_updated'));
    setCompared([]);
  }

  if (!isClient) return { compared: [], toggleCompare, clearCompare };

  return { compared, toggleCompare, clearCompare };
}
