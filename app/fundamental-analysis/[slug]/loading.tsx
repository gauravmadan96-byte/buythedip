export default function Loading() {
  return (
    <div className="container animate-pulse py-10" aria-busy="true" aria-label="Loading analysis">
      <div className="h-4 w-64 rounded bg-navy-800" />
      <div className="mt-6 h-10 w-96 max-w-full rounded bg-navy-800" />
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="h-80 rounded-xl bg-navy-800" />
        <div className="h-80 rounded-xl bg-navy-800" />
      </div>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-40 rounded-xl bg-navy-800" />
        ))}
      </div>
    </div>
  );
}
