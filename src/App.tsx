import { AnnouncementBar } from './layout/AnnouncementBar';
import { Footer } from './layout/Footer';
import { Header } from './layout/Header';
import { BeforeAfter } from './sections/BeforeAfter';
import { DemoContact } from './sections/DemoContact';
import { Faq } from './sections/Faq';
import { Hero } from './sections/Hero';
import { ModuleGrid } from './sections/ModuleGrid';
import { PilotStart } from './sections/PilotStart';
import { PlatformFeatures } from './sections/PlatformFeatures';
import { Resources } from './sections/Resources';
import { RoleTabs } from './sections/RoleTabs';
import { OutcomesFeature, ReachFeature } from './sections/SplitFeature';
import { UseCases } from './sections/UseCases';
import { StickyBar } from './components/StickyBar';

export function App() {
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
        <PlatformFeatures />
        <Faq />
        <DemoContact />
        <Resources />
      </main>
      <Footer />
      <StickyBar />
    </>
  );
}
