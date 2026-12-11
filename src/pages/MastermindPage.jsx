import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SEO from '../components/SEO'

const sans = 'Helvetica Neue, Arial, sans-serif'
const gold = '#C9A96E'
const standardPrice = '$15,000 USD'
const seller = 'Lion Elite Beauty LLC'

const pillars = [
  {
    eyebrow: '01 · Social Media',
    title: 'Build a presence with purpose',
    body: 'Learn how to plan, create and publish content consistently: finding your niche, telling your story, understanding how each platform works, and building an audience that actually trusts you.',
    points: ['Content planning and posting systems', 'Short-form video and storytelling', 'Reading your analytics and improving'],
  },
  {
    eyebrow: '02 · Personal Brand',
    title: 'Become known for something',
    body: 'Define who you are, who you serve and what you stand for, then turn that into a clear, recognizable personal brand across your profiles, content and offers.',
    points: ['Brand positioning and messaging', 'Visual identity and profile setup', 'Confidence on camera and in person'],
  },
  {
    eyebrow: '03 · Monetization',
    title: 'Put yourself in a position to earn',
    body: 'Understand the ways creators and personal brands generate income, including brand partnerships, affiliate programs, digital products and services, and build a plan that fits your audience.',
    points: ['Partnerships and affiliate basics', 'Packaging your own offer', 'Pricing, pitching and professionalism'],
  },
  {
    eyebrow: '04 · Mind, Body & Soul',
    title: 'Build the person behind the brand',
    body: 'A brand is only as strong as the person running it. The Mastermind also covers health, fitness and mindset, so you build the habits, discipline and self-belief to become the best version of yourself.',
    points: ['Training, nutrition and healthy routines', 'Mindset, discipline and goal-setting', 'Accountability and personal growth'],
  },
]

const audience = [
  'You want to grow on social media but feel stuck or inconsistent',
  'You are ready to build a personal brand around who you really are',
  'You want to learn how people earn through their platforms, and how to do it professionally',
  'You know your health, energy and mindset have to level up too',
  'You learn best surrounded by driven people and direct coaching',
]

const included = [
  ['Live Mastermind sessions', 'Guided teaching and workshops in Miami covering every pillar above.'],
  ['Brand & content review', 'Direct feedback on your profiles, content and positioning.'],
  ['Health & mindset coaching', 'Practical guidance on training, nutrition, routines and mindset.'],
  ['Action plan', 'Leave with a clear, written plan for your brand, content and personal goals.'],
  ['Community', 'Connect with a group of like-minded, motivated people working toward the same goals.'],
]

