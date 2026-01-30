export default function Services() {
  const services = [
    {
      title: "Performance Systems",
      subtext: "Revenue-focused growth",
      bullets: [
        "Algorithmic Meta & TikTok Ads",
        "Automated Sales Funnels",
        "Data-Driven Strategy",
      ],
    },
    {
      title: "Visual Engineering",
      subtext: "Content that commands attention",
      bullets: [
        "Premium Product Sets",
        "Cinematic Short-Form",
        "AI-Assisted Editing",
      ],
    },
    {
      title: "Intelligent Interfaces",
      subtext: "Built for speed & automation",
      bullets: [
        "Next-Gen Framer Dev",
        "AI Agents Workflow",
        "Scalable Architecture",
      ],
    },
  ];

  return (
    <section className="bg-black px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-xl border border-zinc-800 bg-zinc-900 p-8 transition-all duration-200 hover:-translate-y-1 hover:border-blue-500"
            >
              <h3 className="mb-2 text-xl font-bold text-white">
                {service.title}
              </h3>
              <p className="mb-6 text-sm text-neutral-400">{service.subtext}</p>
              <ul className="list-inside list-disc space-y-3 text-sm text-neutral-300">
                {service.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <a
            href="#"
            className="inline-flex items-center justify-center rounded-full border border-zinc-700 px-8 py-4 text-base font-medium text-white transition-all duration-200 hover:border-white hover:bg-white hover:text-black"
          >
            Explore Full Solutions
          </a>
        </div>
      </div>
    </section>
  );
}
