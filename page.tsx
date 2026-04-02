'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { Star, QrCode, Gift, TrendingUp, Smartphone, Printer, ChevronRight, Check } from 'lucide-react'

const STEPS = [
  {
    number: '01',
    title: 'Créez votre profil',
    desc: 'Logo, photos, lien Google Avis, lots à gagner. Tout configuré en 5 minutes.',
    icon: <QrCode size={22} />,
    color: '#d4a017',
  },
  {
    number: '02',
    title: 'Imprimez votre fiche',
    desc: 'Générez votre fiche A5 avec QR code personnalisé, prête à poser sur vos tables.',
    icon: <Printer size={22} />,
    color: '#c0392b',
  },
  {
    number: '03',
    title: 'Le client scanne & donne son avis',
    desc: 'Il scanne, ouvre Google Avis, laisse son étoile et revient sur la page.',
    icon: <Smartphone size={22} />,
    color: '#2ecc71',
  },
  {
    number: '04',
    title: 'Il tourne la roulette et gagne !',
    desc: 'Café, dessert, réduction… Il repart heureux. Vous récoltez des avis authentiques.',
    icon: <Gift size={22} />,
    color: '#3498db',
  },
]

const FEATURES = [
  { icon: <Star size={20} />, title: '+Avis Google vérifiés', desc: 'Chaque client est motivé à rédiger un vrai avis pour tenter sa chance.', color: '#d4a017' },
  { icon: <Gift size={20} />, title: 'Roulette gamifiée', desc: 'Une expérience unique et mémorable qui donne envie de revenir.', color: '#c0392b' },
  { icon: <TrendingUp size={20} />, title: 'Visibilité boostée', desc: 'Plus d\'avis = meilleur référencement Google = plus de nouveaux clients.', color: '#2ecc71' },
  { icon: <QrCode size={20} />, title: 'QR code imprimable', desc: '3 templates (sombre, clair, couleur) prêts à imprimer en A5.', color: '#3498db' },
  { icon: <Smartphone size={20} />, title: '100 % mobile', desc: 'Page client optimisée pour les smartphones. Aucune app à installer.', color: '#9b59b6' },
  { icon: <Check size={20} />, title: 'Tout personnalisable', desc: 'Couleurs, textes, lots, photos : votre identité à 100 %.', color: '#e67e22' },
]

const CATEGORIES = [
  { label: 'Pizzeria', icon: '🍕' },
  { label: 'Café / Bar', icon: '☕' },
  { label: 'Restaurant', icon: '🍽️' },
  { label: 'Salon', icon: '✂️' },
  { label: 'Boulangerie', icon: '🥐' },
  { label: 'Brasserie', icon: '🍺' },
  { label: 'Institut beauté', icon: '💅' },
  { label: 'Fast-food', icon: '🍔' },
]

const PRIZES_DEMO = [
  { label: 'Café offert', color: '#c0392b', emoji: '☕', deg: 0 },
  { label: 'Dessert', color: '#d4a017', emoji: '🍰', deg: 45 },
  { label: '-10%', color: '#2ecc71', emoji: '💸', deg: 90 },
  { label: 'Boisson', color: '#3498db', emoji: '🥤', deg: 135 },
  { label: 'Entrée', color: '#9b59b6', emoji: '🥗', deg: 180 },
  { label: 'Surprise', color: '#e67e22', emoji: '🎁', deg: 225 },
  { label: 'Tentez !', color: '#1abc9c', emoji: '🎲', deg: 270 },
  { label: 'Pizza', color: '#e74c3c', emoji: '🍕', deg: 315 },
]

