'use client'

import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Gem, Star } from 'lucide-react'
import { type RefObject, useEffect, useLayoutEffect, useRef, useState } from 'react'

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

function bindImageRefresh(container: HTMLElement) {
  const refresh = () => ScrollTrigger.refresh()
  const imgs = Array.from(container.querySelectorAll('img')).filter((img) => !img.complete)

  imgs.forEach((img) => {
    img.addEventListener('load', refresh, { once: true })
    img.addEventListener('error', refresh, { once: true })
  })

  const needsWindowLoad = document.readyState !== 'complete'
  if (needsWindowLoad) {
    window.addEventListener('load', refresh, { once: true })
  }

  return () => {
    imgs.forEach((img) => {
      img.removeEventListener('load', refresh)
      img.removeEventListener('error', refresh)
    })
    if (needsWindowLoad) {
      window.removeEventListener('load', refresh)
    }
  }
}

function animateReveal(
  targets: gsap.TweenTarget,
  trigger: gsap.DOMTarget,
  from: { x?: number; y?: number } = { y: 40 },
  stagger?: number
) {
  const to: gsap.TweenVars = {
    opacity: 1,
    duration: 0.9,
    ease: 'power3.out',
    clearProps: 'transform,opacity',
    scrollTrigger: {
      trigger,
      start: 'top 85%',
      once: true,
    },
  }
  if (from.x !== undefined) to.x = 0
  if (from.y !== undefined) to.y = 0
  if (stagger !== undefined) to.stagger = stagger

  gsap.set(targets, { ...from, opacity: 0 })
  gsap.to(targets, to)
}

function useScrollSection(sectionRef: RefObject<HTMLElement | null>, setup: () => void) {
  useIsomorphicLayoutEffect(() => {
    const el = sectionRef.current
    if (!el) return

    gsap.registerPlugin(ScrollTrigger)

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        setup()
      })

      mm.add('(prefers-reduced-motion: reduce)', () => {
        // Leave everything in its final visible state
      })
    }, sectionRef)

    const cleanupImages = bindImageRefresh(el)

    return () => {
      cleanupImages()
      ctx.revert()
    }
  }, [])
}

const ease = [0.22, 1, 0.36, 1] as const
const reveal = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.18 }, transition: { duration: 0.7, ease } }

