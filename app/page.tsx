"use client";

import { useEffect } from "react";
import {
  CalendarClock,
  Repeat2,
  Timer,
  LayoutTemplate,
  BarChart2,
  Share2,
} from "lucide-react";
import { FaApple } from "react-icons/fa";

const features = [
  { Icon: CalendarClock, title: "Visual Timeline", desc: "Drag tasks onto a 24-hour timeline so you can see exactly where your day fits." },
  { Icon: Repeat2,       title: "Recurring Tasks", desc: "Set tasks to repeat daily, weekly, or on custom schedules — they just show up." },
  { Icon: Timer,         title: "Focus Timer",     desc: "Lock in on one task with a full-screen focus mode and a clean countdown clock." },
  { Icon: LayoutTemplate,title: "Templates",       desc: "Save your ideal day as a template and apply it in one tap." },
  { Icon: BarChart2,     title: "Weekly Stats",    desc: "See your completion streaks and how your week shaped up at a glance." },
  { Icon: Share2,        title: "Share Your Day",  desc: "Export a beautiful summary card of your day to share or save to Photos." },
];

const steps = [
  { n: "1", title: "Add your tasks",    desc: "Type what you need to do and assign a time slot." },
  { n: "2", title: "Work the timeline", desc: "Follow your day block by block with focus mode." },
  { n: "3", title: "Review & repeat",   desc: "Check stats, roll over unfinished tasks, and go again tomorrow." },
];

export default function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="hero">
        <div className="hero__bg" />
        <div className="hero__grid" />
        <div className="hero__content reveal">
          <span className="hero__badge">iOS App</span>
          <h1 className="hero__title">
            <span>Plotted</span>
          </h1>
          <p className="hero__tagline">&ldquo;Plan your day. Actually finish it.&rdquo;</p>
          <p className="hero__sub">
            A minimal daily planner that keeps you on the timeline, not stuck in a list.
          </p>
          <a href="https://apps.apple.com/app/ploted/id6777761509" className="btn" target="_blank" rel="noopener noreferrer">
            <FaApple size={18} aria-hidden="true" />
            Download on the App Store
          </a>
        </div>
      </section>

      {/* ── Features ─────────────────────────────────────────────────── */}
      <section className="features">
        <div className="container">
          <div className="features__header reveal">
            <span className="section__label">Features</span>
            <h2 className="section__title">Everything your day needs.</h2>
            <p className="section__desc">
              Six focused tools that work together so you can stop planning and start doing.
            </p>
          </div>
          <div className="features__grid">
            {features.map(({ Icon, title, desc }) => (
              <div key={title} className="feature-card reveal">
                <span className="feature-card__icon">
                  <Icon size={28} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <h3 className="feature-card__title">{title}</h3>
                <p className="feature-card__desc">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────────────────── */}
      <section className="how">
        <div className="container">
          <div className="how__header reveal">
            <span className="section__label">How it works</span>
            <h2 className="section__title">Three steps. That&apos;s it.</h2>
            <p className="section__desc">Plotted gets out of your way so you can get into the work.</p>
          </div>
          <div className="steps">
            {steps.map((s) => (
              <div key={s.n} className="step reveal">
                <div className="step__number">{s.n}</div>
                <h3 className="step__title">{s.title}</h3>
                <p className="step__desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── App Store CTA ─────────────────────────────────────────────── */}
      <section className="cta-banner">
        <div className="container reveal">
          <p className="cta-banner__eyebrow">Available now on iPhone</p>
          <h2 className="cta-banner__heading">
            Start planning like you mean it.<br />
            <span>Today.</span>
          </h2>
          <a href="https://apps.apple.com/app/ploted/id6777761509" className="appstore-badge" aria-label="Download on the App Store" target="_blank" rel="noopener noreferrer">
            <FaApple size={32} aria-hidden="true" className="appstore-badge__icon" />
            <span className="appstore-badge__text">
              <small>Download on the</small>
              <strong>App Store</strong>
            </span>
          </a>
          <span className="cta-banner__note">Free to download</span>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────────── */}
      <footer>
        <p className="footer__name">
          <span>Plotted</span>
        </p>
        <p className="footer__tagline">Plan your day. Actually finish it.</p>
        <nav className="footer__links">
          <a href="/privacy">Privacy Policy</a>
          <span className="footer__links-sep" aria-hidden="true" />
          <a href="/terms">Terms of Use</a>
        </nav>
        <p className="footer__copy">&copy; 2025 Plotted</p>
      </footer>
    </>
  );
}
