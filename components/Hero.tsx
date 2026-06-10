export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">
      <h1 className="text-6xl font-bold mb-4">
        Selim Abbes
      </h1>

      <h2 className="text-2xl text-zinc-400">
        Software Engineer
      </h2>

      <p className="max-w-2xl mt-6 text-zinc-500">
        Passionate about building modern web applications,
        databases, and software solutions.
      </p>

      <div className="flex gap-4 mt-8">
        <a
          href="/cv.pdf"
          className="bg-white text-black px-6 py-3 rounded-lg"
        >
          Download CV
        </a>

        <a
          href="https://github.com/slimabbes01?tab=overview&from=2021-12-01&to=2021-12-31"
          className="border border-white px-6 py-3 rounded-lg"
        >
          GitHub
        </a>
      </div>
    </section>
  );
}
