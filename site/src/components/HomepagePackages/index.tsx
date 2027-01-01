import type {ReactNode} from 'react';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import Translate from '@docusaurus/Translate';

import styles from './styles.module.css';

type Pkg = {name: string; description: ReactNode};

const packages: Pkg[] = [
  {
    name: 'flexi_kline',
    description: (
      <Translate id="home.package.core">
        Core framework: chart widget and controller, indicator framework, crosshair and tooltip,
        gestures, theme and configuration.
      </Translate>
    ),
  },
  {
    name: 'flexi_painting',
    description: (
      <Translate id="home.package.painting">
        Painting primitives for custom-drawn widgets: cached labels, shaped borders, code-drawn
        icons.
      </Translate>
    ),
  },
  {
    name: 'flexi_kline_indicators',
    description: (
      <Translate id="home.package.indicators">
        Common technical indicators with incremental calculation.
      </Translate>
    ),
  },
  {
    name: 'flexi_kline_draw_tools',
    description: (
      <Translate id="home.package.drawTools">
        A range of drawing tools: lines, rectangle and channels, Fibonacci, Elliott waves.
      </Translate>
    ),
  },
];

export default function HomepagePackages(): ReactNode {
  return (
    <section className={styles.packages}>
      <div className="container">
        <Heading as="h2" className={styles.heading}>
          <Translate id="home.packages.title">Packages</Translate>
        </Heading>
        <div className={styles.grid}>
          {packages.map(({name, description}) => (
            <div key={name} className={styles.card}>
              <Heading as="h3">
                <Link href={`https://pub.dev/packages/${name}`}>{name}</Link>
              </Heading>
              <p>{description}</p>
              <Link href={`https://pub.dev/packages/${name}`}>
                <img
                  src={`https://img.shields.io/pub/v/${name}.svg`}
                  alt={`${name} version on pub.dev`}
                  height={20}
                />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
