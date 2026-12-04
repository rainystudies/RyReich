import { createFileRoute } from "@tanstack/react-router";
import { Page, VideoSlot, rise } from "../components/rr/Page";
import { ClapHero } from "../components/rr/Clapboard";
import { Roll } from "../components/rr/Roll";
import { Gallery, type GItem } from "../components/rr/Gallery";
import { FilmResume } from "../components/rr/Resume";
import { FILMS, PLAYLIST_URL, VIDEOS } from "../lib/content";

const DESC =
  "Filmmaking by Ryann Reich: directing, writing, camera operation and production work on short and independent films.";

export const Route = createFileRoute("/filmmaking")({
  head: () => ({
    meta: [
      { title: "Filmmaking | Ryann Reich" },
      { name: "description", content: DESC },
      { property: "og:title", content: "Filmmaking | Ryann Reich" },
      { property: "og:description", content: DESC },
    ],
  }),
  component: Filmmaking,
});

const STILLS_RAW: GItem[] = [
            { k: "stillDetectives", alt: "A detective in a blue blazer and gloves stands behind a man in a navy suit and red tie crouched in a living room" },
            { k: "stillSuit", alt: "A man in a navy suit and dark red tie sits with his head bowed in a dim living room" },
            { k: "stillLaptop", alt: "A young woman in a white striped sweater smiles at a laptop in a warm kitchen" },
            { k: "stillCouch", alt: "The same young woman glances back over a couch in a living room with a lit Christmas tree" },
            { k: "stillDoor", alt: "A hand in a white sweater cuff turns a brushed-nickel doorknob in the dark" },
            { k: "stillDesk", alt: "A young man in a black shirt rests his head on one hand at a desk, pen blurred in motion" },
            { k: "stillMirror", alt: "A young woman with glasses and a backpack looks up beside graffiti and a standing mirror in an abandoned building" },
            { k: "stillFloor", alt: "Three people look down through a broken wooden floor from the story above" },
            { k: "stillAirport", alt: "Two men argue in golden light on an airport roadway" },
            { k: "stillPhone", alt: "A man in glasses takes a phone call in front of airport departure boards while another man looks on" },
            { k: "stillFire", alt: "A person in a fuzzy bear hat and beard warms their hands at a fire pit outside a glass building at night" },
            { k: "stillGazebo", alt: "A person in a bear hat looks up inside a gazebo hung with string lights at night" },
            { k: "stillDining", alt: "A young woman with long brown hair looks off-screen in a dining room" },
            { k: "stillSlurpee", alt: "Two young men in front of a convenience store each hold a slushie drink" },
];
const STILLS: GItem[] = [...STILLS_RAW].reverse();

const BTS: GItem[] = [
            { k: "btsGreen", alt: "A cinema camera and light on stands in front of a green screen strewn with pills and pencils" },
            { k: "btsWoods", alt: "A cinema camera on a tripod in an autumn forest while crew set up a light in the background" },
            { k: "btsExtra", alt: "A crew member films a scene in a kitchen and living area while others look on" },
            { k: "btsClassroom", alt: "A camera on a dolly track in a classroom while a man speaks at a lectern" },
];

function Filmmaking() {
  return (
    <Page n={2} kicker="Filmmaking" title="Filmmaking" keepAnton hero={<ClapHero />}>
      <div className="strip mono rise" style={rise(2)}>
        Director {"·"} Writer {"·"} Camera {"·"} Boom {"·"} Continuity
      </div>

      <section className="section" aria-labelledby="work">
        <h2 className="h2" id="work">
          Selected work
        </h2>
        <div className="slates">
          {FILMS.map((f) => (
            <article className="slate" key={f.title}>
              <div className="slate-bar" aria-hidden="true" />
              <div className="slate-body">
                <h3 className="slate-title">{f.title}</h3>
                <div className="slate-meta">
                  <div>
                    <b>Year</b>
                    <span>{f.year}</span>
                  </div>
                  <div>
                    <b>Type</b>
                    <span>{f.kind}</span>
                  </div>
                  <div style={{ gridColumn: "1 / -1" }}>
                    <b>Role</b>
                    <span>{f.roles.join(" / ")}</span>
                  </div>
                </div>
                <ul className="bullets">
                  {f.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section bts-roll" aria-labelledby="bts">
        <Roll id="bts" words={["Behind", "The", "Scenes"]} />
        <Gallery cols={4} ratio="4 / 3.7" items={BTS} />
      </section>

      <section className="section duo" aria-label="Resume, recent work and stills">
        <div>
          <h2 className="h2" id="resume">
            Resume
          </h2>
          <div className="resume-compact">
            <FilmResume />
          </div>
        </div>
        <div>
          <h2 className="h2" id="recent">
            Recent work
          </h2>
          <VideoSlot url={VIDEOS.recentWork} label="Recent work playlist" />
          <a className="film-link" href={PLAYLIST_URL} target="_blank" rel="noopener noreferrer">
            Open the playlist on YouTube
          </a>
          <h2 className="h2" id="stills" style={{ marginTop: 28 }}>
            Stills
          </h2>
          <Gallery cols={2} ratio="4 / 3" items={STILLS} />
        </div>
      </section>
    </Page>
  );
}
