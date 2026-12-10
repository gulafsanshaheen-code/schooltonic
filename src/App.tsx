import { AnnouncementBar } from './layout/AnnouncementBar';
import { Footer } from './layout/Footer';
import { Header } from './layout/Header';
import { BeforeAfter } from './sections/BeforeAfter';
import { DemoDialog } from './components/DemoDialog';
import { Faq } from './sections/Faq';
import { Hero } from './sections/Hero';
import { ModuleGrid } from './sections/ModuleGrid';
import { PilotStart } from './sections/PilotStart';
import { FreePlan } from './sections/FreePlan';
import { RoleTabs } from './sections/RoleTabs';
import { OutcomesFeature, ReachFeature } from './sections/SplitFeature';
import { UseCases } from './sections/UseCases';
import { StickyBar } from './components/StickyBar';
import { useEffect, useState } from 'react';

export function App() {
  const [demoOpen, setDemoOpen] = useState(false);

  // Every "Book A Demo" link (href="#demo") opens the form as a popup instead of scrolling.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.('a[href="#demo"]');
      if (!link) return;
      event.preventDefault();
      setDemoOpen(true);
    };
    const onHash = () => {
      if (window.location.hash === '#demo') setDemoOpen(true);
    };
    document.addEventListener('click', onClick);
    window.addEventListener('hashchange', onHash);
    onHash();
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('hashchange', onHash);
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <AnnouncementBar />
      <Header />
      <main id="main">
        <Hero />
        <BeforeAfter />
        <ModuleGrid />
        <ReachFeature />
        <OutcomesFeature />
        <PilotStart />
        <RoleTabs />
        <UseCases />
        <FreePlan />
        <Faq />
      </main>
      <Footer />
      <StickyBar />
      <DemoDialog open={demoOpen} onClose={() => setDemoOpen(false)} />
    </>
  );
}
