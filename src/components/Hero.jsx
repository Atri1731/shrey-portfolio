const Hero = () => {

  return (

    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden"
    >

      {/* Glow */}

      <div className="absolute w-96 h-96 bg-blue-500/20 rounded-full blur-3xl top-20 left-10"></div>

      <div className="absolute w-96 h-96 bg-purple-500/20 rounded-full blur-3xl bottom-10 right-10"></div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">

        <div>

          <p className="text-blue-400 uppercase tracking-[5px] mb-4">
            Software Engineer
          </p>

          <h1 className="text-5xl md:text-7xl font-black leading-tight">

            Shrey Patel

          </h1>

          <p className="text-slate-400 text-lg mt-6 leading-relaxed">

            Passionate Software Engineering student focused on
            web development, cybersecurity and backend systems.

          </p>

          <div className="flex gap-4 mt-10">

            <a
              href="#projects"
              className="bg-blue-500 hover:bg-blue-600 transition px-8 py-4 rounded-2xl font-semibold"
            >
              View Projects
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              className="border border-slate-700 hover:border-blue-500 transition px-8 py-4 rounded-2xl font-semibold"
            >
              Resume
            </a>

          </div>

        </div>

        <div className="flex justify-center">

          <img
            src="/profile.png"
            alt=""
            className="w-80 h-80 rounded-full object-cover border-8 border-slate-800 shadow-2xl"
          />

        </div>

      </div>

    </section>

  )
}

export default Hero