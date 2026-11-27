export function AreasMarquee() {
  const items = [
    "Karanjade",
    "Panvel",
    "Kalundre",
    "New Panvel",
    "Old Panvel",
    "Kharghar",
    "Kamothe",
  ];
  const row = [...items, ...items];

  return (
    <div className="overflow-hidden border-y border-brand/10 bg-brand py-4">
      <div className="marquee-track flex w-max items-center">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center" aria-hidden={copy === 1}>
            {row.map((item, index) => (
              <span
                key={`${copy}-${item}-${index}`}
                className="flex items-center gap-6 px-6 font-display text-lg font-medium text-cream/80 sm:text-xl"
              >
                {item}
                <span className="text-gold">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
