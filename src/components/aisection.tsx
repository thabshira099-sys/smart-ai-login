function Aisection(){
    return(
        <section className="relative flex min-h-[200px] flex-col justify-between overflow-hidden 
        rounded-3xl bg-gradient-to-br from-indigo-700 via-purple-700 to-fuchsia-700 p-3
        text-white md:min-h-full md:p-6">
            <div>
        <h1 className="text-3xl font-bold tracking-wider">
          SMART<span className="text-pink-300">AI</span>
        </h1>

        <p className="mt-2 text-sm text-purple-200">
          Your Intelligent AI Assistant
        </p>
      </div>
      <div className="flex flex-1 items-center justify-center py-12">
        <div className="flex h-52 w-52 items-center justify-center rounded-full bg-gradient-to-br from-pink-300 via-purple-300 to-indigo-400 shadow-[0_0_80px_rgba(236,72,153,0.6)]">
          <div className="h-36 w-36 rounded-full bg-gradient-to-br from-white/80 to-purple-300/30 shadow-inner backdrop-blur-xl" />
        </div>
      </div>
        <div>
        <h2 className="text-3xl font-bold">
          Intelligent AI Assistance
        </h2>

        <p className="mt-4 max-w-md text-sm leading-7 text-purple-100">
          Experience the future of productivity with
          intelligent AI assistance. Simplify your work
          and unlock new possibilities.
        </p>
      </div>
        </section>
    )
}
export default Aisection;