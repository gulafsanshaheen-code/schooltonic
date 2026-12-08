import { AnnouncementBar } from './layout/AnnouncementBar';
import { Footer } from './layout/Footer';
import { Header } from './layout/Header';
import { Cta } from './sections/Cta';
import { Hero } from './sections/Hero';
import { ModuleGrid } from './sections/ModuleGrid';
import { Partners } from './sections/Partners';
import { PlatformFeatures } from './sections/PlatformFeatures';
import { Resources } from './sections/Resources';
import { RoleTabs } from './sections/RoleTabs';
import { OutcomesFeature, ReachFeature } from './sections/SplitFeature';
import { Testimonials } from './sections/Testimonials';
import { UseCases } from './sections/UseCases';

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
        <ModuleGrid />
        <ReachFeature />
        <OutcomesFeature />
        <Partners />
        <Testimonials />
        <RoleTabs />
        <UseCases />
        <PlatformFeatures />
        <Cta />
        <Resources />
      </main>
      <Footer />
    </>
  );
}
