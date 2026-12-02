import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ORDER_STAGES,
  STATUS,
  ROLES,
  GOOD_TO_KNOW,
  FAQ,
} from "@/constants/howItWorks";
import { Check, ShoppingBag } from "lucide-react";
import { toast } from "sonner";

// status badge :
function StatusBadge({ status }) {
  const s = STATUS[status];
  return (
    <Badge variant="outline" className={`font-normal ${s.className}`}>
      {s.label}
    </Badge>
  );
}

function OrderJourney() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) return;
    const id = setInterval(
      () => setActive((i) => (i + 1) % ORDER_STAGES.length),
      2600,
    );
    return () => clearInterval(id);
  }, []);

  const progress = (active / (ORDER_STAGES.length - 1)) * 100;
  const stage = ORDER_STAGES[active];

  return (
    <div className="rounded-2xl border bg-card p-6 sm:p-8">
      {/* Desktop: horizontal track */}
      <div className="relative hidden md:block">
        <div className="absolute left-0 right-0 top-[11px] h-px bg-border" />
        <div
          className="absolute left-0 top-[11px] h-px bg-orange-500 transition-all duration-700 ease-out"
          style={{ width: `${progress}%` }}
        />
        <ol className="relative grid grid-cols-6">
          {ORDER_STAGES.map((s, i) => {
            const done = i < active;
            const current = i === active;
            return (
              <li
                key={s.name}
                className="flex flex-col items-center text-center"
              >
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={s.name}
                  aria-current={current ? "step" : undefined}
                  className={`relative z-10 flex h-6 w-6 items-center justify-center rounded-full border-2 bg-background transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 ${
                    done || current ? "border-orange-500" : "border-border"
                  } ${current ? "scale-125" : ""}`}
                >
                  {done && <Check className="h-3 w-3 text-orange-500" />}
                  {current && (
                    <span className="h-2 w-2 rounded-full bg-orange-500" />
                  )}
                </button>
                <span
                  className={`mt-3 px-1 text-sm transition-colors duration-500 ${
                    current
                      ? "font-medium text-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  {s.name}
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Mobile: vertical list */}
      <ol className="space-y-1 md:hidden">
        {ORDER_STAGES.map((s, i) => {
          const done = i < active;
          const current = i === active;
          return (
            <li key={s.name}>
              <button
                type="button"
                onClick={() => setActive(i)}
                className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left"
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-500 ${
                    done || current ? "border-orange-500" : "border-border"
                  }`}
                >
                  {done && <Check className="h-3 w-3 text-orange-500" />}
                  {current && (
                    <span className="h-2 w-2 rounded-full bg-orange-500" />
                  )}
                </span>
                <span
                  className={`text-sm transition-colors duration-500 ${
                    current
                      ? "font-medium text-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  {s.name}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="mt-8 border-t pt-6" aria-live="polite">
        <div key={active} className="hiw-swap">
          <p className="text-sm text-muted-foreground">
            Handled by {stage.who.toLowerCase()}
          </p>
          <p className="mt-1 text-lg text-foreground">{stage.text}</p>
        </div>
      </div>
    </div>
  );
}

export default function HowItWorks() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* One small keyframe, defined here so no Tailwind config changes are needed */}
      <style>{`
        @keyframes hiw-rise {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .hiw-rise { animation: hiw-rise .7s cubic-bezier(.22,1,.36,1) both; }
        .hiw-swap { animation: hiw-rise .45s ease-out both; }
        @media (prefers-reduced-motion: reduce) {
          .hiw-rise, .hiw-swap { animation: none; }
        }
      `}</style>

      {/* hero :  */}
      <section className="mx-auto max-w-5xl px-5 pb-16 pt-20 sm:pt-28">
        <div className="hiw-rise max-w-3xl">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">
            From menu to doorstep,
            <br />
            made simple.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            DineFlow brings customers, restaurant owners, and delivery agents
            together on one platform. Here's how an order travels from a hungry
            customer to a delivered meal, and what each person does along the
            way.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              asChild
              size="lg"
              className="bg-orange-500 text-white hover:bg-orange-600"
            >
              <Link to={"/account"}>Create an account</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <NavLink
                onClick={() => toast.info("Please login to browse restaurants")}
                to={"/"}
              >
                Browse restaurants
              </NavLink>
            </Button>
          </div>
        </div>
      </section>
      {/* order journey :  */}
      <section className="mx-auto max-w-5xl px-5 py-12">
        <div className="mb-8 max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Follow one order
          </h2>
          <p className="mt-3 text-muted-foreground">
            Every order moves through the same six stages. Select a stage to see
            what happens and who is responsible.
          </p>
        </div>
        <OrderJourney />
      </section>

      {/* roles :  */}
      <section className="mx-auto max-w-5xl px-5 py-12">
        <div className="mb-8 max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            What you can do
          </h2>
          <p className="mt-3 text-muted-foreground">
            Pick your role to see your part in DineFlow. DineFlow is still
            growing, so each step shows whether it's ready today.
          </p>
        </div>

        <Tabs defaultValue="customer" className="w-full">
          <TabsList className="h-auto w-full flex-wrap justify-start gap-1 sm:w-auto">
            {ROLES.map((r) => (
              <TabsTrigger key={r.id} value={r.id} className="gap-2 px-4 py-2">
                <r.icon className="h-4 w-4" />
                {r.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {ROLES.map((r) => (
            <TabsContent key={r.id} value={r.id} className="mt-8">
              <div className="hiw-swap">
                <p className="mb-8 text-lg text-foreground">{r.intro}</p>
                <ol className="relative space-y-8 border-l pl-8">
                  {r.steps.map((s, i) => (
                    <li key={s.title} className="relative">
                      <span className="absolute -left-[41px] flex h-5 w-5 items-center justify-center rounded-full border bg-background text-[11px] text-muted-foreground">
                        {i + 1}
                      </span>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <h3 className="font-medium">{s.title}</h3>
                        <StatusBadge status={s.status} />
                      </div>
                      <p className="mt-1.5 max-w-2xl leading-relaxed text-muted-foreground">
                        {s.text}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </section>

      {/* good to knwo :  */}
      <section className="mx-auto max-w-5xl px-5 py-12">
        <h2 className="mb-8 text-2xl font-semibold tracking-tight sm:text-3xl">
          Good to know
        </h2>
        <div className="grid gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-2">
          {GOOD_TO_KNOW.map((g) => (
            <div key={g.title} className="bg-card p-6 sm:p-8">
              <g.icon className="h-5 w-5 text-orange-500" />
              <h3 className="mt-4 font-medium">{g.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {g.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* faq :  */}
      <section className="mx-auto max-w-3xl px-5 py-12">
        <h2 className="mb-6 text-2xl font-semibold tracking-tight sm:text-3xl">
          Common questions
        </h2>
        <div className="divide-y border-y">
          {FAQ.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 [&::-webkit-details-marker]:hidden">
                {f.q}
                <span
                  aria-hidden
                  className="text-xl leading-none text-muted-foreground transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* cta :  */}
      <section className="mx-auto max-w-5xl px-5 pb-24 pt-12">
        <div className="rounded-2xl border bg-card px-6 py-12 text-center sm:px-12">
          <div className="mx-auto mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-orange-500/10">
            <ShoppingBag className="h-5 w-5 text-orange-500" />
          </div>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Ready to get started?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Create a free account to explore restaurants near you, or list your
            own restaurant and build your menu.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" variant="outline">
              <Link className="text-xs rounded!" to={"/account"}>
                GET STARTED
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
