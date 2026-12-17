import {FormEvent, useEffect, useRef, useState} from 'react';
import {
  PHONE_DISPLAY,
  PHONE_INTL,
  PHONE_TEL,
  SERVICE_OPTIONS,
  ServiceOption,
} from '../constants';
import {CopyNumberButton} from './CopyNumberButton';
import {MessageIcon} from './Icons';

interface BookingSectionProps {
  selectedService: ServiceOption;
  onSelectService: (service: ServiceOption) => void;
  onFormFocusChange: (focused: boolean) => void;
}

interface FieldErrors {
  name: boolean;
  phone: boolean;
  zip: boolean;
}

export function BookingSection({
  selectedService,
  onSelectService,
  onFormFocusChange,
}: BookingSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [zip, setZip] = useState('');
  const [when, setWhen] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({name: false, phone: false, zip: false});
  const [composedText, setComposedText] = useState<string | null>(null);
  const [copiedMsg, setCopiedMsg] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const zipRef = useRef<HTMLInputElement>(null);
  const composedRef = useRef<HTMLDivElement>(null);
  const copyTimerRef = useRef<number | null>(null);
  const blurTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      if (blurTimerRef.current !== null) {
        window.clearTimeout(blurTimerRef.current);
      }
    };
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    let digits = phone.replace(/\D/g, '');
    if (digits.length === 11 && digits[0] === '1') {
      digits = digits.slice(1);
    }
    const trimmedZip = zip.trim();

    const nameBad = trimmedName.length < 2;
    const phoneBad = digits.length !== 10;
    const zipBad = !/^\d{5}$/.test(trimmedZip);

    setErrors({name: nameBad, phone: phoneBad, zip: zipBad});

    if (nameBad || phoneBad || zipBad) {
      setComposedText(null);
      if (nameBad) {
        nameRef.current?.focus();
      } else if (phoneBad) {
        phoneRef.current?.focus();
      } else if (zipBad) {
        zipRef.current?.focus();
      }
      return;
    }

    const lines = [
      `Hi United HVAC, this is ${trimmedName}.`,
      `I need: ${selectedService}`,
      `ZIP: ${trimmedZip}`,
      `Best number: ${phone.trim()}`,
    ];
    const trimmedWhen = when.trim();
    const trimmedNotes = notes.trim();
    if (trimmedWhen) {
      lines.push(`Preferred timing: ${trimmedWhen}`);
    }
    if (trimmedNotes) {
      lines.push(`Details: ${trimmedNotes}`);
    }

    const body = lines.join('\n');
    setComposedText(body);

    window.setTimeout(() => {
      composedRef.current?.scrollIntoView({behavior: 'smooth', block: 'nearest'});
    }, 0);
  };

  const handleCopyMessage = () => {
    if (!composedText) return;
    const markCopied = () => {
      setCopiedMsg(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopiedMsg(false), 1800);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(composedText).then(markCopied).catch(markCopied);
    } else {
      markCopied();
    }
  };

  const handleFocusIn = () => {
    if (blurTimerRef.current !== null) {
      window.clearTimeout(blurTimerRef.current);
    }
    onFormFocusChange(true);
  };

  const handleFocusOut = () => {
    if (blurTimerRef.current !== null) {
      window.clearTimeout(blurTimerRef.current);
    }
    blurTimerRef.current = window.setTimeout(() => {
      onFormFocusChange(false);
    }, 150);
  };

  return (
    <section className="site-section book" id="book">
      <div className="wrap book-grid">
        <div className="side">
          <div className="arc" aria-hidden="true" />
          <h2>Request service by text.</h2>
          <p>
            Choose a service, add your details, and this form prepares a text message to United
            HVAC. Nothing is sent until you press send in your own messaging app.
          </p>
          <p>Rather talk?</p>
          <a className="side-phone" href={PHONE_TEL}>
            {PHONE_DISPLAY}
          </a>
          <br />
          <CopyNumberButton />
        </div>

        <form
          className="book-form"
          onSubmit={handleSubmit}
          onFocus={handleFocusIn}
          onBlur={handleFocusOut}
          noValidate
        >
          <fieldset>
            <legend>What do you need?</legend>
            <div className="chips">
              {SERVICE_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  className="chip"
                  aria-pressed={selectedService === option}
                  onClick={() => onSelectService(option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="fields">
            <div className={`field${errors.name ? ' invalid' : ''}`}>
              <label htmlFor="name">Your name</label>
              <input
                ref={nameRef}
                type="text"
                id="name"
                autoComplete="name"
                placeholder="Full name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({...prev, name: false}));
                }}
              />
              <p className="err">Please add your name.</p>
            </div>

            <div className={`field${errors.phone ? ' invalid' : ''}`}>
              <label htmlFor="phone">Mobile phone</label>
              <input
                ref={phoneRef}
                type="tel"
                id="phone"
                autoComplete="tel"
                inputMode="tel"
                placeholder="(407) 555-0100"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors((prev) => ({...prev, phone: false}));
                }}
              />
              <p className="err">Please add a valid 10-digit phone number.</p>
            </div>

            <div className={`field${errors.zip ? ' invalid' : ''}`}>
              <label htmlFor="zip">ZIP code</label>
              <input
                ref={zipRef}
                type="text"
                id="zip"
                inputMode="numeric"
                autoComplete="postal-code"
                maxLength={5}
                placeholder="32801"
                value={zip}
                onChange={(e) => {
                  setZip(e.target.value);
                  if (errors.zip) setErrors((prev) => ({...prev, zip: false}));
                }}
              />
              <p className="err">Please add your 5-digit ZIP code.</p>
            </div>

            <div className="field">
              <label htmlFor="when">
                Preferred timing <span className="optional-note">(optional)</span>
              </label>
              <input
                type="text"
                id="when"
                placeholder="e.g. Tomorrow morning"
                value={when}
                onChange={(e) => setWhen(e.target.value)}
              />
            </div>

            <div className="field full">
              <label htmlFor="notes">
                What is the system doing? <span className="optional-note">(optional)</span>
              </label>
              <textarea
                id="notes"
                placeholder="Blowing warm air since yesterday, thermostat set to 74…"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </div>

          <button className="btn btn-primary submit-btn" type="submit">
            <MessageIcon />
            Prepare my text to {PHONE_DISPLAY}
          </button>

          <p className="consent">
            By preparing this text you agree to be contacted by United HVAC LLC about your request,
            including by call or text. Message and data rates may apply. Your request is not sent
            until you press send in your messaging app.
          </p>

          <div
            ref={composedRef}
            className={`composed${composedText ? ' show' : ''}`}
            role="status"
          >
            <b>Your text is ready — not sent yet.</b>
            <pre>{composedText ?? ''}</pre>
            <div className="row">
              <a
                className="btn btn-teal"
                href={
                  composedText
                    ? `sms:${PHONE_INTL}?&body=${encodeURIComponent(composedText)}`
                    : `sms:${PHONE_INTL}`
                }
              >
                Open in my text app
              </a>
              <button className="btn btn-ghost" type="button" onClick={handleCopyMessage}>
                {copiedMsg ? 'Copied ✓' : 'Copy message'}
              </button>
              <a className="btn btn-ghost" href={PHONE_TEL}>
                Call instead
              </a>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
