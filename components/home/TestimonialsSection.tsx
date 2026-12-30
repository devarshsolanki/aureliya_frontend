import { reveal } from "../../utils/reveal";
export function TestimonialsSection({ ctx }) {
  const reviews = ctx.store.products
    .flatMap((x) => x.reviews)
    .slice(0, 3)
    .map((r, i) => (
      <article key={i} className="box">
        {"★".repeat(r.stars)}
        <p>{r.body}</p>
        <b>{r.user.name}</b>
      </article>
    ));
  return (
    <section className="max-w-7xl w-full mx-auto px-page-margin py-12">
      <h2
        ref={reveal}
        className="font-headline text-headline-md text-primary-deep mb-6"
      >
        Verified Customer Reviews
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {reviews.length ? (
          reviews
        ) : (
          <p>Be the first to review a delivered purchase.</p>
        )}
      </div>
    </section>
  );
}
