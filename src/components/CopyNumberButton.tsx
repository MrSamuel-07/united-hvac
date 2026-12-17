import {useEffect, useRef, useState} from 'react';
import {PHONE_DISPLAY} from '../constants';

export function CopyNumberButton() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = () => {
    const markCopied = () => {
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setCopied(false), 1800);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(PHONE_DISPLAY).then(markCopied).catch(markCopied);
    } else {
      markCopied();
    }
  };

  return (
    <button className="copy-num" type="button" onClick={handleCopy}>
      {copied ? 'Copied ✓' : 'Copy number'}
    </button>
  );
}
