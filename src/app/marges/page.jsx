'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, ResponsiveContainer,
  Tooltip, CartesianGrid, Cell, RadialBarChart, RadialBar, PieChart, Pie
} from 'recharts';
import {
  Coins, TrendingUp, TrendingDown, Mountain, ChevronRight,
  CircleDot, AlertTriangle, ArrowUpRight, ArrowDownRight,
  Target, Layers, Filter, Wine, Sparkles
} from 'lucide-react';

// ==========================================================================
// CHARTE
// ==========================================================================
const C = {
  ink:        '#0E1620',
  inkDeep:    '#0A1018',
  card:       '#161F2B',
  cardSoft:   '#131C27',
  cardEdge:   '#1F2A38',
  border:     '#243042',
  borderSoft: '#1B2532',
  cream:      '#EFE5D0',
  creamDim:   '#B8AC92',
  creamFaint: '#7A715D',
  gold:       '#C9A961',
  goldDeep:   '#A88A47',
  burgundy:   '#9C3D3D',
  sage:       '#7A8B6F',
  copper:     '#B07A4A',
  steel:      '#5C7088',
};

const FONTS = {
  display: '"Fraunces", "Cormorant Garamond", Georgia, serif',
  body:    '"Manrope", system-ui, sans-serif',
  mono:    '"JetBrains Mono", "SF Mono", monospace',
};

// ==========================================================================
// DOMAINES
// ==========================================================================
const DOMAINES = [
  { code: 'TOUS',      nom: 'Clos Réservé',                short: 'Groupe',     accent: C.gold,     numeral: '—'  },
  { code: 'VIALLET',   nom: 'Maison Viallet',              short: 'Viallet',    accent: C.gold,     numeral: 'I'  },
  { code: 'QUENARD',   nom: 'Les Fils de René Quenard',    short: 'Quenard',    accent: C.copper,   numeral: 'II' },
  { code: 'BOUVET',    nom: 'Bouvet',                      short: 'Bouvet',     accent: C.sage,     numeral: 'III'},
  { code: 'ROCAILLES', nom: 'Les Rocailles',               short: 'Rocailles',  accent: C.burgundy, numeral: 'IV' },
  { code: 'PERRIER',   nom: 'Perrier',                     short: 'Perrier',    accent: C.steel,    numeral: 'V'  },
];

// ==========================================================================
// DONNÉES MOCK — MARGES QUENARD 2024
// ==========================================================================

// Vue d'ensemble : marges par cuvée Quenard sur exercice 2024-25
const CUVEES_MARGES = [
  {
    code: 'CHIGNIN-BERG', nom: 'Chignin-Bergeron', millesime: 2024,
    btlVendues: 28400, ca: 264120, prixMoyen: 9.30,
    coutStandard: 5.68, coutReel: 6.08, ecart: +0.40,
    margeBruteMatiere: 235660, margeNette: 91364,
    tauxMarge: 34.6, tendance: 'down'
  },
  {
    code: 'MONDEUSE-VV', nom: 'Mondeuse Vieilles Vignes', millesime: 2023,
    btlVendues: 12200, ca: 195200, prixMoyen: 16.00,
    coutStandard: 7.20, coutReel: 7.05, ecart: -0.15,
    margeBruteMatiere: 178792, margeNette: 109190,
    tauxMarge: 55.9, tendance: 'up'
  },
  {
    code: 'CHIGNIN-J', nom: 'Chignin Jacquère', millesime: 2024,
    btlVendues: 42600, ca: 280740, prixMoyen: 6.59,
    coutStandard: 4.20, coutReel: 4.32, ecart: +0.12,
    margeBruteMatiere: 240978, margeNette: 96708,
    tauxMarge: 34.4, tendance: 'flat'
  },
  {
    code: 'ROUSSETTE', nom: 'Roussette de Savoie', millesime: 2024,
    btlVendues: 18800, ca: 169200, prixMoyen: 9.00,
    coutStandard: 5.10, coutReel: 5.24, ecart: +0.14,
    margeBruteMatiere: 145728, margeNette: 70688,
    tauxMarge: 41.8, tendance: 'flat'
  },
  {
    code: 'CREMANT-BL', nom: 'Crémant de Savoie blanc', millesime: 2023,
    btlVendues: 24500, ca: 220500, prixMoyen: 9.00,
    coutStandard: 5.85, coutReel: 6.42, ecart: +0.57,
    margeBruteMatiere: 188580, margeNette: 63210,
    tauxMarge: 28.7, tendance: 'down', alerte: true
  },
  {
    code: 'CREMANT-RS', nom: 'Crémant de Savoie rosé', millesime: 2023,
    btlVendues: 6800, ca: 71400, prixMoyen: 10.50,
    coutStandard: 6.10, coutReel: 6.18, ecart: +0.08,
    margeBruteMatiere: 60792, margeNette: 29376,
    tauxMarge: 41.1, tendance: 'up'
  }
];

