import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import SectionHeader from '../shared/SectionHeader';
import Card from '../shared/Card';

interface Cert {
  id: string;
  title: string;
  issuer: string;
  issuerShort: string;
  date: string;
  category: 'ai-cloud' | 'foundational';
}

const certs: Cert[] = [
  { id: '1', title: 'Claude 101', issuer: 'Anthropic', issuerShort: 'Anthropic', date: 'May 2026', category: 'ai-cloud' },
  { id: '2', title: 'Claude Code 101', issuer: 'Anthropic', issuerShort: 'Anthropic', date: 'June 2026', category: 'ai-cloud' },
  { id: '3', title: 'Getting Started with AWS Cloud Essentials', issuer: 'Amazon Web Services', issuerShort: 'AWS', date: 'June 2026', category: 'ai-cloud' },
  { id: '4', title: 'Java (Basic)', issuer: 'HackerRank', issuerShort: 'HackerRank', date: 'June 2026', category: 'foundational' },
  { id: '5', title: 'SQL (Basic)', issuer: 'HackerRank', issuerShort: 'HackerRank', date: 'October 2025', category: 'foundational' },
  { id: '6', title: 'Programming in Java', issuer: 'NPTEL', issuerShort: 'NPTEL', date: 'April 2026', category: 'foundational' },
  { id: '7', title: 'Intro to Machine Learning', issuer: 'Kaggle', issuerShort: 'Kaggle', date: 'December 2026', category: 'foundational' },
];

const certImages: Record<string, string> = {
  '1': '/certificates/1.png',
  '2': '/certificates/2.png',
  '3': '/certificates/3.png',
  '4': '/certificates/4.png',
  '5': '/certificates/5.png',
  '6': '/certificates/6.png',
  '7': '/certificates/7.png',
};

const AnthropicLogo = () => (
  <svg role="img" viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="#FFFFFF" xmlns="http://www.w3.org/2000/svg">
    <title>Anthropic</title>
    <path d="M17.3041 3.541h-3.6718l6.696 16.918H24Zm-10.6082 0L0 20.459h3.7442l1.3693-3.5527h7.0052l1.3693 3.5528h3.7442L10.5363 3.5409Zm-.3712 10.2232 2.2914-5.9456 2.2914 5.9456Z" />
  </svg>
);

