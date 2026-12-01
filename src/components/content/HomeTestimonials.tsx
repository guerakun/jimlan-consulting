import { useState } from 'react';
import { Arrow } from '../ui/Arrow';

const testimonials = [
  {
    name: 'Marisol Vale',
    position: 'Director of Operations',
    company: 'Veyrspan',
    companyDescriptor: 'Components',
    quote: 'Jimlan helped us see where work was getting held up between sales and production. We left with a short list of changes and a clear owner for each one, which made it easier to get started.',
  },
  {
    name: 'Darius Mercer',
    position: 'Supply Chain Manager',
    company: 'Ternhollow',
    companyDescriptor: 'Distribution',
    quote: 'We were spending too much of our week chasing late orders. Jimlan helped us review which suppliers needed closer attention and set up a simple way to spot delays earlier.',
  },
  {
    name: 'Elaine Kwon',
    position: 'VP of Business Development',
    company: 'Clearfen',
    companyDescriptor: 'Systems',
    quote: 'Our sales team had plenty of leads, but we were spreading our time across too many of them. Jimlan helped us agree on what a good prospect looks like and build that into our weekly pipeline review.',
  },
  {
    name: 'Evan Rowan',
    position: 'General Manager',
    company: 'Wrenfield',
    companyDescriptor: 'Works',
    quote: 'We had three reports that told us three different things about the same week. Jimlan helped us agree on which numbers to use and build a single view we could pull up in our Monday meeting.',
  },
];

const cardPositions = ['current', 'next', 'hidden', 'previous'] as const;
function wrapIndex(index: number) {
  return (index + testimonials.length) % testimonials.length;
}

export function HomeTestimonials() {
  const [slide, setSlide] = useState({ index: 0, direction: 1 });

  function navigate(direction: number) {
    setSlide(current => ({ index: wrapIndex(current.index + direction), direction }));
  }

  return (
    <section className="landing-testimonials" id="testimonials" aria-labelledby="testimonials-title">
      <div className="container testimonial-heading">
        <h2 id="testimonials-title">What clients say about Jimlan</h2>
        <div className="testimonial-controls">
          <button
            className="testimonial-arrow testimonial-previous"
            type="button"
            aria-label="Previous testimonial"
            aria-controls="testimonial-cards"
            onClick={() => navigate(-1)}
          >
            <Arrow/>
          </button>
          <button
            className="testimonial-arrow"
            type="button"
            aria-label="Next testimonial"
            aria-controls="testimonial-cards"
            onClick={() => navigate(1)}
          >
            <Arrow/>
          </button>
        </div>
      </div>
      <div className="testimonial-window">
        <div className="testimonial-cards" id="testimonial-cards" data-backwards={slide.direction < 0}>
          {testimonials.map((testimonial, index) => {
            const position = cardPositions[wrapIndex(index - slide.index)];
            return (
              <figure className="testimonial-card" key={testimonial.name} data-position={position} aria-hidden={position !== 'current' || undefined}>
                <div className={`testimonial-portrait testimonial-portrait-${index + 1}`} aria-hidden="true"/>
                <blockquote>
                  <span className="testimonial-quote-mark" aria-hidden="true">“</span>
                  <p>“{testimonial.quote}”</p>
                </blockquote>
                <figcaption>
                  <div>
                    <strong>{testimonial.name}</strong>
                    <span className="testimonial-byline">{testimonial.position}, {testimonial.company} {testimonial.companyDescriptor}</span>
                    <span className="testimonial-simulation">Simulated testimonial · Fictional person and company</span>
                  </div>
                  <span className="testimonial-wordmark" data-company={testimonial.company} aria-hidden="true">
                    <span className="testimonial-wordmark-name">{testimonial.company}</span>
                    <span className="testimonial-wordmark-descriptor">{testimonial.companyDescriptor}</span>
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
      <p className="testimonial-announcement" role="status">
        Testimonial {slide.index + 1} of {testimonials.length}, {testimonials[slide.index].name}
      </p>
    </section>
  );
}
