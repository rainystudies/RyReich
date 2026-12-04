import { createFileRoute } from "@tanstack/react-router";
import { Page, rise } from "../components/rr/Page";
import { SITE } from "../lib/content";

const DESC = "Contact Ryann Reich: email, phone and Instagram for acting, directing, camera and editing opportunities.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Ryann Reich" },
      { name: "description", content: DESC },
      { property: "og:title", content: "Contact | Ryann Reich" },
      { property: "og:description", content: DESC },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <Page
      n={6}
      kicker="Contact"
      title="Contacts"
    >
      <ul className="cslates rise" style={rise(2)}>
        <li>
          <a className="cslate" href={"mailto:" + SITE.email}>
            <span className="k">Email</span>
            <span className="v">{SITE.email}</span>
          </a>
        </li>
        <li>
          <a className="cslate" href={SITE.phoneHref}>
            <span className="k">Phone</span>
            <span className="v">{SITE.phone}</span>
          </a>
        </li>
        <li>
          <a className="cslate" href={SITE.instagramUrl} target="_blank" rel="noopener noreferrer">
            <span className="k">Instagram</span>
            <span className="v">{SITE.instagram}</span>
          </a>
        </li>
        <li>
          <div className="cslate">
            <span className="k">Based in</span>
            <span className="v">{SITE.location}</span>
          </div>
        </li>
      </ul>
    </Page>
  );
}
