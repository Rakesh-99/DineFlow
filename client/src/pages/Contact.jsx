import { useState } from "react";
import { Mail, Copy, Check, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONTACT, LINKS } from "@/constants/contact";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.log(error || "Something went wromg!");
    }
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <style>{`
        @keyframes contact-rise {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .contact-rise { animation: contact-rise .7s cubic-bezier(.22,1,.36,1) both; }
        @media (prefers-reduced-motion: reduce) {
          .contact-rise { animation: none; }
        }
      `}</style>

      <section className="mx-auto max-w-3xl px-5 pb-24 pt-20 sm:pt-28">
        <div className="contact-rise">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">
            Get in touch
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Have a question about DineFlow, some feedback, or want to talk about
            work? Email is the best way to reach me.
          </p>

          {/* Email */}
          <div className="mt-10 rounded-2xl border bg-card p-6 sm:p-8">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Mail className="h-4 w-4 text-orange-500" />
              Email
            </div>
            <a
              href={`mailto:${CONTACT.email}`}
              className="mt-3 block break-all text-lg! font-medium tracking-tight underline-offset-4 hover:underline sm:text-3xl"
            >
              {CONTACT.email}
            </a>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button
                asChild
                className="bg-orange-500 text-white hover:bg-orange-600"
              >
                <a href={`mailto:${CONTACT.email}`}>
                  <Mail className="mr-2 h-4 w-4" />
                  Send an email
                </a>
              </Button>
              <Button variant="outline" onClick={copyEmail}>
                {copied ? (
                  <Check className="mr-2 h-4 w-4 text-orange-500" />
                ) : (
                  <Copy className="mr-2 h-4 w-4" />
                )}
                <span aria-live="polite">
                  {copied ? "Copied" : "Copy address"}
                </span>
              </Button>
            </div>
          </div>

          {/* Elsewhere */}
          <h2 className="mb-4 mt-14 text-sm font-medium text-muted-foreground">
            Elsewhere
          </h2>
          <ul className="divide-y overflow-hidden rounded-2xl border bg-card">
            {LINKS.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 px-6 py-5 transition-colors hover:bg-muted/50 focus-visible:bg-muted/50 focus-visible:outline-none"
                >
                  <l.icon className="h-5 w-5 shrink-0 text-muted-foreground transition-colors group-hover:text-orange-500" />
                  <div className="min-w-0 flex-1">
                    <p className="font-medium">{l.label}</p>
                    <p className="truncate text-sm text-muted-foreground">
                      {l.value}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
