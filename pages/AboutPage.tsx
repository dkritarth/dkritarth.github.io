import React from 'react';
import { PageLayout } from '../components/PageLayout';
import { About } from '../components/About';
import { Timeline } from '../components/Timeline';
import { SectionGapWave } from '../components/WaveSurface';

export const AboutPage: React.FC = () => {
  return (
    <PageLayout>
      <About />
      <SectionGapWave />
      <Timeline />
    </PageLayout>
  );
};
