import { Sora, Inter, JetBrains_Mono } from 'next/font/google';
import { ThemeProvider } from '@/components/shared/ThemeProvider';
import '../styles/globals.css';
const sora = Sora({ subsets: ['latin'], variable: '--font-sora', weight: ['600','700','800'] });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' });
export const metadata = { title: 'Developer Club — Al-Ameen Engineering College', description: 'Technical performance & activity management for the Developer Club.' };
export default function RootLayout({ children }) { return <html lang="en" suppressHydrationWarning><body className={`${sora.variable} ${inter.variable} ${jetbrains.variable}`}><ThemeProvider>{children}</ThemeProvider></body></html>; }
