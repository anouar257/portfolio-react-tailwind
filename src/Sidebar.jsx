import { MdPhone, MdEmail, MdLocationOn } from 'react-icons/md'
import { FaLinkedin } from 'react-icons/fa'

const contactDetails = [
  {
    label: 'Téléphone',
    value: '+212 612-892127',
    icon: MdPhone,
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
  {
    label: 'LinkedIn',
    value: 'Anouar Mountade',
    icon: FaLinkedin,
    href: '#',
  },
]

const languages = [
  'French (Compétent)',
  'English (Compétent)',
  'Arabic (Langue maternelle)',
]

const technicalSkills = [
  'Teamwork',
  'React',
  'Node.js',
  'Angular',
  'Java',
  'Spring boot',
  'C/C++/C#',
  'Html/css/js',
  'Python/Django',
  'Unix/Linux',
  'Base de données',
]

const certificates = [
  'Oracle Cloud Infrastructure 2025 Certified DevOps Professional',
  'Oracle APEX Cloud Developer Certified Professional',
  'Introduction à la programmation orientée objet (en C++) - EPFL',
  'Introduction to Java and Object-Oriented Programming',
  'Programming for Everybody (Getting Started with Python) - University of Michigan',
]

const hobbies = ['Football', 'Natation', 'Musique']

function Section({ title, children }) {
  return (
    <section>
      <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-primary/80 dark:text-darkAccent/80">
        {title}
      </h3>
      <div className="mt-3 space-y-3 text-sm text-secondary dark:text-slate-300">
        {children}
      </div>
    </section>
  )
}

function Sidebar() {
  return (
    <aside className="bg-slate-100 dark:bg-darkMuted/60 text-secondary dark:text-slate-200 rounded-3xl shadow-card p-6 lg:p-8 flex flex-col gap-8">
      <div className="flex flex-col items-center text-center gap-4">
        <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-primary/20 dark:border-darkAccent/40 shadow-card">
          <img
            src="https://i.pravatar.cc/320?img=12"
            alt="Anouar Mountade"
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h2 className="font-heading text-xl text-primary dark:text-darkAccent">
            Anouar Mountade
          </h2>
          <p className="text-xs uppercase tracking-[0.3em] text-secondary/70 dark:text-slate-400">
            Développeur Frontend
          </p>
        </div>
      </div>

      <Section title="Contact">
        <ul className="space-y-3">
          {contactDetails.map(({ label, value, icon: Icon, href }) => (
            <li key={label} className="flex items-start gap-3">
              <Icon className="mt-0.5 text-primary dark:text-darkAccent" />
              {href ? (
                <a href={href} className="text-primary font-medium hover:underline dark:text-darkAccent">
                  {value}
                </a>
              ) : (
                <span className="leading-relaxed">{value}</span>
              )}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Langues">
        <ul className="space-y-2">
          {languages.map((language) => (
            <li key={language} className="leading-relaxed">
              {language}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Compétences Techniques">
        <div className="grid grid-cols-2 gap-3 text-sm">
          {technicalSkills.map((skill) => (
            <span
              key={skill}
              className="rounded-xl border border-primary/10 dark:border-darkAccent/20 bg-white/70 dark:bg-darkMuted/80 px-3 py-2 text-xs font-medium text-primary/90 dark:text-darkAccent"
            >
              {skill}
            </span>
          ))}
        </div>
      </Section>

      <Section title="Certificats">
        <ul className="space-y-2 text-xs leading-relaxed">
          {certificates.map((certificate) => (
            <li key={certificate} className="flex gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary/70 dark:bg-darkAccent" />
              <span>{certificate}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Loisirs">
        <ul className="flex flex-wrap gap-2 text-xs font-medium">
          {hobbies.map((hobby) => (
            <li
              key={hobby}
              className="rounded-full bg-primary/10 dark:bg-darkAccent/20 px-3 py-1 text-primary dark:text-darkAccent"
            >
              {hobby}
            </li>
          ))}
        </ul>
      </Section>
    </aside>
  )
}

export default Sidebar
