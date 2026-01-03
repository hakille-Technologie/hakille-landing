import React from 'react';

export function DropdownProvider({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <div id="dropdown-portal" className="relative z-50" />
    </>
  );
}
