import { useEffect, useState } from 'react'
import mirror from '../assets/17A73C63-41C3-4C44-B531-BEA1A5DAE0BC.jpg'
import selfie from '../assets/58B6074D-1286-4CF7-9883-9935B9899D1C.jpg'
import lights from '../assets/76F2140E-ADCD-4155-96A3-CAA65CBE28E6.jpg'
import firstClip from '../assets/02bb1ad94c3739067282999f4e077d92.MP4?url'
import secondClip from '../assets/b9e90a8a2dee439ac1ed8dfd9d17c64d.MP4?url'
import { formatClock, getLoveTime, monthsaryTimeline, ordinal } from '../dates'

const notes = [
  'Bee Bee, even a little round mirror in a parking lot looks romantic when I see us in it.',
  'I’m so glad we caught this on video. Now I can go back to this moment whenever I miss you.',
  'Look at us under those red lights. My favorite place in the whole room was right beside you.',
  'I love how close our faces are here. Somehow I still want to scoot a little closer.',
  'One more replay, please. Six months with you have gone by way too fast.',
  'Happy sixth monthsary, Bee Bee. Half a year in, and I still get butterflies. I love you. ♡',
]

function SixMonths({ couple }) {
  const [selected, setSelected] = useState(0)
  const memory = [
    { src: mirror, alt: 'Our reflection in a round parking mirror' },
    { src: firstClip, video: true },
    { src: lights, alt: 'Us together under red stage lights' },
    { src: selfie, alt: 'Our cheek-to-cheek selfie' },
    { src: secondClip, video: true },
    { src: couple.togetherPhoto, alt: 'Khant Khant and Bee Bee' },
  ][selected]
  return (
    <section className="six-notes" aria-label="Six months of us">
      <h2>Six memories for {couple.herName}</h2>
      <div className="note-hearts">
        {notes.map((note, index) => (
          <button key={note} type="button" aria-label={`Open memory ${index + 1}`}
            aria-pressed={selected === index} onClick={() => setSelected(index)}>
            {index + 1}
          </button>
        ))}
      </div>
      <div className="memory-print" key={memory.src}>
        {memory.video ? (
          <video src={memory.src} controls playsInline preload="metadata"
            aria-label={`Memory ${selected + 1} of 6`} />
        ) : (
          <img src={memory.src} alt={memory.alt} />
        )}
      </div>
      <p aria-live="polite">{notes[selected]}</p>
      <span>With love, {couple.youName}</span>
      <div className="memory-actions">
        {selected > 0 && <button type="button" className="btn" onClick={() => setSelected(selected - 1)}>← Previous</button>}
        <button type="button" className="btn" onClick={() => setSelected((selected + 1) % notes.length)}>
          {selected === notes.length - 1 ? 'Start again ♡' : 'Next →'}
        </button>
      </div>
    </section>
  )
}

function Stat({ value, label }) {
  return (
    <div className="count-stat">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  )
}

export function Monthsary({ couple, onBack }) {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const tick = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(tick)
  }, [])

  const time = getLoveTime(couple.startedOn, now)
  const timeline = monthsaryTimeline(couple.startedOn, now)
  const { together, clock } = time
  const headline = time.isAnniversary
    ? `Happy ${ordinal(together.years)} anniversary`
    : time.isMonthsary
      ? `Happy ${ordinal(time.completedMonths)} monthsary`
      : time.isTodayStart
        ? 'The day it all began'
        : 'Our days together'

  return (
    <div className="screen">
      <div className="panel celebrate-panel">
        <div className="hud" style={{ position: 'relative', marginBottom: 4 }}>
          <button type="button" className="btn" onClick={onBack}>
            back
          </button>
        </div>
        <p className="kicker">Khant Khant ♡ Bee Bee</p>
        <h1 className="title celebrate-title">{headline}</h1>
        <p className="subtitle">
          We started dating on June 15, 2026. Every 15th is ours — monthsaries now, anniversaries
          forever.
        </p>

        <SixMonths couple={couple} />

        {(time.isMonthsary || time.isAnniversary) && time.completedMonths !== 6 && (
          <p className="celebrate-banner">
            {time.isAnniversary
              ? `A whole year of choosing each other, Bee Bee.`
              : `${ordinal(time.completedMonths)} month of us. I’m still choosing you.`}
          </p>
        )}

        <div className="together-line">
          <span>
            {together.years > 0 ? `${together.years} year${together.years === 1 ? '' : 's'} ` : ''}
            {together.months} month{together.months === 1 ? '' : 's'}
            {together.days > 0
              ? ` ${together.days} day${together.days === 1 ? '' : 's'}`
              : ''}
          </span>
        </div>

        <div className="count-grid">
          <Stat value={clock.totalDays} label="days" />
          <Stat value={formatClock(clock.hours)} label="hours" />
          <Stat value={formatClock(clock.minutes)} label="minutes" />
          <Stat value={formatClock(clock.seconds)} label="seconds" />
        </div>

        <div className="countdown-row">
          <div className="countdown-card">
            <p className="countdown-kicker">Next monthsary</p>
            <h3>
              {time.nextMonthsary.toLocaleDateString(undefined, {
                month: 'long',
                day: 'numeric',
              })}
            </h3>
            <p>
              {time.untilMonthsary.days}d {formatClock(time.untilMonthsary.hours)}h{' '}
              {formatClock(time.untilMonthsary.minutes)}m {formatClock(time.untilMonthsary.seconds)}s
            </p>
          </div>
          <div className="countdown-card honey-card">
            <p className="countdown-kicker">Next anniversary</p>
            <h3>
              {time.nextAnniversary.toLocaleDateString(undefined, {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
            </h3>
            <p>
              {time.untilAnniversary.days}d {formatClock(time.untilAnniversary.hours)}h{' '}
              {formatClock(time.untilAnniversary.minutes)}m{' '}
              {formatClock(time.untilAnniversary.seconds)}s
            </p>
          </div>
        </div>

        <h2 className="timeline-title">Our 15ths</h2>
        <ol className="monthsary-timeline">
          {timeline.map((item) => (
            <li key={item.key} className={`tl ${item.state}`}>
              <span className="tl-dot" />
              <div>
                <strong>{item.title}</strong>
                <em>{item.note}</em>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
