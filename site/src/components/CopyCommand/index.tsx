import type {ReactNode} from 'react';
import {useState} from 'react';
import {translate} from '@docusaurus/Translate';

import styles from './styles.module.css';

export default function CopyCommand({command}: {command: string}): ReactNode {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(command).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };
  return (
    <div className={styles.box}>
      <code className={styles.command}>$ {command}</code>
      <button
        type="button"
        className={styles.copy}
        onClick={copy}
        aria-label={translate({
          id: 'home.copy.aria',
          message: 'Copy command',
        })}>
        {copied
          ? translate({id: 'home.copy.done', message: 'Copied'})
          : translate({id: 'home.copy.label', message: 'Copy'})}
      </button>
    </div>
  );
}
