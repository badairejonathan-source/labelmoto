import Image from 'next/image';

type ScooterSheetHeroImageProps = {
  src: string;
  alt: string;
};

/** Présentation grand format des scooters, inspirée des fiches Honda Forza et PCX. */
export default function ScooterSheetHeroImage({ src, alt }: ScooterSheetHeroImageProps) {
  return (
    <div className="mb-8 flex h-[300px] w-full items-center justify-center bg-white sm:h-[420px] md:h-[560px]">
      <div className="relative h-full w-full max-w-[1100px]">
        <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 1030px"
          className="object-contain"
          quality={85}
        />
      </div>
    </div>
  );
}
