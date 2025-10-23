import { useEffect, useState } from 'react'
import {
  FaSun,
  FaMoon,
  FaReact,
  FaNodeJs,
  FaAngular,
  FaJava,
  FaGithub,
  FaLinkedin,
  FaPhoneAlt,
  FaExternalLinkAlt,
  FaUsers,
  FaPython,
  FaLinux,
  FaDatabase,
  FaHtml5,
} from 'react-icons/fa'
import { MdEmail, MdLocationOn } from 'react-icons/md'
import { SiSpringboot, SiCplusplus } from 'react-icons/si'

const profileSummary =
  "Actuellement à la recherche d'un stage PFE de 4 à 6 mois afin d'appliquer mes compétences techniques en développement logiciel et de renforcer mon expérience professionnelle au sein d'une équipe dynamique."

const skills = [
  { name: 'Teamwork', icon: FaUsers },
  { name: 'React', icon: FaReact },
  { name: 'Node.js', icon: FaNodeJs },
  { name: 'Angular', icon: FaAngular },
  { name: 'Java', icon: FaJava },
  { name: 'Spring Boot', icon: SiSpringboot },
  { name: 'C/C++/C#', icon: SiCplusplus },
  { name: 'HTML/CSS/JS', icon: FaHtml5 },
  { name: 'Python/Django', icon: FaPython },
  { name: 'Unix/Linux', icon: FaLinux },
  { name: 'Base de données', icon: FaDatabase },
]

const projects = [
  {
    title: "Application Mobile de Test d'Anglais avec Intelligence Artificielle",
    tag: 'EMSI',
    description:
      'Génération intelligente de quiz, suivi de performance et retour personnalisé.',
    technologies: 'Java, Android Studio, API IA',
    image: 'https://images.unsplash.com/photo-1523475472560-d2df97ec485c?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Résumeur IA Local',
    tag: 'EMSI',
    description:
      "Développement d'une application web de génération de résumés de textes et de fichiers (PDF, TXT, DOCX) entièrement locale et multilingue.",
    technologies: 'Spring Boot, React, Python (FastAPI, Hugging Face), MySQL, Docker',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: "Simulation de Routage Réseau avec l'Algorithme de Ford-Bellman",
    tag: 'EMSI',
    description:
      'Calcul et visualisation des plus courts chemins dans un réseau simulé.',
    technologies: 'Java',
    image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80',
  },
]

const experiences = [
  {
    role: 'Stagiaire Développeur Frontend - Safran',
    period: 'Casablanca | 1er Août - 10 Septembre 2024',
    details:
      "Développement d'un site web interne sécurisé et optimisation de l'expérience utilisateur.",
    technologies: 'HTML, CSS, JavaScript',
  },
  {
    role: 'Stagiaire Développeur Full-Stack IA - Digitallia Solutions',
    period: 'Casablanca | 10 Juillet - 10 Septembre 2025',
    details:
      "Développement d'une application web de Community Management basée sur l'IA, intégrant la génération automatique de contenu et la planification des publications.",
    technologies: 'Node.js, React, Hugging Face',
  },
]

const education = [
  {
    title: "Diplôme en ingénierie d'État en informatique et réseaux",
    period: '10/2021 - en cours',
    institution: "École Marocaine des Sciences de l'Ingénieur - Casablanca",
  },
  {
    title: 'Baccalauréat en Sciences de la Vie et de la Terre',
    period: '09/2019 - 06/2020',
    institution: 'Lycée OUM EL KOURA - Casablanca',
  },
]

const languages = [
  'French (Compétent)',
  'English (Compétent)',
  'Arabic (Langue maternelle)',
]

const certificates = [
  'Oracle Cloud Infrastructure 2025 Certified DevOps Professional',
  'Oracle APEX Cloud Developer Certified Professional',
  'Introduction à la programmation orientée objet (en C++) - EPFL',
  'Introduction to Java and Object-Oriented Programming',
  'Programming for Everybody (Getting Started with Python) - University of Michigan',
]

const hobbies = ['Football', 'Natation', 'Musique']

const contactDetails = [
  {
    label: 'Téléphone',
    value: '+212 612-892127',
    icon: FaPhoneAlt,
  },
  {
    label: 'Email',
    value: 'anourmountade@gmail.com',
    icon: MdEmail,
  },
  {
    label: 'Localisation',
    value: 'Casablanca, Ain Chock',
    icon: MdLocationOn,
  },
]

const socialLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/anouarmountade',
    icon: FaGithub,
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/anouar-mountade',
    icon: FaLinkedin,
  },
  {
    label: 'Email',
    href: 'mailto:anourmountade@gmail.com',
    icon: MdEmail,
  },
]

const getInitialTheme = () => {
  if (typeof window === 'undefined') {
    return 'light'
  }

  const storedTheme = window.localStorage.getItem('theme')
  if (storedTheme === 'light' || storedTheme === 'dark') {
    return storedTheme
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function Section({ id, title, description, children, className = '' }) {
  return (
    <section id={id} className={`py-16 ${className}`}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-10 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-heading text-dark dark:text-light tracking-tight">
            {title}
          </h2>
          {description ? (
            <p className="mt-4 text-base text-secondary/80 dark:text-slate-300 max-w-3xl">
              {description}
            </p>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  )
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    const root = window.document.documentElement
    const isDark = theme === 'dark'

    root.classList.toggle('dark', isDark)
    if (isDark) {
      root.classList.add('bg-dark')
    } else {
      root.classList.remove('bg-dark')
    }

    window.localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

    const handleChange = (event) => {
      if (!window.localStorage.getItem('theme')) {
        setTheme(event.matches ? 'dark' : 'light')
      }
    }

    mediaQuery.addEventListener('change', handleChange)
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [])

  const toggleTheme = () => {
    setTheme((current) => (current === 'light' ? 'dark' : 'light'))
  }

  return (
    <div className="bg-light dark:bg-dark text-dark dark:text-slate-100 transition-colors duration-500 min-h-screen">
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-hero-light dark:bg-hero-dark" />
        <div className="max-w-6xl mx-auto px-6 py-16 md:py-24 grid gap-12 md:grid-cols-[1.5fr,1fr] items-center">
          <div className="space-y-6 animate-fade-in-up">
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-2 rounded-full border border-secondary/40 dark:border-darkAccent/40 bg-white/70 dark:bg-darkSecondary/70 px-4 py-2 text-xs font-medium text-secondary dark:text-slate-200 backdrop-blur shadow-card hover:-translate-y-0.5 transition"
            >
              {theme === 'dark' ? (
                <>
                  <FaSun className="text-accent" /> Mode clair
                </>
              ) : (
                <>
                  <FaMoon className="text-primary" /> Mode sombre
                </>
              )}
            </button>
            <div>
              <span className="text-sm uppercase tracking-[0.3em] text-primary/80 dark:text-darkAccent font-semibold">
                Portfolio Professionnel
              </span>
              <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-heading text-dark dark:text-white">
                Anouar Mountade
              </h1>
              <p className="mt-3 text-xl font-medium text-secondary dark:text-darkAccent">
                Étudiant en ingénierie informatique
              </p>
              <p className="mt-5 text-base leading-relaxed text-secondary/80 dark:text-slate-200 max-w-xl">
                Passionné par la création d’expériences numériques modernes et accessibles,
                spécialisé dans les applications web performantes et centrées utilisateur.
              </p>
            </div>
            <div className="mt-4 flex flex-col sm:flex-row gap-4 animate-fade-in-up [animation-delay:120ms]">
              <a
                href="#projects"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-accent text-dark font-semibold shadow-lg shadow-accent/60 transition hover:-translate-y-0.5"
              >
                Voir mes Projets
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-secondary/30 text-secondary font-semibold hover:bg-accent/10 hover:text-primary dark:border-darkAccent/40 dark:text-darkAccent"
              >
                Me Contacter
              </a>
            </div>
          </div>

          <div className="bg-card/95 dark:bg-darkCard text-dark dark:text-slate-100 rounded-3xl shadow-card p-6 md:p-8 space-y-6 animate-scale-in">
            <div className="flex flex-col items-center text-center">
              <div className="relative w-44 h-44 rounded-full overflow-hidden border-4 border-primary/20 dark:border-darkAccent/50 shadow-xl animate-float">
                <img
                  src="https://i.pravatar.cc/340?img=22"
                  alt="Anouar Mountade"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="mt-6 text-2xl font-heading text-primary dark:text-darkAccent">
                Anouar Mountade
              </h3>
              <p className="text-xs uppercase tracking-[0.3em] text-secondary dark:text-slate-300">
                Étudiant à l'EMSI
              </p>
            </div>
            <div className="space-y-4 text-sm text-secondary dark:text-slate-300">
              {contactDetails.map(({ label, value, icon: Icon }) => (
                <div key={label} className="flex items-center gap-3">
                  <Icon className="text-primary dark:text-darkAccent" />
                  <span>{value}</span>
                </div>
              ))}
              <div className="flex items-center gap-3">
                <FaLinkedin className="text-primary dark:text-darkAccent" />
                <a href="https://linkedin.com/in/anouar-mountade" className="text-primary font-medium hover:underline dark:text-darkAccent">
                  Anouar Mountade
                </a>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((contact) => (
                <a
                  key={contact.label}
                  href={contact.href}
                  className="inline-flex items-center gap-2 text-sm font-medium text-primary dark:text-darkAccent border border-primary/30 dark:border-darkAccent/40 rounded-full px-4 py-2 hover:bg-primary hover:text-light dark:hover:bg-darkAccent dark:hover:text-dark transition"
                >
                  <contact.icon /> {contact.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main>
        <Section
          id="about"
          title="À Propos de Moi"
          description="Curieux, autonome et orienté résultats, je m’investis pour concevoir des applications robustes et intuitives."
        >
          <div className="grid gap-8 lg:grid-cols-[1.3fr,1fr]">
            <div className="space-y-4 text-secondary/90 dark:text-slate-300 leading-relaxed animate-fade-in-up">
              <p>{profileSummary}</p>
              <p>
                J’accorde une importance particulière au travail en équipe, aux bonnes pratiques de
                développement et à la veille technologique pour proposer des solutions innovantes.
              </p>
            </div>
            <div className="bg-card dark:bg-darkCard shadow-card rounded-2xl p-6 border border-muted/60 dark:border-darkMuted/60 space-y-6 animate-scale-in">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-primary dark:text-darkAccent">
                  Langues
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-secondary/80 dark:text-slate-300">
                  {languages.map((language) => (
                    <li key={language}>{language}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-primary dark:text-darkAccent">
                  Certificats
                </h3>
                <ul className="mt-3 space-y-2 text-xs text-secondary/80 dark:text-slate-300 leading-relaxed">
                  {certificates.map((certificate) => (
                    <li key={certificate} className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary/70 dark:bg-darkAccent" />
                      <span>{certificate}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-primary dark:text-darkAccent">
                  Loisirs
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2 text-xs font-medium">
                  {hobbies.map((hobby) => (
                    <li
                      key={hobby}
                      className="rounded-full bg-primary/10 dark:bg-darkAccent/20 px-3 py-1 text-primary dark:text-darkAccent"
                    >
                      {hobby}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Section>

        <section className="py-16 bg-muted/60 dark:bg-darkMuted/50" id="skills">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-heading text-dark tracking-tight mb-10">
              Mes Compétences Techniques
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {skills.map(({ icon: Icon, name }) => (
                <div
                  key={name}
                  className="flex items-center gap-4 bg-card dark:bg-darkCard rounded-2xl border border-muted/50 dark:border-darkMuted/50 shadow-card p-5 hover:-translate-y-1 transition duration-300"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 dark:bg-darkAccent/20 text-primary dark:text-darkAccent text-2xl">
                    <Icon />
                  </div>
                  <span className="font-medium text-secondary/90 dark:text-slate-200">{name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Section id="projects" title="Projets Académiques">
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className="flex flex-col bg-card dark:bg-darkCard rounded-3xl overflow-hidden border border-muted/50 dark:border-darkMuted/60 shadow-card hover:shadow-xl transition duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden bg-secondary/10 dark:bg-darkAccent/10">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-xl font-heading text-primary dark:text-darkAccent">
                      {project.title}
                    </h3>
                    <span className="rounded-full bg-primary/10 dark:bg-darkAccent/20 px-3 py-1 text-xs font-semibold text-primary dark:text-darkAccent">
                      {project.tag}
                    </span>
                  </div>
                  <p className="text-sm text-secondary/90 dark:text-slate-300">
                    {project.description}
                  </p>
                  <p className="text-xs font-medium text-secondary/70 dark:text-slate-400">
                    Technologies : {project.technologies}
                  </p>
                  <div className="mt-auto">
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 rounded-full bg-primary text-light dark:bg-darkAccent dark:text-dark px-5 py-2 text-sm font-semibold hover:bg-primary/80 dark:hover:bg-darkAccent/80 transition"
                    >
                      Discuter du projet
                      <FaExternalLinkAlt className="text-xs" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="education" title="Éducation">
          <div className="grid gap-6 md:grid-cols-2">
            {education.map((item) => (
              <div
                key={item.title}
                className="bg-card dark:bg-darkCard rounded-2xl border border-muted/50 dark:border-darkMuted/60 shadow-card p-6 space-y-2 hover:-translate-y-1 transition duration-300"
              >
                <h3 className="text-xl font-heading text-primary dark:text-darkAccent">
                  {item.title}
                </h3>
                <p className="text-xs uppercase tracking-[0.2em] text-secondary/70 dark:text-slate-400">
                  {item.period}
                </p>
                <p className="text-sm text-secondary/90 dark:text-slate-300 leading-relaxed">
                  {item.institution}
                </p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Expérience Professionnelle">
          <div className="space-y-6">
            {experiences.map((experience) => (
              <div
                key={experience.role}
                className="bg-card dark:bg-darkCard rounded-3xl border border-muted/50 dark:border-darkMuted/60 shadow-card p-6 md:p-8 flex flex-col gap-4 hover:-translate-y-1 transition duration-300"
              >
                <div>
                  <h3 className="text-2xl font-heading text-primary dark:text-darkAccent">
                    {experience.role}
                  </h3>
                  <p className="text-xs uppercase tracking-[0.2em] text-secondary/70 dark:text-slate-400 mt-2">
                    {experience.period}
                  </p>
                </div>
                <p className="text-sm text-secondary/90 dark:text-slate-300 leading-relaxed">
                  {experience.details}
                </p>
                <p className="text-xs font-medium text-secondary/70 dark:text-slate-400">
                  Technologies : {experience.technologies}
                </p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="contact" title="Me Contacter">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="bg-card dark:bg-darkCard rounded-3xl border border-muted/50 dark:border-darkMuted/60 shadow-card p-8 space-y-6">
              <h3 className="text-xl font-heading text-primary dark:text-darkAccent">
                Restons en contact
              </h3>
              <p className="text-secondary/90 dark:text-slate-300 text-sm leading-relaxed">
                Vous souhaitez collaborer, en savoir plus sur mes projets ou discuter d’un futur stage ?
                N’hésitez pas à m’écrire, je réponds rapidement.
              </p>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((contact) => (
                  <a
                    key={`contact-footer-${contact.label}`}
                    href={contact.href}
                    className="inline-flex items-center gap-2 text-sm font-medium text-primary dark:text-darkAccent border border-primary/20 dark:border-darkAccent/30 rounded-full px-4 py-2 hover:bg-primary hover:text-light dark:hover:bg-darkAccent dark:hover:text-dark transition"
                  >
                    <contact.icon /> {contact.label}
                  </a>
                ))}
              </div>
            </div>

            <form
              className="bg-card dark:bg-darkCard rounded-3xl border border-muted/50 dark:border-darkMuted/60 shadow-card p-8 space-y-5"
              onSubmit={(event) => event.preventDefault()}
            >
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-secondary/80 dark:text-slate-300">
                  Nom
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Votre Nom"
                  className="mt-2 w-full rounded-2xl border border-secondary/20 dark:border-darkMuted/70 bg-light dark:bg-dark focus:outline-none focus:ring-2 focus:ring-primary/30 dark:focus:ring-darkAccent/50 px-4 py-3"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-secondary/80 dark:text-slate-300">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="votre@email.com"
                  className="mt-2 w-full rounded-2xl border border-secondary/20 dark:border-darkMuted/70 bg-light dark:bg-dark focus:outline-none focus:ring-2 focus:ring-primary/30 dark:focus:ring-darkAccent/50 px-4 py-3"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-secondary/80 dark:text-slate-300">
                  Message
                </label>
                <textarea
                  id="message"
                  rows="4"
                  placeholder="Décrivez votre projet ou votre besoin."
                  className="mt-2 w-full rounded-2xl border border-secondary/20 dark:border-darkMuted/70 bg-light dark:bg-dark focus:outline-none focus:ring-2 focus:ring-primary/30 dark:focus:ring-darkAccent/50 px-4 py-3"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary dark:bg-darkAccent px-6 py-3 text-sm font-semibold text-light dark:text-dark shadow-card hover:bg-primary/80 dark:hover:bg-darkAccent/80 transition"
              >
                Envoyer le message
              </button>
            </form>
          </div>
        </Section>
      </main>

      <footer className="py-8 bg-primary text-light/90 dark:bg-darkSecondary dark:text-slate-300">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <p>© {new Date().getFullYear()} Anouar Mountade. Tous droits réservés.</p>
          <div className="flex gap-4">
            {socialLinks.map((contact) => (
              <a key={`footer-${contact.label}`} href={contact.href} className="hover:text-light dark:hover:text-darkAccent">
                <contact.icon />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