// Détail Chignin-Bergeron 2024 — décomposition coût standard
const COUT_DECOMPOSITION_STANDARD = [
  { poste: 'Vigne',              valeur: 1.85, color: C.sage,     pct: 32.6 },
  { poste: 'Raisin acheté',      valeur: 0.00, color: C.creamDim, pct: 0.0  },
  { poste: 'Chai',               valeur: 1.20, color: C.copper,   pct: 21.1 },
  { poste: 'Matières sèches',    valeur: 0.95, color: C.gold,     pct: 16.7 },
  { poste: 'Main d\'œuvre mise', valeur: 0.18, color: C.steel,    pct: 3.2  },
  { poste: 'Commercial',         valeur: 0.65, color: C.burgundy, pct: 11.4 },
  { poste: 'Structure',          valeur: 0.85, color: C.creamFaint, pct: 15.0 }
];

const COUT_DECOMPOSITION_REEL = [
  { poste: 'Vigne',              valeur: 1.92, color: C.sage,     pct: 31.6 },
  { poste: 'Raisin acheté',      valeur: 0.00, color: C.creamDim, pct: 0.0  },
  { poste: 'Chai',               valeur: 1.38, color: C.copper,   pct: 22.7 },
  { poste: 'Matières sèches',    valeur: 0.98, color: C.gold,     pct: 16.1 },
  { poste: 'Main d\'œuvre mise', valeur: 0.20, color: C.steel,    pct: 3.3  },
  { poste: 'Commercial',         valeur: 0.65, color: C.burgundy, pct: 10.7 },
  { poste: 'Structure',          valeur: 0.95, color: C.creamFaint, pct: 15.6 }
];

// Marge par canal pour Chignin-Bergeron 2024
const MARGE_PAR_CANAL = [
  { canal: 'Caviste',      btl: 8200,  prixHT: 12.50, marge: 6.42, taux: 51.4, color: C.sage },
  { canal: 'CHR',          btl: 11400, prixHT: 11.20, marge: 5.12, taux: 45.7, color: C.gold },
  { canal: 'Caveau',       btl: 1800,  prixHT: 14.50, marge: 8.42, taux: 58.1, color: C.copper },
  { canal: 'GMS',          btl: 5600,  prixHT: 7.80,  marge: 1.72, taux: 22.1, color: C.burgundy, alerte: true },
  { canal: 'Export',       btl: 1400,  prixHT: 13.20, marge: 7.12, taux: 53.9, color: C.steel },
];

// Top clients sur cette cuvée
const TOP_CLIENTS = [
  { nom: 'Le Bouchon Lyonnais',    canal: 'CHR',     btl: 1840, ca: 20608, marge: 9418, taux: 45.7, commercial: 'G. Rivard' },
  { nom: 'Cellier des Alpes',      canal: 'Caviste', btl: 1680, ca: 21000, marge: 10786, taux: 51.4, commercial: 'L. Dumas' },
  { nom: 'Caves Albert',           canal: 'Caviste', btl: 1240, ca: 15500, marge: 7964, taux: 51.4, commercial: 'L. Dumas' },
  { nom: 'L\'Étape Gourmande',     canal: 'CHR',     btl: 980,  ca: 10976, marge: 5018, taux: 45.7, commercial: 'C. Berthet' },
  { nom: 'Hyper Albertville',      canal: 'GMS',     btl: 2400, ca: 18720, marge: 4128, taux: 22.1, commercial: 'G. Rivard', alerte: true },
];

// Performance par commercial (toutes cuvées Quenard)
const PERFORMANCE_COMMERCIAUX = [
  { nom: 'Gérôme Rivard',     btl: 48400, ca: 472800, marge: 178640, taux: 37.8 },
  { nom: 'Laurent Dumas',     btl: 41200, ca: 396400, marge: 168120, taux: 42.4 },
  { nom: 'Christophe Berthet',btl: 43700, ca: 331960, marge: 113886, taux: 34.3 },
];

// ==========================================================================
// HELPERS
// ==========================================================================
const fmtEuro = (v, dec = 0) => v.toLocaleString('fr-FR', {
  minimumFractionDigits: dec, maximumFractionDigits: dec,
});
const fmtPct = (v, dec = 1) => v.toFixed(dec).replace('.', ',');

// ==========================================================================
// PETITS COMPOSANTS
// ==========================================================================
const Tracked = ({ children, size = 11, color = C.creamFaint, weight = 500 }) => (
  <span style={{
    fontFamily: FONTS.body, fontSize: size, color, fontWeight: weight,
    letterSpacing: '0.18em', textTransform: 'uppercase',
  }}>{children}</span>
);

const Numeral = ({ children, size = 36, color = C.cream, weight = 300 }) => (
  <span style={{
    fontFamily: FONTS.display, fontSize: size, color, fontWeight: weight,
    lineHeight: 1, letterSpacing: '-0.02em',
    fontFeatureSettings: '"lnum","tnum"', fontVariantNumeric: 'tabular-nums',
  }}>{children}</span>
);

const Mono = ({ children, size = 12, color = C.cream, dim = false, weight = 400 }) => (
  <span style={{
    fontFamily: FONTS.mono, fontSize: size,
    color: dim ? C.creamFaint : color,
    fontFeatureSettings: '"tnum"', fontVariantNumeric: 'tabular-nums',
    fontWeight: weight,
  }}>{children}</span>
);

const Card = ({ children, className = '', noPadding = false, style = {} }) => (
  <div className={className} style={{
    background: C.card, border: `1px solid ${C.border}`,
    padding: noPadding ? 0 : 28, ...style,
  }}>{children}</div>
);