export default function MastermindPage() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div style={{ backgroundColor: '#FAF7F2', minHeight: '100vh' }}>
      <SEO
        title="Miami Mastermind"
        description="The Lion Elite Miami Mastermind: social media growth, personal brand development and monetization, plus mind, body and soul coaching to help you become the best version of yourself."
      />
      <Navbar />

      {/* Hero */}
      <section style={{ padding: '150px 0 80px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-100px', right: '-60px', width: '350px', height: '350px', border: '1px solid #C9A96E14', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', bottom: '-120px', left: '-80px', width: '400px', height: '400px', border: '1px solid #C9A96E10', borderRadius: '50%' }} />
        <div className="max-w-3xl mx-auto px-6 text-center" style={{ position: 'relative', zIndex: 1 }}>
          <p style={{ color: gold, fontFamily: sans, letterSpacing: '0.35em', fontSize: '10px', marginBottom: '20px' }} className="uppercase">
            Social Media · Personal Brand · Mind, Body & Soul
          </p>
          <h1 style={{ fontFamily: 'Georgia, serif', color: '#2A2A2A', fontSize: 'clamp(2.3rem, 6vw, 3.4rem)', lineHeight: '1.12', marginBottom: '24px' }} className="font-normal">
            Lion Elite<br /><span style={{ color: gold }}>Miami Mastermind</span>
          </h1>
          <div style={{ width: '48px', height: '1px', backgroundColor: gold, margin: '0 auto 28px' }} />
          <p style={{ fontFamily: sans, color: '#6A6A6A', fontSize: '16px', lineHeight: '1.9', maxWidth: '580px', margin: '0 auto 36px' }}>
            A six-month coaching program with live workshops in Miami for people ready to grow on social media, build a personal brand,
            learn how to monetize it, and become healthier, stronger and more focused in mind, body and soul.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '40px' }}>
            {['Social Media Growth', 'Personal Branding', 'Monetization', 'Health & Mindset'].map(tag => (
              <span key={tag} style={{ fontFamily: sans, color: gold, fontSize: '10px', letterSpacing: '0.2em', border: '1px solid #C9A96E55', padding: '6px 14px' }} className="uppercase">
                {tag}
              </span>
            ))}
          </div>
          <p style={{ fontFamily: 'Georgia, serif', color: '#2A2A2A', fontSize: '2rem', marginBottom: '6px' }}>{standardPrice}</p>
          <p style={{ fontFamily: sans, color: '#8A8A8A', fontSize: '12px', letterSpacing: '0.08em', marginBottom: '28px' }}>
            Standard one-time program price · Sold by {seller}
          </p>
          <Link to="/apply?program=mastermind" style={primaryBtn} className="uppercase hover:opacity-90 transition-opacity">
            Apply for the Mastermind →
          </Link>
        </div>
      </section>

      {/* What it is */}
      <section style={{ backgroundColor: '#FFFFFF', padding: '80px 0', borderTop: '1px solid #EDE4D8', borderBottom: '1px solid #EDE4D8' }}>
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p style={eyebrow} className="uppercase">What the Mastermind is</p>
          <h2 style={h2} className="font-normal">Your brand and yourself, built together</h2>
          <p style={bodyText}>
            The Miami Mastermind is a coaching program that combines two things most programs keep separate: the
            practical skills to build and grow a personal brand on social media, and the personal development to become
            someone who can sustain it. You'll learn how content, branding and monetization work, and you'll work on
            your health, habits and mindset at the same time, because the strongest brands are built by people who are
            strong themselves.
          </p>
        </div>
      </section>

      {/* Pillars */}
      <section style={{ padding: '88px 0' }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center" style={{ marginBottom: '48px' }}>
            <p style={eyebrow} className="uppercase">What you'll work on</p>
            <h2 style={h2} className="font-normal">Four pillars</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {pillars.map(p => (
              <div key={p.title} style={{ backgroundColor: '#FFFFFF', border: '1px solid #EDE4D8', padding: '36px 32px' }}>
                <p style={{ ...eyebrow, marginBottom: '12px' }} className="uppercase">{p.eyebrow}</p>
                <h3 style={{ fontFamily: 'Georgia, serif', color: '#2A2A2A', fontSize: '1.45rem', marginBottom: '14px' }} className="font-normal">{p.title}</h3>
                <p style={{ ...bodyText, fontSize: '14px', marginBottom: '18px', textAlign: 'left' }}>{p.body}</p>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {p.points.map(pt => (
                    <li key={pt} style={{ fontFamily: sans, color: '#4A4A4A', fontSize: '13px', lineHeight: '1.7', padding: '6px 0', borderTop: '1px solid #F3ECE2' }}>
                      <span style={{ color: gold, marginRight: '10px' }}>✦</span>{pt}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who it's for + What's included */}
      <section style={{ backgroundColor: '#FFFFFF', padding: '88px 0', borderTop: '1px solid #EDE4D8', borderBottom: '1px solid #EDE4D8' }}>
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-14">
          <div>
            <p style={eyebrow} className="uppercase">Who it's for</p>
            <h2 style={{ ...h2, textAlign: 'left' }} className="font-normal">This is for you if…</h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {audience.map(a => (
                <li key={a} style={{ fontFamily: sans, color: '#4A4A4A', fontSize: '14px', lineHeight: '1.7', padding: '12px 0', borderBottom: '1px solid #F3ECE2', display: 'flex', gap: '12px' }}>
                  <span style={{ color: gold }}>→</span><span>{a}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p style={eyebrow} className="uppercase">What's included</p>
            <h2 style={{ ...h2, textAlign: 'left' }} className="font-normal">The experience</h2>
            {included.map(([t, d]) => (
              <div key={t} style={{ padding: '14px 0', borderBottom: '1px solid #F3ECE2' }}>
                <p style={{ fontFamily: 'Georgia, serif', color: '#2A2A2A', fontSize: '1.05rem', marginBottom: '4px' }}>{t}</p>
                <p style={{ fontFamily: sans, color: '#6A6A6A', fontSize: '13px', lineHeight: '1.7' }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to join */}
      <section style={{ padding: '88px 0' }}>
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p style={eyebrow} className="uppercase">How to join</p>
          <h2 style={h2} className="font-normal">Enrollment is by application</h2>
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #EDE4D8', padding: '28px', margin: '0 auto 28px', maxWidth: '420px' }}>
            <p style={{ ...eyebrow, marginBottom: '8px' }} className="uppercase">Standard one-time program price</p>
            <p style={{ fontFamily: 'Georgia, serif', color: '#2A2A2A', fontSize: '2.4rem', lineHeight: '1.1', marginBottom: '8px' }}>{standardPrice}</p>
            <p style={{ fontFamily: sans, color: '#6A6A6A', fontSize: '13px', lineHeight: '1.7' }}>Sold by {seller}. Your written enrollment offer will show your final price before you pay.</p>
          </div>
          <p style={{ ...bodyText, marginBottom: '32px' }}>
            Spots are limited so every member gets real attention. Submit a short application and our team will reach
            out personally with workshop dates and enrollment details.
          </p>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/apply?program=mastermind" style={primaryBtn} className="uppercase hover:opacity-90 transition-opacity">
              Apply Now →
            </Link>
            <a href="mailto:info@lionelitebeauty.com?subject=Miami%20Mastermind" style={secondaryBtn} className="uppercase">
              Ask a Question
            </a>
          </div>
          <p style={{ fontFamily: sans, color: '#9A9A9A', fontSize: '11px', lineHeight: '1.8', marginTop: '48px', maxWidth: '640px', marginLeft: 'auto', marginRight: 'auto' }}>
            The Miami Mastermind is an educational coaching program. Results vary by individual and depend on your own
            effort and circumstances; we do not guarantee any level of followers, income or earnings. Health and fitness
            guidance is general and educational and is not medical advice. See our{' '}
            <Link to="/policies/programs" style={{ color: '#8A8A8A' }}>Programs Policies</Link> and{' '}
            <Link to="/terms/programs" style={{ color: '#8A8A8A' }}>Programs Terms</Link>.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  )
}

const eyebrow = { color: gold, fontFamily: sans, letterSpacing: '0.3em', fontSize: '10px', marginBottom: '16px' }
const h2 = { fontFamily: 'Georgia, serif', color: '#2A2A2A', fontSize: 'clamp(1.8rem, 4vw, 2.4rem)', lineHeight: '1.2', marginBottom: '22px', textAlign: 'center' }
const bodyText = { fontFamily: sans, color: '#6A6A6A', fontSize: '15px', lineHeight: '1.9' }
const primaryBtn = { display: 'inline-block', backgroundColor: gold, color: '#000', fontFamily: sans, letterSpacing: '0.15em', fontSize: '12px', padding: '18px 44px', textDecoration: 'none' }
const secondaryBtn = { display: 'inline-block', border: `1px solid ${gold}`, color: '#2A2A2A', fontFamily: sans, letterSpacing: '0.15em', fontSize: '12px', padding: '17px 36px', textDecoration: 'none' }
