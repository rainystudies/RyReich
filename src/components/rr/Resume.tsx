import { ON_CAMERA, THEATER, FILM_PRODUCTION, FILM_ADDITIONAL, SKILLS_TECH, SKILLS_PRO } from "../../lib/content";

function Table({ head, rows }: { head: [string, string, string]; rows: { project: string; role: string; production: string }[] }) {
  return (
    <table>
      <thead>
        <tr>
          <th>{head[0]}</th>
          <th>{head[1]}</th>
          <th>{head[2]}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={r.project + i}>
            <td>{r.project}</td>
            <td>{r.role}</td>
            <td>{r.production}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** A faithful page-for-page recreation of the acting resume. */
export function ActingResume({ photo }: { photo: string }) {
  return (
    <div className="resume-wrap">
      <article className="resume" aria-label="Acting resume of Ryann Nicole Reich">
        <div className="r-head">
          <div>
            <p className="r-name">RYANN NICOLE REICH</p>
            <p className="r-sub">Acting {"•"} Film Production</p>
            <p className="r-contact">Ryann.Reich@gmail.com {"•"} Lawrenceville, NJ {"•"} (443) 603-7152</p>
            <p className="r-contact">NY LOCAL HIRE {"•"} NON - UNION</p>
          </div>
          <img className="r-photo" src={photo} alt="Resume headshot of Ryann Reich in a black turtleneck" width={500} height={500} loading="lazy" decoding="async" />
        </div>
        <h3>Selected on camera experience</h3>
        <Table head={["Project", "Role", "Production"]} rows={ON_CAMERA} />
        <h3>Theater experience</h3>
        <Table head={["Production", "Role", "Theater"]} rows={THEATER} />
        <h3>Education &amp; training</h3>
        <p className="r-line"><b>Rider University</b> | <i>BFA Acting for Film, TV &amp; Theater | Expected 2027</i></p>
        <p className="r-line"><b>G.W. Carver Center for Arts</b> | <i>Intro to Acting, Film &amp; Theater | Baltimore, MD | 2019-2023</i></p>
        <p className="r-line"><b>Broadway Collective</b> | <i>Performing Workshop | Baltimore, MD | 2017-2018</i></p>
        <p className="r-line"><b>Baltimore Improv Group</b> | <i>Improvisation Classes | Baltimore, MD | 2017-2019</i></p>
        <p className="r-line"><b>Young Performers of America</b> | <i>2017–2019 | New York, NY | 2017-2018</i></p>
        <h3>Professional skills</h3>
        <p className="r-skills"><b>Technical:</b> {SKILLS_TECH.join(" • ")}</p>
        <p className="r-skills"><b>Professional:</b> {SKILLS_PRO.join(" • ")}</p>
      </article>
    </div>
  );
}

/** A faithful recreation of the film and TV production resume. */
export function FilmResume() {
  return (
    <div className="resume-wrap">
      <article className="resume" aria-label="Film and TV production resume of Ryann Nicole Reich">
        <p className="r-name">RYANN NICOLE REICH</p>
        <p className="r-sub"><b style={{ fontStyle: "normal" }}>Film &amp; TV Production</b></p>
        <p className="r-contact">Ryann.Reich@gmail.com {"•"} Burbank, California {"•"} (443) 603-7152</p>
        <h3>Production experience</h3>
        {FILM_PRODUCTION.map((j) => (
          <div key={j.title}>
            <p className="r-job">
              {j.roles} {"—"} <i>{j.title}</i> | {j.kind} {j.year}
            </p>
            <ul>
              {j.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
        <h3>Additional media experience</h3>
        {FILM_ADDITIONAL.map((j) => (
          <div key={j.head}>
            <p className="r-job">{j.head}</p>
            <ul>
              {j.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
        <h3>Education &amp; training</h3>
        <p className="r-line"><b>Rider University</b> | <i>BFA Film &amp; Television | Expected 2027</i></p>
        <p className="r-line"><b>G.W. Carver Center for Arts</b> | <i>Intro to Acting, Film &amp; Theater | Baltimore, MD | 2019-2023</i></p>
        <h3>Technical &amp; professional skills</h3>
        <p className="r-skills"><b>Film/Technical:</b> Camera Operation • Boom Operation • Adobe Premiere Pro • Adobe Photoshop • Video Editing • Post Production • Production Audio • Content Creation • Visual Storytelling</p>
        <p className="r-skills"><b>Professional:</b> Collaboration • Communication • Creative Problem Solving • Time Management • Adaptability • Performance • Teamwork</p>
      </article>
    </div>
  );
}
