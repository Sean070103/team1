export default function Page() {
  return (
    <main className="min-h-screen bg-brutalist-white">
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 bg-brutalist-white border-b-4 border-brutalist-black">
        <nav className="section-container py-2">
          <div className="md:hidden">
            <input id="mobile-nav-home" type="checkbox" className="peer sr-only" />
            <div className="flex justify-end">
              <label
                htmlFor="mobile-nav-home"
                className="border-brutalist-black border-2 px-3 py-1.5 text-[10px] font-black tracking-[0.08em] uppercase"
              >
                Menu
              </label>
            </div>

            <div className="fixed inset-0 z-[100] hidden peer-checked:block bg-black/70">
              <div className="mx-auto h-full w-full max-w-[560px] bg-black text-white p-6 flex flex-col">
                <div className="flex items-center justify-between mb-8">
                  <p className="text-4xl font-black lowercase tracking-tight">team1 ph</p>
                  <label htmlFor="mobile-nav-home" className="text-5xl leading-none cursor-pointer">×</label>
                </div>
                <div className="h-px bg-white/20 mb-6" />

                <div className="space-y-4 text-3xl font-black uppercase tracking-[0.04em]">
                  <a href="#hero" className="block">Home</a>
                  <a href="#programs" className="block text-white/60">Programs</a>
                  <a href="/events" className="block text-white/60">Events</a>
                  <a href="#media-kit" className="block text-white/60">Media Kit</a>
                  <a href="#members" className="block text-white/60">Members</a>
                  <a href="#partners" className="block text-white/60">Partners</a>
                </div>

                <div className="mt-auto grid grid-cols-2 gap-3 pt-8">
                  <button
                    type="button"
                    className="border border-white/30 px-4 py-3 text-xl font-semibold rounded-xl"
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    className="bg-white text-black px-4 py-3 text-xl font-semibold rounded-xl"
                  >
                    Browse
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="hidden md:block overflow-x-auto overscroll-x-contain [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="flex w-max min-w-full flex-nowrap gap-1.5 pr-2">
              <a href="#hero" className="shrink-0 whitespace-nowrap border-brutalist-black border-2 px-3 py-1.5 text-xs font-black tracking-[0.06em] uppercase hover:bg-brutalist-red hover:text-brutalist-white transition-colors">Home</a>
              <a href="#programs" className="shrink-0 whitespace-nowrap border-brutalist-black border-2 px-3 py-1.5 text-xs font-black tracking-[0.06em] uppercase hover:bg-brutalist-red hover:text-brutalist-white transition-colors">Programs</a>
              <a href="/events" className="shrink-0 whitespace-nowrap border-brutalist-black border-2 px-3 py-1.5 text-xs font-black tracking-[0.06em] uppercase hover:bg-brutalist-red hover:text-brutalist-white transition-colors">Events</a>
              <a href="#media-kit" className="shrink-0 whitespace-nowrap border-brutalist-black border-2 px-3 py-1.5 text-xs font-black tracking-[0.06em] uppercase hover:bg-brutalist-red hover:text-brutalist-white transition-colors">Media Kit</a>
              <a href="#members" className="shrink-0 whitespace-nowrap border-brutalist-black border-2 px-3 py-1.5 text-xs font-black tracking-[0.06em] uppercase hover:bg-brutalist-red hover:text-brutalist-white transition-colors">Members</a>
              <a href="#partners" className="shrink-0 whitespace-nowrap border-brutalist-black border-2 px-3 py-1.5 text-xs font-black tracking-[0.06em] uppercase hover:bg-brutalist-red hover:text-brutalist-white transition-colors">Partners</a>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="hero" className="section-container min-h-screen flex flex-col justify-center pt-16 md:pt-20 scroll-mt-24">
        <div className="space-y-10">
          <div className="border-brutalist-black border-4 md:border-6 bg-brutalist-white shadow-[6px_6px_0_0_#000] md:shadow-[10px_10px_0_0_#000]">
            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_auto] border-b-3 border-brutalist-black text-[10px] sm:text-[11px] font-black tracking-[0.12em]">
              <p className="px-4 py-3 uppercase leading-tight">TEAM1 PHILIPPINES<br />IDENTITY CARD</p>
              <div className="hidden md:flex items-center justify-center px-4 border-l-3 border-brutalist-black">
                <span className="w-10 h-10 rounded-full border-3 border-brutalist-black flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-7 h-7" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.8" />
                    <path d="M3 12h18M12 3c2.8 2.5 4.2 5.5 4.2 9S14.8 18.5 12 21M12 3c-2.8 2.5-4.2 5.5-4.2 9S9.2 18.5 12 21" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </span>
              </div>
              <p className="px-4 py-3 uppercase bg-brutalist-red text-brutalist-white border-t-3 md:border-t-0 md:border-l-3 border-brutalist-black min-w-[290px]">
                AVALANCHE COMMUNITY CHAPTER
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[1.35fr_1fr_auto] border-b-3 border-brutalist-black">
              <div className="p-4 md:p-5 border-b-3 md:border-b-0 md:border-r-3 border-brutalist-black">
                <h1 className="text-brutalist-red mb-4 leading-[0.86]">
                  TEAM1<br />
                  <span className="text-brutalist-black">PHILIPPINES</span>
                </h1>
                <div className="h-[3px] bg-brutalist-black w-full mb-4" />
                <p className="text-lg sm:text-xl md:text-[2rem] font-black leading-[1.05] uppercase">
                  A global network of builders, developers, creatives, gamers and community members who grow <span className="text-brutalist-red">Avalanche Network.</span>
                </p>
              </div>

              <div className="bg-brutalist-red border-b-3 md:border-b-0 md:border-r-3 border-brutalist-black p-5 md:p-8 flex items-center justify-center min-h-[300px]">
                <img src="/logo.png" alt="Team1 Philippines Logo" className="w-40 h-40 sm:w-56 sm:h-56 md:w-72 md:h-72 object-contain" />
              </div>

              <div className="hidden md:flex flex-col items-center justify-start py-5 px-3 gap-2">
                <span className="w-1.5 h-1.5 bg-brutalist-black rounded-full" />
                <span className="w-1.5 h-1.5 bg-brutalist-black rounded-full" />
                <span className="w-1.5 h-1.5 bg-brutalist-black rounded-full" />
                <span className="w-1.5 h-1.5 bg-brutalist-black rounded-full" />
                <span className="w-1.5 h-1.5 bg-brutalist-black rounded-full" />
                <span className="w-1.5 h-1.5 bg-brutalist-black rounded-full" />
                <span className="w-1.5 h-1.5 bg-brutalist-black rounded-full" />
                <span className="w-1.5 h-1.5 bg-brutalist-black rounded-full" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[auto_1fr_auto_auto]">
              <div className="bg-brutalist-black text-brutalist-white px-5 py-3 border-b-3 md:border-b-0 md:border-r-3 border-brutalist-black flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-12 h-12" aria-hidden="true">
                  <path d="M5 19L19 5M9 5h10v10" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="square" />
                </svg>
              </div>
              <div className="px-4 py-3 border-b-3 md:border-b-0 md:border-r-3 border-brutalist-black text-lg md:text-xl font-black tracking-[0.08em] uppercase flex items-center">
                Official Community Identity
              </div>
              <div className="px-4 py-3 border-b-3 md:border-b-0 md:border-r-3 border-brutalist-black bg-[#FFD22D] text-lg md:text-xl font-black uppercase flex items-center justify-center">
                Est. 2024
              </div>
              <div className="bg-brutalist-black text-brutalist-white flex items-stretch">
                <span className="px-4 py-3 bg-brutalist-white text-brutalist-black text-2xl font-black border-r-3 border-brutalist-black flex items-center">
                  001
                </span>
                <div className="px-4 py-3 flex items-center gap-3 min-w-0">
                  <span className="text-sm md:text-base font-black tracking-[0.08em] uppercase whitespace-nowrap">Build • Connect • Grow</span>
                  <span className="h-11 w-28 border-2 border-brutalist-white bg-[repeating-linear-gradient(90deg,#fff_0px,#fff_2px,#000_2px,#000_5px)]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Lead Section */}
      <section id="members" className="section-container space-y-8 border-t-6 border-brutalist-black pt-16 md:pt-24 scroll-mt-24">
        <div className="border-brutalist-black border-4 md:border-6 bg-brutalist-white p-5 sm:p-8 md:p-12">
          <div className="border-brutalist-black border-4 p-5 md:p-6 mb-8 bg-brutalist-white">
            <p className="text-xs md:text-sm font-black tracking-[0.15em] text-brutalist-red mb-3">
              TEAM1 TIMES | FEATURE STORY
            </p>
            <h2 className="text-brutalist-black mb-3 leading-tight">COMMUNITY LEAD MAKES WAVES IN PH WEB3</h2>
            <p className="text-base md:text-lg font-bold leading-relaxed max-w-4xl">
              Sean Cosep drives growth through campus activations and ecosystem partnerships.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div className="border-brutalist-black border-4 bg-brutalist-white w-full max-w-[430px] shadow-[8px_8px_0_0_#000]">
              <div className="border-b-4 border-brutalist-black bg-brutalist-red text-brutalist-white px-4 py-3">
                <p className="text-sm font-black tracking-[0.12em]">TEAM1 PHILIPPINES ID CARD</p>
              </div>
              <div className="p-5 space-y-4">
                <img
                  src="/cosepp.jfif"
                  alt="Community Lead Sean Cosep"
                  className="w-full h-72 object-cover border-brutalist-black border-4"
                />
                <div className="border-brutalist-black border-3 p-4 space-y-2">
                  <p className="text-[10px] font-black tracking-[0.12em] text-brutalist-black/70">NAME</p>
                  <p className="text-2xl font-black leading-none">SEAN COSEP</p>
                  <p className="text-[10px] font-black tracking-[0.12em] text-brutalist-black/70 pt-2">ROLE</p>
                  <p className="text-base font-black leading-none">COMMUNITY LEAD</p>
                  <p className="text-[10px] font-black tracking-[0.12em] text-brutalist-black/70 pt-2">ID NO</p>
                  <p className="text-sm font-black leading-none">T1-PH-CL-001</p>
                </div>
              </div>
            </div>

            <div className="border-brutalist-black border-4 bg-brutalist-white text-brutalist-black p-6 md:p-8 space-y-6 shadow-[8px_8px_0_0_#000]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b-3 border-brutalist-black pb-3">
                <p className="text-xs font-black tracking-[0.12em]">NEWS DESK</p>
                <p className="text-xs font-black tracking-[0.12em]">MANILA, PHILIPPINES</p>
              </div>

              <h3 className="text-brutalist-black text-4xl font-black leading-none">SEAN COSEP</h3>

              <p className="text-lg font-bold leading-relaxed">
                Team1 Philippines confirms Sean Cosep as community lead for onboarding, partnerships, and execution.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="border-brutalist-black border-3 p-4">
                  <p className="text-xs font-black tracking-[0.12em] mb-1 text-brutalist-black/70">BEAT</p>
                  <p className="text-base font-black">COMMUNITY + EDUCATION</p>
                </div>
                <div className="border-brutalist-black border-3 p-4">
                  <p className="text-xs font-black tracking-[0.12em] mb-1 text-brutalist-black/70">FOCUS</p>
                  <p className="text-base font-black">PARTNERSHIPS + OPERATIONS</p>
                </div>
              </div>

              <blockquote className="border-l-6 border-brutalist-red pl-4 py-1">
                <p className="text-base md:text-lg font-black leading-relaxed">
                  "Our mission is to build a world-class local-to-global community engine for Avalanche builders and founders."
                </p>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Content Blocks */}
      <section id="programs" className="section-container space-y-8 md:space-y-12 border-t-6 border-brutalist-black pt-16 md:pt-24 scroll-mt-24">
        {/* What We Do */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <div className="border-brutalist-black border-4 md:border-6 bg-brutalist-black text-brutalist-white p-6 md:p-12 flex flex-col justify-between">
            <div>
              <h2 className="text-brutalist-white mb-4 md:mb-6">BUILDERS</h2>
              <p className="text-base md:text-lg leading-relaxed font-medium">
                Core engineers building blockchain infrastructure.
              </p>
            </div>
          </div>

          <div className="border-brutalist-red border-4 md:border-6 bg-brutalist-white text-brutalist-black p-6 md:p-12 flex flex-col justify-between">
            <div>
              <h2 className="text-brutalist-red mb-4 md:mb-6">CREATORS</h2>
              <p className="text-base md:text-lg leading-relaxed font-medium">
                Creators and designers shaping Avalanche community voice.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <div className="border-brutalist-red border-4 md:border-6 bg-brutalist-white text-brutalist-black p-6 md:p-12 flex flex-col justify-between">
            <div>
              <h2 className="text-brutalist-red mb-4 md:mb-6 break-words">DEVELOPERS</h2>
              <p className="text-base md:text-lg leading-relaxed font-medium">
                Smart contract teams building practical Web3 apps on Avalanche.
              </p>
            </div>
          </div>

          <div className="border-brutalist-black border-4 md:border-6 bg-brutalist-black text-brutalist-white p-6 md:p-12 flex flex-col justify-between">
            <div>
              <h2 className="text-brutalist-white mb-4 md:mb-6">GAMERS</h2>
              <p className="text-base md:text-lg leading-relaxed font-medium">
                Gamers exploring digital ownership and next-gen interactive experiences.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section id="events" className="section-container space-y-8 border-t-6 border-brutalist-black pt-16 md:pt-24 scroll-mt-24">
        <div className="border-brutalist-black border-4 md:border-6 bg-brutalist-white p-6 md:p-12">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
            <h2 className="text-brutalist-black">ALL HOSTED EVENTS</h2>
            <p className="text-sm md:text-base font-bold uppercase tracking-wide text-brutalist-black/80 max-w-xl">
              Campus activations, workshops, partner meetups, and community showcases.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a href="/events" className="border-brutalist-black border-3 p-4 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_#000] transition-all">
              <p className="text-xs font-black tracking-[0.12em] text-brutalist-black/70 mb-2">EVENT 01</p>
              <p className="text-base font-black">UNIVERSITY CONNECT</p>
            </a>
            <a href="/events" className="border-brutalist-black border-3 p-4 bg-brutalist-red text-brutalist-white hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_#000] transition-all">
              <p className="text-xs font-black tracking-[0.12em] text-brutalist-white/80 mb-2">EVENT 02</p>
              <p className="text-base font-black">AVALANCHE WORKSHOP SERIES</p>
            </a>
            <a href="/events" className="border-brutalist-black border-3 p-4 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_#000] transition-all">
              <p className="text-xs font-black tracking-[0.12em] text-brutalist-black/70 mb-2">EVENT 03</p>
              <p className="text-base font-black">COMMUNITY BUILDER SESSIONS</p>
            </a>
          </div>
          <div className="mt-4">
            <a
              href="/events"
              className="inline-block border-brutalist-black border-3 px-4 py-2 text-xs md:text-sm font-black tracking-[0.08em] uppercase bg-brutalist-black text-brutalist-white hover:bg-brutalist-red transition-colors"
            >
              Open Events Portal
            </a>
          </div>
        </div>
      </section>

      {/* Colleges & Partners Section */}
      <section id="partners" className="section-container space-y-8 border-t-6 border-brutalist-black pt-16 md:pt-24 scroll-mt-24">
        <div className="border-brutalist-black border-4 md:border-6 bg-brutalist-white p-6 md:p-12">
          <h2 className="text-brutalist-black mb-12">COLLEGES & PARTNERS</h2>

          {/* Partners Carousel */}
          <div className="mb-12 border-brutalist-black border-4 p-5 md:p-6 bg-brutalist-white">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-5">
              <h3 className="text-brutalist-black text-2xl font-black">PARTNER SPOTLIGHT</h3>
              <div className="flex flex-wrap items-center gap-2 text-xs font-black tracking-[0.12em]">
                <a href="#partner-cryptitaplays" className="border-brutalist-black border-2 px-2 py-1 hover:bg-brutalist-red hover:text-brutalist-white transition-colors">01</a>
                <a href="#partner-davaodefi" className="border-brutalist-black border-2 px-2 py-1 hover:bg-brutalist-red hover:text-brutalist-white transition-colors">02</a>
                <a href="#partner-perpetual" className="border-brutalist-black border-2 px-2 py-1 hover:bg-brutalist-red hover:text-brutalist-white transition-colors">03</a>
                <a href="#partner-whiteclock" className="border-brutalist-black border-2 px-2 py-1 hover:bg-brutalist-red hover:text-brutalist-white transition-colors">04</a>
              </div>
            </div>

            <div className="partners-carousel group">
              <div className="partners-track group-hover:[animation-play-state:paused]">
                <article id="partner-cryptitaplays" className="partners-item border-brutalist-black border-3 bg-brutalist-white">
                <img src="/partner/cryptitaplays.jpg" alt="Cryptita Plays partner" className="w-full h-44 md:h-52 object-cover border-b-3 border-brutalist-black" />
                <div className="p-4">
                  <p className="text-xs font-black tracking-[0.12em] text-brutalist-black/70 mb-1">PARTNER 01</p>
                  <p className="text-base font-black">CRYPTITA PLAYS</p>
                </div>
                </article>

                <article id="partner-davaodefi" className="partners-item border-brutalist-black border-3 bg-brutalist-white">
                <img src="/partner/davaodefi.jpg" alt="Davao Defi partner" className="w-full h-44 md:h-52 object-cover border-b-3 border-brutalist-black" />
                <div className="p-4">
                  <p className="text-xs font-black tracking-[0.12em] text-brutalist-black/70 mb-1">PARTNER 02</p>
                  <p className="text-base font-black">DAVAO DEFI</p>
                </div>
                </article>

                <article id="partner-perpetual" className="partners-item border-brutalist-black border-3 bg-brutalist-white">
                <img src="/partner/perpetual.jpg" alt="Perpetual partner" className="w-full h-44 md:h-52 object-cover border-b-3 border-brutalist-black" />
                <div className="p-4">
                  <p className="text-xs font-black tracking-[0.12em] text-brutalist-black/70 mb-1">PARTNER 03</p>
                  <p className="text-base font-black">PERPETUAL</p>
                </div>
                </article>

                <article id="partner-whiteclock" className="partners-item border-brutalist-black border-3 bg-brutalist-white">
                <img src="/partner/whiteclock.jpg" alt="Whiteclock partner" className="w-full h-44 md:h-52 object-cover border-b-3 border-brutalist-black" />
                <div className="p-4">
                  <p className="text-xs font-black tracking-[0.12em] text-brutalist-black/70 mb-1">PARTNER 04</p>
                  <p className="text-base font-black">WHITE CLOACK</p>
                </div>
                </article>

                <article aria-hidden="true" className="partners-item border-brutalist-black border-3 bg-brutalist-white">
                  <img src="/partner/cryptitaplays.jpg" alt="" className="w-full h-44 md:h-52 object-cover border-b-3 border-brutalist-black" />
                  <div className="p-4">
                    <p className="text-xs font-black tracking-[0.12em] text-brutalist-black/70 mb-1">PARTNER 01</p>
                    <p className="text-base font-black">CRYPTITA PLAYS</p>
                  </div>
                </article>

                <article aria-hidden="true" className="partners-item border-brutalist-black border-3 bg-brutalist-white">
                  <img src="/partner/davaodefi.jpg" alt="" className="w-full h-44 md:h-52 object-cover border-b-3 border-brutalist-black" />
                  <div className="p-4">
                    <p className="text-xs font-black tracking-[0.12em] text-brutalist-black/70 mb-1">PARTNER 02</p>
                    <p className="text-base font-black">DAVAO DEFI</p>
                  </div>
                </article>

                <article aria-hidden="true" className="partners-item border-brutalist-black border-3 bg-brutalist-white">
                  <img src="/partner/perpetual.jpg" alt="" className="w-full h-44 md:h-52 object-cover border-b-3 border-brutalist-black" />
                  <div className="p-4">
                    <p className="text-xs font-black tracking-[0.12em] text-brutalist-black/70 mb-1">PARTNER 03</p>
                    <p className="text-base font-black">PERPETUAL</p>
                  </div>
                </article>

                <article aria-hidden="true" className="partners-item border-brutalist-black border-3 bg-brutalist-white">
                  <img src="/partner/whiteclock.jpg" alt="" className="w-full h-44 md:h-52 object-cover border-b-3 border-brutalist-black" />
                  <div className="p-4">
                    <p className="text-xs font-black tracking-[0.12em] text-brutalist-black/70 mb-1">PARTNER 04</p>
                    <p className="text-base font-black">WHITE CLOACK</p>
                  </div>
                </article>
              </div>
            </div>
          </div>
          
          {/* Education Layer */}
          <div className="mb-12 border-brutalist-red border-4 bg-brutalist-red text-brutalist-white p-6 md:p-10">
            <h3 className="text-brutalist-white text-3xl font-black mb-4">EDUCATION LAYER</h3>
            <div className="space-y-3">
              <p className="text-lg font-black">CRYPTITA PLAYS</p>
              <p className="font-medium">Main education partner • Handles student onboarding, talks, and workshops</p>
            </div>
          </div>

          {/* Colleges Grid */}
          <div className="mb-12">
            <h3 className="text-brutalist-black text-2xl font-black mb-6">ACADEMIC INSTITUTIONS</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border-brutalist-black border-3 p-4">
                <p className="font-black text-base">Technological University of the Philippines – Taguig</p>
                <p className="text-sm mt-2 text-brutalist-black/70">University Connect event</p>
              </div>
              <div className="border-brutalist-black border-3 p-4">
                <p className="font-black text-base">Rizal Technological University (Mandaluyong)</p>
                <p className="text-sm mt-2 text-brutalist-black/70">Campus Connect event</p>
              </div>
              <div className="border-brutalist-black border-3 p-4">
                <p className="font-black text-base">Pamantasan ng Cabuyao</p>
                <p className="text-sm mt-2 text-brutalist-black/70">Avalanche + AWS Workshop</p>
              </div>
              <div className="border-brutalist-black border-3 p-4">
                <p className="font-black text-base">Marinduque State University (Boac)</p>
                <p className="text-sm mt-2 text-brutalist-black/70">University Connect (multiple events)</p>
              </div>
              <div className="border-brutalist-black border-3 p-4">
                <p className="font-black text-base">Aklan Catholic College (Kalibo)</p>
                <p className="text-sm mt-2 text-brutalist-black/70">University Connect</p>
              </div>
              <div className="border-brutalist-black border-3 p-4">
                <p className="font-black text-base">Central Mindanao University (Bukidnon)</p>
                <p className="text-sm mt-2 text-brutalist-black/70">University Connect</p>
              </div>
            </div>
          </div>

          {/* Gaming/Community Layer */}
          <div className="mb-12 border-brutalist-black border-4 bg-brutalist-black text-brutalist-white p-6 md:p-10">
            <h3 className="text-brutalist-white text-3xl font-black mb-4">GAMING & COMMUNITY LAYER</h3>
            <div className="space-y-3">
              <p className="text-lg font-black">KADILIMAN ESPORTS</p>
              <p className="font-medium">Bridges Web2 gamers → Web3 • Helps bring community + engagement</p>
            </div>
          </div>

          {/* Builder/Startup Layer */}
          <div className="border-brutalist-red border-4 bg-brutalist-red text-brutalist-white p-6 md:p-10">
            <h3 className="text-brutalist-white text-3xl font-black mb-4">BUILDER & STARTUP LAYER</h3>
            <div className="space-y-3">
              <p className="text-lg font-black">THE BLOKC</p>
              <p className="font-medium">Empowering Web3 startups and builders in the Philippines ecosystem</p>
            </div>
          </div>
        </div>

        <div className="bg-brutalist-black text-brutalist-white border-brutalist-black border-4 md:border-6 p-6 md:p-12">
          <p className="text-base md:text-lg leading-relaxed">
            <span className="font-black">COLLABORATION IS STRENGTH.</span> We partner with schools, gaming communities, and builders to grow Avalanche adoption.
          </p>
        </div>
      </section>

      {/* Media Kit Section */}
      <section id="media-kit" className="section-container space-y-8 border-t-6 border-brutalist-black pt-16 md:pt-24 scroll-mt-24">
        <div className="border-brutalist-black border-4 md:border-6 bg-brutalist-white p-6 md:p-12">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <h2 className="text-brutalist-black">MEDIA KIT</h2>
            <p className="text-sm md:text-base font-bold uppercase tracking-wide text-brutalist-black/80 max-w-xl">
              Brand language and key identity pillars for Team1 Philippines.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="border-brutalist-black border-4 p-6 bg-brutalist-white hover:bg-brutalist-red hover:text-brutalist-white transition-colors">
              <p className="text-4xl font-black mb-3">∞</p>
              <p className="font-black text-base tracking-wide mb-2">DECENTRALIZED</p>
              <p className="text-sm font-medium leading-relaxed">
                Open contribution and distributed leadership across every initiative.
              </p>
            </div>

            <div className="border-brutalist-black border-4 p-6 bg-brutalist-white hover:bg-brutalist-black hover:text-brutalist-white transition-colors">
              <p className="text-4xl font-black mb-3">▓</p>
              <p className="font-black text-base tracking-wide mb-2">GRASSROOTS</p>
              <p className="text-sm font-medium leading-relaxed">
                Built from local communities, campuses, and creator ecosystems.
              </p>
            </div>

            <div className="border-brutalist-black border-4 p-6 bg-brutalist-white hover:bg-brutalist-red hover:text-brutalist-white transition-colors">
              <p className="text-4xl font-black mb-3">⚡</p>
              <p className="font-black text-base tracking-wide mb-2">FAST</p>
              <p className="text-sm font-medium leading-relaxed">
                Rapid execution from idea to deployment, powered by Avalanche speed.
              </p>
            </div>

            <div className="border-brutalist-black border-4 p-6 bg-brutalist-white hover:bg-brutalist-black hover:text-brutalist-white transition-colors">
              <p className="text-4xl font-black mb-3">◆</p>
              <p className="font-black text-base tracking-wide mb-2">SOLID</p>
              <p className="text-sm font-medium leading-relaxed">
                Long-term systems, not hype cycles, with resilient community foundations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section id="join" className="section-container space-y-8 border-t-6 border-brutalist-red pt-16 md:pt-24 pb-20 md:pb-24">
        <div className="border-brutalist-black border-4 md:border-6 bg-brutalist-black text-brutalist-white p-6 sm:p-8 md:p-16 text-center">
          <h2 className="text-brutalist-white mb-8">JOIN THE MOVEMENT</h2>
          <p className="text-base md:text-lg mb-10 md:mb-12 max-w-2xl mx-auto">
            Build with us. Learn, create, and grow with Team1 Philippines.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center">
            <button className="btn-brutalist">
              GET INVOLVED
            </button>
            <button className="px-5 md:px-6 py-3 font-black text-base md:text-lg bg-brutalist-white text-brutalist-black border-3 border-brutalist-white hover:bg-brutalist-red hover:text-brutalist-white hover:border-brutalist-red transition-all">
              LEARN MORE
            </button>
          </div>
        </div>

        <div className="border-brutalist-black border-4 md:border-6 bg-brutalist-white p-5 sm:p-6 md:p-8">
          <h3 className="text-brutalist-black text-3xl md:text-4xl font-black leading-none mb-6 uppercase">
            Verify Member
          </h3>

          <form className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="verify-email" className="block text-sm font-black tracking-[0.08em] uppercase">
                Email Address
              </label>
              <input
                id="verify-email"
                type="email"
                placeholder="name@example.com"
                className="w-full border-brutalist-black border-3 px-4 py-3 text-base font-bold bg-brutalist-white focus:outline-none focus:ring-0"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="verify-x" className="block text-sm font-black tracking-[0.08em] uppercase">
                X Handle
              </label>
              <div className="grid grid-cols-[auto_1fr]">
                <span className="border-brutalist-black border-3 border-r-0 px-4 py-3 font-black">@</span>
                <input
                  id="verify-x"
                  type="text"
                  placeholder="username"
                  className="w-full border-brutalist-black border-3 px-4 py-3 text-base font-bold bg-brutalist-white focus:outline-none focus:ring-0"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="verify-telegram" className="block text-sm font-black tracking-[0.08em] uppercase">
                Telegram Handle
              </label>
              <div className="grid grid-cols-[auto_1fr]">
                <span className="border-brutalist-black border-3 border-r-0 px-4 py-3 font-black">@</span>
                <input
                  id="verify-telegram"
                  type="text"
                  placeholder="username"
                  className="w-full border-brutalist-black border-3 px-4 py-3 text-base font-bold bg-brutalist-white focus:outline-none focus:ring-0"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="verify-discord" className="block text-sm font-black tracking-[0.08em] uppercase">
                Discord ID
              </label>
              <div className="grid grid-cols-[auto_1fr]">
                <span className="border-brutalist-black border-3 border-r-0 px-4 py-3 font-black">@</span>
                <input
                  id="verify-discord"
                  type="text"
                  placeholder="username"
                  className="w-full border-brutalist-black border-3 px-4 py-3 text-base font-bold bg-brutalist-white focus:outline-none focus:ring-0"
                />
              </div>
            </div>

            <button
              type="button"
              className="w-full sm:w-auto border-brutalist-black border-3 px-6 py-3 text-sm md:text-base font-black tracking-[0.08em] uppercase bg-brutalist-black text-brutalist-white hover:bg-brutalist-red transition-colors"
            >
              Check Status
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer id="resources" className="border-t-6 border-brutalist-black bg-brutalist-white scroll-mt-24">
        <div className="border-b-4 border-brutalist-black">
          <div className="section-container py-8 md:py-10">
            <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8 md:gap-10 items-end">
              <div>
                <h2 className="text-brutalist-black text-[4rem] sm:text-[5rem] md:text-[6.2rem] leading-[0.88] font-black">
                  TEAM1
                  <br />
                  PHILIPPINES
                </h2>
                <div className="h-[3px] bg-brutalist-black w-full max-w-[520px] mt-5" />
              </div>

              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <span className="w-12 h-12 bg-brutalist-red text-brutalist-white border-3 border-brutalist-red flex items-center justify-center text-xl font-black">
                    A
                  </span>
                  <p className="text-lg font-black uppercase leading-tight">
                    A community powered by
                    <br />
                    Avalanche Network
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <a
                    href="https://go.team1.network/philippines"
                    target="_blank"
                    rel="noreferrer"
                    className="border-brutalist-black border-3 bg-brutalist-white px-6 py-4 text-3xl font-black text-center uppercase shadow-[6px_6px_0_0_#000] hover:bg-brutalist-red hover:text-brutalist-white transition-colors"
                  >
                    TEAM1
                  </a>
                  <a
                    href="https://go.team1.network/philippines-cascade"
                    target="_blank"
                    rel="noreferrer"
                    className="border-brutalist-black border-3 bg-brutalist-white px-6 py-4 text-3xl font-black text-center uppercase shadow-[6px_6px_0_0_#000] hover:bg-brutalist-red hover:text-brutalist-white transition-colors"
                  >
                    CASCADE
                  </a>
                  <a
                    href="https://go.team1.network/philippines-builder"
                    target="_blank"
                    rel="noreferrer"
                    className="border-brutalist-black border-3 bg-brutalist-white px-6 py-4 text-3xl font-black text-center uppercase shadow-[6px_6px_0_0_#000] hover:bg-brutalist-red hover:text-brutalist-white transition-colors"
                  >
                    BUILDER
                  </a>
                  <a
                    href="https://go.team1.network/philippines-core"
                    target="_blank"
                    rel="noreferrer"
                    className="border-brutalist-black border-3 bg-brutalist-white px-6 py-4 text-3xl font-black text-center uppercase shadow-[6px_6px_0_0_#000] hover:bg-brutalist-red hover:text-brutalist-white transition-colors"
                  >
                    CORE
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-brutalist-red border-b-4 border-brutalist-black">
          <div className="section-container py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div className="flex items-center gap-5">
              <a
                href="https://web.facebook.com/avalancheteam1philippines"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-24 h-24 border-brutalist-black border-4 bg-brutalist-white shadow-[5px_5px_0_0_#000] flex flex-col items-center justify-center gap-0.5 hover:-translate-y-0.5 transition-transform"
              >
                <span className="w-11 h-11 rounded-full border-3 border-brutalist-black flex items-center justify-center text-3xl font-black leading-none">f</span>
                <span className="text-xl font-black leading-none tracking-wide">FB</span>
              </a>
              <a
                href="https://www.instagram.com/team1philippines"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-24 h-24 border-brutalist-black border-4 bg-brutalist-white shadow-[5px_5px_0_0_#000] flex flex-col items-center justify-center gap-0.5 hover:-translate-y-0.5 transition-transform"
              >
                <span className="w-11 h-11 rounded-xl border-3 border-brutalist-black relative">
                  <span className="absolute inset-0 flex items-center justify-center text-xl font-black">o</span>
                  <span className="absolute right-1 top-1 w-1.5 h-1.5 bg-brutalist-black rounded-full" />
                </span>
                <span className="text-xl font-black leading-none tracking-wide">IG</span>
              </a>
              <a
                href="https://t.me/team1philippines"
                target="_blank"
                rel="noreferrer"
                aria-label="Telegram"
                className="w-24 h-24 border-brutalist-black border-4 bg-brutalist-white shadow-[5px_5px_0_0_#000] flex flex-col items-center justify-center gap-0.5 hover:-translate-y-0.5 transition-transform"
              >
                <span className="w-11 h-11 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-9 h-9" aria-hidden="true">
                    <path fill="currentColor" d="M21.2 3.1L2.8 10.4c-1 .4-1 1.8.1 2.1l4.6 1.5 1.8 5.7c.3 1 1.7 1.2 2.3.4l2.6-3.2 4.5 3.3c.8.6 2 .1 2.2-.9l2.7-14.8c.2-1.2-1-2.2-2.2-1.4z" />
                  </svg>
                </span>
                <span className="text-xl font-black leading-none tracking-wide">TG</span>
              </a>
            </div>

            <div className="flex items-center gap-3">
              <img
                src="/avalanche-logomark-white.svg"
                alt="Avalanche logo"
                className="h-10 md:h-12 w-auto"
              />
              <span className="text-brutalist-white text-4xl md:text-5xl font-black lowercase tracking-tight">
                avalanche
              </span>
            </div>
          </div>
        </div>

        <div>
          <div className="py-0 px-0 flex flex-col sm:flex-row sm:items-stretch gap-0">
            <p className="text-lg md:text-xl font-black tracking-[0.08em] uppercase sm:flex sm:items-center sm:shrink-0 py-5 pr-4">
              © 2026 Team1 Philippines • Avalanche Network
            </p>
            <div className="h-20 sm:h-auto sm:min-h-[82px] w-full sm:w-[30%] sm:min-w-[280px] bg-[repeating-linear-gradient(-45deg,#000_0px,#000_9px,#fff_9px,#fff_16px)] border-l-4 border-brutalist-black ml-auto" />
          </div>
        </div>
      </footer>
    </main>
  )
}
