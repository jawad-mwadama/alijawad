import Introduction from "../components/Intro/Introduction";

export default function Layout() {
  return (
    <main className="flex min-h-dvh items-center">
      <section className="m-12 md:m-38">
        <Introduction />
      </section>
    </main>
  );
}
