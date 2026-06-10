export default function Projects() {
  return (
    <section id="projects" className="max-w-5xl mx-auto py-24 px-6">
      <h2 className="text-4xl font-bold mb-8">
        Projects
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="border border-zinc-800 p-6 rounded-xl">
          <h3 className="font-bold text-xl">
            Invoice Management System
          </h3>

          <p className="text-zinc-400 mt-3">
            Laravel, React, PostgreSQL,
            authentication and invoice management.
          </p>
        </div>

        <div className="border border-zinc-800 p-6 rounded-xl">
          <h3 className="font-bold text-xl">
            Recruitment Agency App
          </h3>

          <p className="text-zinc-400 mt-3">
            Qt/C++, Oracle Database,
            CRUD operations and statistics.
          </p>
        </div>
      </div>
    </section>
  );
}