export function Hero() {
  const heroRef = useRef<HTMLElement>(null)

  useIsomorphicLayoutEffect(() => {
    if (!heroRef.current) return

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set('[data-hero-word], [data-hero-remembers]', { yPercent: 110 })
        gsap.set('.hero-art', { scale: 0.92, opacity: 0 })
        gsap.set('.hero-image-wrap', { opacity: 0 })
        gsap.set('.floating-seal', { scale: 0.6, opacity: 0 })

        const pendantLoop = gsap.to('.hero-image-wrap', {
          y: -10,
          duration: 3.5,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          paused: true,
        })

        const tl = gsap.timeline({
          onComplete: () => {
            pendantLoop.play()
          },
        })

        tl.to('[data-hero-word]', {
          yPercent: 0,
          duration: 0.9,
          ease: 'power4.out',
          stagger: 0.08,
          clearProps: 'transform',
        })
          .to(
            '[data-hero-remembers]',
            {
              yPercent: 0,
              duration: 1.0,
              ease: 'power4.out',
              clearProps: 'transform',
            },
            '<+=0.25'
          )
          .to(
            '.hero-art',
            {
              scale: 1,
              opacity: 1,
              duration: 1.2,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            '<'
          )
          .to(
            '.hero-image-wrap',
            {
              opacity: 1,
              duration: 1.2,
              ease: 'power3.out',
              clearProps: 'opacity',
            },
            '<'
          )
          .to(
            '.floating-seal',
            {
              scale: 1,
              opacity: 1,
              duration: 0.7,
              ease: 'back.out(2)',
              clearProps: 'transform,opacity',
            },
            '>-0.1'
          )
      })

      mm.add('(prefers-reduced-motion: reduce)', () => {
        // Keep everything in its final visible state with no loop
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return <section ref={heroRef} id="top" className="hero-section">
    <div className="hero-copy">
      <motion.p className="eyebrow" {...reveal}><span className="eyebrow-line" /> THE ART OF THE EVERYDAY <span className="eyebrow-line" /></motion.p>
      <h1 aria-label="Jewellery that remembers">
        <span className="hero-line">
          <span className="overflow-hidden inline-block align-bottom pb-[0.14em] -mb-[0.14em]" aria-hidden="true">
            <span className="inline-block" data-hero-word>Jewellery</span>
          </span>{' '}
          <span className="overflow-hidden inline-block align-bottom pb-[0.14em] -mb-[0.14em]" aria-hidden="true">
            <span className="inline-block" data-hero-word>that</span>
          </span>
        </span>
        <span className="hero-line hero-italic">
          <span className="overflow-hidden inline-block align-bottom pb-[0.14em] -mb-[0.14em] pt-[0.08em] -mt-[0.08em] pr-[0.12em] -mr-[0.12em]" aria-hidden="true">
            <span className="inline-block" data-hero-remembers>remembers<Gem className="hero-star" size={20} aria-hidden="true" /></span>
          </span>
        </span>
      </h1>
      <motion.p className="hero-subline" {...reveal}>A little light, made yours. Thoughtful pieces for every version of you.</motion.p>
      <motion.div className="hero-ctas" {...reveal}><a className="button button-primary" href="#collections">Discover the collection <ArrowRight size={16} /></a><a className="button button-glass" href="#story">Our story <ArrowUpRight size={15} /></a></motion.div>
      <motion.div className="hero-note" {...reveal}><span className="note-rule" /> Designed to be kept, and passed on.</motion.div>
    </div>
    <div className="hero-art">
      <div className="hero-orbit" />
      <div className="hero-image-wrap"><Image src="/images/atelier-hero.png" alt="A gold gemstone pendant resting on lavender velvet" fill priority sizes="(max-width: 800px) 90vw, 52vw" className="hero-image" /></div>
      <div className="floating-seal"><Gem size={18} strokeWidth={1.3} /><span>Made with<br />meaning</span></div>
      <div className="hero-image-caption"><span>01 / 03</span><span>THE LUMIÈRE PENDANT</span></div>
    </div>
    <a className="scroll-cue" href="#collections"><span>Scroll to explore</span><ArrowDown size={14} /></a>
    <span className="hero-side-note">18K RECYCLED GOLD · NATURAL STONES</span>
  </section>
}

export function Marquee() {
  const words = ['Hand-finished in London', 'Consciously sourced', 'Made to be kept', 'Complimentary insured delivery']
  return <div className="marquee" aria-label="Hand-finished in London, consciously sourced, made to be kept, complimentary insured delivery"><div className="marquee-track" aria-hidden="true">{[...words, ...words].map((word, i) => <span key={`${word}-${i}`}>{word}<Gem size={10} aria-hidden="true" /></span>)}</div></div>
}

const collections = [
  { name: 'The rings', count: '18 pieces', image: '/images/collection-ring.png', alt: 'Oval diamond gold ring on lavender velvet', position: 'center 54%', tag: 'A symbol, your way' },
  { name: 'The necklaces', count: '24 pieces', image: '/images/atelier-hero.png', alt: 'Pear-cut gemstone necklace on a velvet display', position: 'center 48%', tag: 'Close to the heart' },
  { name: 'The earrings', count: '12 pieces', image: '/images/collection-earrings.png', alt: 'Gold gemstone drop earrings on marble', position: 'center 53%', tag: 'Light in motion' },
]

export function Collections() {
  const sectionRef = useRef<HTMLElement>(null)

  useScrollSection(sectionRef, () => {
    animateReveal('.section-heading', '.section-heading')
    animateReveal('.collection-card', '.collection-grid', { y: 40 }, 0.12)
  })

  return <section ref={sectionRef} className="section collections-section" id="collections">
    <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-line" /> FIND YOUR FOREVER PIECE</p><h2>Made for <em>your</em> moments.</h2></div><a href="#featured" className="text-link">Shop all jewellery <ArrowRight size={15} /></a></div>
    <div className="collection-grid">{collections.map((item, i) => <a href="#featured" className="collection-card" key={item.name}>
      <div className="collection-image"><Image src={item.image} alt={item.alt} fill sizes="(max-width: 700px) 92vw, 31vw" style={{ objectPosition: item.position }} /><span className="collection-index">0{i + 1}</span><span className="collection-explore">Explore <ArrowRight size={15} /></span></div>
      <div className="collection-meta"><div><span>{item.tag}</span><h3>{item.name}</h3></div><span className="item-count">{item.count}</span></div>
    </a>)}</div>
  </section>
}

export function FeaturedProduct() {
  const sectionRef = useRef<HTMLElement>(null)

  useScrollSection(sectionRef, () => {
    animateReveal('.featured-visual', '.featured-visual', { x: -40 })
    animateReveal('.featured-copy', '.featured-copy', { x: 40 })
    gsap.fromTo(
      '.featured-photo',
      { yPercent: -6 },
      {
        yPercent: 6,
        ease: 'none',
        scrollTrigger: {
          trigger: '.featured-visual',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.6,
        },
      }
    )
  })

  return <section ref={sectionRef} className="featured-section" id="featured"><div className="featured-inner">
    <div className="featured-visual"><div className="featured-stage"><div className="featured-glow" /><div className="featured-photo"><Image src="/images/collection-ring.png" alt="The Sol ring, a gold band set with an oval brilliant diamond" fill sizes="(max-width: 800px) 90vw, 48vw" /></div><div className="pedestal"><span /></div></div><span className="featured-caption">THE SOL COLLECTION · PIECE NO. 04</span></div>
    <div className="featured-copy"><p className="eyebrow"><span className="eyebrow-line" /> THE PIECE TO KEEP</p><h2>Meet the<br /><em>Sol ring.</em></h2><p className="featured-price">$1,280 <span>· 18k recycled gold</span></p><div className="rating"><span className="stars">★★★★★</span><span>4.9 <span className="rating-muted">(38 notes)</span></span></div><p className="product-description">A modern heirloom, made for the moment you say yes to yourself. Hand-set with a brilliant-cut, responsibly sourced diamond.</p><div className="detail-chips"><span>18k gold</span><span>0.5 ct diamond</span><span>Hand-finished</span></div><a className="button button-dark" href="#newsletter">Add to your collection <ArrowRight size={16} /></a><p className="shipping-note"><Check size={14} /> Complimentary insured shipping & lifetime care</p></div>
  </div></section>
}

export function Craftsmanship() {
  const sectionRef = useRef<HTMLElement>(null)
  const steps = ['Design', 'Cast', 'Set', 'Polish']

  useScrollSection(sectionRef, () => {
    animateReveal('.story-visual, .story-copy', '.story-inner', { y: 40 }, 0.12)
  })

  return <section ref={sectionRef} className="section story-section" id="story"><div className="story-inner">
    <div className="story-visual"><div className="story-photo story-photo-main"><Image src="/images/atelier-hero.png" alt="Close view of a pendant being finished in the Aurelia atelier" fill sizes="(max-width: 800px) 90vw, 40vw" /></div><div className="story-photo story-photo-detail"><Image src="/images/collection-earrings.png" alt="Carefully set gemstones in a finished pair of earrings" fill sizes="30vw" /></div><div className="story-stamp">AURELIA<br /><span>EST. 1986</span></div></div>
    <div className="story-copy"><p className="eyebrow"><span className="eyebrow-line" /> A SMALLER, MORE PERSONAL KIND OF LUXURY</p><h2>Made slowly.<br /><em>Worn forever.</em></h2><p className="story-description">Some things are worth taking your time over. In our London atelier, every Aurelia piece passes through four thoughtful hands before it finds its way to you.</p><div className="craft-steps">{steps.map((step, index) => <div className="craft-step" key={step}><span className="step-dot">{index + 1}</span><span>{step}</span>{index < steps.length - 1 && <span className="step-connector" />}</div>)}</div><a className="text-link" href="#newsletter">A little more about us <ArrowRight size={15} /></a>
      <div className="story-stats"><div><strong>38<span>+</span></strong><small>years at the bench</small></div><div><strong>12k<span>+</span></strong><small>pieces given a story</small></div><div><strong>100<span>%</span></strong><small>conflict-free stones</small></div></div>
    </div>
  </div></section>
}

const quotes = [
  { quote: 'The kind of piece you put on in the morning and somehow feel more like yourself all day.', name: 'Amelia R.', detail: 'The Sol ring owner' },
  { quote: 'It arrived like a gift to myself. Every detail felt considered, from the box to the beautiful weight of the chain.', name: 'Sofia M.', detail: 'The Lumière pendant owner' },
  { quote: 'I wanted something quietly special. I have not taken them off since the day they arrived.', name: 'Clara W.', detail: 'The Petal earrings owner' },
]

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()

  useScrollSection(sectionRef, () => {
    animateReveal('.testimonial-content', '.testimonial-content')
  })

  useEffect(() => {
    if (reduce) return
    const timer = window.setInterval(() => setActive((current) => (current + 1) % quotes.length), 6000)
    return () => window.clearInterval(timer)
  }, [reduce])
  return <section ref={sectionRef} className="testimonial-section"><div className="testimonial-content"><p className="eyebrow"><span className="eyebrow-line" /> KIND WORDS, KEPT CLOSE</p><h2>A note from <em>you.</em></h2><div className="quote-card"><div className="quote-stars" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={13} fill="currentColor" />)}</div><blockquote>“{quotes[active].quote}”</blockquote><div className="quote-author"><span className="author-monogram">{quotes[active].name.slice(0, 1)}</span><div><strong>{quotes[active].name}</strong><small>{quotes[active].detail}</small></div></div><div className="quote-dots" role="group" aria-label="Choose a testimonial">{quotes.map((quote, i) => <button key={quote.name} className={i === active ? 'active' : ''} onClick={() => setActive(i)} aria-label={`Show testimonial ${i + 1}`} aria-pressed={active === i} />)}</div></div></div><div className="testimonial-side-note">AURELIA<br /><span>WORN YOUR WAY</span></div></section>
}

