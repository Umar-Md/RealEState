import InsightVideos from './InsightVideos';
import { EditorialHeading, InsightImage } from './InsightPrimitives';
import { ArrowUpRight, Download, FileText } from 'lucide-react';
import { getProjectImageSrc } from '@/lib/project-image';

const images = [
  { src: '/images/01.jpeg', title: 'NIMZ location overview', alt: 'NIMZ Zaheerabad location overview graphic' },
  { src: '/images/02.jpeg', title: 'NIMZ growth corridor', alt: 'NIMZ Zaheerabad growth corridor graphic' },
  { src: '/images/03.jpeg', title: 'NIMZ investment insight', alt: 'NIMZ Zaheerabad investment and location insight graphic' },
  { src: '/images/04.jpeg', title: 'Central Park connectivity infographics', alt: 'Central Park location priority scoring infographics' },
  { src: '/images/CentralPark.png', title: 'Central Park', alt: 'Central Park site at Kohir X Roads' },
  { src: '/images/CentralPark.jpeg', title: 'Around the site', alt: 'Site photograph from the Central Park project collection' },
  { src: '/images/nimz-1.jpeg', title: 'NIMZ Zaheerabad', alt: 'Illustration of industrial development around NIMZ Zaheerabad' },
  { src: '/images/Home Page.jpeg', title: 'Regional landscape', alt: 'Regional landscape from the SSP image collection' },
  { src: '/images/1.webp', alt: 'SSP project gallery image' },
  { src: '/images/2.webp', alt: 'SSP project gallery image' },
  { src: '/images/3.webp', alt: 'SSP project gallery image' },
  { src: '/images/4.webp', alt: 'SSP project gallery image' },
  { src: '/images/5.jpg', alt: 'SSP project gallery image' },
  { src: '/images/6.jpg', alt: 'SSP project gallery image' },
  { src: '/images/7.jpg', alt: 'SSP project gallery image' },
  { src: '/images/8.jpg', alt: 'SSP project gallery image' },
  { src: '/images/9.jpg', alt: 'SSP project gallery image' },
  { src: '/images/10.png', alt: 'SSP project gallery image' },
  { src: '/images/3.png', alt: 'SSP project gallery image' },
  { src: '/images/5.png', alt: 'SSP project gallery image' },
  { src: '/images/6.png', alt: 'SSP project gallery image' },
  { src: '/images/Print Media 4.png', alt: 'SSP project gallery image' },
];

export default function InsightMedia() {
  return <>
    <nav aria-label="Media categories" className="mx-auto flex max-w-[1280px] flex-wrap gap-3 px-5 py-6 sm:px-8 lg:px-12">
      {[{ href: '#media-news', label: 'Documents' }, { href: '#media-images', label: 'Images' }, { href: '#video-insights', label: 'Videos' }].map((item) => <a key={item.href} href={item.href} className="inline-flex min-h-11 items-center border border-ssp-green/20 px-5 text-sm font-semibold text-ssp-green hover:bg-ssp-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-ssp-gold">{item.label}</a>)}
    </nav>
    <section id="media-news" aria-labelledby="media-news-title" className="scroll-mt-28 bg-ssp-cream py-16 md:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div id="media-news-title"><EditorialHeading eyebrow="MEDIA / DOCUMENTS" title="NIMZ reports and legal documents" description="View the supplied NIMZ report and legal copy directly or download it for reference." /></div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { title: 'NIMZ Report', src: '/docs/NIMZ-Report.pdf', filename: 'NIMZ-Report.pdf' },
            { title: 'EC Copy — NIMZ Zaheerabad', src: '/docs/EC Copy NIMZ Zaheerabad.pdf', filename: 'EC Copy NIMZ Zaheerabad.pdf' },
            { title: 'DMU Report', src: '/docs/DMU-Report.pdf', filename: 'DMU-Report.pdf' },
          ].map((document) => (
            <article key={document.filename} className="border-t-2 border-ssp-gold bg-white p-6">
              <FileText size={28} strokeWidth={1.4} className="text-ssp-green" aria-hidden="true" />
              <h3 className="mt-5 font-display text-2xl text-ssp-green">{document.title}</h3>
              <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-gray-500">PDF document</p>
              <div className="mt-5 flex flex-wrap gap-4">
                <a href={getProjectImageSrc(document.src)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ssp-green underline-offset-4 hover:underline">View <ArrowUpRight size={16} aria-hidden="true" /></a>
                <a href={getProjectImageSrc(document.src)} download={document.filename} className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ssp-green underline-offset-4 hover:underline"><Download size={16} aria-hidden="true" />Download</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
    <section id="media-images" className="scroll-mt-28 bg-ssp-cream py-16 md:py-24" aria-labelledby="media-images-title">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div id="media-images-title"><EditorialHeading eyebrow="MEDIA / IMAGES" title="Image gallery" description="Explore project photographs and regional illustrations from the SSP collection." /></div>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {images.map((item) => <figure key={item.src}><a href={item.src} target="_blank" rel="noopener noreferrer" aria-label={item.title ? `View full image: ${item.title}` : 'View full image'} className="relative block aspect-[4/3] overflow-hidden bg-ssp-green/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ssp-gold"><InsightImage src={item.src} alt={item.alt} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw" /></a>{item.title && <figcaption className="mt-2 font-display text-lg text-ssp-green">{item.title}</figcaption>}</figure>)}
        </div>
      </div>
    </section>
    <InsightVideos />
  </>;
}
