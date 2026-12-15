export function CaseShots({
  shots,
  layout = "wide",
}: {
  shots: { src: string; alt: string; caption: string }[];
  layout?: "wide" | "phone" | "pair";
}) {
  return (
    <div className={`case-shots ${layout}`}>
      {shots.map((shot) => (
        <figure key={shot.src}>
          <img src={shot.src} alt={shot.alt} />
          <figcaption>{shot.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
