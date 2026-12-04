import { createFileRoute } from "@tanstack/react-router";
import { Page } from "../components/rr/Page";
import { Gallery } from "../components/rr/Gallery";
import { DANCE, DANCE_HIGHLIGHTS, SKILLS_PRO, TRAINING } from "../lib/content";

const DESC =
  "About Ryann Reich: an actor and filmmaker from Baltimore who started in theatre and is earning a dual degree in acting and filmmaking.";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Me | Ryann Reich" },
      { name: "description", content: DESC },
      { property: "og:title", content: "About Me | Ryann Reich" },
      { property: "og:description", content: DESC },
    ],
  }),
  component: About,
});

function About() {
  return (
    <Page
      n={4}
      kicker="About me"
      title={
        <>
          About Me <span className="heart">{"<3"}</span>
        </>
      }
      lede="Baltimore, Maryland. Theatre kid turned filmmaker, happiest on either side of the camera."
    >
      <section className="section about-grid">
        <div className="about-left">
          <div className="panel">
            <p className="pill">Basic info</p>
            <p>
              I started my career in theatre and attended a magnet program in high school focused on acting. I am now
              completing my education with a dual degree in Acting and Film & Television. Outside of school, I love to
              dance, read, and cook! My favorite role I have played was Victoria in CATS, which taught me a lot about
              dedication and constantly improving as a performer. I love being on both sides of the camera and enjoy
              creating different stories and expressing my creativity in as many ways as possible.
            </p>
          </div>
          <div className="panel">
            <p className="pill">Dance</p>
            <ul className="chips">
              {DANCE.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            <ul className="bullets" style={{ marginTop: 14 }}>
              {DANCE_HIGHLIGHTS.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        </div>
        <Gallery
          className="about-photos"
          cols={2}
          ratio="1 / 1.18"
          items={[
            { k: "bamboo", alt: "Ryann standing in front of a tall bamboo grove, shading her eyes from the sun" },
            { k: "cats", cap: "On Stage: CATS", alt: "A white-costumed dancer lifted in an arabesque on a blue-lit junkyard set, surrounded by an ensemble in cat costumes" },
            { k: "camera", cap: "Behind the lens", alt: "Ryann in a brown leather jacket, cap and glasses with a cinema camera on her shoulder", pos: "50% 30%" },
            { k: "rose", alt: "A friend holds a yellow rose above Ryann's head in a campus lounge" },
            { k: "romeo", alt: "A bouquet of roses beside a Romeo and Juliet script marked Ryann Reich, Actor 9, Paris" },
            { k: "clapboard", cap: "On set", alt: "A crew member holds a clapperboard over a performer curled up against a pink beanbag on an orange set" },
          ]}
        />
      </section>

      <section className="section trio">
        <div className="panel">
          <p className="pill">What drives the work</p>
          <p>
            I pull a lot of inspiration from political themes, horror, and the {"“"}weird{"”"} side of the internet,
            like conspiracy theories and niche online spaces. My work exists between acting and filmmaking, combining
            performance and visual storytelling to explore psychological and political realities.
          </p>
          <p>
            <a href="/statement" className="hl-link">
              Read the full artist statement
            </a>
          </p>
        </div>
        <div className="panel">
          <p className="pill">Training</p>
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
          <p className="pill">How I work</p>
          <ul className="chips">
            {SKILLS_PRO.map((d) => (
              <li key={d} className={["Teamwork", "Communication", "Time Management"].includes(d) ? "hot" : undefined}>
                {d}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Page>
  );
}
