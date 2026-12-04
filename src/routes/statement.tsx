import { createFileRoute } from "@tanstack/react-router";
import { Page } from "../components/rr/Page";
import { Gallery } from "../components/rr/Gallery";
import { PULL_QUOTES, STATEMENT } from "../lib/content";

const DESC =
  "Artist statement of Ryann Reich: devised and original work between acting and filmmaking, shaped by politics, horror and the weird side of the internet.";

export const Route = createFileRoute("/statement")({
  head: () => ({
    meta: [
      { title: "Artist Statement | Ryann Reich" },
      { name: "description", content: DESC },
      { property: "og:title", content: "Artist Statement | Ryann Reich" },
      { property: "og:description", content: DESC },
    ],
  }),
  component: Statement,
});

function Statement() {
  return (
    <Page n={5} kicker="Artist statement" title="Artist Statement">
      <div className="stmt">
        <aside>
          <Gallery
            cols={1}
            ratio="3 / 4.1"
            className="flag-photo"
            items={[{ k: "riderFlag", alt: "Ryann standing in front of the Rider University sign", pos: "50% 30%" }]}
          />
        </aside>
        <article className="panel stmt-text">
          <p>{STATEMENT[0]}</p>
          <blockquote>{PULL_QUOTES[0]}</blockquote>
          <p>{STATEMENT[1]}</p>
          <p>{STATEMENT[2]}</p>
          <blockquote>{PULL_QUOTES[1]}</blockquote>
          <p>{STATEMENT[3]}</p>
        </article>
      </div>
    </Page>
  );
}
