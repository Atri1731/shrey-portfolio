const Navbar = () => {

  return (

    <nav className="fixed top-0 left-0 w-full z-50 bg-[#020617]/90 backdrop-blur-lg border-b border-slate-800">

      <div className="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center">

        <h1 className="text-2xl font-bold">
          Shrey Patel
        </h1>

        <ul className="hidden md:flex gap-8 text-slate-300">

          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#contact">Contact</a></li>

        </ul>

      </div>

    </nav>

  )
}

export default Navbar