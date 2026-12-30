import { reveal } from "../../utils/reveal";
export function StorySection() {
  return (
    <section className="bg-primary text-on-primary py-12" id="our-story">
      <div className="max-w-7xl w-full mx-auto px-page-margin flex flex-col gap-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2
            ref={reveal}
            className="font-headline text-headline-lg text-on-primary"
          >
            Pure Ingredients. Real Results.
          </h2>
          <p className="font-body text-body-md text-on-primary/90 mt-2">
            AURELIYA Botanics crafts small-batch hair and skincare using slow
            Kshirpak Vidhi infusion and organic botanicals from Uttarakhand and
            Kerala—zero sulfates, parabens, or mineral oils.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="flex flex-col items-center gap-2">
            <span className="h-12 w-12 rounded-full bg-surface/15 flex items-center justify-center">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-headline-sm text-on-primary"
              >
                spa
              </span>
            </span>
            <h3 className="font-title text-title-sm text-on-primary">
              Ayurvedic Herbs
            </h3>
            <p className="font-body text-body-sm text-on-primary/80">
              Whole root &amp; leaf infusions
            </p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="h-12 w-12 rounded-full bg-surface/15 flex items-center justify-center">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-headline-sm text-on-primary"
              >
                eco
              </span>
            </span>
            <h3 className="font-title text-title-sm text-on-primary">
              Plant Based Extracts
            </h3>
            <p className="font-body text-body-sm text-on-primary/80">
              Cold-pressed botanicals
            </p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="h-12 w-12 rounded-full bg-surface/15 flex items-center justify-center">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-headline-sm text-on-primary"
              >
                verified
              </span>
            </span>
            <h3 className="font-title text-title-sm text-on-primary">
              Gentle &amp; Effective
            </h3>
            <p className="font-body text-body-sm text-on-primary/80">
              Gentle botanical blends
            </p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="h-12 w-12 rounded-full bg-surface/15 flex items-center justify-center">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-headline-sm text-on-primary"
              >
                favorite
              </span>
            </span>
            <h3 className="font-title text-title-sm text-on-primary">
              Daily Care
            </h3>
            <p className="font-body text-body-sm text-on-primary/80">
              Daily botanical rituals
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
