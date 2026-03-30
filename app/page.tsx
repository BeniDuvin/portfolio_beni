import Image from "next/image";

const contactLinks = [
  {
    label: "Email",
    value: "benibantsimba@bensoftcg.com",
    href: "mailto:benibantsimba@bensoftcg.com",
  },
  {
    label: "Telephone",
    value: "+242 066883659 / 05 7718689",
    href: "tel:+242066883659",
  },
  {
    label: "Site web",
    value: "www.bensoftcg.com",
    href: "https://www.bensoftcg.com",
  },
];

const navLinks = [
  ["Profil", "#profil"],
  ["Competences", "#competences"],
  ["Realisations", "#realisations"],
  ["Experience", "#experience"],
  ["Contact", "#contact"],
] as const;

const highlights = [
  {
    label: "Adresse",
    title: "57, Rue Mossaka (Ouenze)",
    text: "Brazzaville, Congo",
  },
  {
    label: "Profil",
    title: "Programmeur et analyste de donnees",
    text: "Experience en logiciels, reporting et interfaces front-end.",
  },
  {
    label: "Presence",
    title: "BENSOFTCG",
    text: "Communaute et solutions digitales portees par un meme univers.",
  },
];

const skillGroups = [
  {
    id: "01",
    title: "Programmation web et mobile",
    text: "HTML5, CSS3, Python, PHP, JavaScript, WLanguage, SQL, React, Next JS, Vue JS, Angular, Adonis JS, Nest JS, Express, Flutter, Expo, Windev 25, Windev Mobile 25, Webdev 25 et Prisma.",
    tags: [
      "HTML5",
      "CSS3",
      "Python",
      "PHP",
      "JavaScript",
      "React",
      "Next JS",
      "Vue JS",
      "Angular",
      "Nest JS",
      "Express",
      "Flutter",
      "Expo",
      "Prisma",
    ],
  },
  {
    id: "02",
    title: "Data, bases et deploiement",
    text: "Power BI, Microsoft Excel, SQL Server, Oracle, PostgreSQL, MySQL Server, HFSQL, MongoDB, Git, GitHub, Render, Railway, Supabase, Vercel et gestion de serveurs Windows Server / HFSQL.",
    tags: [
      "Power BI",
      "Excel",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Git",
      "GitHub",
      "Render",
      "Railway",
      "Supabase",
      "Vercel",
      "Windows Server",
    ],
  },
  {
    id: "03",
    title: "Support, digital et creation",
    text: "Maintenance ordinateur software et hardware, flashage Android, controle FRP, Photoshop, Illustrator, Premiere Pro, Clipchamp, Canva, marketing digital, domaines, mails professionnels, API SMS, API Mail, API PayPal et paiements par carte.",
    tags: [
      "Maintenance PC",
      "Flashage Android",
      "Photoshop",
      "Illustrator",
      "Premiere Pro",
      "Canva",
      "Marketing digital",
      "API SMS",
      "API Mail",
      "API PayPal",
    ],
  },
];

const achievements = [
  {
    eyebrow: "Logiciel scolaire",
    title: "SOFTEDUC",
    text: "Gestion des apprenants, des agents, des etudes, des examens, de la comptabilite, de la caisse et du reporting.",
  },
  {
    eyebrow: "Logiciel hotelier",
    title: "GEST-H",
    text: "Solution pour la gestion des detentes, des achats, des ventes et du reporting.",
  },
  {
    eyebrow: "Communaute digitale",
    title: "BENSOFTCG",
    text: "Communaute congolaise qui accompagne la digitalisation des petites et grandes entreprises avec des solutions sur mesure.",
  },
  {
    eyebrow: "Applications mobiles",
    title: "Mydepot et EDUC-MOB",
    text: "Mydepot pour la gestion dun depot de boissons et EDUC-MOB comme relais mobile du logiciel SOFTEDUC.",
  },
  {
    eyebrow: "Contenu educatif",
    title: "Initiation a linformatique pour les enfants",
    text: "Un support educatif pense pour faciliter lapprentissage de linformatique chez les enfants.",
  },
];

