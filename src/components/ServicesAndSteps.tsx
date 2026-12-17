import {PHONE_DISPLAY, PHONE_TEL, ServiceOption} from '../constants';
import {CheckIcon, FlameIcon, SnowflakeIcon, WrenchIcon} from './Icons';

interface ServicesAndStepsProps {
  onSelectService: (service: ServiceOption) => void;
}

const SYMPTOMS = [
  'Air blowing warm or barely moving',
  'System running constantly but not cooling',
  'Water around the indoor unit',
  'Strange noises, smells, or short cycling',
  'An older system you are thinking of replacing',
];

export function ServicesAndSteps({onSelectService}: ServicesAndStepsProps) {
  return (
    <>
      {/* TRUST */}
      <div className="trust">
        <div className="wrap trust-grid">
          <div>
            <b>5.0 ★</b>
            <span>Google rating</span>
          </div>
          <div>
            <b>93</b>
            <span>Google reviews</span>
          </div>
          <div>
            <b>Orlando, FL</b>
            <span>Service area</span>
          </div>
          <div>
            <b>@unitedhvac26</b>
            <span>On Instagram</span>
          </div>
        </div>
      </div>

      {/* PROBLEM */}
      <section className="site-section problem">
        <div className="wrap problem-grid">
          <div>
            <div className="arc" aria-hidden="true" />
            <h2>When the AC quits, the house tells you fast.</h2>
            <p>
              In Orlando, a warm house is not a small inconvenience. If your system is blowing warm
              air, running without cooling, or has stopped altogether, the fastest next step is a
              call or a text with what you are seeing.
            </p>
            <a className="btn btn-teal" href={PHONE_TEL}>
              Call {PHONE_DISPLAY}
            </a>
          </div>
          <ul className="checks">
            {SYMPTOMS.map((item) => (
              <li key={item}>
                <CheckIcon />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SERVICES */}
      <section className="site-section" id="services">
        <div className="wrap">
          <div className="sec-head">
            <div className="arc" aria-hidden="true" />
            <h2>Heating and cooling, covered.</h2>
            <p>
              Pick what you need below. Your choice carries straight into the request form, so there
              is nothing to retype.
            </p>
          </div>
          <div className="svc-grid">
            <article className="svc">
              <SnowflakeIcon />
              <h3>AC repair</h3>
              <p>
                Warm air, weak airflow, or a system that will not start. Describe the symptoms and
                we will arrange a visit to diagnose it.
              </p>
              <button type="button" onClick={() => onSelectService('AC repair')}>
                Request AC repair →
              </button>
            </article>
            <article className="svc">
              <FlameIcon />
              <h3>Heating service</h3>
              <p>
                Florida cold snaps still find the weak spots. If the heat is not keeping up, tell
                us what the system is doing.
              </p>
              <button type="button" onClick={() => onSelectService('Heating service')}>
                Request heating service →
              </button>
            </article>
            <article className="svc">
              <WrenchIcon />
              <h3>Maintenance &amp; replacement</h3>
              <p>
                Seasonal tune-ups to keep a system ready, or a conversation about replacing one that
                is past its best years.
              </p>
              <button type="button" onClick={() => onSelectService('Maintenance / replacement')}>
                Request maintenance →
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* STEPS */}
      <section className="site-section pt-0">
        <div className="wrap">
          <div className="steps">
            <h2>Three steps to a cooler house.</h2>
            <div className="step-grid">
              <div className="step">
                <div className="num">1</div>
                <h3>Call or text</h3>
                <p>
                  Reach United HVAC at {PHONE_DISPLAY}, or send the request form below as a text.
                </p>
              </div>
              <div className="step">
                <div className="num">2</div>
                <h3>Describe the problem</h3>
                <p>What the system is doing, your ZIP code, and the best number to reach you.</p>
              </div>
              <div className="step">
                <div className="num">3</div>
                <h3>We arrange the visit</h3>
                <p>We reply to confirm the details and set up service at your Orlando home.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROOF */}
      <section className="site-section pt-proof proof">
        <div className="wrap">
          <div className="big">5.0</div>
          <div className="stars" aria-hidden="true">
            ★★★★★
          </div>
          <p>
            Rated 5.0 stars across 93 Google reviews for United HVAC LLC in Orlando, Florida.
          </p>
        </div>
      </section>
    </>
  );
}