const AWSLogo = () => (
  <svg viewBox="0 0 304 182" className="h-6 shrink-0" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fill="#252F3E" d="M86.4,66.4c0,3.7,0.4,6.7,1.1,8.9c0.8,2.2,1.8,4.6,3.2,7.2c0.5,0.8,0.7,1.6,0.7,2.3c0,1-0.6,2-1.9,3l-6.3,4.2c-0.9,0.6-1.8,0.9-2.6,0.9c-1,0-2-0.5-3-1.4C76.2,90,75,88.4,74,86.8c-1-1.7-2-3.6-3.1-5.9c-7.8,9.2-17.6,13.8-29.4,13.8c-8.4,0-15.1-2.4-20-7.2c-4.9-4.8-7.4-11.2-7.4-19.2c0-8.5,3-15.4,9.1-20.6c6.1-5.2,14.2-7.8,24.5-7.8c3.4,0,6.9,0.3,10.6,0.8c3.7,0.5,7.5,1.3,11.5,2.2v-7.3c0-7.6-1.6-12.9-4.7-16c-3.2-3.1-8.6-4.6-16.3-4.6c-3.5,0-7.1,0.4-10.8,1.3c-3.7,0.9-7.3,2-10.8,3.4c-1.6,0.7-2.8,1.1-3.5,1.3c-0.7,0.2-1.2,0.3-1.6,0.3c-1.4,0-2.1-1-2.1-3.1v-4.9c0-1.6,0.2-2.8,0.7-3.5c0.5-0.7,1.4-1.4,2.8-2.1c3.5-1.8,7.7-3.3,12.6-4.5c4.9-1.3,10.1-1.9,15.6-1.9c11.9,0,20.6,2.7,26.2,8.1c5.5,5.4,8.3,13.6,8.3,24.6V66.4z M45.8,81.6c3.3,0,6.7-0.6,10.3-1.8c3.6-1.2,6.8-3.4,9.5-6.4c1.6-1.9,2.8-4,3.4-6.4c0.6-2.4,1-5.3,1-8.7v-4.2c-2.9-0.7-6-1.3-9.2-1.7c-3.2-0.4-6.3-0.6-9.4-0.6c-6.7,0-11.6,1.3-14.9,4c-3.3,2.7-4.9,6.5-4.9,11.5c0,4.7,1.2,8.2,3.7,10.6C37.7,80.4,41.2,81.6,45.8,81.6z M126.1,92.4c-1.8,0-3-0.3-3.8-1c-0.8-0.6-1.5-2-2.1-3.9L96.7,10.2c-0.6-2-0.9-3.3-0.9-4c0-1.6,0.8-2.5,2.4-2.5h9.8c1.9,0,3.2,0.3,3.9,1c0.8,0.6,1.4,2,2,3.9l16.8,66.2l15.6-66.2c0.5-2,1.1-3.3,1.9-3.9c0.8-0.6,2.2-1,4-1h8c1.9,0,3.2,0.3,4,1c0.8,0.6,1.5,2,1.9,3.9l15.8,67l17.3-67c0.6-2,1.3-3.3,2-3.9c0.8-0.6,2.1-1,3.9-1h9.3c1.6,0,2.5,0.8,2.5,2.5c0,0.5-0.1,1-0.2,1.6c-0.1,0.6-0.3,1.4-0.7,2.5l-24.1,77.3c-0.6,2-1.3,3.3-2.1,3.9c-0.8,0.6-2.1,1-3.8,1h-8.6c-1.9,0-3.2-0.3-4-1c-0.8-0.7-1.5-2-1.9-4L156,23l-15.4,64.4c-0.5,2-1.1,3.3-1.9,4c-0.8,0.7-2.2,1-4,1H126.1z M254.6,95.1c-5.2,0-10.4-0.6-15.4-1.8c-5-1.2-8.9-2.5-11.5-4c-1.6-0.9-2.7-1.9-3.1-2.8c-0.4-0.9-0.6-1.9-0.6-2.8v-5.1c0-2.1,0.8-3.1,2.3-3.1c0.6,0,1.2,0.1,1.8,0.3c0.6,0.2,1.5,0.6,2.5,1c3.4,1.5,7.1,2.7,11,3.5c4,0.8,7.9,1.2,11.9,1.2c6.3,0,11.2-1.1,14.6-3.3c3.4-2.2,5.2-5.4,5.2-9.5c0-2.8-0.9-5.1-2.7-7c-1.8-1.9-5.2-3.6-10.1-5.2L246,52c-7.3-2.3-12.7-5.7-16-10.2c-3.3-4.4-5-9.3-5-14.5c0-4.2,0.9-7.9,2.7-11.1c1.8-3.2,4.2-6,7.2-8.2c3-2.3,6.4-4,10.4-5.2c4-1.2,8.2-1.7,12.6-1.7c2.2,0,4.5,0.1,6.7,0.4c2.3,0.3,4.4,0.7,6.5,1.1c2,0.5,3.9,1,5.7,1.6c1.8,0.6,3.2,1.2,4.2,1.8c1.4,0.8,2.4,1.6,3,2.5c0.6,0.8,0.9,1.9,0.9,3.3v4.7c0,2.1-0.8,3.2-2.3,3.2c-0.8,0-2.1-0.4-3.8-1.2c-5.7-2.6-12.1-3.9-19.2-3.9c-5.7,0-10.2,0.9-13.3,2.8c-3.1,1.9-4.7,4.8-4.7,8.9c0,2.8,1,5.2,3,7.1c2,1.9,5.7,3.8,11,5.5l14.2,4.5c7.2,2.3,12.4,5.5,15.5,9.6c3.1,4.1,4.6,8.8,4.6,14c0,4.3-0.9,8.2-2.6,11.6c-1.8,3.4-4.2,6.4-7.3,8.8c-3.1,2.5-6.8,4.3-11.1,5.6C264.4,94.4,259.7,95.1,254.6,95.1z"/>
    <path fill="#FF9900" d="M273.5,143.7c-32.9,24.3-80.7,37.2-121.8,37.2c-57.6,0-109.5-21.3-148.7-56.7c-3.1-2.8-0.3-6.6,3.4-4.4c42.4,24.6,94.7,39.5,148.8,39.5c36.5,0,76.6-7.6,113.5-23.2C274.2,133.6,278.9,139.7,273.5,143.7z"/>
    <path fill="#FF9900" d="M287.2,128.1c-4.2-5.4-27.8-2.6-38.5-1.3c-3.2,0.4-3.7-2.4-0.8-4.5c18.8-13.2,49.7-9.4,53.3-5c3.6,4.5-1,35.4-18.6,50.2c-2.7,2.3-5.3,1.1-4.1-1.9C282.5,155.7,291.4,133.4,287.2,128.1z"/>
  </svg>
);

