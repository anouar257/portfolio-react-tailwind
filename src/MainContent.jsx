import { FaUser, FaGraduationCap, FaProjectDiagram, FaBriefcase } from 'react-icons/fa'

const profileText =
  "Actuellement à la recherche d'un stage PFE de 4 à 6 mois afin d'appliquer mes compétences techniques en développement logiciel et de renforcer mon expérience professionnelle au sein d'une équipe dynamique."

const educationEntries = [
  {
    title: "Diplôme en ingénierie d'État en informatique et réseaux",
    period: '10/2021 - en cours',
    institution: "École Marocaine des Sciences de l'Ingénieur - Casablanca",
  },
  {
    title: 'Baccalauréat en Sciences de la Vie et de la Terre',
    period: '09/2019-06/2020',
    institution: 'Lycée OUM EL KOURA - Casablanca',
  },
]

const academicProjects = [
  {
    title: "Application Mobile de Test d'Anglais avec Intelligence Artificielle",
    tag: 'EMSI',
    description:
      'Génération intelligente de quiz, suivi de performance et retour personnalisé.',
    technologies: 'Java, Android Studio, API IA',
  },
  {
    title: 'Résumeur IA Local',
    tag: 'EMSI',
    description:
      "Développement d'une application web de génération de résumés de textes et de fichiers (PDF, TXT, DOCX) entièrement locale et multilingue.",
    technologies: 'Spring Boot, React, Python (FastAPI, Hugging Face), MySQL, Docker',
  },
  {
    title: "Simulation de Routage Réseau avec l'Algorithme de Ford-Bellman",
    tag: 'EMSI',
    description:
      'Calcul et visualisation des plus courts chemins dans un réseau simulé.',
    technologies: 'Java',
  },
]

const professionalExperience = [
  {
    title: 'Stagiaire Développeur Frontend - Safran',
    period: 'Casablanca | 1er Août - 10 Septembre 2024',
    description:
      "Développement d'un site web interne sécurisé et optimisation de l'expérience utilisateur.",
    technologies: 'HTML, CSS, JavaScript',
  },
  {
    title: 'Stagiaire Développeur Full-Stack IA - Digitallia Solutions',
    period: 'Casablanca | 10 Juillet - 10 Septembre 2025',
    description:
      "Développement d'une application web de Community Management basée sur l'IA, intégrant la génération automatique de contenu et la planification des publications.",
    technologies: 'Node.js, React, Hugging Face',
  },
]

function Section({ icon: Icon, title, children }) {
  return (
    <section className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 dark:bg-darkAccent/20 text-primary dark:text-darkAccent">
          <Icon />
        </div>
        <h3 className="text-xl font-heading text-primary dark:text-darkAccent uppercase tracking-wide">
          {title}
        </h3>
      </div>
      <div className="space-y-4 text-sm text-secondary/90 dark:text-slate-300 leading-relaxed">
        {children}
      </div>
    </section>
  )
}

function TimelineItem({ title, period, institution }) {
  return (
    <div className="rounded-2xl border border-muted/60 dark:border-darkMuted/60 bg-card dark:bg-darkCard px-4 py-4 shadow-card">
      <h4 className="font-heading text-lg text-primary dark:text-darkAccent">{title}</h4>
      <p className="text-xs uppercase tracking-[0.2em] text-secondary/70 dark:text-slate-400 mt-1">
        {period}
      </p>
      <p className="mt-2 text-sm">{institution}</p>
    </div>
  )
}

function ProjectCard({ title, tag, description, technologies }) {
  return (
    <div className="rounded-2xl border border-muted/50 dark:border-darkMuted/60 bg-card dark:bg-darkCard p-5 shadow-card">
      <div className="flex items-center justify-between gap-3">
        <h4 className="font-heading text-lg text-primary dark:text-darkAccent">{title}</h4>
        <span className="rounded-full bg-primary/10 dark:bg-darkAccent/20 px-3 py-1 text-xs font-semibold text-primary dark:text-darkAccent">
          {tag}
        </span>
      </div>
      <p className="mt-3 text-sm text-secondary/90 dark:text-slate-300 leading-relaxed">
        {description}
      </p>
      <p className="mt-4 text-xs font-medium text-secondary/70 dark:text-slate-400">
        Technologies : {technologies}
      </p>
    </div>
  )
}

function ExperienceItem({ title, period, description, technologies }) {
  return (
    <div className="rounded-2xl border border-muted/60 dark:border-darkMuted/60 bg-card dark:bg-darkCard p-5 shadow-card space-y-2">
      <h4 className="font-heading text-lg text-primary dark:text-darkAccent">{title}</h4>
      <p className="text-xs uppercase tracking-[0.2em] text-secondary/70 dark:text-slate-400">
        {period}
      </p>
      <p className="text-sm text-secondary/90 dark:text-slate-300 leading-relaxed">
        {description}
      </p>
      <p className="text-xs font-medium text-secondary/70 dark:text-slate-400">
        Technologies : {technologies}
      </p>
    </div>
  )
}

function MainContent() {
  return (
    <main className="bg-white dark:bg-darkSecondary/60 rounded-3xl shadow-card p-6 lg:p-10 space-y-10">
      <header className="space-y-3 text-center md:text-left">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading text-primary dark:text-darkAccent uppercase tracking-[0.2em]">
          ANOUAR MOUNTADE
        </h1>
        <h2 className="text-base md:text-lg font-semibold text-secondary dark:text-slate-300 uppercase tracking-[0.3em]">
          ÉTUDIANT À L'ÉCOLE MAROCAINE DES SCIENCES DE L'INGÉNIEUR
        </h2>
      </header>

      <div className="space-y-12">
        <Section icon={FaUser} title="Profil">
          <p>{profileText}</p>
        </Section>

        <Section icon={FaGraduationCap} title="Éducation">
          <div className="grid gap-4 md:grid-cols-2">
            {educationEntries.map((entry) => (
              <TimelineItem key={entry.title} {...entry} />
            ))}
          </div>
        </Section>

        <Section icon={FaProjectDiagram} title="Projets Académiques">
          <div className="space-y-5">
            {academicProjects.map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>
        </Section>

        <Section icon={FaBriefcase} title="Expérience Professionnelle">
          <div className="space-y-5">
            {professionalExperience.map((experience) => (
              <ExperienceItem key={experience.title} {...experience} />
            ))}
          </div>
        </Section>
      </div>
    </main>
  )
}

export default MainContent
