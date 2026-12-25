export default function Introduction() {
  return (
    <section className="m-6 md:m-17 lg:m-38">
      <h1 className="mt-12 text-2xl font-bold md:text-4xl">
        Hello! <span className="px-2">👋🏾</span>
      </h1>
      <p className="my-8 text-2xl leading-10 font-light tracking-wide md:my-17 md:text-4xl md:leading-14">
        I'm
        <strong className="px-2 text-2xl font-bold md:text-5xl">Jawad</strong>,
        a design-minded front-end developer focused on building beautiful
        interfaces & experiences
        <span className="inline-block leading-none">👨🏾‍💻</span>.
      </p>

      <p className="text-md font-light md:text-2xl">
        Get in touch <span className="px-2">👉🏾</span>
        <a
          href="mailto:allymwadama@gmail.com"
          className="group relative inline-block focus-visible:outline-2 focus-visible:outline-blue-400"
        >
          allymwadama@gmail.com
          <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 bg-blue-400 transition-all duration-300 group-hover:w-full" />
        </a>
      </p>
    </section>
  );
}
