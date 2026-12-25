export default function Background() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 md:py-20 lg:py-28">
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-12">
        <h1 className="shrink-0 font-medium tracking-widest text-digital-blue-400">
          BACKGROUND
        </h1>

        <div className="flex w-full flex-col gap-6 font-light text-zinc-400 md:max-w-3xl">
          <p>I'm currently building side projects for the web.</p>
          <p>
            As a software engineer, I enjoy bridging the gap between engineering
            and design — combining my technical knowledge with my keen eye for
            design to create a beautiful product. My goal is to always build
            applications that are scalable and efficient under the hood while
            providing engaging, pixel-perfect user experiences.
          </p>
          <p>
            <strong className="font-bold text-white">
              When I'm not in front of a computer screen
            </strong>
            , I'm probably playing guitar, gaming or crossing off another item
            on my bucket list.
          </p>
        </div>
      </div>
    </section>
  );
}
