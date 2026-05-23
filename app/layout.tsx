import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mohammad Azmayeen Sadique||Full Stack Web developer||Portfolio',
  description: 'A modern glassmorphism portfolio built with Next.js, Tailwind CSS, Framer Motion, and Shadcn-inspired UI.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="relative isolate overflow-hidden min-h-screen bg-slate-950 text-slate-100">
          <div className="absolute inset-x-0 top-0 h-96 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_50%)] opacity-80 pointer-events-none" />
          {children}
        </div>
      </body>
    </html>
  );
}
