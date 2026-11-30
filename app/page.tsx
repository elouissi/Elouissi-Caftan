'use client'

import Image from 'next/image'
import dynamic from 'next/dynamic'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, ChevronLeft, ChevronRight, Globe2, Heart, Menu, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { brand } from '@/data/config'
import { images } from '@/data/images'
import { products, type Locale, type Product } from '@/data/products'
import { copy } from '@/data/translations'

const LanternScene = dynamic(() => import('@/components/lantern-scene'), { ssr: false, loading: () => <div className="lantern-fallback" aria-hidden="true"><span className="lantern-ornament" /></div> })
const blur = 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs='

function Photo({ src, alt, className = '', priority = false }: { src: string; alt: string; className?: string; priority?: boolean }) {
  return <Image src={src} alt={alt} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" placeholder="blur" blurDataURL={blur} priority={priority} className={`photo ${className}`} />
}

function ProductCard({ product, locale, onOpen, index }: { product: Product; locale: Locale; onOpen: (product: Product) => void; index: number }) {
  const t = copy[locale]
  const [saved, setSaved] = useState(false)
  return <motion.article className="product-card" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-35px' }} transition={{ duration: 0.55, delay: (index % 4) * 0.06 }}>
    <button className="product-image" onClick={() => onOpen(product)} aria-label={`${t.quickView}: ${product.name[locale]}`}>
      <Photo src={product.image} alt={product.alt[locale]} />
      <span className="product-index">0{index + 1}</span>
      <span className="quick-view">{t.quickView} <ArrowUpRight size={14} /></span>
    </button>
    <button className={`save-product ${saved ? 'is-saved' : ''}`} aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'} onClick={() => setSaved(!saved)}><Heart size={17} fill={saved ? 'currentColor' : 'none'} /></button>
    <div className="product-meta"><div><span className="product-category">{product.category}</span><h3>{product.name[locale]}</h3></div><span className="price">${product.price}</span></div>
    <button className="text-link product-link" onClick={() => onOpen(product)}>{t.addToBag} <ArrowRight size={14} /></button>
  </motion.article>
}

function ProductDialog({ product, locale, onClose }: { product: Product | null; locale: Locale; onClose: () => void }) {
  const t = copy[locale]
  const [image, setImage] = useState(0)
  const [size, setSize] = useState('')
  return <AnimatePresence>{product && <motion.div className="modal-backdrop" role="presentation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
    <motion.section className="product-dialog" role="dialog" aria-modal="true" aria-label={product.name[locale]} initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16 }}>
      <button className="dialog-close icon-button" aria-label={t.close} onClick={onClose}><X size={20} /></button>
      <div className="dialog-photo"><Photo src={image === 0 ? product.image : product.detailImage} alt={product.alt[locale]} /><div className="gallery-controls"><button aria-label="Previous image" onClick={() => setImage(image === 0 ? 1 : 0)}><ChevronLeft /></button><span>0{image + 1} / 02</span><button aria-label="Next image" onClick={() => setImage(image === 0 ? 1 : 0)}><ChevronRight /></button></div></div>
      <div className="dialog-copy"><span className="eyebrow">{product.category} · {t.crafted}</span><h2>{product.name[locale]}</h2><div className="dialog-price">${product.price}</div><p>{product.description[locale]}</p><div className="detail-list"><div><span>{t.embroidery}</span><strong>{product.embroidery[locale]}</strong></div><div><span>{t.fabric}</span><strong>{product.fabric[locale]}</strong></div></div><div className="size-select"><label>{t.size}</label><div className="size-options">{product.sizes.map((item) => <button key={item} className={size === item ? 'selected' : ''} onClick={() => setSize(item)}>{item === 'Made to measure' ? (locale === 'en' ? 'Custom' : 'Sur mesure') : item}</button>)}</div></div><a className={`button button-green full-button ${!size ? 'disabled-button' : ''}`} href={product.etsyUrl} target="_blank" rel="noreferrer" onClick={(e) => !size && e.preventDefault()}>{t.buyEtsy} <ArrowUpRight size={16} /></a><p className="dialog-note">{t.sizes} · {t.shippingInfo} & {t.returns}</p></div>
    </motion.section>
  </motion.div>}</AnimatePresence>
}

