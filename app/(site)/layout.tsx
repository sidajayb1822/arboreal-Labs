import type { ReactNode } from 'react';
import { Header } from '@/components/Header';
import { LivingTree } from '@/components/LivingTree';
import { Loader } from '@/components/Loader';
import { Footer } from '@/components/Footer';

export default function SiteLayout({ children }: { children: ReactNode }) {
  return <><Loader /><Header /><div className="page-tree"><LivingTree /></div>{children}<Footer /></>;
}
