import InsightVideos from './InsightVideos';
import { EditorialHeading, InsightImage } from './InsightPrimitives';

const images = [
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
      {[{ href: '#media-news', label: 'News' }, { href: '#media-images', label: 'Images' }, { href: '#video-insights', label: 'Videos' }].map((item) => <a key={item.href} href={item.href} className="inline-flex min-h-11 items-center border border-ssp-green/20 px-5 text-sm font-semibold text-ssp-green hover:bg-ssp-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-ssp-gold">{item.label}</a>)}
    </nav>
    <section id="media-news" aria-labelledby="media-news-title" className="scroll-mt-28 bg-ssp-cream py-16 md:py-24"><div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12"><div id="media-news-title"><EditorialHeading eyebrow="MEDIA / NEWS" title="Latest news" description="News and announcements will appear here when available." /></div></div></section>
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