const SectionTitle = ({ kicker, title, action, onAction }) => (
  <div className="flex items-end justify-between mb-5">
    <div>
      <Tracked size={10}>{kicker}</Tracked>
      <div className="mt-1" style={{
        fontFamily: FONTS.display, fontSize: 22, color: C.cream,
        fontWeight: 400, letterSpacing: '-0.01em',
      }}>{title}</div>
    </div>
    {action && (
      <button onClick={onAction} className="flex items-center gap-1 transition-opacity hover:opacity-70" style={{
        fontFamily: FONTS.body, fontSize: 11, color: C.gold,
        letterSpacing: '0.1em', textTransform: 'uppercase',
        background: 'none', border: 'none', cursor: 'pointer',
      }}>
        {action} <ChevronRight size={12} strokeWidth={1.5} />
      </button>
    )}
  </div>
);

// ==========================================================================
// HEADER + BREADCRUMB
// ==========================================================================
const HeaderBar = () => (
  <header className="px-10 py-5 flex items-center justify-between" style={{
    borderBottom: `1px solid ${C.border}`, background: C.inkDeep,
  }}>
    <div className="flex items-center gap-5">
      <Link href="/" className="flex items-center justify-center transition-colors" style={{
        width: 40, height: 40, border: `1px solid ${C.gold}`, color: C.gold,
      }}>
        <Mountain size={18} strokeWidth={1.2} />
      </Link>
      <div className="flex items-center gap-2.5" style={{ fontFamily: FONTS.body, fontSize: 12 }}>
        <Link href="/" style={{
          fontFamily: FONTS.display, fontSize: 17, color: C.cream, fontWeight: 400,
        }} className="hover:text-yellow-400 transition-colors">Clos Réservé</Link>
        <ChevronRight size={12} color={C.creamFaint} strokeWidth={1.4} />
        <span style={{ color: C.creamDim }}>Quenard</span>
        <ChevronRight size={12} color={C.creamFaint} strokeWidth={1.4} />
        <span style={{ color: C.creamDim }}>Pilotage</span>
        <ChevronRight size={12} color={C.creamFaint} strokeWidth={1.4} />
        <span style={{ color: C.cream }}>Marges & rentabilité</span>
      </div>
    </div>
    <div className="flex items-center gap-3">
      <div className="flex items-center justify-center" style={{
        width: 32, height: 32, borderRadius: '50%',
        background: C.card, border: `1px solid ${C.border}`,
        fontFamily: FONTS.display, fontSize: 12, color: C.gold, fontWeight: 500,
      }}>GC</div>
      <div>
        <div style={{ fontFamily: FONTS.body, fontSize: 12, color: C.cream }}>Guy Chifflot</div>
        <div style={{ fontFamily: FONTS.body, fontSize: 10, color: C.creamFaint }}>Présidence</div>
      </div>
    </div>
  </header>
);

const DomainSelector = ({ selected, onSelect }) => (
  <div className="px-10 py-4 flex items-stretch gap-0" style={{
    borderBottom: `1px solid ${C.border}`, background: C.ink,
  }}>
    {DOMAINES.map((d, i) => {
      const isActive = selected === d.code;
      return (
        <button key={d.code} onClick={() => onSelect(d.code)}
          className="flex-1 text-left px-4 py-2 transition-all duration-300"
          style={{
            borderRight: i < DOMAINES.length - 1 ? `1px solid ${C.border}` : 'none',
            borderTop: `2px solid ${isActive ? d.accent : 'transparent'}`,
            background: isActive ? C.card : 'transparent',
            cursor: 'pointer',
          }}>
          <div className="flex items-baseline gap-2">
            <span style={{
              fontFamily: FONTS.display, fontSize: 12,
              color: isActive ? d.accent : C.creamFaint,
              fontStyle: 'italic', minWidth: 24,
            }}>{d.numeral}</span>
            <span style={{
              fontFamily: FONTS.display, fontSize: 14,
              color: isActive ? C.cream : C.creamDim, fontWeight: 400,
            }}>{d.short}</span>
          </div>
        </button>
      );
    })}
  </div>
);

// ==========================================================================
// EN-TÊTE DE PAGE
// ==========================================================================
const PageHeader = ({ totalCa, totalMarge, tauxMoyen, exercice }) => (
  <div className="px-10 pt-10 pb-6 flex items-end justify-between">
    <div>
      <Tracked size={10}>Comptabilité analytique · Exercice {exercice}</Tracked>
      <h1 className="mt-2" style={{
        fontFamily: FONTS.display, fontSize: 42, color: C.cream,
        fontWeight: 300, letterSpacing: '-0.02em', lineHeight: 1,
      }}>Marges & rentabilité</h1>
      <div className="mt-3" style={{
        fontFamily: FONTS.display, fontSize: 14, color: C.creamDim,
        fontStyle: 'italic', fontWeight: 300,
      }}>
        Les Fils de René Quenard · domaine n° II · 5 axes analytiques
      </div>
    </div>
    <div className="flex items-center gap-6">
      <div className="text-right">
        <Tracked size={9}>CA HT cumulé</Tracked>
        <div className="mt-1">
          <Numeral size={22}>{fmtEuro(totalCa)}</Numeral>
          <span style={{
            fontFamily: FONTS.display, fontSize: 13, color: C.creamFaint,
            fontStyle: 'italic', marginLeft: 4,
          }}>€</span>
        </div>
      </div>
      <div style={{ width: 1, height: 40, background: C.border }} />
      <div className="text-right">
        <Tracked size={9}>Marge nette</Tracked>
        <div className="mt-1">
          <Numeral size={22} color={C.gold}>{fmtEuro(totalMarge)}</Numeral>
          <span style={{
            fontFamily: FONTS.display, fontSize: 13, color: C.creamFaint,
            fontStyle: 'italic', marginLeft: 4,
          }}>€</span>
        </div>
      </div>
      <div style={{ width: 1, height: 40, background: C.border }} />
      <div className="text-right">
        <Tracked size={9}>Taux moyen</Tracked>
        <div className="mt-1">
          <Numeral size={22} color={tauxMoyen >= 35 ? C.sage : C.copper}>
            {fmtPct(tauxMoyen)}
          </Numeral>
          <span style={{
            fontFamily: FONTS.display, fontSize: 13, color: C.creamFaint,
            fontStyle: 'italic', marginLeft: 4,
          }}>%</span>
        </div>
      </div>
    </div>
  </div>
);

