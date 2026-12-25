export default function Skills() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 md:py-20 lg:py-28">
      <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between md:gap-12">
        <h1 className="shrink-0 font-medium tracking-widest text-digital-blue-400">
          SKILLS
        </h1>

        <div className="grid w-full grid-cols-2 gap-x-6 gap-y-8 md:max-w-3xl lg:grid-cols-3 lg:gap-8">
          <div>
            <h2 className="font-medium tracking-widest">LANGUAGES</h2>
            <ul className="mt-2 space-y-1 font-light text-zinc-400">
              <li>Javascript (ES6)</li>
              <li>Typescript</li>
              <li>HTML</li>
              <li>CSS/Tailwind</li>
            </ul>
          </div>

          <div>
            <h2 className="font-medium tracking-widest">FRAMEWORKS</h2>
            <ul className="mt-2 space-y-1 font-light text-zinc-400">
              <li>React</li>
              <li>Next.js</li>
              <li>Node.js</li>
            </ul>
          </div>

          <div>
            <h2 className="font-medium tracking-widest">TOOLS</h2>
            <ul className="mt-2 space-y-1 font-light text-zinc-400">
              <li>Git</li>
              <li>Docker</li>
              <li>Figma</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
