import type {ReactNode} from 'react';
import Translate from '@docusaurus/Translate';

import styles from './styles.module.css';

type Props = {
  /** Route inside the demo app, for example `/kline`. */
  route: string;
  height?: number;
  /** Screenshot path prefix; `<poster>-light.png` and `<poster>-dark.png`. */
  poster?: string;
  title?: string;
};

// The screenshot placeholder; the runnable iframe is added together with the demo build.
export default function FlutterDemo({route, height = 560, title}: Props): ReactNode {
  return (
    <div className={styles.frame} style={{height}} data-route={route} aria-label={title}>
      <span className={styles.label}>
        <Translate id="demo.placeholder">Interactive demo</Translate>
      </span>
    </div>
  );
}