// ==========================================================================
// AXES ANALYTIQUES (PILLS DE FILTRE)
// ==========================================================================
const AxesPills = () => {
  const axes = [
    { label: 'Cuvée', icon: Wine, active: true },
    { label: 'Millésime', icon: Sparkles, active: false },
    { label: 'Canal', icon: Layers, active: false },
    { label: 'Client', icon: Target, active: false },
    { label: 'Commercial', icon: TrendingUp, active: false },
  ];
  return (
    <div className="px-10 pb-6 flex items-center gap-3">
      <Tracked size={10}>Axes d'analyse</Tracked>
      <div className="flex gap-2">
        {axes.map((a, i) => {
          const Icon = a.icon;
          return (
            <button key={i} className="flex items-center gap-1.5 px-3 py-1.5 transition-colors" style={{
              background: a.active ? 'rgba(201,169,97,0.12)' : 'transparent',
              border: `1px solid ${a.active ? C.gold : C.border}`,
              color: a.active ? C.gold : C.creamDim,
              fontFamily: FONTS.body, fontSize: 11,
              letterSpacing: '0.1em', textTransform: 'uppercase',
              cursor: 'pointer', fontWeight: 500,
            }}>
              <Icon size={12} strokeWidth={1.5} />
              {a.label}
            </button>
          );
        })}
      </div>
      <div className="ml-auto">
        <button className="flex items-center gap-2 px-3 py-1.5" style={{
          background: 'transparent', border: `1px solid ${C.border}`, color: C.creamDim,
          fontFamily: FONTS.body, fontSize: 11, letterSpacing: '0.1em',
          textTransform: 'uppercase', cursor: 'pointer',
        }}>
          <Filter size={12} strokeWidth={1.4} />
          Filtres avancés
        </button>
      </div>
    </div>
  );
};

