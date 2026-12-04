import { createFileRoute } from "@tanstack/react-router";
import { Page } from "../components/rr/Page";
import { Gallery } from "../components/rr/Gallery";
import { EDITS } from "../lib/content";

const DESC =
  "Editing portfolio of Ryann Reich: narrative short films, sports media and social content cut for pacing, continuity and tone.";

export const Route = createFileRoute("/editing")({
  head: () => ({
    meta: [
      { title: "Editing | Ryann Reich" },
      { name: "description", content: DESC },
      { property: "og:title", content: "Editing | Ryann Reich" },
      { property: "og:description", content: DESC },
    ],
  }),
  component: Editing,
});

function Editing() {
  return (
    <Page
      n={3}
      kicker="Editing"
      title="Editing"
      keepAnton
      pageClass="font-chonburi"
    >
      <section className="section" aria-labelledby="timeline">
        <h2 className="h2" id="timeline">
          The timeline
        </h2>
        <div className="timeline">
          <div className="ruler" aria-hidden="true">
            <span className="playhead" />
            <span>00:00</span>
            <span>00:30</span>
            <span>01:00</span>
            <span>01:30</span>
          </div>
          <div className="clips">
            {EDITS.map((e) => (
              <article className="clip" key={e.title}>
                <div className="tag mono">
                  <span>{e.role}</span>
                  <span>{e.year}</span>
                </div>
                <h3>{e.title}</h3>
                <p>{e.blurb}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section duo2" aria-label="Projection design and tools">
        <div>
          <h2 className="h2" id="projection">
            Projection design
          </h2>
          <Gallery
            cols={2}
            ratio="4 / 3"
            items={[
              { k: "projDesks", alt: "A student sleeps on a desk on a dark stage while small screens glow on easels around him" },
              { k: "projEdit", alt: "A stage where a large projected editing timeline shows a smiling girl in a red bandana above a seated performer" },
            ]}
          />
        </div>
        <div>
          <h2 className="h2" id="tools">
            Tools
          </h2>
        <div className="panel">
          <p className="pill">Software and skills</p>
          <ul className="chips">
            {["Adobe Premiere Pro", "Adobe Photoshop", "CapCut", "Color correction", "Video editing", "Post production", "Production audio", "Content creation"].map(
              (t) => (
                <li key={t}>{t}</li>
              ),
            )}
          </ul>
          <p style={{ marginTop: 18 }}>
            Continuity-minded from the set: I also supervised continuity on <em>Her Daughter</em>, which helps in the
            cut.
          </p>
        </div>
        </div>
      </section>

      <section className="section bts-center" aria-labelledby="bts">
        <h2 className="h2" id="bts">
          Behind the scenes
        </h2>
        <Gallery
          cols={2}
          ratio="16 / 10"
          items={[
            { k: "btsSigning", alt: "A crew member films a signing table at a venue, the camera screen showing the shot" },
            { k: "btsKnet", alt: "Crew in red light run a camera slider on a sports-media set with a Knetstream screen behind" },
          ]}
        />
      </section>
    </Page>
  );
}
