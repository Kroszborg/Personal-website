'use client';

import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';

import { OPEN_COMMAND_PALETTE_EVENT } from './CommandPalette';

export function SearchTrigger() {
  const [isMac, setIsMac] = useState(false);

  useEffect(() => {
    setIsMac(navigator.platform.toUpperCase().indexOf('MAC') >= 0);
  }, []);

  const handleClick = () => {
    window.dispatchEvent(new Event(OPEN_COMMAND_PALETTE_EVENT));
  };

  return (
    <Button
      variant="outline"
      className="hover:bg-accent relative flex h-9 items-center justify-start gap-2 rounded-md border px-3 text-sm font-normal shadow-sm transition-colors"
      onClick={handleClick}
      aria-label="Open search"
    >
      <span className="text-muted-foreground hidden md:inline-flex">
        Search
      </span>
      <span className="text-xs">{isMac ? '⌘' : 'Ctrl +'}</span>K
    </Button>
  );
}
