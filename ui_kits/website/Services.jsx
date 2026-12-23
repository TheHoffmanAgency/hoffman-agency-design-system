import { Eyebrow } from './Eyebrow.jsx';
import { Em } from './Em.jsx';

// Services — each discipline gets a secondary color accent, on the dot only: as number
// text on navy, purple is 1.5:1 and teal 2.0:1.
// Palette rotates through: lavender, purple, cyan, teal, plus two lime.
export function Services() {
  const services = [
    { name: 'Earned media',        desc: 'Pitches that land. Narratives that travel.',           accent: 'var(--tha-violet)' },
    { name: 'Content',             desc: 'Long-form that earns its runtime.',                    accent: 'var(--tha-aqua)' },
    { name: 'Digital + social',    desc: 'Opinions sharp enough to share.',                      accent: 'var(--tha-lime)' },
    { name: 'Creative',            desc: 'Campaigns with a pulse, not a pitch deck.',            accent: 'var(--tha-purple)' },
    { name: 'AI communications',   desc: 'For the companies building it, and the ones catching up.', accent: 'var(--tha-teal)' },
    { name: 'Research + strategy', desc: 'The argument, before the asset.',                      accent: 'var(--tha-lime)' },
  ];
  return (
    <section className="tha-section" style={{ background: 'var(--tha-navy)', color: 'var(--fg-on-dark)' }}>
      <div style={{ maxWidth: 1240, margin: '0 auto' }}>
        <Eyebrow color="var(--tha-lime)">What we do</Eyebrow>
        <h2 style={{
          font: '700 clamp(40px, 5.5vw, 80px)/1.02 var(--font-sans)',
          letterSpacing: '-.02em',
          color: 'var(--fg-on-dark)',
          maxWidth: '16ch',
          marginTop: 18, marginBottom: 80,
        }}>
          Six disciplines.<br /><Em color="var(--tha-lime)">One</Em> story.
        </h2>

        <div className="tha-services__grid">
          {services.map((s, i) => (
            <div key={s.name} className="tha-services__item" style={{
              display: 'flex', flexDirection: 'column', gap: 10,
              position: 'relative',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 6 }}>
                <span style={{
                  display: 'inline-block', width: 14, height: 14,
                  background: s.accent, borderRadius: 999,
                }} />
                <span style={{ font: '500 13px/1 var(--font-mono)', color: 'var(--fg-on-dark-2)' }}>
                  0{i + 1}
                </span>
              </div>
              <h3 style={{
                font: '600 28px/1.1 var(--font-sans)',
                letterSpacing: '-.015em',
                margin: '4px 0 6px',
              }}>{s.name}</h3>
              <p style={{
                font: '400 15px/1.5 var(--font-sans)',
                color: 'var(--tha-navy-200)',
                margin: 0, maxWidth: '32ch',
              }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


