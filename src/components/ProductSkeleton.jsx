export default function ProductSkeleton() {
  return (
    <div aria-hidden="true">
      <div className="skeleton aspect-[4/5] w-full" />
      <div className="skeleton mt-4 h-4 w-3/4" />
      <div className="skeleton mt-2 h-3 w-1/3" />
      <div className="skeleton mt-3 h-5 w-1/4" />
      <div className="skeleton mt-4 h-11 w-full" />
    </div>
  );
}