function RouletteDemo() {
  const [rotation, setRotation] = useState(0)
  const [spinning, setSpinning] = useState(false)

  const spin = () => {
    if (spinning) return
    setSpinning(true)
    const extra = 1440 + Math.random() * 720
    setRotation(r => r + extra)
    setTimeout(() => setSpinning(false), 3500)
  }

  const arc = 360 / PRIZES_DEMO.length

  return (
    <div className="flex flex-col items-center gap-5">
      {/* Pointer */}
      <div style={{ color: '#d4a017', fontSize: '28px', lineHeight: 1, filter: 'drop-shadow(0 0 8px rgba(212,160,23,0.8))' }}>▼</div>

      <div
        className="relative rounded-full cursor-pointer select-none"
        style={{
          width: 260,
          height: 260,
          transition: spinning ? 'transform 3.4s cubic-bezier(0.17,0.67,0.12,0.99)' : 'none',
          transform: `rotate(${rotation}deg)`,
          boxShadow: '0 0 40px rgba(212,160,23,0.4), 0 0 80px rgba(212,160,23,0.15)',
        }}
        onClick={spin}
      >
        {/* Wheel SVG */}
        <svg width={260} height={260} viewBox="0 0 260 260" style={{ position: 'absolute', inset: 0 }}>
          {PRIZES_DEMO.map((p, i) => {
            const startAngle = (i * arc - 90) * (Math.PI / 180)
            const endAngle = ((i + 1) * arc - 90) * (Math.PI / 180)
            const r = 126
            const cx = 130
            const cy = 130
            const x1 = cx + r * Math.cos(startAngle)
            const y1 = cy + r * Math.sin(startAngle)
            const x2 = cx + r * Math.cos(endAngle)
            const y2 = cy + r * Math.sin(endAngle)
            const midAngle = ((i + 0.5) * arc - 90) * (Math.PI / 180)
            const tx = cx + (r * 0.65) * Math.cos(midAngle)
            const ty = cy + (r * 0.65) * Math.sin(midAngle)
            const textAngle = (i + 0.5) * arc - 90

            return (
              <g key={i}>
                <path
                  d={`M${cx},${cy} L${x1},${y1} A${r},${r} 0 0,1 ${x2},${y2} Z`}
                  fill={p.color}
                  stroke="rgba(0,0,0,0.25)"
                  strokeWidth="1.5"
                />
                <text
                  x={tx}
                  y={ty}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  transform={`rotate(${textAngle}, ${tx}, ${ty})`}
                  fontSize="14"
                  fill="white"
                >
                  {p.emoji}
                </text>
              </g>
            )
          })}
          {/* Gold outer ring */}
          <circle cx="130" cy="130" r="127" fill="none" stroke="#d4a017" strokeWidth="5" />
          {/* Center hub */}
          <circle cx="130" cy="130" r="22" fill="url(#hubGrad)" stroke="#0a0a0f" strokeWidth="2" />
          <defs>
            <radialGradient id="hubGrad" cx="40%" cy="35%">
              <stop offset="0%" stopColor="#f0c040" />
              <stop offset="100%" stopColor="#a07810" />
            </radialGradient>
          </defs>
          <text x="130" y="130" textAnchor="middle" dominantBaseline="middle" fontSize="9" fontWeight="bold" fill="#0a0a0f" fontFamily="sans-serif">SPIN</text>
        </svg>
      </div>

      <button
        onClick={spin}
        disabled={spinning}
        className="px-8 py-3 rounded-full font-bold text-sm transition-all disabled:opacity-60"
        style={{
          background: 'linear-gradient(135deg, #d4a017, #f0c040)',
          color: '#0a0a0f',
          boxShadow: '0 0 20px rgba(212,160,23,0.4)',
        }}
      >
        {spinning ? 'En cours...' : '🎰 Essayer la démo'}
      </button>
    </div>
  )
}

