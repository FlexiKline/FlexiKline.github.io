import type {CSSProperties, ReactNode} from 'react';
import {useEffect, useId, useState} from 'react';
import {useColorMode} from '@docusaurus/theme-common';
import Translate, {translate} from '@docusaurus/Translate';

import styles from './styles.module.css';

type Props = {
  /** Route inside the demo app, for example `/kline`. */
  route: string;
  /** Screen height in px on wide viewports; defaults to a viewport-based height of at most 852. */
  height?: number;
  /** Screenshot path prefix; the component adds `-light.png` or `-dark.png`. */
  poster?: string;
  title?: string;
};

const RUN_EVENT = 'flexikline-demo-run';

export default function FlutterDemo({route, height, poster, title}: Props): ReactNode {
  const id = useId();
  const {colorMode} = useColorMode();
  const [running, setRunning] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);

  // Only one demo runs per page: starting one stops the others.
  useEffect(() => {
    const onRun = (event: Event) => {
      if ((event as CustomEvent<string>).detail !== id) setRunning(false);
    };
    window.addEventListener(RUN_EVENT, onRun);
    return () => window.removeEventListener(RUN_EVENT, onRun);
  }, [id]);

  const run = () => {
    window.dispatchEvent(new CustomEvent(RUN_EVENT, {detail: id}));
    setRunning(true);
  };

  const label = title ?? translate({id: 'demo.title', message: 'FlexiKline demo'});
  // The query goes before the hash: the demo reads `Uri.base.queryParameters` and matches routes by the hash.
  const src = `/playground/?embed=1&theme=${colorMode}#${route}`;

  const screenStyle = height ? ({'--fk-demo-h': `${height}px`} as CSSProperties) : undefined;

  return (
    <div>
      <div className={styles.phone}>
        <div className={styles.screen} style={screenStyle}>
          {running ? (
            <iframe
              key={colorMode}
              className={styles.iframe}
              src={src}
              title={label}
              loading="lazy"
            />
          ) : (
            <>
              {poster && !posterFailed && (
                <img
                  className={styles.poster}
                  src={`${poster}-${colorMode}.png`}
                  alt={label}
                  onError={() => setPosterFailed(true)}
                />
              )}
              <button type="button" className={`button button--primary button--lg ${styles.run}`} onClick={run}>
                <Translate id="demo.run">Run</Translate>
              </button>
            </>
          )}
        </div>
      </div>
      <p className={styles.hint}>
        <Translate id="demo.hint">
          Drag to pan. Use the mouse wheel or pinch to zoom.
        </Translate>{' '}
        <a href={`/playground/#${route}`} target="_blank" rel="noopener">
          <Translate id="demo.openFull">Open in a new page</Translate>
        </a>
      </p>
    </div>
  );
}
