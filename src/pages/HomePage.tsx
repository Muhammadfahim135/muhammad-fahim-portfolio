import { useState } from 'react';
import { About } from '../components/About';
import { CertificateDialog } from '../components/CertificateDialog';
import { Contact } from '../components/Contact';
import { Education } from '../components/Education';
import { Experience } from '../components/Experience';
import { Hero } from '../components/Hero';
import { Layout } from '../components/Layout';
import { Projects } from '../components/Projects';
import { Skills } from '../components/Skills';
import type { Certificate } from '../content';

export function HomePage() {
  const [certificate, setCertificate] = useState<Certificate['id'] | null>(null);

  return (
    <Layout page="home">
      <Hero />
      <Projects />
      <About />
      <Skills />
      <Experience onOpenCertificate={setCertificate} />
      <Education onOpenCertificate={setCertificate} />
      <Contact />
      <CertificateDialog id={certificate} onClose={() => setCertificate(null)} />
    </Layout>
  );
}