export function Newsletter() {
  const sectionRef = useRef<HTMLElement>(null)
  const [submitted, setSubmitted] = useState(false)

  useScrollSection(sectionRef, () => {
    animateReveal('.newsletter-panel', '.newsletter-panel')
  })

  return <section ref={sectionRef} className="newsletter-section" id="newsletter"><div className="newsletter-panel"><Gem className="newsletter-spark" size={19} aria-hidden="true" /><p className="eyebrow">A LITTLE NOTE FROM US</p><h2>Good things, <em>occasionally.</em></h2><p>New pieces, atelier stories, and a thoughtful note or two. Never noise.</p><form className="newsletter-form" onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }}><label className="sr-only" htmlFor="newsletter-email">Email address</label><input id="newsletter-email" type="email" placeholder="Your email address" required /><button className="button button-primary" type="submit">{submitted ? 'You’re on the list' : 'Join the list'} {submitted ? <Check size={15} /> : <ArrowRight size={15} />}</button></form><small>By signing up, you agree to our privacy note. Unsubscribe whenever.</small></div></section>
}

export function SiteFooter() {
  return <footer className="site-footer"><div className="footer-main"><div className="footer-brand"><a href="#top" className="footer-wordmark">AURELIA<Gem size={13} aria-hidden="true" /></a><p>Objects of affection,<br />made to last a lifetime.</p><a className="social-link" href="#top" aria-label="Instagram"><Gem size={18} /></a></div><div className="footer-column"><h3>Discover</h3><a href="#collections">All jewellery</a><a href="#collections">Rings</a><a href="#collections">Necklaces</a><a href="#collections">Earrings</a></div><div className="footer-column"><h3>Our world</h3><a href="#story">Our story</a><a href="#story">The atelier</a><a href="#story">Our materials</a><a href="#newsletter">Journal</a></div><div className="footer-column"><h3>Here to help</h3><a href="#newsletter">Contact us</a><a href="#newsletter">Care guide</a><a href="#newsletter">Shipping & returns</a><a href="#newsletter">FAQs</a></div><div className="footer-note"><span>✳</span><p>Made with care.<br />Worn with feeling.</p></div></div><div className="footer-bottom"><span>© AURELIA 2026</span><span>18K RECYCLED GOLD · NATURAL STONES · MADE IN LONDON</span><div><a href="#top">Privacy</a><a href="#top">Terms</a></div></div><div className="footer-watermark" aria-hidden="true">Aurelia</div></footer>
}
