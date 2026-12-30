import { subscribeToNewsletter } from "../../services/customer";
import { values } from "../../utils/forms";
import { SubmitButton } from "../ui/FormControls";
import { reveal } from "../../utils/reveal";
export function NewsletterSection({ ctx }) {
  const { store, busy, run, toast } = ctx;
  const subscribe = (e) => {
    e.preventDefault();
    const d = values(e);
    run(async () => {
      await subscribeToNewsletter(d);
      toast(
        store.offer
          ? "Subscribed. Use AURELIYA15 on your first order."
          : "Subscribed successfully.",
      );
    });
  };
  return (
    <section className="max-w-7xl w-full mx-auto px-page-margin py-10">
      <div className="rounded-md border border-outline-variant bg-surface-container-high p-6 lg:p-8 flex flex-col lg:flex-row items-center justify-between gap-6">
        <div>
          <h2
            ref={reveal}
            className="font-headline text-headline-md text-primary-deep"
          >
            {store.offer
              ? "Get " + store.offer.percent + "% Off Your First Ritual"
              : "Botanical updates"}
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Join our herbal wellness list for early access to new launches and
            seasonal bundles.
          </p>
        </div>
        <form
          className="flex flex-col sm:flex-row gap-2.5 w-full lg:w-auto"
          onSubmit={subscribe}
        >
          <input
            className="min-w-[260px] rounded border border-outline-variant bg-surface px-4 py-2.5 text-body-md text-on-surface focus:border-primary-deep focus:ring-1 focus:ring-primary-deep"
            name="email"
            placeholder="you@example.com"
            required
            type="email"
          />
          <SubmitButton
            busy={busy}
            className="rounded-full bg-forest-green px-7 py-2.5 text-on-forest-green font-label text-label-lg hover:bg-primary transition-colors"
            type="submit"
          >
            Subscribe
          </SubmitButton>
        </form>
      </div>
    </section>
  );
}
