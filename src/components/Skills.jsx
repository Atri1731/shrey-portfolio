const Skills = () => {

  const skills = [
    "Python",
    "HTML",
    "CSS",
    "SQL",
    "JavaScript",
    "Microsoft Office",
  ]

  return (

    <section
      id="skills"
      className="max-w-6xl mx-auto px-6 py-24"
    >

      <div className="text-center mb-16">

        <p className="text-blue-400 uppercase tracking-[3px] mb-3">
          Skills
        </p>

        <h2 className="text-4xl font-bold">
          Technical Skills
        </h2>

      </div>

      <div className="flex flex-wrap justify-center gap-5">

        {skills.map((skill) => (

          <div
            key={skill}
            className="bg-slate-900 border border-slate-800 px-8 py-4 rounded-2xl hover:border-blue-500 transition"
          >

            {skill}

          </div>

        ))}

      </div>

    </section>

  )
}

export default Skills