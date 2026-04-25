export default function Page() {
  return (
    <main className="min-h-screen bg-brutalist-white">
      <aside className="hidden lg:flex fixed right-4 top-1/2 -translate-y-1/2 z-40">
        <nav className="border-brutalist-black border-3 bg-brutalist-white/90 backdrop-blur-sm p-1.5 w-24 space-y-1.5 shadow-[5px_5px_0_0_#000]">
          <a href="#hero" className="block border-brutalist-black border-2 px-1.5 py-1 text-[10px] tracking-wide font-black hover:bg-brutalist-red hover:text-brutalist-white hover:-translate-y-0.5 hover:shadow-[2px_2px_0_0_#000] active:translate-y-0 active:shadow-none transition-all duration-150">
            HERO
          </a>
          <a href="#lead" className="block border-brutalist-black border-2 px-1.5 py-1 text-[10px] tracking-wide font-black hover:bg-brutalist-red hover:text-brutalist-white hover:-translate-y-0.5 hover:shadow-[2px_2px_0_0_#000] active:translate-y-0 active:shadow-none transition-all duration-150">
            LEAD
          </a>
          <a href="#impact" className="block border-brutalist-black border-2 px-1.5 py-1 text-[10px] tracking-wide font-black hover:bg-brutalist-red hover:text-brutalist-white hover:-translate-y-0.5 hover:shadow-[2px_2px_0_0_#000] active:translate-y-0 active:shadow-none transition-all duration-150">
            IMPACT
          </a>
          <a href="#join" className="block border-brutalist-black border-2 px-1.5 py-1 text-[10px] tracking-wide font-black hover:bg-brutalist-red hover:text-brutalist-white hover:-translate-y-0.5 hover:shadow-[2px_2px_0_0_#000] active:translate-y-0 active:shadow-none transition-all duration-150">
            JOIN
          </a>
        </nav>
      </aside>

      {/* Hero Section */}
      <section id="hero" className="section-container min-h-screen flex flex-col justify-center pt-8 md:pt-16">
        <div className="space-y-10">
          <div className="border-brutalist-red border-4 md:border-6 bg-brutalist-white p-4 sm:p-6 md:p-10 shadow-[6px_6px_0_0_#000] md:shadow-[10px_10px_0_0_#000]">
            <div className="border-brutalist-black border-3 mb-6 p-3 md:p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 bg-brutalist-white">
              <p className="font-black text-[11px] md:text-sm tracking-[0.12em] sm:tracking-[0.18em] text-brutalist-black">
                TEAM1 PHILIPPINES IDENTITY CARD
              </p>
              <p className="font-black text-[10px] md:text-xs tracking-[0.1em] md:tracking-[0.12em] text-brutalist-red">
                AVALANCHE COMMUNITY CHAPTER
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 md:gap-12 items-start">
              <div>
                <h1 className="text-brutalist-red mb-6 md:mb-8">
                  TEAM1<br />
                  PHILIPPINES
                </h1>
                <p className="text-lg sm:text-xl md:text-2xl font-bold leading-tight max-w-3xl">
                  Builders, creators, and gamers growing Avalanche in the Philippines.
                </p>
              </div>

              <div className="border-brutalist-black border-4 p-3 sm:p-4 md:p-5 bg-brutalist-red justify-self-start md:justify-self-end">
                <img src="/logo.png" alt="Team1 Philippines Logo" className="w-28 h-28 sm:w-32 sm:h-32 md:w-52 md:h-52" />
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="border-brutalist-black border-3 px-4 py-3 font-black text-sm md:text-base bg-brutalist-white">
                BUILDER-LED
              </div>
              <div className="border-brutalist-black border-3 px-4 py-3 font-black text-sm md:text-base bg-brutalist-red text-brutalist-white">
                COMMUNITY-FIRST
              </div>
              <div className="border-brutalist-black border-3 px-4 py-3 font-black text-sm md:text-base bg-brutalist-white">
                EXECUTION-DRIVEN
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Community Lead Section */}
      <section id="lead" className="section-container space-y-8 border-t-6 border-brutalist-black pt-16 md:pt-24">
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
      <section className="section-container space-y-8 md:space-y-12 border-t-6 border-brutalist-black pt-16 md:pt-24">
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

      {/* Philosophy Section */}
      <section className="section-container space-y-8 border-t-6 border-brutalist-black pt-16 md:pt-24">
        <div className="bg-brutalist-red text-brutalist-white border-brutalist-red border-4 md:border-6 p-6 md:p-12">
          <h2 className="text-brutalist-white mb-6">OUR PHILOSOPHY</h2>
          <div className="space-y-6 text-lg leading-relaxed">
            <p className="font-bold">
              We are uncompromising in our commitment to decentralization, innovation, and community empowerment.
            </p>
            <p>
              Team1 Philippines is a grassroots Avalanche community built on transparency and direct participation.
            </p>
            <p>
              We build for speed, scale, and real-world utility.
            </p>
          </div>
        </div>
      </section>

      {/* Colleges & Partners Section */}
      <section className="section-container space-y-8 border-t-6 border-brutalist-black pt-16 md:pt-24">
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

      {/* Impact Section */}
      <section id="impact" className="section-container space-y-8 border-t-6 border-brutalist-black pt-16 md:pt-24">
        <div className="border-brutalist-black border-4 md:border-6 bg-brutalist-white p-6 md:p-12">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <h2 className="text-brutalist-black">IMPACT METRICS</h2>
            <p className="text-sm md:text-base font-bold uppercase tracking-wide text-brutalist-black/80 max-w-xl">
              We measure momentum by community strength, open participation, and execution speed.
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
      </section>

      {/* Footer */}
      <footer className="border-t-6 border-brutalist-black bg-brutalist-white">
        <div className="section-container text-center space-y-4">
          <p className="font-black text-lg">TEAM1 PHILIPPINES</p>
          <p className="font-bold text-sm">
            A community powered by Avalanche Network
          </p>
          <p className="text-xs text-brutalist-black/70">
            This page is created by The Community of Avalanche Team1 in The Philippines
          </p>
          <div className="flex items-center justify-center gap-3 pt-1">
            <a
              href="https://web.facebook.com/avalancheteam1philippines"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="border-brutalist-black border-2 px-3 py-1 text-xs font-black hover:bg-brutalist-red hover:text-brutalist-white transition-colors"
            >
              FB
            </a>
            <a
              href="http://instagram.com/avaxteam1/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="border-brutalist-black border-2 px-3 py-1 text-xs font-black hover:bg-brutalist-red hover:text-brutalist-white transition-colors"
            >
              IG
            </a>
            <a
              href="https://x.com/Avaxteam1"
              target="_blank"
              rel="noreferrer"
              aria-label="X"
              className="border-brutalist-black border-2 px-3 py-1 text-xs font-black hover:bg-brutalist-red hover:text-brutalist-white transition-colors"
            >
              X
            </a>
          </div>
          <p className="text-xs font-bold tracking-wider mt-8 pb-8">
            © 2026 TEAM1 PHILIPPINES • AVALANCHE NETWORK
          </p>
        </div>
      </footer>
    </main>
  )
}
