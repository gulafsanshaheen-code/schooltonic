import { StickyBar } from './components/StickyBar';
import { AnnouncementBar } from './layout/AnnouncementBar';
import { Footer } from './layout/Footer';
import { Header } from './layout/Header';
import { BeforeAfter } from './sections/BeforeAfter';
import { DemoContact } from './sections/DemoContact';
import { Hero } from './sections/Hero';
import { ModuleGrid } from './sections/ModuleGrid';
import { PilotStart } from './sections/PilotStart';
import { PlansTable } from './sections/PlansTable';

/* Launch page: six sections, each answering one question for the principal. */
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
        <PlansTable />
        <PilotStart />
        <DemoContact />
      </main>
      <Footer />
      <StickyBar />
    </>
  );
}
