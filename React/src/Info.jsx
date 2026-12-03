const cv = `${import.meta.env.BASE_URL}my-CV.pdf`;

const skills = [
  ['Frontend', 'React, Next.js, TypeScript, JavaScript, Tailwind CSS, TanStack Query, Zustand'],
  ['Backend & data', 'Node.js, NestJS, PostgreSQL, Prisma, Supabase, Socket.IO'],
  ['Team workflow', 'Git Flow, pull requests, and code review'],
];

export default function Info() {
  return (
    <section
      id="info"
      aria-labelledby="about-heading"
      className="info-section lg:mx-10 lg:px-6 lg:py-12 mb-4 lg:mb-12 flex flex-col md:flex-row items-center bg-white dark:bg-gray-800 rounded-tl-lg shadow-xl p-4 md:p-8"
    >
      <div className="md:w-1/3 mb-3 lg:mb-6 md:mb-0 md:mr-8">
        <img
          src={`${import.meta.env.BASE_URL}my-photo.jpg`}
          alt="Portrait of Oleh Zavediia"
          width="224"
          height="224"
          className="mx-auto rounded-full w-40 h-40 lg:w-56 lg:h-56 object-cover object-top border-4 border-emerald-700 dark:border-emerald-500"
        />
      </div>
      <div className="md:w-2/3 px-3 text-center md:text-left">
        <h1 id="about-heading" className="text-4xl font-bold mb-2">Oleh Zavediia</h1>
        <p className="text-lg lg:text-xl text-emerald-700 dark:text-emerald-400 font-medium mb-4">Junior Full-Stack Developer</p>
        <p className="info-text lg:text-lg mb-3 leading-relaxed">
          I’m a developer based in Cherkasy, Ukraine. During two internships at Everlabs, I worked with the same team under two mentors. I started with React interfaces and a drag-and-drop Kanban board, then worked across the frontend, API, and database to build sign-in and deck import and export for a flashcard app.
        </p>
        <p className="info-text lg:text-lg mb-5 leading-relaxed">
          I’m looking for a junior frontend or full-stack role where I can work on real projects, learn from teammates, and take on more responsibility over time.
        </p>
        <h2 className="text-xl font-bold mb-2">Skills</h2>
        <dl className="mb-6 space-y-2">
          {skills.map(([label, tools]) => (
            <div key={label}><dt className="font-semibold">{label}</dt><dd>{tools}</dd></div>
          ))}
        </dl>
        <a href={cv} className="inline-block bg-emerald-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:bg-emerald-800" target="_blank" rel="noopener noreferrer">
          View CV (PDF)
        </a>
      </div>
    </section>
  );
}
