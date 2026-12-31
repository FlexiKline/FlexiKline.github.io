import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Translate, {translate} from '@docusaurus/Translate';
import CopyCommand from '@site/src/components/CopyCommand';
import FlutterDemo from '@site/src/components/FlutterDemo';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import HomepagePackages from '@site/src/components/HomepagePackages';

import styles from './index.module.css';

export default function Home(): ReactNode {
  return (
    <Layout
      title={translate({
        id: 'home.meta.title',
        message: 'Flutter K-line chart framework',
      })}
      description={translate({
        id: 'home.meta.description',
        message:
          'FlexiKline is a Flutter candlestick (K-line) chart framework for stock and crypto markets. Indicators, drawing tools, styles and gestures are all replaceable.',
      })}>
      <header className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <div>
            <Heading as="h1" className={styles.title}>
              FlexiKline
            </Heading>
            <p className={styles.tagline}>
              <Translate id="home.hero.tagline">
                A Flutter K-line chart framework for stock and crypto markets. Indicators, drawing
                tools, styles and gestures are all replaceable extension points.
              </Translate>
            </p>
            <CopyCommand command="flutter pub add flexi_kline" />
            <div className={styles.buttons}>
              <Link className="button button--primary button--lg" to="/docs/getting-started">
                <Translate id="home.hero.getStarted">Get Started</Translate>
              </Link>
              <Link
                className="button button--secondary button--lg"
                href="https://github.com/FlexiKline/FlexiKline">
                GitHub
              </Link>
            </div>
          </div>
          <FlutterDemo
            route="/kline"
            poster="/img/examples/kline"
            title={translate({id: 'home.demo.title', message: 'FlexiKline demo'})}
          />
        </div>
      </header>
      <main>
        <HomepageFeatures />
        <HomepagePackages />
      </main>
    </Layout>
  );
}
