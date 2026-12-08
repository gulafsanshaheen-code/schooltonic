import type { ReactNode } from 'react';
import { Button } from '../components/Button';
import { outcomes, reach } from '../content/home';
import { EngagementChart } from './mockups/EngagementChart';
import { ReachDashboard } from './mockups/ReachDashboard';

type SplitFeatureProps = {
  id?: string;
  labelledBy: string;
  mediaSide: 'left' | 'right';
  media: ReactNode;
  children: ReactNode;
};

/** Text beside a product mock-up; stacks text-first below 860px. */
export function SplitFeature({ id, labelledBy, mediaSide, media, children }: SplitFeatureProps) {
  return (
    <section id={id} className={`split${mediaSide === 'right' ? ' split--media-right' : ''}`} aria-labelledby={labelledBy}>
      <div className="wrap">
        <div className="split__columns">
          <div className="split__media">{media}</div>
          <div className="split__text">
            <div className="intro">{children}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ReachFeature() {
  return (
    <SplitFeature id="reach" labelledBy="reach-title" mediaSide="right" media={<ReachDashboard />}>
      <p className="eyebrow tone-green">{reach.eyebrow}</p>
      <h2 id="reach-title" className="heading-lg">
        {reach.title}
      </h2>
      <div className="copy">
        {reach.paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
      <div className="actions">
        <Button href={reach.primary.href} arrow>
          {reach.primary.label}
        </Button>
        <Button href={reach.secondary.href} variant="outline">
          {reach.secondary.label}
        </Button>
      </div>
    </SplitFeature>
  );
}

export function OutcomesFeature() {
  return (
    <SplitFeature labelledBy="outcomes-title" mediaSide="left" media={<EngagementChart />}>
      <h2 id="outcomes-title" className="heading-lg">
        {outcomes.title}
      </h2>
      <ul>
        {outcomes.bullets.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="actions">
        <Button href={outcomes.cta.href} arrow>
          {outcomes.cta.label}
        </Button>
      </div>
    </SplitFeature>
  );
}
