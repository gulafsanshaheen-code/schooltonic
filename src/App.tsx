import { AnnouncementBar } from './layout/AnnouncementBar';
import { Footer } from './layout/Footer';
import { Header } from './layout/Header';
import { BeforeAfter } from './sections/BeforeAfter';
import { DemoForm } from './sections/DemoForm';
import { Faq } from './sections/Faq';
import { Hero } from './sections/Hero';
import { ModuleGrid } from './sections/ModuleGrid';
import { PilotStart } from './sections/PilotStart';
import { FreePlan } from './sections/FreePlan';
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
        <DemoForm />
        <RoleTabs />
        <UseCases />
        <FreePlan />
        <Faq />
      </main>
      <Footer />
      <StickyBar />
    </>
  );
}
