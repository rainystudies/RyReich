export const SITE = {
  name: "Ryann Reich",
  email: "ryann.reich@gmail.com",
  phone: "443-603-7152",
  phoneHref: "tel:+14436037152",
  instagram: "@Ryannreich__",
  instagramUrl: "https://www.instagram.com/ryannreich__/",
  location: "Baltimore, Maryland",
};

export type NavItem = { to: string; label: string; lines: string[]; sub: string };

export const NAV: NavItem[] = [
  { to: "/acting", label: "Acting", lines: ["ACTING"], sub: "Resume, headshots, reel" },
  { to: "/filmmaking", label: "Filmmaking", lines: ["FILM", "MAKING"], sub: "Directing, camera, sets" },
  { to: "/editing", label: "Editing", lines: ["EDITING"], sub: "Cuts and post work" },
  { to: "/about", label: "About Me", lines: ["ABOUT", "ME"], sub: "Background and training" },
  { to: "/statement", label: "Artist Statement", lines: ["ARTIST", "STATEMENT"], sub: "How and why I make work" },
  { to: "/contact", label: "Contact", lines: ["CONTACT"], sub: "Let's make something" },
];

export const STATEMENT: string[] = [
  "I am really interested in creating devised and original work, and I pull a lot of inspiration from political themes, horror, and the “weird” side of the internet, like conspiracy theories and niche online spaces. Those influences matter to me because they show how reality can be shaped, distorted, or misperceived, which is something I want my work to reflect. My work exists between acting and filmmaking, combining performance and visual storytelling to explore psychological and political realities. I am drawn to work that feels unconventional and open-ended, stories that don’t hand the audience clear answers, but instead push them to question what they are watching. Whether I am in front of the camera or behind it, I aim to create pieces that reflect the world we live in while encouraging deeper thought and interpretation.",
  "My process is shaped by working on both sides of the camera. As an actor, I focus on character and emotional truth, but I am also interested in the larger vision of a piece. Filmmaking has given me the ability to build that vision, creating worlds, shaping tone, and exploring ideas that feel more personal and less restricted. Because of this, I approach my work with an awareness of both performance and composition, always thinking about how each element contributes to the overall experience.",
  "A central goal in my work is to create a feeling rather than deliver a clear message. I often combine real-world issues with unsettling or surreal elements, allowing the audience to piece meaning together on their own. I am more interested in leaving viewers with questions than answers and creating work that not only stays with them but also invites reinterpretation, and challenges how they understand what they’ve seen.",
  "I am especially inspired by Black screenwriters who use storytelling as a way to communicate political and social ideas through genre. Their work shows how horror and psychological storytelling can go beyond entertainment and become a powerful tool for commentary. What inspires me most is how they balance meaning with creativity, using symbolism, tension, and perspective to reveal deeper truths about society while still engaging the audience. That approach pushes me to think more intentionally about how my own work can communicate ideas without being overly direct.",
];

export const PULL_QUOTES = [
  "A central goal in my work is to create a feeling rather than deliver a clear message.",
  "I am more interested in leaving viewers with questions than answers.",
];

export const ON_CAMERA: { project: string; role: string; production: string }[] = [
  { project: "The Secrets That We Keep", role: "Supporting", production: "Miss Ash Productions" },
  { project: "CeraVe", role: "Teenager", production: "L’Oréal Studios" },
  { project: "Mental Health PSA", role: "Teenager", production: "Sympatico Media" },
  { project: "ACTFL Language Learning", role: "Speaker / Host", production: "Sapling Studios" },
  { project: "Busch Gardens Promo", role: "Teenager", production: "Studio Center" },
  { project: "Groundworks Co", role: "Woman", production: "Flagship Visuals" },
  { project: "JROTC Interactive", role: "Student", production: "Will Interactive LLC" },
  { project: "WaterCountry USA Promo", role: "Teenager", production: "Studio Center" },
  { project: "ACTFL Language Learning", role: "Student", production: "Sapling Studios" },
  { project: "HMH Marketing Promo", role: "Student", production: "Studio Center" },
  { project: "The New Pledge PSA", role: "Student", production: "Look at the Moon LLC" },
  { project: "DAP Eclipse", role: "Daughter", production: "Percepto Studios" },
  { project: "Social Injustice PSA", role: "Participant", production: "Kathenas Ent" },
  { project: "Sophia Music Video", role: "Dancer", production: "Deep End Studio" },
  { project: "Priorities USA", role: "Game Player", production: "Priorities USA" },
  { project: "McCormick & Company", role: "Daughter", production: "Rock Shore Media" },
  { project: "NAEP", role: "Student", production: "Studio Center" },
  { project: "Y of Central Maryland", role: "Student", production: "Vanderpool Films" },
];