export default function LandingPage() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-[#f5f0e8] overflow-x-hidden">

      {/* ── NAV ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-[#0a0a0f]/80 backdrop-blur-md border-b border-[#2a2a3e]">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center text-[#0a0a0f] font-black text-lg" style={{ background: 'linear-gradient(135deg,#d4a017,#f0c040)' }}>
            S
          </div>
          <span className="font-serif font-bold text-xl tracking-tight shimmer-text">SpinAvis</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm text-[#8a8a9a]">
          <a href="#comment" className="hover:text-[#d4a017] transition-colors">Comment ça marche</a>
          <a href="#fonctionnalites" className="hover:text-[#d4a017] transition-colors">Fonctionnalités</a>
          <a href="#commercants" className="hover:text-[#d4a017] transition-colors">Pour qui ?</a>
        </div>

        <Link
          href="/dashboard"
          className="px-5 py-2.5 rounded-full text-sm font-bold transition-all hover:scale-105"
          style={{ background: 'linear-gradient(135deg,#d4a017,#f0c040)', color: '#0a0a0f' }}
        >
          Commencer — Gratuit
        </Link>
      </nav>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center pt-20 pb-16 px-6 overflow-hidden">
        {/* BG orbs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/3 w-[500px] h-[500px] rounded-full opacity-[0.07]" style={{ background: 'radial-gradient(circle, #d4a017, transparent 70%)', transform: 'translate(-50%,-50%)' }} />
          <div className="absolute top-2/3 right-1/4 w-[350px] h-[350px] rounded-full opacity-[0.05]" style={{ background: 'radial-gradient(circle, #c0392b, transparent 70%)' }} />
        </div>

        <div className="relative max-w-6xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 text-xs font-bold border border-[#d4a017]/30 bg-[#d4a017]/10 text-[#d4a017] uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[#d4a017] animate-pulse inline-block" />
              Boostez vos avis Google
            </div>

            <h1 className="font-serif text-5xl md:text-6xl font-bold leading-[1.1] mb-6 text-balance">
              Chaque client qui part<br />
              <span className="shimmer-text">laisse un avis.</span><br />
              Et gagne un cadeau.
            </h1>

            <p className="text-lg text-[#8a8a9a] leading-relaxed mb-10 max-w-lg">
              SpinAvis transforme vos clients satisfaits en ambassadeurs Google grâce à une{' '}
              <strong className="text-[#f5f0e8]">roulette de récompenses</strong> gamifiée.
              QR code imprimable, parcours fluide, résultats immédiats.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-base transition-all hover:scale-105"
                style={{ background: 'linear-gradient(135deg,#d4a017,#f0c040)', color: '#0a0a0f', boxShadow: '0 0 30px rgba(212,160,23,0.35)' }}
              >
                Créer mon espace gratuit <ChevronRight size={18} />
              </Link>
              <a
                href="#comment"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-base border border-[#2a2a3e] hover:border-[#d4a017]/40 transition-all hover:bg-[#1e1e2e]"
              >
                Voir la démo
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-6 text-sm text-[#8a8a9a]">
              <span className="flex items-center gap-2"><Check size={14} className="text-[#2ecc71]" /> Gratuit pour commencer</span>
              <span className="flex items-center gap-2"><Check size={14} className="text-[#2ecc71]" /> Aucune app requise</span>
              <span className="flex items-center gap-2"><Check size={14} className="text-[#2ecc71]" /> QR code en 5 min</span>
            </div>
          </div>

          {/* Right — Roulette demo */}
          <div className="flex justify-center">
            {mounted && (
              <div className="card-glass rounded-3xl p-8 border border-[#d4a017]/20" style={{ boxShadow: '0 30px 80px rgba(0,0,0,0.5), 0 0 40px rgba(212,160,23,0.1)' }}>
                <p className="text-center text-sm font-semibold text-[#8a8a9a] mb-6 uppercase tracking-widest">
                  Démo interactive
                </p>
                <RouletteDemo />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── SOCIAL PROOF BAR ── */}
      <div className="border-y border-[#2a2a3e] bg-[#0d0d16] py-5 px-6">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-center gap-8 text-sm text-[#8a8a9a]">
          <span className="flex items-center gap-2 font-semibold text-[#f5f0e8]">
            <span className="text-2xl font-black text-[#d4a017]">+500</span> commerces actifs
          </span>
          <span className="w-px h-5 bg-[#2a2a3e] hidden sm:block" />
          <span className="flex items-center gap-2">
            <span className="text-2xl font-black text-[#d4a017]">+12k</span> avis générés
          </span>
          <span className="w-px h-5 bg-[#2a2a3e] hidden sm:block" />
          <div className="flex gap-1">
            {[0,1,2,3,4].map(i => <Star key={i} size={16} fill="#d4a017" style={{ color: '#d4a017' }} />)}
          </div>
          <span>Note moyenne des clients</span>
        </div>
      </div>

      {/* ── HOW IT WORKS ── */}
      <section id="comment" className="py-24 px-6 bg-[#0d0d16]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[#d4a017] text-xs font-bold uppercase tracking-[0.2em] mb-4">Processus en 4 étapes</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-balance">Comment ça marche ?</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {STEPS.map((step, idx) => (
              <div key={step.number} className="relative card-glass rounded-2xl p-6 hover:border-[#d4a017]/30 transition-all group">
                {idx < STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-10 -right-2.5 z-10 text-[#2a2a3e] text-lg">›</div>
                )}
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110"
                  style={{ backgroundColor: `${step.color}18`, color: step.color, border: `1px solid ${step.color}30` }}
                >
                  {step.icon}
                </div>
                <div className="text-xs font-black text-[#8a8a9a] mb-2 tracking-widest">ÉTAPE {step.number}</div>
                <h3 className="font-bold text-base mb-2 leading-snug">{step.title}</h3>
                <p className="text-[#8a8a9a] text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="fonctionnalites" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[#d4a017] text-xs font-bold uppercase tracking-[0.2em] mb-4">Tout inclus, zéro friction</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-balance">Pourquoi SpinAvis ?</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="card-glass rounded-2xl p-6 transition-all group hover:scale-[1.02]"
                style={{ borderColor: `${f.color}15` }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${f.color}15`, color: f.color }}
                >
                  {f.icon}
                </div>
                <h3 className="font-bold text-base mb-2 group-hover:text-[#d4a017] transition-colors">{f.title}</h3>
                <p className="text-[#8a8a9a] text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOR WHOM ── */}
      <section id="commercants" className="py-24 px-6 bg-[#0d0d16]">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[#d4a017] text-xs font-bold uppercase tracking-[0.2em] mb-4">Pour tous les commerçants</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-5 text-balance">Idéal pour votre secteur</h2>
          <p className="text-[#8a8a9a] text-lg mb-14">
            SpinAvis s&apos;adapte à tout commerce recevant des clients en personne.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            {CATEGORIES.map((cat) => (
              <div
                key={cat.label}
                className="flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold border border-[#2a2a3e] bg-[#13131c] hover:border-[#d4a017]/40 hover:bg-[#1e1e2e] transition-all cursor-default"
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ── */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div
            className="rounded-3xl p-12 text-center relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #13131c 0%, #1e1e2e 100%)',
              border: '1px solid rgba(212,160,23,0.25)',
              boxShadow: '0 0 60px rgba(212,160,23,0.08)',
            }}
          >
            <div className="absolute inset-0 opacity-5 pointer-events-none"
              style={{ background: 'radial-gradient(circle at 50% 0%, #d4a017, transparent 70%)' }}
            />
            <div className="relative">
              <div className="text-5xl mb-6">🚀</div>
              <h2 className="font-serif text-4xl font-bold mb-4 text-balance">
                Prêt à booster vos avis ?
              </h2>
              <p className="text-[#8a8a9a] text-lg mb-10 text-balance">
                Créez votre espace en moins de 5 minutes. Générez votre QR code.
                Commencez à récolter des avis authentiques dès aujourd&apos;hui.
              </p>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 px-10 py-4 rounded-full text-lg font-bold transition-all hover:scale-105"
                style={{ background: 'linear-gradient(135deg,#d4a017,#f0c040)', color: '#0a0a0f', boxShadow: '0 0 30px rgba(212,160,23,0.4)' }}
              >
                Créer mon établissement — Gratuit <ChevronRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-[#2a2a3e] py-8 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-[#8a8a9a] text-sm">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center font-black text-[#0a0a0f]" style={{ background: 'linear-gradient(135deg,#d4a017,#f0c040)' }}>S</div>
            <span className="font-bold text-[#f5f0e8]">SpinAvis</span>
            <span className="text-[#2a2a3e]">—</span>
            <span>Boostez vos avis Google</span>
          </Link>
          <p>© 2025 SpinAvis. Tous droits réservés.</p>
        </div>
      </footer>
    </div>
  )
}
