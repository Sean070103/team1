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
        <nav className="section-container py-2.5 overflow-x-auto">
          <div className="flex flex-nowrap gap-1.5 min-w-max">
            <a href="/#hero" className="border-brutalist-black border-2 px-2.5 py-1 text-[10px] sm:text-xs font-black tracking-[0.06em] uppercase hover:bg-brutalist-red hover:text-brutalist-white transition-colors">Home</a>
            <a href="/#programs" className="border-brutalist-black border-2 px-2.5 py-1 text-[10px] sm:text-xs font-black tracking-[0.06em] uppercase hover:bg-brutalist-red hover:text-brutalist-white transition-colors">Programs</a>
            <a href="/events" className="border-brutalist-black border-2 px-2.5 py-1 text-[10px] sm:text-xs font-black tracking-[0.06em] uppercase bg-brutalist-red text-brutalist-white">Events</a>
            <a href="/#media-kit" className="border-brutalist-black border-2 px-2.5 py-1 text-[10px] sm:text-xs font-black tracking-[0.06em] uppercase hover:bg-brutalist-red hover:text-brutalist-white transition-colors">Media Kit</a>
            <a href="/#members" className="border-brutalist-black border-2 px-2.5 py-1 text-[10px] sm:text-xs font-black tracking-[0.06em] uppercase hover:bg-brutalist-red hover:text-brutalist-white transition-colors">Members</a>
            <a href="/#partners" className="border-brutalist-black border-2 px-2.5 py-1 text-[10px] sm:text-xs font-black tracking-[0.06em] uppercase hover:bg-brutalist-red hover:text-brutalist-white transition-colors">Partners</a>
          </div>
        </nav>
      </header>

      <section className="section-container pt-8 md:pt-12 pb-16 md:pb-24 space-y-5">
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

        <div className="border-brutalist-black border-4 bg-brutalist-white p-1">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-1">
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
                <div className="p-4 space-y-3">
                  <p className="text-[10px] font-black tracking-[0.12em] uppercase text-brutalist-black/70">
                    {formatDate(event.date)}
                  </p>
                  <h3 className="text-brutalist-black text-lg md:text-xl font-black leading-tight min-h-[3.2rem]">
                    {event.title || "Untitled Event"}
                  </h3>
                  <p className="text-sm font-bold min-h-[2.5rem]">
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