export default function Home() {
  const [locale, setLocale] = useState<Locale>('en')
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState('All')
  const [activeColor, setActiveColor] = useState('All')
  const [activeSize, setActiveSize] = useState('All')
  const [maximumPrice, setMaximumPrice] = useState(1000)
  const [sort, setSort] = useState('featured')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [email, setEmail] = useState('')
  const [joined, setJoined] = useState(false)
  const [sent, setSent] = useState(false)
  const prefersReduced = useReducedMotion()
  const t = copy[locale]
  const categories = ['All', 'Wedding', 'Festive', 'Heritage', 'Everyday']
  const colorOptions = locale === 'en'
    ? [['All', t.allColors], ['Emerald', 'Emerald'], ['Ruby', 'Ruby'], ['Blue', 'Blue'], ['Ivory', 'Ivory'], ['Gold', 'Gold'], ['Rose', 'Rose'], ['Terracotta', 'Terracotta']]
    : [['All', t.allColors], ['Emerald', 'Émeraude'], ['Ruby', 'Rubis'], ['Blue', 'Bleu'], ['Ivory', 'Ivoire'], ['Gold', 'Or'], ['Rose', 'Rose'], ['Terracotta', 'Terracotta']]
  const filtered = useMemo(() => {
    const list = products.filter((product) =>
      (activeFilter === 'All' || product.category === activeFilter) &&
      (activeColor === 'All' || product.color === activeColor) &&
      (activeSize === 'All' || product.sizes.includes(activeSize)) &&
      product.price <= maximumPrice,
    )
    if (sort === 'low') list.sort((a, b) => a.price - b.price)
    if (sort === 'high') list.sort((a, b) => b.price - a.price)
    return list
  }, [activeFilter, activeColor, activeSize, maximumPrice, sort])
  const smooth = prefersReduced ? {} : { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-50px' }, transition: { duration: 0.65 } }
  const submitNewsletter = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); if (email.trim()) setJoined(true) }
  const submitContact = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setSent(true) }

  return <main>
    <div className="announcement"><span>{t.announcement}</span><span className="announcement-right">MOROCCO · EST. 2024</span></div>
    <header className="site-header"><a href="#home" className="brand-lockup" aria-label={brand.name}><span className="brand-mark">✳</span><span><strong>{brand.name}</strong><small>MAISON DE CAFTANS</small></span></a><nav className="desktop-nav" aria-label="Main navigation"><a href="#shop">{t.navShop}</a><a href="#story">{t.navStory}</a><a href="#craft">{t.navCraft}</a><a href="#contact">{t.navContact}</a></nav><div className="header-actions"><button className="locale-switch" onClick={() => setLocale(locale === 'en' ? 'fr' : 'en')} aria-label="Switch language"><Globe2 size={15} />{locale.toUpperCase()}<ChevronDown size={12} /></button><a className="bag-button" href="#shop">{locale === 'en' ? 'Explore' : 'Découvrir'} <ArrowUpRight size={15} /></a><button className="mobile-menu-button icon-button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button></div>
    </header>
    <AnimatePresence>{menuOpen && <motion.nav className="mobile-nav" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}><a href="#shop" onClick={() => setMenuOpen(false)}>{t.navShop}</a><a href="#story" onClick={() => setMenuOpen(false)}>{t.navStory}</a><a href="#craft" onClick={() => setMenuOpen(false)}>{t.navCraft}</a><a href="#contact" onClick={() => setMenuOpen(false)}>{t.navContact}</a></motion.nav>}</AnimatePresence>

    <section className="hero" id="home"><div className="hero-image">
      <Photo src={images.hero} alt="Editorial portrait in a flowing, richly colored caftan" priority /></div>
      <div className="hero-overlay" />
      <div className="hero-content"><motion.div {...smooth}>
        <div className="eyebrow hero-eyebrow">
          <span />{t.eyebrow}</div>
        <h1>{t.heroTitle.split('\n').map((line, i) => <span key={i}>{line}{i === 0 && <br />}</span>)}</h1>
        <p>{t.heroText}</p>
        <div className="hero-buttons">
          <a className="button button-gold" href="#shop">{t.discover} <ArrowRight size={16} /></a>
          <a className="hero-secondary" href="#story">{t.heritage} <ArrowUpRight size={15} /></a>
        </div></motion.div></div>
      <div className="hero-caption"><span>01 — 04</span><span>FÈS · MARRAKECH · RABAT</span></div><a href="#collections" className="scroll-cue"><span>{t.scroll}</span><ArrowDown size={14} /></a><div className="hero-edge">CAFTAN ELOUISS · MAISON DE CAFTANS · MOROCCO</div></section>

    <section className="intro-strip"><span className="ornament">✳</span><p>{locale === 'en' ? 'A considered collection of Moroccan caftans — where the hand of the maker is always present.' : 'Une collection choisie de caftans marocains — où la main de l’artisan est toujours présente.'}</p><span className="ornament">✳</span></section>

    <section className="collections section-pad" id="collections"><motion.div className="section-heading" {...smooth}><div><span className="eyebrow">{t.collectionEyebrow}</span><h2>{t.collectionsTitle}</h2></div><span className="section-count">01 / 04</span></motion.div><div className="collection-grid">{['wedding', 'festive', 'heritageCollection', 'everyday'].map((key, i) => <motion.a href="#shop" className={`collection-card collection-${i}`} key={key} {...smooth}><div className="collection-photo"><Photo src={images.collections[i]} alt={`${t[key]} caftan collection`} /></div><div className="collection-shade"/><span className="collection-number">0{i + 1}</span><div className="collection-title"><span>{locale === 'en' ? ['CEREMONY','OCCASION','ARCHIVE','ATELIER'][i] : ['CÉRÉMONIE','OCCASION','ARCHIVES','ATELIER'][i]}</span><h3>{t[key]}</h3></div><span className="collection-arrow"><ArrowUpRight size={18}/></span></motion.a>)}</div></section>

    <section className="shop-section section-pad" id="shop"><motion.div className="section-heading shop-heading" {...smooth}><div><span className="eyebrow">{t.bestEyebrow}</span><h2>{t.bestTitle}</h2><p>{t.shopLead}</p></div><span className="section-count">12 / {locale === 'en' ? 'PIECES' : 'PIÈCES'}</span></motion.div><div className="shop-controls"><div className="filter-row" role="group" aria-label={t.filterCategory}>{categories.map((category) => <button key={category} className={activeFilter === category ? 'filter-chip active' : 'filter-chip'} onClick={() => setActiveFilter(category)}>{category === 'All' ? t.filterAll : category === 'Heritage' ? (locale === 'en' ? 'Heritage' : 'Héritage') : category === 'Everyday' ? (locale === 'en' ? 'Everyday' : 'Quotidien') : category === 'Wedding' ? (locale === 'en' ? 'Wedding' : 'Cérémonie') : (locale === 'en' ? 'Festive' : 'Festif')}</button>)}</div><label className="sort-select">{t.sort}<select value={sort} onChange={(e) => setSort(e.target.value)}><option value="featured">{t.sortFeatured}</option><option value="low">{t.sortLow}</option><option value="high">{t.sortHigh}</option></select><ChevronDown size={14}/></label></div><div className="advanced-filters"><label className="refine-select"><span>{t.color}</span><select value={activeColor} onChange={(e) => setActiveColor(e.target.value)}>{colorOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select><ChevronDown size={13}/></label><label className="refine-select"><span>{t.size}</span><select value={activeSize} onChange={(e) => setActiveSize(e.target.value)}><option value="All">{t.allSizes}</option><option value="S">S</option><option value="M">M</option><option value="L">L</option><option value="Made to measure">{locale === 'en' ? 'Made to measure' : 'Sur mesure'}</option></select><ChevronDown size={13}/></label><label className="price-range"><span>{t.priceRange} <strong>{maximumPrice >= 1000 ? t.anyPrice : `$${maximumPrice}`}</strong></span><input aria-label={t.priceRange} type="range" min="500" max="1000" step="10" value={maximumPrice} onChange={(e) => setMaximumPrice(Number(e.target.value))}/><small>$500 — $1,000</small></label></div><p className="result-count">{filtered.length} {t.showing}</p><motion.div layout className="product-grid">{filtered.length ? filtered.map((product, i) => <ProductCard key={product.id} product={product} locale={locale} onOpen={setSelectedProduct} index={i}/>) : <p>{t.noResults}</p>}</motion.div><a href="#contact" className="button button-outline shop-all">{t.viewAll} <ArrowRight size={16}/></a></section>

    <section className="craft-section" id="craft"><div className="craft-image"><Photo src={images.atelier} alt="A maker at work in a Moroccan atelier" /></div><div className="craft-copy"><motion.div {...smooth}><span className="eyebrow">{t.craftEyebrow}</span><h2>{t.craftTitle.split('\n').map((line, i) => <span key={line}>{line}{i === 0 && <br/>}</span>)}</h2><p className="craft-lead">{t.craftText}</p><div className="craft-detail"><span className="craft-glyph">❋</span><div><h3>{t.embroidery}</h3><p>{t.embroideryText}</p></div></div><div className="craft-detail"><span className="craft-glyph">✳</span><div><h3>{t.handwork}</h3><p>{t.handworkText}</p></div></div><a href="#story" className="text-link craft-link">{t.meetArtisans} <ArrowRight size={15}/></a></motion.div></div><span className="craft-vertical">THE MAKING OF A HEIRLOOM · FÈS, MOROCCO</span></section>

    <section className="values-section"><motion.div className="values-heading" {...smooth}><span className="eyebrow">{t.valuesEyebrow}</span><h2>{t.valuesTitle}</h2></motion.div><div className="values-grid">{[{ icon: '⌖', title: t.authentic, desc: t.authenticText },{ icon: '✳', title: t.handmade, desc: t.handmadeText },{ icon: '◇', title: t.limited, desc: t.limitedText },{ icon: '↗', title: t.shipping, desc: t.shippingText }].map((item, i) => <motion.div key={item.title} className="value-card" {...smooth}><span className="value-icon">{item.icon}</span><span className="value-number">0{i + 1}</span><h3>{item.title}</h3><p>{item.desc}</p></motion.div>)}</div></section>

    <section className="story-section" id="story"><div className="story-image"><Photo src={images.architecture} alt="Warm ochre Moroccan architecture and carved archway"/><div className="story-image-label">FÈS EL BALI · 34°03’N 4°59’W</div></div><motion.div className="story-copy" {...smooth}><span className="eyebrow">THE HOUSE OF ELOUISS</span><h2>{t.aboutTitle}</h2><p>{t.aboutText}</p><a href="#timeline" className="text-link">{t.heritage} <ArrowRight size={15}/></a><div className="stats-row"><div><strong>40<span>+</span></strong><small>{t.years}</small></div><div><strong>12</strong><small>{t.makers}</small></div><div><strong>01</strong><small>{t.pieces}</small></div></div></motion.div></section>

    <section className="timeline-section" id="timeline"><motion.div className="section-heading" {...smooth}><div><span className="eyebrow">{t.aboutTitle}</span><h2>{t.timelineTitle}</h2></div><span className="timeline-star">✳</span></motion.div><div className="timeline-grid">{[1, 2, 3].map((n) => <motion.article key={n} className="timeline-item" {...smooth}><span className="timeline-year">{['XII — XIV','XV — XVIII','TODAY'][n - 1]}</span><span className="timeline-marker"/><h3>{t[`timeline${n}`]}</h3><p>{t[`timeline${n}Text`]}</p></motion.article>)}</div></section>

    <section className="testimonial-section"><div className="testimonial-pattern"/><motion.div className="testimonial-inner" {...smooth}><span className="quote-mark">“</span><span className="eyebrow">{t.testimonialsEyebrow}</span><h2>{t.testimonialsTitle}</h2><blockquote>{t.quote}</blockquote><span className="testimonial-by">{t.quoteBy}</span><div className="testimonial-dots"><i/><i/><i/></div></motion.div></section>

    <section className="gallery-section section-pad">
      <motion.div className="section-heading" {...smooth}>
        <div>
          <span className="eyebrow">{t.galleryEyebrow}</span>
          <h2>{t.galleryTitle}</h2>
        </div><a className="text-link" href={brand.social.instagram} target="_blank" rel="noreferrer">INSTAGRAM <ArrowUpRight size={15}/></a></motion.div><div className="gallery-grid">{images.gallery.map((src, i) => <motion.a href={brand.social.instagram} target="_blank" rel="noreferrer" className={`gallery-item gallery-item-${i}`} key={src} {...smooth}><Photo src={src} alt={`Moroccan caftan atelier look ${i + 1}`} /><span className="gallery-overlay"><ArrowUpRight size={19}/></span></motion.a>)}</div></section>

    <section className="newsletter-section"><div className="newsletter-decoration">✳</div><motion.div className="newsletter-inner" {...smooth}><span className="eyebrow">CAFTAN ELOUISS · MOROCCO</span><h2>{t.newsletterTitle}</h2><p>{t.newsletterText}</p><AnimatePresence mode="wait">{joined ? <motion.div className="newsletter-success" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}><Check size={17}/>{t.subscribed}</motion.div> : <form className="newsletter-form" onSubmit={submitNewsletter}><label className="sr-only" htmlFor="newsletter-email">{t.emailPlaceholder}</label><input id="newsletter-email" type="email" required placeholder={t.emailPlaceholder} value={email} onChange={(e) => setEmail(e.target.value)}/><button type="submit" aria-label={t.subscribe}><ArrowRight size={17}/></button></form>}</AnimatePresence><span className="newsletter-note">{locale === 'en' ? 'A quiet note, only when there is something worth sharing.' : 'Une lettre discrète, seulement quand nous avons une histoire à partager.'}</span></motion.div></section>

    <section className="contact-section" id="contact">
      <motion.div className="contact-intro" {...smooth}>
        <span className="eyebrow">THE ATELIER IS ALWAYS OPEN</span>
        <h2>{t.contactTitle}</h2>
        <p>{t.contactText}</p>
        <a className="contact-social" href={brand.social.whatsapp} target="_blank" rel="noreferrer">{t.whatsapp} <ArrowUpRight size={15}/></a>
      </motion.div>
      <form className="contact-form" onSubmit={submitContact}><label>{t.nameLabel}<input required name="name" autoComplete="name"/></label><label>{t.emailLabel}<input required type="email" name="email" autoComplete="email"/></label><label>{t.messageLabel}<textarea required name="message" rows={3}/></label><button type="submit" className="button button-green">{sent ? <>{t.sent} <Check size={15}/></> : <>{t.send} <ArrowRight size={15}/></>}</button></form></section>

    <footer className="site-footer">
      <div className="footer-pattern"/>
      <div className="footer-main">
        <div className="footer-brand">
          <a href="#home" className="brand-lockup">
            <span className="brand-mark">✳</span>
            <span><strong>{brand.name}</strong>
              <small>MAISON DE CAFTANS</small>
            </span>
          </a>
          <p>{t.footerText}</p>
        </div>
        <div className="footer-links">
          <span>{t.footerShop}</span>
          <a href="#shop">{t.navShop}</a>
          <a href="#collections">{t.collectionsTitle}</a>
          <a href="#craft">{t.navCraft}</a>
        </div><div className="footer-links">
        <span>{t.footerHouse}</span>
        <a href="#story">{t.navStory}</a>
        <a href="#timeline">{t.timelineTitle}</a>
        <a href="#contact">{t.navContact}</a>
      </div>
        <div className="footer-links">
          <span> {t.footerFollow}</span>
          <a href={brand.social.instagram} target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={12}/></a>
          <a href={brand.social.whatsapp} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={12}/></a>
          <a href={brand.social.etsy} target="_blank" rel="noreferrer">Shop Etsy <ArrowUpRight size={12}/></a>
    </div>
    </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} {brand.name}</span><span>{t.copyright}</span><a href="#home">BACK TO TOP ↑</a></div></footer>
    <ProductDialog product={selectedProduct} locale={locale} onClose={() => setSelectedProduct(null)}/>
  </main>
}
