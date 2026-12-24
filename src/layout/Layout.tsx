import Background from "../components/BackgroundDescription/BackgroundDescription";
import Introduction from "../components/Intro/Introduction";

export default function Layout() {
  return (
    <main className="flex h-full items-center">
      <section>
        <Introduction />
        <Background />
      </section>
    </main>
  );
}
