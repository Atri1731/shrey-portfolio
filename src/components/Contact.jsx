const Contact = () => {

  return (

    <section
      id="contact"
      className="max-w-5xl mx-auto px-6 py-24 text-center"
    >

      <p className="text-blue-700 uppercase tracking-[4px] mb-3">
        Contact
      </p>

      <h2 className="text-4xl font-bold text-slate-900 mb-10">
        Get In Touch
      </h2>

      <div className="flex flex-wrap justify-center gap-5">

        <a
          href="tel:+64064352988"
          className="bg-blue-700 text-white px-8 py-4 rounded-xl"
        >
          Contact Number
        </a>

        <a
          href="mailto:shrey1731@gmail.com"
          className="border border-slate-400 px-8 py-4 rounded-xl"
        >
          Email
        </a>

        <a
          href="https://www.linkedin.com/in/shrey-patel-a8a654200/"
          target="_blank"
          className="border border-slate-400 px-8 py-4 rounded-xl"
        >
          LinkedIn
        </a>

      </div>

    </section>

  )
}

export default Contact