const experiences = [
  {
    period: "Stage",
    company: "CONGO DIGITAL SERVICE",
    role: "Stagiaire Developpeur Front-end",
    text: "Conception dinterface avec des frameworks comme Next JS, Vue JS et Expo.",
  },
  {
    period: "01/10/2024 - 07/07/2025",
    company: "ECOLE INTERNATIONALE CHINOISE",
    role: "Enseignant",
    text: "Initiation a linformatique en 6e et Premiere D.",
  },
  {
    period: "16/07/2024 - 16/08/2024",
    company: "CO.NA.PEP.CO",
    role: "Encadreur en informatique",
    text: "Cours dinitiation en informatique en theorie et pratique.",
  },
  {
    period: "2022 - 2024",
    company: "BENSOFTCG",
    role: "Programmeur et analyste de donnees",
    text: "Programmation des logiciels, integration des donnees et mise en place du reporting.",
  },
  {
    period: "2022 - 2023",
    company: "ESGAE",
    role: "Stagiaire",
    text: "Stage de professionnalisation avec des agents de MTN Congo, ACSI, DSI, Noki Noki et Tresor public.",
  },
  {
    period: "2021 - 2025",
    company: "COMPLEXE SCOLAIRE SOUENET",
    role: "Consultant informatique",
    text: "Conseils pour lachat des equipements informatiques, maintenance et suivis pour les etablissements SOUENET.",
  },
  {
    period: "2020 - 2021",
    company: "COMPLEXE SCOLAIRE SOUENET",
    role: "Professeur dinformatique",
    text: "Initiation a linformatique du CE2 jusquen Terminale.",
  },
];

const education = [
  "2022-2023 - Licence professionnelle en systemes informatiques et reseaux",
  "2020-2022 - Brevet de technicien superieur en analyse et programmation des donnees",
  "2022 - Formation du traitement des notes et de la comptabilite avec le logiciel Afri-School",
  "2019-2020 - Licence 1 Biologie",
  "2018-2019 - Baccalaureat D",
  "2015-2016 - BEPC",
  "2010-2013 - Formation musicale",
  "2010-2011 - CEPE",
];

const languages = [
  "Francais (ecrit et parle)",
  "Anglais (basique)",
  "Espagnol (basique)",
];

const interests = [
  "Musique",
  "Lecture",
  "Sciences technologiques",
  "Biologie et zoologie",
  "Trombone",
  "Piano",
  "Guitare",
];

const socialNames = [
  "LinkedIn : Beni Duvin Bantsimba Ibinda",
  "Facebook : El Benito",
];

const activities = [
  "Prestations musicales dans les cabarets",
  "Prestations free lance avec des collegues",
  "E commerces avec BENSOFTCG",
];

