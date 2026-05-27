const Projects = () => {

  const projects = [

    {
      title: "Mobile Application and Web Services",
      description:
        "Built APIs, backend systems and web services using Python and REST APIs.",
    },

    {
      title: "Web Development and E-Commerce",
      description:
        "Created responsive e-commerce website with dynamic database system.",
    },

    {
      title: "Database Systems Design",
      description:
        "Designed normalized databases and ER diagrams.",
    },

  ]

  return (

    <section
      id="projects"
      className="max-w-6xl mx-auto px-6 py-24"
    >

      <div className="text-center mb-16">

        <p className="text-blue-400 uppercase tracking-[3px] mb-3">
          Projects
        </p>

        <h2 className="text-4xl font-bold">
          Featured Projects
        </h2>

      </div>

      <div className="grid md:grid-cols-2 gap-8">

        {projects.map((project) => (

          <div
            key={project.title}
            className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-blue-500 transition"
          >

            <h3 className="text-2xl font-bold mb-4">

              {project.title}

            </h3>

            <p className="text-slate-400 leading-relaxed">

              {project.description}

            </p>

          </div>

        ))}

      </div>

    </section>

  )
}

export default Projects