const HackerRankLogo = () => (
  <svg role="img" viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="#00EA64" xmlns="http://www.w3.org/2000/svg">
    <title>HackerRank</title>
    <path d="M0 0v24h24V0zm9.95 8.002h1.805c.061 0 .111.05.111.111v7.767c0 .061-.05.111-.11.111H9.95c-.061 0-.111-.05-.111-.11v-2.87H7.894v2.87c0 .06-.05.11-.11.11H5.976a.11.11 0 01-.11-.11V8.112c0-.06.05-.11.11-.11h1.806c.061 0 .11.05.11.11v2.869H9.84v-2.87c0-.06.05-.11.11-.11zm2.999 0h5.778c.061 0 .111.05.111.11v7.767a.11.11 0 01-.11.112h-5.78a.11.11 0 01-.11-.11V8.111c0-.06.05-.11.11-.11z" />
  </svg>
);

const NPTELLogo = () => (
  <img
    src="data:image/jpeg;base64,/9j/4QDORXhpZgAASUkqAAgAAAAHABIBAwABAAAAAQAAABoBBQABAAAAYgAAABsBBQABAAAAagAAACgBAwABAAAAAgAAADEBAgAGAAAAcgAAABMCAwABAAAAAQAAAGmHBAABAAAAeAAAAAAAAABIAAAAAQAAAEgAAAABAAAAYmZAdjEABgAAkAcABAAAADAyMTABkQcABAAAAAECAwAAoAcABAAAADAxMDABoAMAAQAAAP//AAACoAQAAQAAAJABAAADoAQAAQAAAJABAAAAAAAA/9sAQwAGBAUGBQQGBgUGBwcGCAoQCgoJCQoUDg8MEBcUGBgXFBYWGh0lHxobIxwWFiAsICMmJykqKRkfLTAtKDAlKCko/9sAQwEHBwcKCAoTCgoTKBoWGigoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgo/8AAEQgBkAGQAwEiAAIRAQMRAf/EAB0AAQABBQEBAQAAAAAAAAAAAAAHAgQFBggDAQn/xABVEAABAwMBBQQGAg0GDAUFAAABAAIDBAURBgcSITFBE1FhcQgUIjKBkXShFSMzNkJSYnKCsbKzwRYXNUOS0SQlJic3U1VzosLh8FRjZIOjNERFk+P/xAAbAQEAAgMBAQAAAAAAAAAAAAAAAgMBBAUGB//EADYRAAIBAwMDAAcHBAIDAAAAAAABAgMEERIhMQVBURMiMmFxsdEGFDWBkaHBFSNy4TM0Q1OC/9oADAMBAAIRAxEAPwDqlERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAEREAREQBERAfF84r70WIud/tltL21VZCyRvNmcuH6I4qE5xgsyeEZScnhLJlR4cl97+5aazaBaDUiLE4Yf60s9n5Zz9S2FtcKuiM9qfT1J6Zkw0+GQDg/BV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"
    alt="NPTEL"
    className="h-6 w-6 shrink-0 rounded object-contain"
    decoding="async"
  />
);
const KaggleLogo = () => (
  <svg role="img" viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="#20BEFF" xmlns="http://www.w3.org/2000/svg">
    <title>Kaggle</title>
    <path d="M18.825 23.859c-.022.092-.117.141-.281.141h-3.139c-.187 0-.351-.082-.492-.248l-5.178-6.589-1.448 1.374v5.111c0 .235-.117.352-.351.352H5.505c-.236 0-.354-.117-.354-.352V.353c0-.233.118-.353.354-.353h2.431c.234 0 .351.12.351.353v14.343l6.203-6.272c.165-.165.33-.246.495-.246h3.239c.144 0 .236.06.285.18.046.149.034.255-.036.315l-6.555 6.344 6.836 8.507c.095.104.117.208.07.358" />
  </svg>
);