export const THEATER: { project: string; role: string; production: string }[] = [
  { project: "Romeo & Juliet", role: "Paris", production: "Rider University Main Stage" },
  { project: "Cats", role: "Victoria", production: "Cockpit in Court" },
  { project: "Xanadu", role: "Terpsichore", production: "Cockpit in Court Summer Theater" },
  { project: "BIPOC Cabaret", role: "Ensemble", production: "Rider Student Theatre Company" },
  { project: "Fame", role: "Grace “Lambchops”", production: "G.W. Carver Center HS" },
  { project: "Descendants, The Musical", role: "Fairy Godmother", production: "Children’s Playhouse of MD" },
  { project: "High School Musical", role: "Taylor", production: "Cockpit in Court" },
  { project: "9 to 5 The Musical", role: "Ensemble", production: "G.W. Carver Center HS" },
  { project: "42nd Street", role: "Andy", production: "Beth Tfiloh Community Theater" },
  { project: "Bring It On", role: "Ensemble", production: "G.W. Carver Center HS" },
  { project: "Aladdin", role: "Babkak", production: "Cockpit in Court" },
  { project: "Once on This Island", role: "Andrea", production: "Diverse City Theater" },
  { project: "Hairspray", role: "Ensemble", production: "Children’s Playhouse of MD" },
  { project: "Scrooge, The Musical", role: "Christmas Present", production: "Children’s Playhouse of MD" },
  { project: "Singin’ in the Rain", role: "Ensemble", production: "Children’s Playhouse of MD" },
  { project: "Madagascar, The Musical", role: "Alex", production: "Cockpit in Court" },
  { project: "The Lion King, Jr.", role: "Timon", production: "Children’s Playhouse of MD" },
];

export const TRAINING: { what: string; where: string; when: string }[] = [
  { what: "BFA Acting for Film, TV & Theater", where: "Rider University", when: "Expected 2027" },
  { what: "BFA Film & Television", where: "Rider University", when: "Expected 2027" },
  { what: "Intro to Acting, Film & Theater", where: "G.W. Carver Center for Arts, Baltimore, MD", when: "2019-2023" },
  { what: "Improvisation classes", where: "Baltimore Improv Group, Baltimore, MD", when: "2017-2019" },
  { what: "Performing workshop", where: "Broadway Collective, Baltimore, MD", when: "2017-2018" },
  { what: "Young Performers of America", where: "New York, NY", when: "2017-2018" },
];

export const SKILLS_TECH = ["Choreographing", "Camera Operation", "Boom Operation", "Adobe Premiere Pro", "Adobe Photoshop", "Video Editing", "Post Production", "Production Audio", "Content Creation", "Visual Storytelling"];
export const SKILLS_PRO = ["Collaboration", "Communication", "Creative Problem Solving", "Time Management", "Adaptability", "Performance", "Teamwork"];
export const DANCE = ["Jazz", "Tap", "Contemporary", "Musical Theatre"];
export const DANCE_HIGHLIGHTS = [
  "Intermediate dancer and choreographer",
  "President of the on-campus cover team",
  "Choreographed for Rider Dance Ensemble",
  "Upcoming project: choreographing Zelda the Musical",
  "Loves doing musical theatre as a hobby, with Cats being my favorite show I’ve done",
];

export type FilmProject = { title: string; year: string; kind: string; roles: string[]; bullets: string[] };

export const FILMS: FilmProject[] = [
  { title: "The Fire", year: "2025", kind: "Devised work", roles: ["Camera Operator"], bullets: [
    "Operated camera for a devised production, supporting visual storytelling and live performance coverage.",
    "Collaborated with performers and production crew to capture planned material and maintain smooth coverage.",
    "Adapted framing, camera movement, and positioning to meet the visual needs of the performance." ] },
  { title: "The Regular", year: "2026", kind: "Independent film project", roles: ["Boom Operator"], bullets: [
    "Operated boom microphone to capture clear dialogue and consistent sound coverage.",
    "Coordinated with camera and performance teams to maintain effective microphone placement.",
    "Monitored positioning and movement throughout scenes to ensure reliable audio recording." ] },
  { title: "Her Daughter", year: "2025", kind: "Short film", roles: ["Assistant Director", "Lead Editor", "Continuity Supervisor"], bullets: [
    "Assisted with directing and production coordination to keep filming organized and on schedule.",
    "Served as lead editor, shaping footage into a cohesive final cut with attention to pacing, continuity, and storytelling.",
    "Supervised continuity across performances, props, blocking, and visual details between shots." ] },
  { title: "Garage Door", year: "2023", kind: "Short film", roles: ["Director", "Writer", "Editor"], bullets: [
    "Directed a short film from concept through production, guiding performances, camera coverage, and creative direction.",
    "Wrote the screenplay, developing the story, characters, dialogue, and scene structure.",
    "Edited the completed footage to establish pacing, continuity, tone, and narrative flow." ] },
  { title: "Bahama Vacation", year: "2026-2027", kind: "Independent film project", roles: ["Camera Operator"], bullets: [
    "Operated camera using steady handheld techniques to capture natural movement and dynamic coverage.",
    "Adapted camera positioning and framing to maintain a consistent visual style across locations.",
    "Worked independently to capture usable footage in a variety of shooting environments." ] },
  { title: "Check Your Watch", year: "2024", kind: "Short film", roles: ["Camera Operator", "Director", "Editor"], bullets: [
    "Directed and operated camera for a short-form narrative project, overseeing visual storytelling from production through post-production.",
    "Edited footage to establish pacing, continuity, and narrative structure.",
    "Made creative decisions regarding performance, framing, and scene coverage." ] },
];

