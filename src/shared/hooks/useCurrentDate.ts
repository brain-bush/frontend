'use client';
import { useState, useEffect } from 'react';

export const useCurrentDate = (updateInterval: number = 1000) => {
  const [now, setNow] = useState<Date>(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date());
    }, updateInterval);

    return () => {
      clearInterval(interval);
    };
  }, [updateInterval]);

  return now;
};
