export default function Skills() {
  const skills = [
    "React",
    "Next.js",
    "TypeScript",
    "Laravel",
    "PHP",
    "PostgreSQL",
    "Oracle",
    "Qt",
    "C++",
    "Git",
  ];

  return (
    <section id="skills" className="max-w-5xl mx-auto py-24 px-6">
      <h2 className="text-4xl font-bold mb-8">
        Skills
      </h2>

      <div className="flex flex-wrap gap-4">
        {skills.map((skill) => (
          <div
            key={skill}
            className="border border-zinc-700 px-4 py-2 rounded-lg"
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}