import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="container-x flex flex-col items-center py-24 text-center sm:py-32">
      <p className="display text-[clamp(8rem,28vw,22rem)] leading-none text-outline text-accent">404</p>
      <h1 className="display -mt-4 text-5xl sm:text-7xl">Out of style</h1>
      <p className="mt-6 max-w-md text-mute">
        The page you&apos;re looking for has moved, sold out, or never existed.
      </p>
      <Link href="/shop" className="btn-accent mt-10">
        Back to the shop
      </Link>
    </div>
  );
}
