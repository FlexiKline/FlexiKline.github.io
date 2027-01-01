import type {ReactNode} from 'react';
import Heading from '@theme/Heading';
import Translate from '@docusaurus/Translate';

import styles from './styles.module.css';

type Feature = {
  id: string;
  title: ReactNode;
  description: ReactNode;
  icon: ReactNode;
};

const svgProps = {
  width: 40,
  height: 40,
  viewBox: '0 0 40 40',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const;

const features: Feature[] = [
  {
    id: 'indicators',
    title: <Translate id="home.feature.indicators.title">Indicator framework</Translate>,
    description: (
      <Translate id="home.feature.indicators.desc">
        Direct, computed and external indicators. Calculation is decoupled from painting and
        testable on its own, and indicators can animate.
      </Translate>
    ),
    icon: (
      <svg {...svgProps}>
        <path d="M5 33V7" />
        <path d="M5 33h30" />
        <path d="M9 26l7-9 6 5 11-14" />
      </svg>
    ),
  },
  {
    id: 'draw-tools',
    title: <Translate id="home.feature.drawTools.title">Drawing tool framework</Translate>,
    description: (
      <Translate id="home.feature.drawTools.desc">
        Implement DrawObject for your own shape and hit test. The draw tools package ships a range of tools.
      </Translate>
    ),
    icon: (
      <svg {...svgProps}>
        <circle cx="9" cy="30" r="3.5" />
        <circle cx="31" cy="10" r="3.5" />
        <path d="M11.5 27.5l17-15" />
      </svg>
    ),
  },
  {
    id: 'config',
    title: <Translate id="home.feature.config.title">Everything configurable</Translate>,
    description: (
      <Translate id="home.feature.config.desc">
        Styles, params, indicators and drawings serialize as a whole. When to persist is up to
        your app.
      </Translate>
    ),
    icon: (
      <svg {...svgProps}>
        <path d="M6 12h28M6 20h28M6 28h28" />
        <circle cx="14" cy="12" r="3" fill="var(--fk-bg)" />
        <circle cx="27" cy="20" r="3" fill="var(--fk-bg)" />
        <circle cx="17" cy="28" r="3" fill="var(--fk-bg)" />
      </svg>
    ),
  },
  {
    id: 'gestures',
    title: <Translate id="home.feature.gestures.title">Gestures and platforms</Translate>,
    description: (
      <Translate id="home.feature.gestures.desc">
        Touch, mouse, trackpad and keyboard. Pan with inertia, pinch or wheel zoom, crosshair.
        Runs on Android, iOS, Web, macOS, Windows and Linux.
      </Translate>
    ),
    icon: (
      <svg {...svgProps}>
        <rect x="5" y="8" width="30" height="21" rx="3" />
        <path d="M15 34h10M20 29v5" />
        <path d="M12 18h16M16 14l-4 4 4 4M24 14l4 4-4 4" />
      </svg>
    ),
  },
];

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className={styles.grid}>
          {features.map(({id, title, description, icon}) => (
            <div key={id} className={styles.card}>
              <div className={styles.icon}>{icon}</div>
              <Heading as="h3">{title}</Heading>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
