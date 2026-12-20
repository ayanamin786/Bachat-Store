import Image from "next/image";

// FakeStore photos have white backgrounds. Multiply-blending them over a
// light panel makes the white disappear for a clean, editorial look.
// `unoptimized` loads the image straight from FakeStore, so the site does not
// depend on the Next.js image optimiser being able to reach that host.
export default function ProductImage({ src, alt, sizes, className = "", priority = false }) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes || "(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"}
      priority={priority}
      unoptimized
      className={`object-contain mix-blend-multiply ${className}`}
    />
  );
}
