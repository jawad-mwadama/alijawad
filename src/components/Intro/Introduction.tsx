export default function Introduction() {
  return (
    <div className="m-10 max-w-xl md:m-38 md:max-w-2xl">
      <h1 className="text-2xl font-bold md:text-4xl">
        Hello! <span className="px-2">👋🏾</span>
      </h1>
      <p className="my-8 text-3xl leading-11 font-light tracking-wide md:my-17 md:text-4xl md:leading-14">
        I'm
        <strong className="px-2 text-4xl font-bold md:text-5xl">
          Ali Jawad
        </strong>
        , a design-minded front-end engineer focused on building beautiful
        interfaces & experiences
        <span className="inline-block leading-none">👨🏾‍💻</span>.
      </p>

      <p className="text-2xl font-light">
        Get in touch <span className="px-2">👉🏾</span>
        <a
          href="mailto:allymwadama@gmail.com"
          className="group relative inline-block focus-visible:outline-2 focus-visible:outline-blue-400"
        >
          allymwadama@gmail.com
          <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 bg-blue-400 transition-all duration-300 group-hover:w-full" />
        </a>
      </p>
    </div>
  );
}
