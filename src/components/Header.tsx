import {useState} from 'react';
import {PHONE_DISPLAY, PHONE_TEL} from '../constants';
import {SunHorizonIcon} from './Icons';

export function Header() {
  const [showConceptBar, setShowConceptBar] = useState(true);

  return (
    <>
      {showConceptBar && (
        <div className="concept">
          <div className="wrap">
            <p>
              <strong>Concept preview</strong> for United HVAC LLC. Photos and license number are
              placeholders to be replaced before launch.
            </p>
            <button
              type="button"
              onClick={() => setShowConceptBar(false)}
              aria-label="Dismiss concept preview note"
            >
              ×
            </button>
          </div>
        </div>
      )}

      <header className="site-header">
        <div className="wrap head">
          <a className="brand" href="#top" aria-label="United HVAC LLC, Orlando Florida">
            <span className="mark" aria-hidden="true">
              <SunHorizonIcon />
            </span>
            <span>
              <b>United HVAC LLC</b>
              <span>Orlando, Florida</span>
            </span>
          </a>
          <div className="head-actions">
            <a className="head-phone" href={PHONE_TEL}>
              {PHONE_DISPLAY}
            </a>
            <a className="btn btn-primary" href="#book">
              Book service
            </a>
          </div>
        </div>
      </header>
    </>
  );
}