export const FILM_PRODUCTION = FILMS.map((f) => ({
  roles: f.roles.join(" / "),
  title: f.title,
  kind: f.kind.replace("Devised work", "Devised Work").replace("Independent film project", "Independent Film Project").replace("Short film", "Short Film"),
  year: f.year,
  bullets: f.bullets,
}));

export const FILM_ADDITIONAL: { head: string; bullets: string[] }[] = [
  { head: "Sports Media Editor — Campus Sports Media | 1 Year 2024-2025", bullets: [
    "Edited player interviews and video content for campus sports media.",
    "Created promotional flyers for sporting events and game-day content.",
    "Edited halftime segments and interactive features, including “Guess the Character.”",
    "Worked within event timelines to produce engaging content for live and digital audiences." ] },
  { head: "Scriptwriter — Student & Independent Productions", bullets: [
    "Wrote scripts for multiple student films and independent passion projects across horror, romance, and drama.",
    "Developed original story concepts, characters, dialogue, and scene structure.",
    "Adapted scripts to different creative visions and production requirements." ] },
  { head: "Content Creator — Kangaroo Star Post 2023", bullets: [
    "Created and edited social media content using filming, performance, and post-production skills.",
    "Developed creative visual concepts designed to engage digital audiences.",
    "Adapted content to platform trends, project goals, and target audiences." ] },
  { head: "Content Creator — Normatim 2023", bullets: [
    "Produced social media content through filming, editing, and on-camera performance.",
    "Developed creative concepts while maintaining brand and project goals.",
    "Edited short-form content with an emphasis on pacing, visual appeal, and audience engagement." ] },
  { head: "Portrait & Headshot Photographer — Independent", bullets: [
    "Photographed headshots and portraits for friends and independent creative projects.",
    "Directed subjects through posing, framing, and positioning to create natural, professional images.",
    "Applied composition, lighting, and visual storytelling principles to portrait photography." ] },
];

export type EditProject = { title: string; year: string; role: string; blurb: string; url?: string };

export const EDITS: EditProject[] = [
  { title: "Study Abroad Takeover", year: "2026", role: "Editor", blurb: "Edited for the official study abroad program, recapping a 12-day trip to Japan." },
  { title: "Guide to Westminster College", year: "2026", role: "Editor", blurb: "An introduction video to Rider University’s new campus initiative of integrating the performance programs." },
  { title: "Her Daughter", year: "2025", role: "Lead Editor", blurb: "Short film. Shaped the footage into a cohesive final cut with attention to pacing, continuity and storytelling." },
  { title: "Check Your Watch", year: "2024", role: "Editor", blurb: "Short film. Edited to show differences between night and day and move the narrative along." },
  { title: "Garage Door", year: "2023", role: "Editor", blurb: "Short film. Edited the completed footage to set pacing, continuity, tone and narrative flow." },
  { title: "Campus Sports Media", year: "2024-2025", role: "Sports Media Editor", blurb: "One year editing player interviews and video content, halftime segments and interactive features including “Guess the Character”, plus promotional flyers for game days." },
  { title: "Kangaroo Star Post", year: "2023", role: "Content Creator", blurb: "Social content built from filming, performance and post-production, shaped to platform trends and audience." },
  { title: "Normatim", year: "2023", role: "Content Creator", blurb: "Short-form social content with on-camera performance, editing for pacing and visual appeal." },
];

export const PLAYLIST_URL = "https://youtube.com/playlist?list=PLXXRe7LTlJEc&si=kXtSIs5-340RAiom";

// Paste video links here (YouTube or Vimeo) and the matching frames come alive.
export const VIDEOS = {
  actingReel: "https://drive.google.com/file/d/1xkQVtHr_ssJfuuUsOZg1SgWXnWqkXI3e/view?usp=drivesdk",
  recentWork: PLAYLIST_URL,
};

export function toEmbed(u: string): string | null {
  try {
    const x = new URL(u);
    const h = x.hostname.replace(/^www\./, "");
    if (h === "youtube.com" && x.searchParams.get("v")) return "https://www.youtube-nocookie.com/embed/" + x.searchParams.get("v");
    if ((h === "youtube.com" || h === "m.youtube.com") && x.pathname === "/playlist" && x.searchParams.get("list"))
      return "https://www.youtube-nocookie.com/embed/videoseries?list=" + x.searchParams.get("list");
    if (h === "drive.google.com") {
      const m = x.pathname.match(/\/file\/d\/([^/]+)/);
      if (m) return "https://drive.google.com/file/d/" + m[1] + "/preview";
    }
    if (h === "youtu.be") return "https://www.youtube-nocookie.com/embed" + x.pathname;
    if (h === "vimeo.com") {
      const id = x.pathname.split("/").filter(Boolean).pop();
      if (id) return "https://player.vimeo.com/video/" + id;
    }
  } catch {
    return null;
  }
  return null;
}

