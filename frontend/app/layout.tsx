import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AI内容生成平台',
  description: '多模态AI驱动的营销内容生成SaaS平台',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
