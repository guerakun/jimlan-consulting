import { useEffect, useRef, useState } from 'react';
import { Arrow } from '../ui/Arrow';

const testimonials = [
  {
    name: 'Marisol Vale',
    position: 'Director of Operations',
    company: 'Veyrspan Components',
    quote: 'Jimlan helped us see where work was getting held up between sales and production. We left with a short list of changes and a clear owner for each one, which made it easier to get started.',
  },
  {
    name: 'Darius Mercer',
    position: 'Supply Chain Manager',
    company: 'Ternhollow Distribution',
    quote: 'We were spending too much of our week chasing late orders. Jimlan helped us review which suppliers needed closer attention and set up a simple way to spot delays earlier.',
  },
  {
    name: 'Elaine Kwon',
    position: 'VP of Business Development',
    company: 'Clearfen Systems',
    quote: 'Our sales team had plenty of leads, but we were spreading our time across too many of them. Jimlan helped us agree on what a good prospect looks like and build that into our weekly pipeline review.',
  },
  {
    name: 'Evan Rowan',
    position: 'General Manager',
    company: 'Wrenfield Works',
    quote: 'We had three reports that told us three different things about the same week. Jimlan helped us agree on which numbers to use and build a single view we could pull up in our Monday meeting.',
  },
];

const cardPositions = ['current', 'next', 'hidden', 'previous'] as const;
const rotationInterval = 12_000;

function wrapIndex(index: number) {
  return (index + testimonials.length) % testimonials.length;
}

export function HomeTestimonials() {
  const viewport = useRef<HTMLDivElement>(null);
  const [slide, setSlide] = useState({ index: 0, direction: 1 });
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [inView, setInView] = useState(false);
  const [pointerOverCards, setPointerOverCards] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setMotionAllowed(!preference.matches);
    updateMotion();
    preference.addEventListener('change', updateMotion);
    return () => preference.removeEventListener('change', updateMotion);
  }, []);

  useEffect(() => {
    const element = viewport.current;
    if (!element || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.intersectionRatio >= 0.25);
    }, { threshold: 0.25 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!motionAllowed || !isPlaying || !inView || pointerOverCards) return;
    const timer = window.setTimeout(() => {
      setSlide(current => ({ index: wrapIndex(current.index + 1), direction: 1 }));
    }, rotationInterval);
    return () => window.clearTimeout(timer);
  }, [slide.index, motionAllowed, isPlaying, inView, pointerOverCards]);

  function navigate(direction: number) {
    const index = wrapIndex(slide.index + direction);
    setSlide({ index, direction });
    setAnnouncement(`Testimonial ${index + 1} of ${testimonials.length}, ${testimonials[index].name}`);
  }

  return (
    <section className="landing-testimonials" id="testimonials" aria-labelledby="testimonials-title">
      <div className="container testimonial-heading">
        <h2 id="testimonials-title">What clients say about Jimlan</h2>
        <div className="testimonial-controls">
          {motionAllowed && (
            <button
              className="testimonial-playback"
              type="button"
              aria-controls="testimonial-cards"
              onClick={() => setIsPlaying(playing => !playing)}
            >
              {isPlaying ? 'Pause rotation' : 'Play rotation'}
            </button>
          )}
          <button
            className="testimonial-arrow testimonial-previous"
            type="button"
            aria-label="Previous testimonial"
            aria-controls="testimonial-cards"
            onFocus={() => setIsPlaying(false)}
            onClick={() => navigate(-1)}
          >
            <Arrow/>
          </button>
          <button
            className="testimonial-arrow"
            type="button"
            aria-label="Next testimonial"
            aria-controls="testimonial-cards"
            onFocus={() => setIsPlaying(false)}
            onClick={() => navigate(1)}
          >
            <Arrow/>
          </button>
        </div>
      </div>
      <div
        className="testimonial-window"
        ref={viewport}
        onMouseEnter={() => setPointerOverCards(true)}
        onMouseLeave={() => setPointerOverCards(false)}
      >
        <div className="testimonial-cards" id="testimonial-cards" data-backwards={slide.direction < 0}>
          {testimonials.map((testimonial, index) => {
            const position = cardPositions[wrapIndex(index - slide.index)];
            return (
              <figure className="testimonial-card" key={testimonial.name} data-position={position} aria-hidden={position !== 'current' || undefined}>
                <div className={`testimonial-portrait testimonial-portrait-${index + 1}`} aria-hidden="true"/>
                <blockquote>
                  <span className="testimonial-quote-mark" aria-hidden="true">“</span>
                  <p>{testimonial.quote}</p>
                </blockquote>
                <figcaption>
                  <strong>{testimonial.name}</strong>
                  <span className="testimonial-byline">{testimonial.position} · {testimonial.company}</span>
                  <span className="testimonial-simulation">Simulated testimonial · Fictional person and company</span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
      <p className="testimonial-announcement" role="status">{announcement}</p>
    </section>
  );
}
