import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'NHUNG TRAN · PORTFOLIO 2026', description: 'Marketing · Creative · AI · Digital Experience' };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="vi"><body>{children}</body></html>; }