import {useEffect, useRef, useState} from 'react';
import {PHONE_DISPLAY, PHONE_INTL, PHONE_TEL} from '../constants';
import {CopyNumberButton} from './CopyNumberButton';
import {CalendarIcon, MessageIcon, PhoneIcon} from './Icons';

export type LegalModalType = 'privacy' | 'terms' | null;

const FAQ_ITEMS = [
  {
    q: 'Where does United HVAC work?',
    a: 'United HVAC LLC serves Orlando, Florida. If you are nearby and unsure whether you are in range, call or text 407-484-5013 with your ZIP code and ask.',
  },
  {
    q: 'How does the request form work?',
    a: 'The form prepares a text message with your service choice and details. It opens in your own messaging app addressed to 407-484-5013, and nothing is sent until you press send. You can also copy the message or just call.',
  },
  {
    q: 'What should I include in my request?',
    a: 'Your name, mobile number, ZIP code, and a short description of what the system is doing — warm air, no airflow, unusual noise, or water near the unit all help.',
  },
  {
    q: 'How is United HVAC rated?',
    a: 'United HVAC LLC is rated 5.0 stars across 93 Google reviews. You can also find the business on Instagram at @unitedhvac26.',
  },
];

interface FaqAndFooterProps {
  activeModal: LegalModalType;
  onOpenModal: (type: Exclude<LegalModalType, null>) => void;
  onCloseModal: () => void;
  hideDock: boolean;
}

export function FaqAndFooter({
  activeModal,
  onOpenModal,
  onCloseModal,
  hideDock,
}: FaqAndFooterProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (activeModal) {
      closeButtonRef.current?.focus();
    }
  }, [activeModal]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeModal) {
        onCloseModal();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [activeModal, onCloseModal]);

  return (
    <>
      {/* FAQ */}
      <section className="site-section">
        <div className="wrap">
          <div className="sec-head">
            <div className="arc" aria-hidden="true" />
            <h2>Common questions.</h2>
          </div>
          <div className="faq-list">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.q} className={`faq${isOpen ? ' open' : ''}`}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  >
                    {item.q}
                    <span className="plus">+</span>
                  </button>
                  <div className="ans">{item.a}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL */}
      <section className="site-section pt-0">
        <div className="wrap">
          <div className="final">
            <h2>Hot house? Start here.</h2>
            <p>Call or text United HVAC LLC in Orlando and tell us what your system is doing.</p>
            <div className="hero-ctas">
              <a className="btn btn-primary" href={PHONE_TEL}>
                Call {PHONE_DISPLAY}
              </a>
              <a className="btn btn-ghost" href="#book">
                Request service
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="wrap">
          <div className="foot-grid">
            <div>
              <b>United HVAC LLC</b>
              <br />
              Orlando, Florida
              <br />
              <a href={PHONE_TEL}>{PHONE_DISPLAY}</a> <CopyNumberButton />
              <br />
              Instagram: @unitedhvac26
            </div>
            <div>
              <div className="legal-links">
                <button type="button" onClick={() => onOpenModal('privacy')}>
                  Privacy Policy
                </button>
                <button type="button" onClick={() => onOpenModal('terms')}>
                  Terms &amp; Conditions
                </button>
              </div>
              <p className="lic">Florida HVAC license #: to be added before launch.</p>
              <p className="lic">Concept preview. Photos are placeholders.</p>
            </div>
          </div>
        </div>
      </footer>

      {/* MOBILE DOCK */}
      <nav className={`dock${hideDock ? ' hide' : ''}`} aria-label="Quick contact">
        <a
          className="call"
          href={PHONE_TEL}
          aria-label={`Call United HVAC at ${PHONE_DISPLAY}`}
        >
          <PhoneIcon />
        </a>
        <a
          href={`sms:${PHONE_INTL}?&body=${encodeURIComponent(
            'Hi United HVAC, I need service in Orlando.'
          )}`}
          aria-label="Text United HVAC"
        >
          <MessageIcon />
        </a>
        <a href="#book" aria-label="Book service">
          <CalendarIcon />
        </a>
      </nav>

      {/* LEGAL MODAL */}
      <div
        className={`modal${activeModal ? ' show' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modalTitle"
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            onCloseModal();
          }
        }}
      >
        <div className="modal-card">
          <button
            ref={closeButtonRef}
            className="modal-close"
            type="button"
            onClick={onCloseModal}
            aria-label="Close"
          >
            ×
          </button>
          <h2 id="modalTitle">
            {activeModal === 'privacy'
              ? 'Privacy Policy'
              : activeModal === 'terms'
                ? 'Terms & Conditions'
                : ''}
          </h2>
          <div>
            {activeModal === 'privacy' && (
              <>
                <p>
                  United HVAC LLC uses the details you provide in a service request — name, phone
                  number, ZIP code, and a description of the problem — only to respond to that
                  request and arrange service.
                </p>
                <p>
                  This concept page does not collect or store form submissions on a server. The
                  request form prepares a text message in your own messaging app; it is sent only
                  when you press send.
                </p>
                <p>To ask about information you have shared, call or text 407-484-5013.</p>
              </>
            )}
            {activeModal === 'terms' && (
              <>
                <p>
                  Service details, pricing, and scheduling are confirmed directly with United HVAC
                  LLC by phone or text before work begins. Nothing on this concept page is a quote
                  or a guarantee of availability.
                </p>
                <p>
                  By preparing a service-request text you agree to be contacted about your request,
                  including by call or text. Message and data rates may apply.
                </p>
                <p>Florida HVAC license number to be added before launch.</p>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
