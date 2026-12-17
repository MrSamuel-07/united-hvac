import {useState} from 'react';
import {PHONE_DISPLAY, PHONE_TEL} from '../constants';
import {CopyNumberButton} from './CopyNumberButton';
import {PhoneIcon} from './Icons';

function getDialMessage(temp: number): string {
  if (temp <= 70) {
    return 'Cool and crisp. Your system will work hard to hold that in Orlando heat.';
  }
  if (temp <= 74) {
    return 'A comfortable middle ground for most Orlando homes.';
  }
  if (temp <= 78) {
    return 'Easier on the system and the power bill, still comfortable with a fan.';
  }
  return 'Warm. If the house feels hotter than the thermostat says, something may be off.';
}

export function Hero() {
  const [thermostatTemp, setThermostatTemp] = useState(74);

  return (
    <div className="hero">
      <div className="wrap hero-grid">
        <div>
          <div className="name-row">
            <span className="biz">United HVAC LLC</span>
            <span className="rating">
              <span className="stars" aria-hidden="true">
                ★★★★★
              </span>{' '}
              5.0 <small>· 93 Google reviews</small>
            </span>
          </div>
          <h1>
            Orlando <span className="heat">heat,</span>
            <br />
            <span className="cool">handled.</span>
          </h1>
          <p className="lede">
            Air conditioning and heating service in Orlando, Florida. Tell us what your system is
            doing, and we will take it from there.
          </p>
          <p className="hero-meta">
            Serving Orlando, FL · Call or text <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
          </p>
          <div className="hero-ctas">
            <a className="btn btn-primary" href={PHONE_TEL}>
              <PhoneIcon />
              Call {PHONE_DISPLAY}
            </a>
            <a className="btn btn-ghost" href="#book">
              Request service
            </a>
            <CopyNumberButton />
          </div>
          <p className="hero-note">
            Prefer texting? Use the request form below and it opens a ready-to-send text to our
            number.
          </p>
        </div>

        <div className="sun-card">
          <div
            className="photo-ph"
            role="img"
            aria-label="Photo placeholder: United HVAC technician at work in Orlando"
          >
            <div>
              <b>Photo placeholder</b>
              <span>Real United HVAC job photo goes here before launch.</span>
            </div>
          </div>
          <div className="dial">
            <div className="dial-head">
              <b>Where do you keep the thermostat?</b>
              <span className="dial-temp">{thermostatTemp}°</span>
            </div>
            <input
              type="range"
              min={66}
              max={82}
              step={1}
              value={thermostatTemp}
              onChange={(e) => setThermostatTemp(Number(e.target.value))}
              aria-label="Thermostat temperature in degrees"
            />
            <p>{getDialMessage(thermostatTemp)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
