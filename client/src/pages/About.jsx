import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  AUDIENCE,
  PRINCIPLES,
  ROADMAP,
  ROUTES,
  STACK,
} from "@/constants/about";
import { LINKS } from "@/constants/contact";
import { FaGithub } from "react-icons/fa";

export default function About() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <style>{`
        @keyframes about-rise {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .about-rise { animation: about-rise .7s cubic-bezier(.22,1,.36,1) both; }
        @media (prefers-reduced-motion: reduce) {
          .about-rise { animation: none; }
        }
      `}</style>

      <section className="mx-auto max-w-5xl px-5 pb-16 pt-20 sm:pt-28">
        <div className="about-rise max-w-3xl">
          <Badge
            variant="outline"
            className="mb-6 font-normal text-muted-foreground"
          >
            Under active development
          </Badge>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">
            Food delivery,
            <br />
            built around everyone it touches.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            DineFlow is a restaurant management and food delivery platform that
            connects customers, restaurant owners, and delivery agents, and
            covers the full order lifecycle from menu management to live
            delivery tracking.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              asChild
              size="lg"
              className="bg-orange-500 text-white hover:bg-orange-600"
            >
              <Link to={ROUTES.browse}>Browse restaurants</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to={ROUTES.howItWorks}>See how it works</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-12">
        <div className="grid gap-10 md:grid-cols-[1fr_2fr]">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Why DineFlow
          </h2>
          <div className="space-y-4 text-lg leading-relaxed text-muted-foreground">
            <p>
              Getting a meal from a kitchen to a table involves three people who
              rarely share the same view: the customer who ordered, the
              restaurant that cooks, and the agent who delivers.
            </p>
            <p>
              DineFlow puts them on one platform with one shared order, so a
              status change made by one person shows up for the others. The goal
              is a simpler, clearer experience for all three.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-12">
        <h2 className="mb-8 text-2xl font-semibold tracking-tight sm:text-3xl">
          Who it's for
        </h2>
        <div className="grid gap-px overflow-hidden rounded-2xl border bg-border md:grid-cols-3">
          {AUDIENCE.map((a) => (
            <div key={a.title} className="bg-card p-6 sm:p-8">
              <a.icon className="h-5 w-5 text-orange-500" />
              <h3 className="mt-4 font-medium">{a.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {a.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-12">
        <h2 className="mb-8 text-2xl font-semibold tracking-tight sm:text-3xl">
          What we care about
        </h2>
        <div className="grid gap-10 md:grid-cols-3">
          {PRINCIPLES.map((p) => (
            <div key={p.title}>
              <p.icon className="h-5 w-5 text-orange-500" />
              <h3 className="mt-4 font-medium">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {p.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-12">
        <div className="mb-8 max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Where we are today
          </h2>
          <p className="mt-3 text-muted-foreground">
            DineFlow is being built in the open, one feature at a time. This is
            an honest look at what works now and what's coming.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {ROADMAP.map((r) => (
            <div key={r.phase} className="rounded-2xl border bg-card p-6">
              <div className="flex items-center gap-2">
                <r.icon className="h-4 w-4 text-orange-500" />
                <h3 className="font-medium">{r.phase}</h3>
              </div>
              <ul className="mt-4 space-y-3">
                {r.items.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-border" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-12">
        <div className="mb-8 max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Built with
          </h2>
          <p className="mt-3 text-muted-foreground">
            DineFlow is a MERN stack application. The backend follows an MVC
            layout with centralized error handling and role-based access
            control. The frontend uses a feature-based structure, protected
            routes, and route-level code splitting.
          </p>
        </div>
        <dl className="divide-y rounded-2xl border bg-card">
          {STACK.map((s) => (
            <div
              key={s.area}
              className="grid gap-1 px-6 py-4 sm:grid-cols-[180px_1fr] sm:gap-6"
            >
              <dt className="font-medium">{s.area}</dt>
              <dd className="text-muted-foreground">{s.tech}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-24 pt-12">
        <div className="rounded-2xl border bg-card px-6 py-12 sm:px-12">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Hi, I'm Rakesh
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              I'm a full stack developer, and I'm building DineFlow on my own:
              the React frontend, the Express API, the database, and the auth in
              between. It's still a work in progress, so a few parts are
              unfinished.
            </p>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              The code is public if you want to look around. I'm not taking pull
              requests right now.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild variant="outline">
                <a href={LINKS.repo} target="_blank" rel="noopener noreferrer">
                  <FaGithub className="mr-2 h-4 w-4" />
                  View the repository
                </a>
              </Button>
              <Button asChild variant="ghost">
                <a
                  href={LINKS.author}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @Rakesh-99
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
