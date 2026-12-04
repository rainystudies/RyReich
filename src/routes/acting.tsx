import { createFileRoute } from "@tanstack/react-router";
import { Marquee, Page, PFig, VideoSlot } from "../components/rr/Page";
import { Gallery } from "../components/rr/Gallery";
import { ActingResume } from "../components/rr/Resume";
import { VIDEOS, DANCE, SKILLS_PRO, SKILLS_TECH, TRAINING } from "../lib/content";

const DESC =
  "Acting portfolio of Ryann Reich: headshots, stills, resume and training.";

const PH_RESUME = "/photos/hsB3.jpg";

export const Route = createFileRoute("/acting")({
  head: () => ({
    meta: [
      { title: "Acting | Ryann Reich" },
      { name: "description", content: DESC },
      { property: "og:title", content: "Acting | Ryann Reich" },
      { property: "og:description", content: DESC },
    ],
  }),
  component: Acting,
});

function Acting() {
  return (
    <Page
      n={1}
      kicker="Acting"
      title="Acting"
      hero={<Marquee big headingFirst lines={["Acting", "Ryann Reich", "On camera and on stage"]} />}
    >
      <section className="section" aria-labelledby="heads">
        <h2 className="h2" id="heads">
          Headshots
        </h2>
        <Gallery
          className="heads"
          cols={3}
          ratio="4 / 5"
          items={[
            { k: "hsG1", alt: "Headshot of Ryann Reich smiling in a navy knit top in front of dark green trees", pos: "50% 25%" },
            { k: "hsG2", alt: "Headshot of Ryann Reich with a soft expression in a navy top, backlit by garden greenery", pos: "50% 25%" },
            { k: "hsG3", alt: "Headshot of Ryann Reich in a navy off-shoulder top with pink blossoms behind her", pos: "50% 25%" },
          ]}
        />
        <Gallery
          className="heads"
          cols={3}
          ratio="4 / 5"
          items={[
            { k: "hsB2", alt: "Headshot of Ryann Reich in a black turtleneck against a dark gray wall", pos: "50% 25%" },
            { k: "hsB1", alt: "Headshot of Ryann Reich in a black turtleneck against a dark gray wall, head tilted", pos: "50% 25%" },
            { k: "hsB3", alt: "Headshot of Ryann Reich in a black turtleneck, looking at the camera", pos: "50% 25%" },
          ]}
        />
      </section>

      <section className="section" aria-labelledby="training">
        <h2 className="h2" id="training">
          Training and skills
        </h2>
        <div className="cols2">
          <div className="panel">
            <p className="pill">Education and training</p>
            <ul className="train">
              {TRAINING.map((t) => (
                <li key={t.what + t.where}>
                  <b>{t.what}</b>
                  <span>
                    {t.where} {"·"} {t.when}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="panel">
            <p className="pill hot">Dance</p>
            <ul className="chips">
              {DANCE.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            <p className="pill hot" style={{ marginTop: 18 }}>
              Technical
            </p>
            <ul className="chips">
              {SKILLS_TECH.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            <p className="pill hot" style={{ marginTop: 18 }}>
              Professional
            </p>
            <ul className="chips">
              {SKILLS_PRO.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="stills">
        <h2 className="h2" id="stills">
          Stills
        </h2>
        <div className="jrow">
          <PFig k="puppies" alt="A woman sits cross-legged on an orange studio set, smiling, while puppies climb over her" />
        </div>
        <div className="jrow">
          <PFig k="cemetery" alt="Four people in dark gothic makeup and clothes sit among autumn leaves in a cemetery, eating chips" />
          <PFig k="stageRedYellow" alt="Ryann on stage in a red sweater and yellow shirt in a scene with another performer" />
        </div>
        <div className="jrow">
          <PFig k="stageRedTeal" alt="Ryann on stage in a red sweater and teal dress under stage lights" />
          <PFig k="camo" alt="Two performers in camouflage costumes with face paint on a dark stage" />
        </div>
      </section>

      <section className="section resume-bts" aria-label="Resume and behind the scenes">
        <div className="rb-resume">
          <h2 className="h2" id="resume">
            Resume
          </h2>
          <div className="resume-small">
            <ActingResume photo={PH_RESUME} />
          </div>
        </div>
        <div className="rb-bts">
          <h2 className="h2" id="bts">
            Behind the scenes
          </h2>
          <PFig k="spacebuns" alt="A monitor on set showing Ryann in space buns and twists in an autumn forest" />
          <PFig k="clapdogs" alt="Puppies wander past a clapperboard and tripod on an orange studio floor" />
          <PFig k="monitordenim" alt="A SmallHD monitor on set showing Ryann in a denim jacket at a classroom desk" />
          <PFig k="btsCerave" alt="Behind the scenes of a product shoot: Ryann and three people holding a CeraVe box, seen on a monitor" />
        </div>
      </section>

      <section className="section" aria-labelledby="reel">
        <h2 className="h2 hl-title" id="reel">
          ACTING REEL
        </h2>
        <div className="reel">
          <VideoSlot url={VIDEOS.actingReel} label="Acting reel" />
        </div>
      </section>
    </Page>
  );
}
