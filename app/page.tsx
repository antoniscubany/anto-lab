import Projects from "@/src/components/Projects";
import Services from "@/src/components/Services";

export default function Home() {
  return (
    <>
      <section className="flex h-screen min-h-[100vh] flex-col items-center justify-center bg-[#050505] px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="mb-6 font-sans text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            The Architect Behind the Lab
          </h1>
          <p className="mb-12 text-lg text-neutral-400 sm:text-xl md:text-2xl">
            Engineering digital excellence with logic and aesthetics.
          </p>
          <a
            href="#"
            className="inline-flex items-center justify-center rounded-full border border-white px-8 py-4 text-base font-medium text-white transition-all duration-200 hover:bg-white hover:text-[#050505]"
          >
            Start Project
          </a>
        </div>
      </section>
      <Services />
      <Projects />
    </>
  );
}
