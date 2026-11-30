import type { CertificateEntry } from '../data/certifications';
import CarouselCards, { type RailItem } from './kokonutui/carousel-cards';
import SectionSignpost from './SectionSignpost';
import { isSafeExternalUrl } from '../utils/portfolioFilters';

interface CertificationsProps {
  certificates: CertificateEntry[];
}

export default function Certifications({ certificates }: CertificationsProps) {
  const items: RailItem[] = certificates.map((certificate) => ({
    id: certificate.id,
    title: certificate.title,
    location: certificate.issuer,
    image: certificate.previewImage,
    imageAlt: certificate.previewAlt,
    badge: certificate.domain,
    dates: certificate.completionDate,
    showFavorite: false,
    ...(isSafeExternalUrl(certificate.verificationUrl)
      ? { href: certificate.verificationUrl }
      : {}),
  }));

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="certifications-section relative bg-[#000000] pb-24 pt-20 sm:pb-28 sm:pt-24 lg:pb-32 lg:pt-24"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <SectionSignpost label="CERTIFICATIONS" className="certifications-signpost mb-10 sm:mb-12" />
        <h2 id="certifications-heading" className="sr-only">Certifications</h2>
        <CarouselCards
          cardOrientation="landscape"
          className="dark certifications-carousel"
          eyebrow={`${certificates.length} verified credentials`}
          imageFit="contain"
          items={items}
          loop
          title="Certifications"
        />
      </div>
    </section>
  );
}