const IssuerLogo = ({ issuer }: { issuer: string }) => {
  switch (issuer) {
    case 'Anthropic': return <AnthropicLogo />;
    case 'Amazon Web Services': return <AWSLogo />;
    case 'HackerRank': return <HackerRankLogo />;
    case 'NPTEL': return <NPTELLogo />;
    case 'Kaggle': return <KaggleLogo />;
    default:
      return (
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5">
          <span className="font-mono text-xs text-muted">{issuer[0]}</span>
        </div>
      );
  }
};

const isPdf = (path: string) => /\.pdf$/i.test(path);

const cardVariant = (i: number) => ({
  hidden: { opacity: 0, scale: 0.88, rotateX: 8 },
  visible: {
    opacity: 1, scale: 1, rotateX: 0,
    transition: { duration: 0.6, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }
  }
});

const Certifications = () => {
  const [modalId, setModalId] = useState<string | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalId(null);
    };
    if (modalId) window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [modalId]);

  const cert = certs.find(c => c.id === modalId);
  const imgSrc = modalId ? certImages[modalId] : '';

  return (
    <motion.section
      id="certifications"
      className="relative mx-auto max-w-container px-4 sm:px-6 py-section"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.05, margin: "0px 0px -50px 0px" }}
    >
      <SectionHeader num="04" title="Certifications" />

      <div className="grid gap-3 sm:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {certs.map((cert, i) => (
          <motion.div
            key={cert.id}
            variants={cardVariant(i)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05, margin: "0px 0px -50px 0px" }}
            className="h-full cursor-pointer"
            onClick={() => setModalId(cert.id)}
          >
            <Card className="flex flex-col border-l-[3px] border-l-accent h-full w-full min-h-[180px]">
              {/* Issuer header */}
              <div className="flex items-center gap-3">
                <IssuerLogo issuer={cert.issuer} />
                <span className="font-mono text-sm text-muted">{cert.issuer}</span>
              </div>

              {/* Title */}
              <h3 className="mt-3 font-display text-display-card font-bold text-primary leading-snug">
                {cert.title}
              </h3>

              {/* Date */}
              <p className="mt-1 font-mono text-sm text-muted">
                Issued: {cert.date}
              </p>

              {/* Spacer */}
              <div className="flex-1" />

              {/* CTA */}
              <motion.button
                onClick={() => setModalId(cert.id)}
                className="group/cta mt-4 inline-flex items-center gap-2 self-start font-mono text-xs uppercase tracking-[0.25em] text-accent transition hover:text-primary"
              >
                View Certificate
                <motion.span
                  className="inline-block"
                  initial={false}
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                >
                  â†’
                </motion.span>
              </motion.button>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {modalId && cert && imgSrc && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/70 backdrop-blur-md"
              onClick={() => setModalId(null)}
            />

            {/* Modal content */}
            <motion.div
              ref={modalRef}
              className="relative max-h-[90vh] max-w-[90vw] overflow-hidden rounded-2xl border border-white/10 bg-pitch shadow-2xl"
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Close button */}
              <button
                onClick={() => setModalId(null)}
                className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-pitch/90 text-muted backdrop-blur-sm transition hover:border-accent/50 hover:text-accent"
                aria-label="Close"
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                  <path d="M4 4l8 8M12 4l-8 8" />
                </svg>
              </button>

              {/* Certificate display */}
              {isPdf(imgSrc) ? (
                <embed src={imgSrc} type="application/pdf" className="max-h-[85vh] w-full" style={{ minHeight: '60vh' }} />
              ) : (
                <img
                  src={imgSrc}
                  alt={cert.title}
                  className="max-h-[85vh] w-auto object-contain"
                  loading="lazy"
                  decoding="async"
                />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};

export default Certifications;
