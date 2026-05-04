const data = [
  { h: "6a", v: 35 }, { h: "7a", v: 65 }, { h: "8a", v: 90 },
  { h: "9a", v: 100 }, { h: "10a", v: 85 }, { h: "11a", v: 70 },
  { h: "12p", v: 80 }, { h: "1p", v: 55 }, { h: "2p", v: 25 },
];

export const PopularTimes = () => {
  return (
    <section className="py-20 bg-secondary/40">
      <div className="container max-w-4xl">
        <div className="text-center mb-10">
          <span className="text-accent font-medium tracking-[0.25em] uppercase text-xs">Popular Times · Sunday</span>
          <h2 className="font-display text-3xl md:text-4xl font-semibold mt-3">
            Best time to visit? <em className="text-primary not-italic">Right now.</em>
          </h2>
        </div>
        <div className="bg-card rounded-2xl p-8 shadow-card border border-border/50">
          <div className="flex items-end justify-between gap-2 md:gap-4 h-48">
            {data.map((d) => (
              <div key={d.h} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full bg-secondary rounded-t-md relative overflow-hidden" style={{ height: "100%" }}>
                  <div
                    className="absolute bottom-0 inset-x-0 bg-gradient-warm rounded-t-md transition-smooth hover:opacity-80"
                    style={{ height: `${d.v}%` }}
                  />
                </div>
                <span className="text-xs text-muted-foreground font-medium">{d.h}</span>
              </div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground text-center mt-6">
            Peak rush around <strong className="text-foreground">9 AM</strong> — arrive early for the freshest nihari.
          </p>
        </div>
      </div>
    </section>
  );
};
