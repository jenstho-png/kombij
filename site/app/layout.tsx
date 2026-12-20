import type { ReactNode } from 'react';

// De kale basis. De opmaak van de site staat in app/(site)/layout.tsx, die van de Studio in app/(studio).
export default function Basis({ children }: { children: ReactNode }) {
  return (
    <html lang="nl-NL" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
