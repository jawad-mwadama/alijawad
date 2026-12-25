import Background from "../components/BackgroundDescription/BackgroundDescription";
import Introduction from "../components/Introduction/Introduction";
import Skills from "../components/Skills/Skills";

export default function Layout() {
  return (
    <main className="flex h-full items-center">
      <section>
        <Introduction />
        <Background />
        <Skills />
      </section>
    </main>
  );
}
