interface ServiceProblemBlockProps {
  heading: string
  problems: Array<{ icon: string; title: string; description: string }>
}

export function ServiceProblemBlock({
  heading,
  problems,
}: ServiceProblemBlockProps) {
  return (
    <section className="bg-gray-50 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <h2 className="mb-12 text-center text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
          {heading}
        </h2>
        <div className="grid gap-8 md:grid-cols-2">
          {problems.map((problem, index) => (
            <div
              key={index}
              className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mb-4 text-4xl">{problem.icon}</div>
              <h3 className="mb-3 text-xl font-bold text-gray-900">
                {problem.title}
              </h3>
              <p className="leading-relaxed text-gray-600">
                {problem.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
