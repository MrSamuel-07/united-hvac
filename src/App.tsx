/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import {BookingSection} from './components/BookingSection';
import {FaqAndFooter, LegalModalType} from './components/FaqAndFooter';
import {Header} from './components/Header';
import {Hero} from './components/Hero';
import {ServicesAndSteps} from './components/ServicesAndSteps';
import {ServiceOption} from './constants';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceOption>('AC repair');
  const [isFormFocused, setIsFormFocused] = useState(false);
  const [activeModal, setActiveModal] = useState<LegalModalType>(null);

  const handleServiceSelectAndScroll = (service: ServiceOption) => {
    setSelectedService(service);
    document.getElementById('book')?.scrollIntoView({behavior: 'smooth'});
  };

  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <ServicesAndSteps onSelectService={handleServiceSelectAndScroll} />
        <BookingSection
          selectedService={selectedService}
          onSelectService={setSelectedService}
          onFormFocusChange={setIsFormFocused}
        />
      </main>
      <FaqAndFooter
        activeModal={activeModal}
        onOpenModal={(type) => setActiveModal(type)}
        onCloseModal={() => setActiveModal(null)}
        hideDock={isFormFocused || activeModal !== null}
      />
    </>
  );
}