export default function Home() {
  return (
    <main className="relative isolate overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-[760px] bg-[radial-gradient(circle_at_top_left,_rgba(186,230,253,0.8),_transparent_36%),radial-gradient(circle_at_82%_14%,_rgba(56,189,248,0.25),_transparent_24%),radial-gradient(circle_at_60%_70%,_rgba(255,255,255,0.6),_transparent_28%)]" />
        <div className="absolute inset-0 opacity-70">
          <div className="grid-fade h-full w-full" />
        </div>
        <div className="absolute left-[-8rem] top-32 h-72 w-72 rounded-full bg-sky-200/50 blur-3xl" />
        <div className="absolute right-[-6rem] top-24 h-80 w-80 rounded-full bg-cyan-200/45 blur-3xl" />
      </div>

      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 pb-16 pt-6 sm:px-8 lg:px-10">
        <header className="glass-card mb-8 flex flex-wrap items-center justify-between gap-4 rounded-full px-4 py-3">
          <div>
            <p className="font-[family:var(--font-display)] text-lg font-semibold tracking-[0.18em] text-slate-900">
              BENI DUVIN
            </p>
            <p className="text-sm text-slate-600">
              Developpement web, data et solutions digitales
            </p>
          </div>

          <nav className="flex flex-wrap items-center gap-2 text-sm text-slate-700">
            {navLinks.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="rounded-full border border-white/60 bg-white/70 px-4 py-2 transition hover:border-sky-200 hover:bg-sky-50"
              >
                {label}
              </a>
            ))}
          </nav>
        </header>

        <section
          id="profil"
          className="grid gap-12 pb-20 pt-6 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-16 lg:pt-12"
        >
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/80 px-4 py-2 text-sm font-medium text-sky-900 shadow-[0_18px_40px_rgba(102,165,214,0.16)]">
              <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
              Bantsimba Ibinda Beni Duvin
            </div>

            <div className="space-y-5">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-800/80">
                Programmeur, analyste de donnees et developpeur front-end
              </p>
              <h1 className="max-w-4xl font-[family:var(--font-display)] text-5xl font-bold leading-[0.95] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
                Un profil polyvalent entre logiciels, data, web moderne et
                accompagnement digital.
              </h1>
              <p className="max-w-3xl text-lg leading-8 text-slate-600 sm:text-xl">
                En tant que diplome, je recherche un poste qui me permette de
                continuer a apprendre, a perfectionner mes competences et a
                fournir un travail de qualite tout en evoluant durablement.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:benibantsimba@bensoftcg.com"
                className="rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-900"
              >
                Ecrire par email
              </a>
              <a
                href="/CV_BENI_BANTSIMBA_2026.pdf"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-sky-200 bg-white/85 px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-sky-300 hover:bg-sky-50"
              >
                Ouvrir le CV
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {highlights.map((item) => (
                <article
                  key={item.label}
                  className="glass-card rounded-[26px] p-5"
                >
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-sky-800/75">
                    {item.label}
                  </p>
                  <h2 className="mb-2 text-lg font-semibold text-slate-900">
                    {item.title}
                  </h2>
                  <p className="text-sm leading-7 text-slate-600">
                    {item.text}
                  </p>
                </article>
              ))}
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {contactLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    item.href.startsWith("http") ? "noreferrer" : undefined
                  }
                  className="glass-card rounded-[24px] px-4 py-4 transition hover:border-sky-300 hover:bg-white/85"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-800/75">
                    {item.label}
                  </p>
                  <p className="mt-2 text-sm font-medium text-slate-800">
                    {item.value}
                  </p>
                </a>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[36rem]">
            <div className="glass-card relative overflow-hidden rounded-[34px] p-3">
              <div className="relative h-[36rem] overflow-hidden rounded-[28px] bg-slate-950">
                <Image
                  src="/hero-tech.jfif"
                  alt="Illustration technologique moderne"
                  fill
                  priority
                  sizes="(min-width: 1024px) 36rem, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,47,73,0.2),rgba(8,47,73,0.82))]" />

                <div className="absolute left-5 right-5 top-5 flex items-start justify-between gap-4">
                  <div className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-white backdrop-blur">
                    Web, data et digital
                  </div>
                  <div className="glass-card rounded-2xl px-4 py-3 text-right">
                    <p className="text-2xl font-bold text-slate-950">2026</p>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-600">
                      Parcours et realisations
                    </p>
                  </div>
                </div>

                <div className="absolute inset-x-5 bottom-5 rounded-[28px] border border-white/20 bg-white/14 p-6 text-white backdrop-blur-md">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-sky-100/85">
                    Forces principales
                  </p>
                  <h2 className="mb-3 font-[family:var(--font-display)] text-3xl font-semibold leading-tight">
                    Logiciels metier, reporting, interfaces modernes et
                    accompagnement numerique.
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Next JS",
                      "React",
                      "Power BI",
                      "GitHub",
                      "API & Web services",
                      "Marketing digital",
                    ].map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-sky-50"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card absolute -bottom-8 left-4 flex w-56 items-center gap-4 rounded-[26px] p-3 sm:left-[-1.5rem]">
              <div className="relative h-20 w-20 overflow-hidden rounded-[22px]">
                <Image
                  src="/beni-portrait.jfif"
                  alt="Portrait de Beni Bantsimba"
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  El Benito
                </p>
                <p className="text-xs leading-5 text-slate-600">
                  Developpement web, projets digitaux et univers musical.
                </p>
              </div>
            </div>

            <div className="glass-card absolute -right-2 top-28 hidden rounded-[24px] px-5 py-4 sm:block">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-800/75">
                Langues
              </p>
              <p className="mt-2 text-sm font-medium text-slate-700">
                Francais, anglais basique, espagnol basique
              </p>
            </div>
          </div>
        </section>

        <section
          id="competences"
          className="glass-card mt-12 rounded-[36px] px-6 py-8 sm:px-8 sm:py-10"
        >
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-sky-800/80">
                Competences
              </p>
              <h2 className="font-[family:var(--font-display)] text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                Un socle technique large, entre code, data et support terrain.
              </h2>
            </div>
            <p className="max-w-xl text-base leading-7 text-slate-600">
              Du front-end au reporting, en passant par le support, le
              deploiement et les outils visuels, le parcours couvre plusieurs
              dimensions du numerique.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {skillGroups.map((group) => (
              <article
                key={group.id}
                className="rounded-[30px] border border-white/70 bg-white/70 p-6 shadow-[0_22px_55px_rgba(111,164,209,0.14)]"
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold tracking-[0.2em] text-sky-800">
                    {group.id}
                  </span>
                  <span className="h-11 w-11 rounded-2xl bg-[linear-gradient(135deg,rgba(56,189,248,0.16),rgba(255,255,255,0.92))]" />
                </div>
                <h3 className="mb-3 text-2xl font-semibold text-slate-900">
                  {group.title}
                </h3>
                <p className="mb-5 text-base leading-7 text-slate-600">
                  {group.text}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-sky-100 bg-white/75 px-3 py-1.5 text-xs font-medium text-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="realisations"
          className="grid gap-6 pb-8 pt-16 lg:grid-cols-[1.15fr_0.85fr]"
        >
          <article className="glass-card relative overflow-hidden rounded-[34px] p-4">
            <div className="relative h-full min-h-[28rem] overflow-hidden rounded-[28px]">
              <Image
                src="/hero-tech.jfif"
                alt="Apercu d'une interface moderne"
                fill
                sizes="(min-width: 1024px) 42rem, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.08),rgba(6,26,43,0.75))]" />
              <div className="absolute inset-x-6 top-6 flex items-center justify-between gap-4 text-white">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-100/80">
                    Realisations et recompenses
                  </p>
                  <h2 className="mt-2 max-w-xl font-[family:var(--font-display)] text-3xl font-semibold">
                    Logiciels metier, applications mobiles, document educatif et
                    communaute digitale.
                  </h2>
                </div>
                <div className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur">
                  Projets
                </div>
              </div>
              <div className="absolute bottom-6 left-6 right-6 grid gap-4 sm:grid-cols-3">
                {["SOFTEDUC", "GEST-H", "BENSOFTCG"].map((item) => (
                  <div
                    key={item}
                    className="rounded-[24px] border border-white/15 bg-white/12 px-4 py-4 text-sm font-medium text-white backdrop-blur"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </article>

          <div className="grid gap-5">
            {achievements.map((card) => (
              <article
                key={card.title}
                className="glass-card rounded-[30px] p-6"
              >
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-sky-800/75">
                  {card.eyebrow}
                </p>
                <h3 className="mb-3 text-2xl font-semibold text-slate-900">
                  {card.title}
                </h3>
                <p className="text-base leading-7 text-slate-600">
                  {card.text}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="experience"
          className="grid gap-6 pb-8 pt-10 lg:grid-cols-[0.9fr_1.1fr]"
        >
          <article className="glass-card rounded-[34px] p-7 sm:p-8">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-sky-800/80">
              Formation
            </p>
            <h2 className="font-[family:var(--font-display)] text-3xl font-semibold tracking-tight text-slate-950">
              Un parcours qui combine informatique, data, transmission et base
              scientifique.
            </h2>
            <div className="mt-6 space-y-3">
              {education.map((item) => (
                <div
                  key={item}
                  className="rounded-[22px] border border-white/70 bg-white/70 px-4 py-4 text-sm leading-7 text-slate-700"
                >
                  {item}
                </div>
              ))}
            </div>
          </article>

          <div className="grid gap-5">
            {experiences.map((item) => (
              <article
                key={`${item.company}-${item.role}`}
                className="glass-card flex gap-5 rounded-[30px] p-6"
              >
                <div className="flex min-h-14 w-24 shrink-0 items-center justify-center rounded-[20px] bg-[linear-gradient(145deg,rgba(56,189,248,0.18),rgba(255,255,255,0.92))] px-2 text-center font-[family:var(--font-display)] text-[10px] font-semibold leading-tight text-sky-900">
                  {item.period}
                </div>
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-[0.22em] text-sky-800/75">
                    {item.company}
                  </p>
                  <h3 className="mb-2 text-2xl font-semibold text-slate-900">
                    {item.role}
                  </h3>
                  <p className="text-base leading-7 text-slate-600">
                    {item.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="contact"
          className="glass-card mt-6 rounded-[36px] px-6 py-8 sm:px-8 sm:py-10"
        >
          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-sky-800/80">
                Contact et infos complementaires
              </p>
              <h2 className="max-w-2xl font-[family:var(--font-display)] text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                Coordonnees, langues et reperes utiles pour me joindre.
              </h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <a
                  href="mailto:benibantsimba@bensoftcg.com"
                  className="rounded-[24px] border border-white/70 bg-white/78 p-5 text-sm leading-7 text-slate-700 shadow-[0_22px_55px_rgba(111,164,209,0.14)]"
                >
                  <span className="block text-xs font-semibold uppercase tracking-[0.22em] text-sky-800/75">
                    Email
                  </span>
                  benibantsimba@bensoftcg.com
                </a>
                <a
                  href="tel:+242066883659"
                  className="rounded-[24px] border border-white/70 bg-white/78 p-5 text-sm leading-7 text-slate-700 shadow-[0_22px_55px_rgba(111,164,209,0.14)]"
                >
                  <span className="block text-xs font-semibold uppercase tracking-[0.22em] text-sky-800/75">
                    Telephone
                  </span>
                  +242 066883659 / 05 7718689
                </a>
                <a
                  href="https://www.bensoftcg.com"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-[24px] border border-white/70 bg-white/78 p-5 text-sm leading-7 text-slate-700 shadow-[0_22px_55px_rgba(111,164,209,0.14)]"
                >
                  <span className="block text-xs font-semibold uppercase tracking-[0.22em] text-sky-800/75">
                    Site web
                  </span>
                  www.bensoftcg.com
                </a>
                <div className="rounded-[24px] border border-white/70 bg-white/78 p-5 text-sm leading-7 text-slate-700 shadow-[0_22px_55px_rgba(111,164,209,0.14)]">
                  <span className="block text-xs font-semibold uppercase tracking-[0.22em] text-sky-800/75">
                    Adresse
                  </span>
                  57, Rue Mossaka (Ouenze)
                </div>
              </div>
            </div>

            <div className="rounded-[30px] border border-white/70 bg-white/78 p-6 shadow-[0_22px_55px_rgba(111,164,209,0.14)]">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-800/75">
                En bref
              </p>

              <div className="mt-5">
                <p className="text-sm font-semibold text-slate-900">Langues</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {languages.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-sky-100 bg-sky-50 px-3 py-1.5 text-xs font-medium text-slate-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <p className="text-sm font-semibold text-slate-900">
                  Interets et musique
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {interests.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-sky-100 bg-white px-3 py-1.5 text-xs font-medium text-slate-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <p className="text-sm font-semibold text-slate-900">
                  Activites
                </p>
                <div className="mt-3 space-y-2">
                  {activities.map((item) => (
                    <p key={item} className="text-sm leading-7 text-slate-600">
                      {item}
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <p className="text-sm font-semibold text-slate-900">
                  Identites sociales mentionnees
                </p>
                <div className="mt-3 space-y-2">
                  {socialNames.map((item) => (
                    <p key={item} className="text-sm leading-7 text-slate-600">
                      {item}
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="/CV_BENI_BANTSIMBA_2026.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-900"
                >
                  Telecharger le CV
                </a>
                <a
                  href="https://www.bensoftcg.com"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-sky-200 bg-sky-50 px-6 py-3 text-sm font-semibold text-slate-800 transition hover:bg-white"
                >
                  Visiter BENSOFTCG
                </a>
              </div>
            </div>
          </div>
        </section>

        <footer className="pb-6 pt-8">
          <div className="glass-card rounded-[34px] px-6 py-8 sm:px-8">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.7fr_0.9fr]">
              <div>
                <p className="font-[family:var(--font-display)] text-2xl font-semibold text-slate-950">
                  BENI DUVIN
                </p>
                <p className="mt-3 max-w-md text-base leading-7 text-slate-600">
                  Developpeur web, programmeur et analyste de donnees.
                  Interfaces, logiciels metier, reporting et solutions
                  digitales font partie de mon terrain de travail.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {["Next JS", "Data", "Reporting", "BENSOFTCG"].map(
                    (item) => (
                      <span
                        key={item}
                        className="rounded-full border border-sky-100 bg-white/80 px-3 py-1.5 text-xs font-medium text-slate-700"
                      >
                        {item}
                      </span>
                    ),
                  )}
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-800/75">
                  Navigation
                </p>
                <div className="mt-4 flex flex-col gap-3 text-sm text-slate-700">
                  {navLinks.map(([label, href]) => (
                    <a key={href} href={href} className="transition hover:text-sky-800">
                      {label}
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-800/75">
                  Contact rapide
                </p>
                <div className="mt-4 space-y-3">
                  {contactLinks.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        item.href.startsWith("http") ? "noreferrer" : undefined
                      }
                      className="block rounded-[22px] border border-white/70 bg-white/70 px-4 py-3 text-sm leading-6 text-slate-700 transition hover:border-sky-200"
                    >
                      <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-sky-800/75">
                        {item.label}
                      </span>
                      {item.value}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/50 pt-5 text-sm text-slate-600">
              <p>Brazzaville, Congo</p>
              <p>57, Rue Mossaka (Ouenze)</p>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
