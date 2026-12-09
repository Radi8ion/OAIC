'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { announcements } from '@/data/announcements';

const ROTATE_MS = 7000;

export default function AnnouncementsCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = announcements.length;
  const item = announcements[index];

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setIndex((current) => (current + 1) % total), ROTATE_MS);
    return () => clearInterval(timer);
  }, [paused, total]);

  const go = (nextIndex: number) => setIndex((nextIndex + total) % total);

  return (
    <div
      className="surface relative overflow-hidden border-l-[3px] border-l-brand-700"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Latest announcements"
    >
      <div className="p-5 md:px-8 md:py-6" aria-live={paused ? 'polite' : 'off'}>
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-700">{item.label}</span>
          <span className="text-xs font-medium text-gray-500">
            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>
        <h3 className="mt-2 font-serif text-2xl font-semibold text-primary-950">{item.headline}</h3>
        <p className="mt-1 font-semibold text-primary-800">{item.heading}</p>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-gray-700">{item.text}</p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <span className="callout self-start text-sm font-semibold text-primary-950">{item.callout}</span>
          {item.external ? (
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:underline"
            >
              {item.cta} <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          ) : (
            <Link
              href={item.href}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:underline"
            >
              {item.cta} <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          )}
        </div>
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-gray-200 px-4 py-2">
        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label="Previous announcement"
          className="rounded-full p-1.5 text-gray-600 hover:bg-gray-100 hover:text-primary-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-700"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden />
        </button>
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {announcements.map((announcement, announcementIndex) => (
            <button
              key={announcement.id}
              type="button"
              onClick={() => setIndex(announcementIndex)}
              aria-label={`Go to announcement ${announcementIndex + 1}: ${announcement.heading}`}
              aria-current={announcementIndex === index}
              className={`h-2 rounded-full transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-700 ${
                announcementIndex === index ? 'w-6 bg-brand-700' : 'w-2 bg-gray-300 hover:bg-gray-500'
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label="Next announcement"
          className="rounded-full p-1.5 text-gray-600 hover:bg-gray-100 hover:text-primary-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-700"
        >
          <ChevronRight className="h-5 w-5" aria-hidden />
        </button>
      </div>
    </div>
  );
}
