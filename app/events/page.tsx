import fs from "fs/promises";
import path from "path";

type EventItem = {
  title: string | null;
  date: string | null;
  location: string | null;
  image?: string | null;
  link: string;
};

function formatDate(isoDate: string | null): string {
  if (!isoDate) return "Date not available";
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleString("en-PH", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

async function getEvents(): Promise<EventItem[]> {
  const filePath = path.join(process.cwd(), "events.json");
  const raw = await fs.readFile(filePath, "utf8");
  const parsed = JSON.parse(raw) as EventItem[];

  // Sort latest first if date exists.
  return [...parsed].sort((a, b) => {
    const aTs = a.date ? new Date(a.date).getTime() : 0;
    const bTs = b.date ? new Date(b.date).getTime() : 0;
    return bTs - aTs;
  });
}

export const metadata = {
  title: "Team1 Philippines Events",
  description: "All hosted Team1 Philippines events",
};

export default async function EventsPage() {
  const events = await getEvents();

  return (
    <main className="min-h-screen bg-brutalist-white">
      <header className="sticky top-0 z-50 bg-brutalist-white border-b-4 border-brutalist-black">
        <nav className="section-container py-2">
          <div className="md:hidden">
            <input id="mobile-nav-events" type="checkbox" className="peer sr-only" />
            <div className="flex justify-end">
              <label
                htmlFor="mobile-nav-events"
                className="border-brutalist-black border-2 px-3 py-1.5 text-[10px] font-black tracking-[0.08em] uppercase"
              >
                Menu
              </label>
            </div>

            <div className="fixed inset-0 z-[100] hidden peer-checked:block bg-black/70">
              <div className="mx-auto h-full w-full max-w-[560px] bg-black text-white p-6 flex flex-col">
                <div className="flex items-center justify-between mb-8">
                  <p className="text-4xl font-black lowercase tracking-tight">team1 ph</p>
                  <label htmlFor="mobile-nav-events" className="text-5xl leading-none cursor-pointer">×</label>
                </div>
                <div className="h-px bg-white/20 mb-6" />

                <div className="space-y-4 text-3xl font-black uppercase tracking-[0.04em]">
                  <a href="/#hero" className="block text-white/60">Home</a>
                  <a href="/#programs" className="block text-white/60">Programs</a>
                  <a href="/events" className="block">Events</a>
                  <a href="/#media-kit" className="block text-white/60">Media Kit</a>
                  <a href="/#members" className="block text-white/60">Members</a>
                  <a href="/#partners" className="block text-white/60">Partners</a>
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
              <a href="/#hero" className="shrink-0 whitespace-nowrap border-brutalist-black border-2 px-3 py-1.5 text-xs font-black tracking-[0.06em] uppercase hover:bg-brutalist-red hover:text-brutalist-white transition-colors">Home</a>
              <a href="/#programs" className="shrink-0 whitespace-nowrap border-brutalist-black border-2 px-3 py-1.5 text-xs font-black tracking-[0.06em] uppercase hover:bg-brutalist-red hover:text-brutalist-white transition-colors">Programs</a>
              <a href="/events" className="shrink-0 whitespace-nowrap border-brutalist-black border-2 px-3 py-1.5 text-xs font-black tracking-[0.06em] uppercase bg-brutalist-red text-brutalist-white">Events</a>
              <a href="/#media-kit" className="shrink-0 whitespace-nowrap border-brutalist-black border-2 px-3 py-1.5 text-xs font-black tracking-[0.06em] uppercase hover:bg-brutalist-red hover:text-brutalist-white transition-colors">Media Kit</a>
              <a href="/#members" className="shrink-0 whitespace-nowrap border-brutalist-black border-2 px-3 py-1.5 text-xs font-black tracking-[0.06em] uppercase hover:bg-brutalist-red hover:text-brutalist-white transition-colors">Members</a>
              <a href="/#partners" className="shrink-0 whitespace-nowrap border-brutalist-black border-2 px-3 py-1.5 text-xs font-black tracking-[0.06em] uppercase hover:bg-brutalist-red hover:text-brutalist-white transition-colors">Partners</a>
            </div>
          </div>
        </nav>
      </header>

      <section className="section-container pt-10 md:pt-14 pb-20 md:pb-28 space-y-8">
        <div className="border-brutalist-black border-4 md:border-6 bg-brutalist-white">
          <div className="border-b-3 border-brutalist-black px-5 py-3 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs md:text-sm font-black tracking-[0.14em] uppercase">Team1 Times</p>
            <p className="text-xs md:text-sm font-black tracking-[0.12em] uppercase">Past Events Edition</p>
          </div>
          <div className="px-5 md:px-7 py-5">
            <h1 className="text-brutalist-red leading-[0.85] mb-3">
              TEAM1
              <br />
              <span className="text-brutalist-black">EVENTS</span>
            </h1>
            <div className="h-[3px] bg-brutalist-black w-full mb-3" />
            <p className="text-sm md:text-base font-black tracking-[0.08em] uppercase">
              {events.length} archived stories from the Team1 Philippines community desk
            </p>
          </div>
        </div>

        <div className="bg-brutalist-white p-3 md:p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-5">
            {events.map((event, index) => (
              <article
                key={event.link}
                className="border-brutalist-black border-3 bg-brutalist-white overflow-hidden shadow-[4px_4px_0_0_#000]"
              >
                <div className="grid grid-cols-[1fr_auto] border-b-3 border-brutalist-black">
                  <p className="px-3 py-2 text-[10px] font-black tracking-[0.12em] uppercase">
                    Team1 Times | Event Desk
                  </p>
                  <p className="px-3 py-2 text-[10px] font-black tracking-[0.12em] uppercase border-l-3 border-brutalist-black bg-brutalist-red text-brutalist-white">
                    #{String(index + 1).padStart(3, "0")}
                  </p>
                </div>

                {event.image ? (
                  <img
                    src={event.image}
                    alt={event.title || "Event cover"}
                    className="w-full h-44 object-cover border-b-3 border-brutalist-black"
                  />
                ) : (
                  <div className="w-full h-44 border-b-3 border-brutalist-black bg-brutalist-red/20" />
                )}
                <div className="p-5 md:p-6 space-y-4">
                  <p className="text-[10px] font-black tracking-[0.12em] uppercase text-brutalist-black/70">
                    {formatDate(event.date)}
                  </p>
                  <h3 className="text-brutalist-black text-lg md:text-xl font-black leading-tight min-h-[3.8rem]">
                    {event.title || "Untitled Event"}
                  </h3>
                  <p className="text-sm font-bold min-h-[3rem]">
                    {event.location || "Location not available"}
                  </p>
                  <div className="grid grid-cols-[auto_1fr] items-stretch border-2 border-brutalist-black">
                    <a
                      href={event.link}
                      className="px-3 py-2 text-xs font-black tracking-[0.08em] uppercase bg-brutalist-black text-brutalist-white hover:bg-brutalist-red transition-colors"
                    >
                      Read
                    </a>
                    <div className="bg-[repeating-linear-gradient(-45deg,#000_0px,#000_6px,#fff_6px,#fff_10px)] border-l-2 border-brutalist-black" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
