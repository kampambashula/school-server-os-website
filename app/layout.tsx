import type { Metadata } from 'next';
import './globals.css';
import Navbar from './components/Navbar'

export const metadata: Metadata = {
  title: 'School Server OS – Offline Digital Infrastructure for Schools',
  description:
    'A plug-and-play offline LMS, digital library, and curriculum-aligned content server for schools. No internet required. Ultra-low power. Zero cloud fees.',
  keywords: [
    'offline LMS',
    'school server',
    'education technology',
    'digital library',
    'offline learning',
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-slate-50 text-slate-900 font-sans min-h-screen">
        <div className="flex flex-col min-h-screen">
          <Navbar />
          {children}
        </div>
      </body>
    </html>
  );
}