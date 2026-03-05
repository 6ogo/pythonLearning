import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Python Learning Platform',
  description: 'Master Python from zero to specialization — Data Science, Web Dev, Automation, DevOps',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
