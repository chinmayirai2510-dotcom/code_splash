import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'InAmigos Foundation | Youth-Led Social Impact NGO in India',
  description: 'InAmigos Foundation is a youth-driven Indian NGO empowering lives across education, animal welfare, women empowerment, and community development.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body suppressHydrationWarning className="bg-[#FAFAFA] text-[#0F172A] antialiased selection:bg-[#059669]/20 selection:text-[#059669]">
        {children}
      </body>
    </html>
  );
}
