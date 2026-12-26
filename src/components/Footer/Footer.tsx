export default function Footer() {
  return (
    <footer className="m-4 mx-auto md:max-w-4xl lg:max-w-6xl">
      <div className="flex flex-col items-center justify-between md:flex-row">
        <h3 className="text-md p-4 text-center font-semibold md:p-0 md:text-start">
          Developed by <br /> <span>Ali Jawad 🤘🏾 2027</span>
        </h3>

        <ul className="flex items-center justify-between gap-6 text-digital-blue-400 md:flex-row">
          <li>
            <a
              href="mailto:allymwadama@gmail.com"
              target="_blank"
              className="group relative inline-block focus-visible:outline-2 focus-visible:outline-blue-400"
            >
              EMAIL
              <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 bg-blue-400 transition-all duration-300 group-hover:w-full" />
            </a>
          </li>

          <li>
            <a
              href="https://github.com/jawad-mwadama"
              target="_blank"
              className="group relative inline-block focus-visible:outline-2 focus-visible:outline-blue-400"
            >
              GITHUB
              <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 bg-blue-400 transition-all duration-300 group-hover:w-full" />
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/ali-jawad-69a790229/"
              target="_blank"
              className="group relative inline-block focus-visible:outline-2 focus-visible:outline-blue-400"
            >
              LINKEDIN
              <span className="absolute -bottom-1.5 left-0 h-0.5 w-0 bg-blue-400 transition-all duration-300 group-hover:w-full" />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
