import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';

import styles from './index.module.css';

type Example = {slug: string; title: ReactNode; description: ReactNode};

const examples: Example[] = [
  {
    slug: 'kline',
    title: <Translate id="examples.kline.title">K-line</Translate>,
    description: (
      <Translate id="examples.kline.desc">
        Main and sub indicators, drawing tools, crosshair and simulated real-time updates.
      </Translate>
    ),
  },
  {
    slug: 'linked-kline',
    title: <Translate id="examples.linked.title">Linked charts</Translate>,
    description: (
      <Translate id="examples.linked.desc">
        Three charts that share the interval and indicators, with pan, zoom and crosshair in sync.
      </Translate>
    ),
  },
  {
    slug: 'mini-kline',
    title: <Translate id="examples.mini.title">Mini K-line</Translate>,
    description: (
      <Translate id="examples.mini.desc">
        A fixed-height candlestick chart that only pans horizontally.
      </Translate>
    ),
  },
  {
    slug: 'painting',
    title: <Translate id="examples.painting.title">Painting</Translate>,
    description: (
      <Translate id="examples.painting.desc">
        The flexi_painting primitives and their use in chart drawing.
      </Translate>
    ),
  },
];

function ExampleCards(): ReactNode {
  return (
    <div className={styles.grid}>
      {examples.map(({slug, title, description}) => (
        <Link key={slug} to={`/examples/${slug}`} className={styles.card}>
          <Heading as="h3">{title}</Heading>
          <p>{description}</p>
        </Link>
      ))}
    </div>
  );
}

export default function Examples(): ReactNode {
  return (
    <Layout
      title={translate({id: 'examples.meta.title', message: 'Examples'})}
      description={translate({
        id: 'examples.meta.description',
        message: 'Runnable FlexiKline examples.',
      })}>
      <main className="container margin-vert--lg">
        <Heading as="h1">
          <Translate id="examples.heading">Examples</Translate>
        </Heading>
        <ExampleCards />
      </main>
    </Layout>
  );
}
