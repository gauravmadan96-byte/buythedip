/** Official Instagram embed player for a reel. Loads lazily. */
export function InstagramReel({ id, title, className = '' }: { id: string; title: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-white ${className}`}>
      <iframe
        src={`https://www.instagram.com/reel/${id}/embed/`}
        title={title}
        loading="lazy"
        allow="autoplay; encrypted-media; picture-in-picture; clipboard-write"
        allowFullScreen
        scrolling="no"
        className="absolute inset-0 h-full w-full border-0"
      />
    </div>
  );
}
