import unileverLogo from "~/assets/unilever.png";

const HomePage = () => {
  return (
    <div className="w-full h-full overflow-hidden flex flex-col justify-center items-center px-6 text-center bg-base-100">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 w-xl h-144 rounded-full bg-primary/15 blur-3xl animate-pulse motion-reduce:animate-none"
          />

          <div className="relative z-10 flex flex-col items-center max-w-5xl">
            <img
              src={unileverLogo}
              alt="Unilever"
              className="w-48 sm:w-64 md:w-72 h-auto object-contain transition-all duration-700 ease-out starting:opacity-0 starting:translate-y-4 starting:scale-95 hover:scale-105 motion-reduce:transition-none"
            />

            <h1 className="mt-10 mb-5 text-md sm:text-4xl font-thin tracking-tight leading-tight transition-all duration-700 delay-150 ease-out starting:opacity-0 starting:translate-y-4 motion-reduce:transition-none">
              Agentic Document Intelligence Capability at your Fingertips
            </h1>

            <p className="text-sm sm:text-xl font-semibold text-base-content/80 max-w-3xl transition-all duration-700 delay-300 ease-out starting:opacity-0 starting:translate-y-4 motion-reduce:transition-none">
              No <s>SOW</s>'s, no <s>quotations</s>, no <s>schedules</s>, start experimenting now, instantly production-ready!
            </p>

          </div>
        </div>
  )
}

export default HomePage;