// ==========================================================================
// TABLEAU DES CUVÉES (vue principale)
// ==========================================================================
const CuveesTable = ({ selected, onSelect }) => (
  <Card className="mx-10" noPadding>
    <div className="px-7 pt-7 pb-5">
      <SectionTitle
        kicker="6 cuvées en exploitation · exercice 2024-25"
        title="Marge par cuvée"
        action="Exporter"
      />
    </div>
    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          <th className="py-3 px-7 text-left" style={{
            borderTop: `1px solid ${C.border}`, borderBottom: `1px solid ${C.border}`,
          }}><Tracked size={9}>Cuvée · Millésime</Tracked></th>
          <th className="py-3 px-3 text-right" style={{
            borderTop: `1px solid ${C.border}`, borderBottom: `1px solid ${C.border}`,
          }}><Tracked size={9}>Bouteilles</Tracked></th>
          <th className="py-3 px-3 text-right" style={{
            borderTop: `1px solid ${C.border}`, borderBottom: `1px solid ${C.border}`,
          }}><Tracked size={9}>Prix moyen</Tracked></th>
          <th className="py-3 px-3 text-right" style={{
            borderTop: `1px solid ${C.border}`, borderBottom: `1px solid ${C.border}`,
          }}><Tracked size={9}>CA HT</Tracked></th>
          <th className="py-3 px-3 text-right" style={{
            borderTop: `1px solid ${C.border}`, borderBottom: `1px solid ${C.border}`,
          }}><Tracked size={9}>Coût standard</Tracked></th>
          <th className="py-3 px-3 text-right" style={{
            borderTop: `1px solid ${C.border}`, borderBottom: `1px solid ${C.border}`,
          }}><Tracked size={9}>Coût réel</Tracked></th>
          <th className="py-3 px-3 text-right" style={{
            borderTop: `1px solid ${C.border}`, borderBottom: `1px solid ${C.border}`,
          }}><Tracked size={9}>Écart</Tracked></th>
          <th className="py-3 px-3 text-right" style={{
            borderTop: `1px solid ${C.border}`, borderBottom: `1px solid ${C.border}`,
          }}><Tracked size={9}>Marge nette</Tracked></th>
          <th className="py-3 px-7 text-right" style={{
            borderTop: `1px solid ${C.border}`, borderBottom: `1px solid ${C.border}`, width: 130,
          }}><Tracked size={9}>Taux</Tracked></th>
        </tr>
      </thead>
      <tbody>
        {CUVEES_MARGES.map((c, i) => {
          const isSelected = selected === c.code;
          return (
            <tr key={i}
                onClick={() => onSelect(c.code)}
                className="transition-colors cursor-pointer"
                style={{
                  background: isSelected ? 'rgba(201,169,97,0.06)'
                            : c.alerte ? 'rgba(156,61,61,0.04)'
                            : 'transparent',
                  borderLeft: isSelected ? `2px solid ${C.gold}` : '2px solid transparent',
                }}
                onMouseEnter={(e) => { if (!isSelected) e.currentTarget.style.background = 'rgba(255,255,255,0.02)'; }}
                onMouseLeave={(e) => {
                  if (!isSelected) e.currentTarget.style.background = c.alerte ? 'rgba(156,61,61,0.04)' : 'transparent';
                }}>
              <td className="py-4 px-7" style={{ borderBottom: `1px solid ${C.borderSoft}` }}>
                <div className="flex items-center gap-2">
                  {c.alerte && <AlertTriangle size={12} strokeWidth={1.6} color={C.burgundy} />}
                  <div>
                    <div style={{
                      fontFamily: FONTS.display, fontSize: 14, color: C.cream, fontWeight: 400,
                    }}>{c.nom}</div>
                    <div className="mt-0.5" style={{
                      fontFamily: FONTS.body, fontSize: 11, color: C.creamFaint, fontStyle: 'italic',
                    }}>millésime {c.millesime}</div>
                  </div>
                </div>
              </td>
              <td className="py-4 px-3 text-right" style={{ borderBottom: `1px solid ${C.borderSoft}` }}>
                <Mono>{fmtEuro(c.btlVendues)}</Mono>
              </td>
              <td className="py-4 px-3 text-right" style={{ borderBottom: `1px solid ${C.borderSoft}` }}>
                <Mono dim>{fmtEuro(c.prixMoyen, 2)} €</Mono>
              </td>
              <td className="py-4 px-3 text-right" style={{ borderBottom: `1px solid ${C.borderSoft}` }}>
                <Mono color={C.cream} weight={500}>{fmtEuro(c.ca)} €</Mono>
              </td>
              <td className="py-4 px-3 text-right" style={{ borderBottom: `1px solid ${C.borderSoft}` }}>
                <Mono dim>{fmtEuro(c.coutStandard, 2)} €</Mono>
              </td>
              <td className="py-4 px-3 text-right" style={{ borderBottom: `1px solid ${C.borderSoft}` }}>
                <Mono>{fmtEuro(c.coutReel, 2)} €</Mono>
              </td>
              <td className="py-4 px-3 text-right" style={{ borderBottom: `1px solid ${C.borderSoft}` }}>
                {c.ecart === 0
                  ? <Mono dim>0,00</Mono>
                  : <Mono color={c.ecart > 0 ? C.burgundy : C.sage} weight={500}>
                      {c.ecart > 0 ? '+' : '−'}{Math.abs(c.ecart).toFixed(2).replace('.', ',')}
                    </Mono>}
              </td>
              <td className="py-4 px-3 text-right" style={{ borderBottom: `1px solid ${C.borderSoft}` }}>
                <Mono color={C.gold} weight={500}>{fmtEuro(c.margeNette)} €</Mono>
              </td>
              <td className="py-4 px-7 text-right" style={{ borderBottom: `1px solid ${C.borderSoft}` }}>
                <div className="flex items-center justify-end gap-2">
                  {c.tendance === 'up' && <ArrowUpRight size={12} strokeWidth={1.6} color={C.sage} />}
                  {c.tendance === 'down' && <ArrowDownRight size={12} strokeWidth={1.6} color={C.burgundy} />}
                  <span style={{
                    fontFamily: FONTS.display, fontSize: 18,
                    color: c.tauxMarge >= 40 ? C.sage : c.tauxMarge >= 30 ? C.gold : C.burgundy,
                    fontWeight: 400,
                    fontFeatureSettings: '"lnum","tnum"',
                  }}>{fmtPct(c.tauxMarge)} <span style={{
                    fontSize: 11, color: C.creamFaint, fontStyle: 'italic',
                  }}>%</span></span>
                </div>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  </Card>
);

// ==========================================================================
// DÉCOMPOSITION COÛT (en cascade)
// ==========================================================================
const DecompositionCout = ({ titre, kicker, data, total, accent }) => (
  <Card>
    <SectionTitle kicker={kicker} title={titre} />
    <div className="space-y-2">
      {data.map((item, i) => (
        <div key={i} className="flex items-center gap-3">
          <div style={{
            width: 4, height: 28, background: item.color, opacity: item.valeur > 0 ? 1 : 0.3,
          }} />
          <div className="flex-1">
            <div style={{
              fontFamily: FONTS.body, fontSize: 12,
              color: item.valeur > 0 ? C.creamDim : C.creamFaint,
            }}>{item.poste}</div>
            <div className="mt-1" style={{
              width: '100%', height: 3, background: C.cardSoft, position: 'relative',
            }}>
              <div style={{
                width: `${item.pct}%`, height: '100%', background: item.color,
                opacity: item.valeur > 0 ? 1 : 0,
              }} />
            </div>
          </div>
          <div className="text-right" style={{ minWidth: 90 }}>
            <Mono color={item.valeur > 0 ? C.cream : C.creamFaint}>
              {item.valeur > 0 ? `${fmtEuro(item.valeur, 2)} €` : '—'}
            </Mono>
            <div style={{
              fontFamily: FONTS.body, fontSize: 9, color: C.creamFaint,
            }}>{fmtPct(item.pct)} %</div>
          </div>
        </div>
      ))}
      <div className="pt-3 mt-3 flex items-center justify-between" style={{
        borderTop: `1px solid ${C.border}`,
      }}>
        <Tracked size={10} color={accent}>Total / bouteille</Tracked>
        <Numeral size={26} color={accent}>{fmtEuro(total, 2)} €</Numeral>
      </div>
    </div>
  </Card>
);

// ==========================================================================
// ÉCART STANDARD / RÉEL (visualisation)
// ==========================================================================
const EcartCard = ({ ecart, prix, coutStandard, coutReel }) => {
  const margeStd = prix - coutStandard;
  const margeReel = prix - coutReel;
  const erosion = ((margeStd - margeReel) / margeStd) * 100;

  return (
    <Card>
      <SectionTitle
        kicker="Comparaison prévisionnel / constaté"
        title="Écart standard / réel"
      />
      <div className="grid grid-cols-2 gap-6">
        <div>
          <Tracked size={9}>Standard prévu</Tracked>
          <div className="mt-2 mb-1">
            <Numeral size={28} color={C.creamDim}>{fmtEuro(margeStd, 2)} €</Numeral>
          </div>
          <div style={{ fontFamily: FONTS.body, fontSize: 11, color: C.creamFaint }}>
            marge / bouteille
          </div>
          <div className="mt-3" style={{
            fontFamily: FONTS.mono, fontSize: 11, color: C.creamFaint,
          }}>
            {fmtEuro(prix, 2)} − {fmtEuro(coutStandard, 2)}
          </div>
        </div>
        <div className="text-right">
          <Tracked size={9}>Réel constaté</Tracked>
          <div className="mt-2 mb-1">
            <Numeral size={28} color={ecart > 0 ? C.burgundy : C.sage}>
              {fmtEuro(margeReel, 2)} €
            </Numeral>
          </div>
          <div style={{ fontFamily: FONTS.body, fontSize: 11, color: C.creamFaint }}>
            marge / bouteille
          </div>
          <div className="mt-3" style={{
            fontFamily: FONTS.mono, fontSize: 11, color: C.creamFaint,
          }}>
            {fmtEuro(prix, 2)} − {fmtEuro(coutReel, 2)}
          </div>
        </div>
      </div>
      <div className="mt-6 pt-6 flex items-center justify-between" style={{
        borderTop: `1px solid ${C.border}`,
      }}>
        <div>
          <div className="flex items-center gap-2">
            <AlertTriangle size={14} strokeWidth={1.5} color={ecart > 0 ? C.burgundy : C.sage} />
            <span style={{
              fontFamily: FONTS.display, fontSize: 14, color: C.cream, fontWeight: 500,
            }}>
              {ecart > 0
                ? `Érosion de marge de ${fmtPct(erosion)} %`
                : `Marge supérieure de ${fmtPct(Math.abs(erosion))} %`}
            </span>
          </div>
          <div className="mt-1" style={{
            fontFamily: FONTS.body, fontSize: 12, color: C.creamDim,
          }}>
            {ecart > 0
              ? 'Coûts réels supérieurs au standard. À analyser.'
              : 'Coûts réels inférieurs au standard. Bonne maîtrise.'}
          </div>
        </div>
        <div className="text-right">
          <Mono size={20} color={ecart > 0 ? C.burgundy : C.sage} weight={500}>
            {ecart > 0 ? '+' : '−'}{Math.abs(ecart).toFixed(2).replace('.', ',')} €
          </Mono>
        </div>
      </div>
    </Card>
  );
};

// ==========================================================================
// MARGE PAR CANAL
// ==========================================================================
const MargeParCanal = () => (
  <Card>
    <SectionTitle
      kicker="Ventilation par canal de distribution"
      title="Marge par canal"
    />
    <div className="space-y-4">
      {MARGE_PAR_CANAL.map((c, i) => (
        <div key={i}>
          <div className="flex items-baseline justify-between mb-2">
            <div className="flex items-center gap-2">
              {c.alerte && <AlertTriangle size={12} strokeWidth={1.6} color={C.burgundy} />}
              <span style={{
                fontFamily: FONTS.display, fontSize: 14, color: C.cream, fontWeight: 400,
              }}>{c.canal}</span>
              <span style={{
                fontFamily: FONTS.body, fontSize: 10, color: C.creamFaint,
                fontStyle: 'italic',
              }}>· {fmtEuro(c.btl)} btl · {fmtEuro(c.prixHT, 2)} €/btl</span>
            </div>
            <span style={{
              fontFamily: FONTS.display, fontSize: 18,
              color: c.taux >= 40 ? C.sage : c.taux >= 30 ? C.gold : C.burgundy,
              fontWeight: 400,
            }}>
              {fmtPct(c.taux)} <span style={{ fontSize: 11, color: C.creamFaint, fontStyle: 'italic' }}>%</span>
            </span>
          </div>
          <div style={{
            width: '100%', height: 8, background: C.cardSoft, position: 'relative',
          }}>
            <div style={{
              width: `${c.taux}%`, height: '100%', background: c.color,
              transition: 'width 300ms',
            }} />
          </div>
          <div className="mt-1 flex items-center justify-between">
            <span style={{ fontFamily: FONTS.body, fontSize: 10, color: C.creamFaint }}>
              marge unitaire
            </span>
            <Mono size={11} color={C.creamDim}>{fmtEuro(c.marge, 2)} €/btl</Mono>
          </div>
        </div>
      ))}
    </div>
  </Card>
);

// ==========================================================================
// TOP CLIENTS
// ==========================================================================
const TopClients = () => (
  <Card>
    <SectionTitle
      kicker="5 plus gros volumes sur cette cuvée"
      title="Top clients"
      action="Tout voir"
    />
    <div>
      {TOP_CLIENTS.map((c, i) => (
        <div key={i} className="flex items-center gap-4 py-3" style={{
          borderBottom: i < TOP_CLIENTS.length - 1 ? `1px solid ${C.borderSoft}` : 'none',
        }}>
          <div style={{ minWidth: 28, textAlign: 'right' }}>
            <Mono size={11} dim>{(i + 1).toString().padStart(2, '0')}</Mono>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              {c.alerte && <AlertTriangle size={11} strokeWidth={1.6} color={C.burgundy} />}
              <span style={{
                fontFamily: FONTS.display, fontSize: 13, color: C.cream, fontWeight: 400,
              }}>{c.nom}</span>
            </div>
            <div className="mt-0.5 flex items-center gap-2">
              <span style={{
                fontFamily: FONTS.body, fontSize: 10, color: C.creamFaint,
                letterSpacing: '0.1em', textTransform: 'uppercase',
              }}>{c.canal}</span>
              <span style={{ color: C.borderSoft }}>·</span>
              <span style={{
                fontFamily: FONTS.body, fontSize: 10, color: C.creamFaint, fontStyle: 'italic',
              }}>{c.commercial}</span>
            </div>
          </div>
          <div className="text-right">
            <Mono size={12} color={C.cream}>{fmtEuro(c.btl)} btl</Mono>
            <div className="mt-0.5">
              <Mono size={10} color={c.taux >= 40 ? C.sage : c.taux >= 30 ? C.gold : C.burgundy}>
                marge {fmtPct(c.taux)} %
              </Mono>
            </div>
          </div>
        </div>
      ))}
    </div>
  </Card>
);

// ==========================================================================
// PERFORMANCE COMMERCIAUX
// ==========================================================================
const PerformanceCommerciaux = () => (
  <Card>
    <SectionTitle
      kicker="3 commerciaux Quenard · toutes cuvées"
      title="Performance par commercial"
    />
    <div className="space-y-5">
      {PERFORMANCE_COMMERCIAUX.map((c, i) => (
        <div key={i}>
          <div className="flex items-baseline justify-between mb-2">
            <span style={{
              fontFamily: FONTS.display, fontSize: 14, color: C.cream, fontWeight: 400,
            }}>{c.nom}</span>
            <span style={{
              fontFamily: FONTS.display, fontSize: 16,
              color: c.taux >= 40 ? C.sage : c.taux >= 35 ? C.gold : C.copper,
              fontWeight: 400,
            }}>
              {fmtPct(c.taux)} <span style={{ fontSize: 11, color: C.creamFaint, fontStyle: 'italic' }}>%</span>
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <Tracked size={8}>Bouteilles</Tracked>
              <div className="mt-0.5"><Mono size={12}>{fmtEuro(c.btl)}</Mono></div>
            </div>
            <div>
              <Tracked size={8}>CA HT</Tracked>
              <div className="mt-0.5"><Mono size={12}>{fmtEuro(c.ca)} €</Mono></div>
            </div>
            <div>
              <Tracked size={8}>Marge nette</Tracked>
              <div className="mt-0.5"><Mono size={12} color={C.gold}>{fmtEuro(c.marge)} €</Mono></div>
            </div>
          </div>
          {i < PERFORMANCE_COMMERCIAUX.length - 1 && (
            <div className="mt-4" style={{ borderBottom: `1px solid ${C.borderSoft}` }} />
          )}
        </div>
      ))}
    </div>
  </Card>
);

// ==========================================================================
// MÉTHODOLOGIE (carte explicative)
// ==========================================================================
const MethodologieCard = () => (
  <Card style={{ background: C.inkDeep, borderLeft: `2px solid ${C.gold}` }}>
    <Tracked size={9} color={C.gold}>Méthodologie de calcul</Tracked>
    <div className="mt-2 mb-4" style={{
      fontFamily: FONTS.display, fontSize: 18, color: C.cream, fontWeight: 400,
    }}>
      Comptabilité analytique vignoble
    </div>
    <div className="space-y-3" style={{
      fontFamily: FONTS.body, fontSize: 12, color: C.creamDim, lineHeight: 1.5,
    }}>
      <div>
        <span style={{ color: C.gold, fontWeight: 500 }}>Imputation vigne → raisin · </span>
        prorata des kilos vendangés pondéré par le rendement parcelle (un rendement faible majore le coût unitaire).
      </div>
      <div>
        <span style={{ color: C.gold, fontWeight: 500 }}>Imputation chai → cuvée · </span>
        prorata des hectolitres × jours d'élevage. Une cuvée élevée 18 mois mobilise plus de ressources qu'une mise précoce.
      </div>
      <div>
        <span style={{ color: C.gold, fontWeight: 500 }}>Imputation structure → cuvée · </span>
        prorata du volume produit (commutable au prorata du CA selon la lecture souhaitée).
      </div>
      <div>
        <span style={{ color: C.gold, fontWeight: 500 }}>Charges sources · </span>
        écritures comptables Sage importées via FEC mensuel + amortissements calculés + standards saisis en début de millésime.
      </div>
    </div>
  </Card>
);

// ==========================================================================
// FOOTER
// ==========================================================================
const Footer = () => (
  <div className="px-10 py-6 flex items-center justify-between" style={{
    borderTop: `1px solid ${C.border}`, background: C.inkDeep,
  }}>
    <div style={{
      fontFamily: FONTS.display, fontSize: 12, color: C.creamFaint, fontStyle: 'italic',
    }}>
      « La marge ne se subit pas. Elle se construit, cuvée par cuvée. »
    </div>
    <div className="flex items-center gap-6">
      <Tracked size={9}>Dernier import FEC · 1er avril 2026</Tracked>
      <Tracked size={9}>v 1.0 · Phase A</Tracked>
    </div>
  </div>
);

// ==========================================================================
// PAGE
// ==========================================================================
export default function MargesPage() {
  const [selectedDomain, setSelectedDomain] = useState('QUENARD');
  const [selectedCuvee, setSelectedCuvee] = useState('CHIGNIN-BERG');

  const cuvee = CUVEES_MARGES.find(c => c.code === selectedCuvee) || CUVEES_MARGES[0];
  const totalCa = CUVEES_MARGES.reduce((s, c) => s + c.ca, 0);
  const totalMarge = CUVEES_MARGES.reduce((s, c) => s + c.margeNette, 0);
  const tauxMoyen = (totalMarge / totalCa) * 100;

  return (
    <div style={{ background: C.ink, minHeight: '100vh', fontFamily: FONTS.body, color: C.cream }}>
      <HeaderBar />
      <DomainSelector selected={selectedDomain} onSelect={setSelectedDomain} />
      <PageHeader totalCa={totalCa} totalMarge={totalMarge} tauxMoyen={tauxMoyen} exercice="2024-25" />
      <AxesPills />
      <CuveesTable selected={selectedCuvee} onSelect={setSelectedCuvee} />

      {/* Bandeau de cuvée sélectionnée */}
      <div className="mx-10 mt-8 px-7 py-5 flex items-center justify-between" style={{
        background: C.inkDeep, borderLeft: `3px solid ${C.gold}`,
      }}>
        <div>
          <Tracked size={9}>Détail de la cuvée sélectionnée</Tracked>
          <div className="mt-1.5 flex items-baseline gap-3">
            <span style={{
              fontFamily: FONTS.display, fontSize: 26, color: C.cream, fontWeight: 400,
            }}>{cuvee.nom}</span>
            <span style={{
              fontFamily: FONTS.display, fontSize: 16, color: C.gold, fontStyle: 'italic',
            }}>millésime {cuvee.millesime}</span>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-right">
            <Tracked size={9}>Bouteilles vendues</Tracked>
            <div className="mt-1"><Mono size={16}>{fmtEuro(cuvee.btlVendues)}</Mono></div>
          </div>
          <div className="text-right">
            <Tracked size={9}>Prix moyen HT</Tracked>
            <div className="mt-1"><Mono size={16}>{fmtEuro(cuvee.prixMoyen, 2)} €</Mono></div>
          </div>
          <div className="text-right">
            <Tracked size={9}>Marge nette</Tracked>
            <div className="mt-1"><Mono size={16} color={C.gold}>{fmtEuro(cuvee.margeNette)} €</Mono></div>
          </div>
        </div>
      </div>

      {/* Décomposition coût standard vs réel */}
      <div className="px-10 mt-6 grid grid-cols-2 gap-5">
        <DecompositionCout
          titre="Coût standard prévisionnel"
          kicker="Validé en début de millésime"
          data={COUT_DECOMPOSITION_STANDARD}
          total={cuvee.coutStandard}
          accent={C.creamDim}
        />
        <DecompositionCout
          titre="Coût réel constaté"
          kicker="Issu du FEC Sage et imputations"
          data={COUT_DECOMPOSITION_REEL}
          total={cuvee.coutReel}
          accent={cuvee.ecart > 0 ? C.burgundy : C.sage}
        />
      </div>

      {/* Écart + canal */}
      <div className="px-10 mt-6 grid grid-cols-2 gap-5">
        <EcartCard
          ecart={cuvee.ecart}
          prix={cuvee.prixMoyen}
          coutStandard={cuvee.coutStandard}
          coutReel={cuvee.coutReel}
        />
        <MargeParCanal />
      </div>

      {/* Top clients + commerciaux + méthodo */}
      <div className="px-10 mt-6 grid grid-cols-3 gap-5">
        <TopClients />
        <PerformanceCommerciaux />
        <MethodologieCard />
      </div>

      <div className="h-12" />
      <Footer />
    </div>
  );
}
