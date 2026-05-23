'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, ResponsiveContainer,
  Tooltip, CartesianGrid, Area, AreaChart, PieChart, Pie, Cell
} from 'recharts';
import {
  Wine, Package, FileCheck2, AlertTriangle, TrendingUp,
  CircleDot, ArrowUpRight, ArrowDownRight, Mountain, ChevronRight
} from 'lucide-react';

// ==========================================================================
// CHARTE
// ==========================================================================
const C = {
  ink:        '#0E1620',
  inkDeep:    '#0A1018',
  card:       '#161F2B',
  cardEdge:   '#1F2A38',
  border:     '#243042',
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
  body:    '"Manrope", "Inter Tight", system-ui, sans-serif',
  mono:    '"JetBrains Mono", "SF Mono", monospace',
};

const DOMAINES = [
  { code: 'TOUS',      nom: 'Clos Réservé',                short: 'Groupe',     accent: C.gold,     numeral: '—'  },
  { code: 'VIALLET',   nom: 'Maison Viallet',              short: 'Viallet',    accent: C.gold,     numeral: 'I'  },
  { code: 'QUENARD',   nom: 'Les Fils de René Quenard',    short: 'Quenard',    accent: C.copper,   numeral: 'II' },
  { code: 'BOUVET',    nom: 'Bouvet',                      short: 'Bouvet',     accent: C.sage,     numeral: 'III'},
  { code: 'ROCAILLES', nom: 'Les Rocailles',               short: 'Rocailles',  accent: C.burgundy, numeral: 'IV' },
  { code: 'PERRIER',   nom: 'Perrier',                     short: 'Perrier',    accent: C.steel,    numeral: 'V'  },
];

const KPI_BY_DOMAINE = {
  TOUS:      { stockVrac: 3550, bouteilles: 480000, ca: 520, marge: 38.4, drmEnAttente: 2 },
  VIALLET:   { stockVrac:  850, bouteilles: 145000, ca: 182, marge: 41.2, drmEnAttente: 0 },
  QUENARD:   { stockVrac:  720, bouteilles: 102000, ca: 114, marge: 39.8, drmEnAttente: 1 },
  BOUVET:    { stockVrac:  580, bouteilles:  64000, ca:  52, marge: 33.5, drmEnAttente: 0 },
  ROCAILLES: { stockVrac:  680, bouteilles:  91000, ca: 104, marge: 36.9, drmEnAttente: 1 },
  PERRIER:   { stockVrac:  720, bouteilles:  78000, ca:  68, marge: 35.7, drmEnAttente: 0 },
};

const MOIS = ['mai', 'juin', 'juil', 'août', 'sept', 'oct', 'nov', 'déc', 'janv', 'févr', 'mars', 'avr'];

const STOCK_VRAC_12M = MOIS.map((m, i) => {
  const facteurSaison = i < 5 ? 1 : (i < 7 ? 1.35 : 1.05);
  return {
    mois: m,
    Viallet:   Math.round(820 * facteurSaison + Math.sin(i) * 18),
    Quenard:   Math.round(700 * facteurSaison + Math.cos(i) * 14),
    Bouvet:    Math.round(560 * facteurSaison + Math.sin(i*1.2) * 10),
    Rocailles: Math.round(660 * facteurSaison + Math.cos(i*0.8) * 12),
    Perrier:   Math.round(700 * facteurSaison + Math.sin(i*1.4) * 14),
  };
});

const CA_PAR_DOMAINE = [
  { domaine: 'Viallet',   ca: 182, accent: C.gold     },
  { domaine: 'Quenard',   ca: 114, accent: C.copper   },
  { domaine: 'Rocailles', ca: 104, accent: C.burgundy },
  { domaine: 'Perrier',   ca:  68, accent: C.steel    },
  { domaine: 'Bouvet',    ca:  52, accent: C.sage     },
];

const REPARTITION_AOP = [
  { aop: 'Vin de Savoie',        hl: 1820, color: C.gold },
  { aop: 'Roussette de Savoie',  hl:  680, color: C.copper },
  { aop: 'Crémant de Savoie',    hl:  420, color: C.sage },
  { aop: 'Chignin-Bergeron',     hl:  340, color: C.burgundy },
  { aop: 'Vin de France',        hl:  290, color: C.steel },
];

const DRM_STATUT = [
  { code: 'VIALLET',   domaine: 'Maison Viallet',           accise: 'FR012345', periode: 'mars 2026', statut: 'envoyee', ecart: '+0,12 hl' },
  { code: 'QUENARD',   domaine: 'Les Fils de René Quenard', accise: 'FR012346', periode: 'mars 2026', statut: 'attente', ecart: '−2,40 hl' },
  { code: 'BOUVET',    domaine: 'Bouvet',                   accise: 'FR012347', periode: 'mars 2026', statut: 'envoyee', ecart: '0,00 hl'  },
  { code: 'ROCAILLES', domaine: 'Les Rocailles',            accise: 'FR012348', periode: 'mars 2026', statut: 'brouillon', ecart: '+0,85 hl' },
  { code: 'PERRIER',   domaine: 'Perrier',                  accise: 'FR012349', periode: 'mars 2026', statut: 'envoyee', ecart: '−0,30 hl' },
];

const ACTIVITE = [
  { h: '14:42', dom: 'QUENARD',   action: 'Soutirage',          detail: 'C12 → C18 · Lot QUE-LV-2025-007 · 42,3 hl', user: 'M. Bertrand' },
  { h: '11:18', dom: 'VIALLET',   action: 'Mise en bouteille',  detail: 'L\'Hermine 2024 · Lot VIA-MISE-2026-04-002 · 4 200 cols', user: 'D. Lamy' },
  { h: '10:05', dom: 'ROCAILLES', action: 'Analyse œnologique', detail: 'ROC-LV-2025-014 · pH 3,18 · SO₂ libre 28 mg/L', user: 'Lab Œno-Service' },
  { h: '09:30', dom: 'PERRIER',   action: 'Réception matières', detail: '12 600 capsules CRD VTAOP rouge', user: 'Magasin' },
  { h: '08:45', dom: 'BOUVET',    action: 'Sulfitage',          detail: 'Cuve B07 · 4 g/hL · Lot BOU-LV-2025-003', user: 'Y. Tissot' },
  { h: '08:12', dom: 'VIALLET',   action: 'Expédition DAE',     detail: 'DAE 26FR042… · Caviste Le Bouchon Lyonnais · 96 cols', user: 'G. Rivard' },
];

const ALERTES = [
  { gravite: 'haute', dom: 'QUENARD',   sujet: 'Stock CRD VTAOP blanc',   detail: '1 240 unités — sous le seuil de 2 000' },
  { gravite: 'moyenne', dom: 'PERRIER', sujet: 'BBD < 6 mois',            detail: 'Perle de Savoie 2023 — 4 800 cols concernés' },
  { gravite: 'haute', dom: 'QUENARD',   sujet: 'Écart d\'inventaire',     detail: '−2,40 hl sur lot QUE-LV-2024-012 (Mondeuse)' },
  { gravite: 'basse', dom: 'ROCAILLES', sujet: 'DRM mars en brouillon',   detail: 'À valider avant le 5 avril' },
];

// ==========================================================================
// COMPOSANTS UTILITAIRES
// ==========================================================================
const Tracked = ({ children, size = 11, color = C.creamFaint, weight = 500 }) => (
  <span style={{
    fontFamily: FONTS.body, fontSize: size, color, fontWeight: weight,
    letterSpacing: '0.18em', textTransform: 'uppercase',
  }}>{children}</span>
);

const Numeral = ({ children, size = 56, color = C.cream, weight = 300 }) => (
  <span style={{
    fontFamily: FONTS.display, fontSize: size, color, fontWeight: weight,
    lineHeight: 1, letterSpacing: '-0.02em', fontFeatureSettings: '"lnum"',
  }}>{children}</span>
);

const HairlineDivider = ({ vertical = false }) => (
  <div style={{
    background: C.border,
    width: vertical ? 1 : '100%',
    height: vertical ? '100%' : 1,
  }} />
);

const Header = () => (
  <header className="px-10 py-7 flex items-center justify-between"
          style={{ borderBottom: `1px solid ${C.border}`, background: C.inkDeep }}>
    <div className="flex items-center gap-5">
      <div className="flex items-center justify-center" style={{
        width: 48, height: 48, border: `1px solid ${C.gold}`, color: C.gold,
      }}>
        <Mountain size={22} strokeWidth={1.2} />
      </div>
      <div>
        <div style={{
          fontFamily: FONTS.display, fontSize: 24, color: C.cream,
          fontWeight: 400, letterSpacing: '0.02em', lineHeight: 1,
        }}>Clos Réservé</div>
        <div className="mt-1.5">
          <Tracked size={10} color={C.creamFaint}>Pilotage des cinq domaines · Savoie</Tracked>
        </div>
      </div>
    </div>
    <div className="flex items-center gap-8">
      <div className="text-right">
        <div style={{ fontFamily: FONTS.body, fontSize: 13, color: C.creamDim }}>
          Samedi 25 avril 2026
        </div>
        <div className="mt-0.5">
          <Tracked size={9}>Exercice 2025·26</Tracked>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center" style={{
          width: 36, height: 36, borderRadius: '50%',
          background: C.card, border: `1px solid ${C.border}`,
          fontFamily: FONTS.display, fontSize: 13, color: C.gold, fontWeight: 500,
        }}>GC</div>
        <div>
          <div style={{ fontFamily: FONTS.body, fontSize: 13, color: C.cream }}>Guy Chifflot</div>
          <div style={{ fontFamily: FONTS.body, fontSize: 11, color: C.creamFaint }}>
            Présidence · Tous domaines
          </div>
        </div>
      </div>
    </div>
  </header>
);

const DomainSelector = ({ selected, onSelect }) => (
  <div className="px-10 py-5 flex items-stretch gap-0"
       style={{ borderBottom: `1px solid ${C.border}`, background: C.ink }}>
    {DOMAINES.map((d, i) => {
      const isActive = selected === d.code;
      return (
        <button key={d.code} onClick={() => onSelect(d.code)}
          className="flex-1 text-left px-5 py-3 transition-all duration-300"
          style={{
            borderRight: i < DOMAINES.length - 1 ? `1px solid ${C.border}` : 'none',
            borderTop: `2px solid ${isActive ? d.accent : 'transparent'}`,
            background: isActive ? C.card : 'transparent', cursor: 'pointer',
          }}>
          <div className="flex items-baseline gap-3">
            <span style={{
              fontFamily: FONTS.display, fontSize: 13,
              color: isActive ? d.accent : C.creamFaint,
              fontStyle: 'italic', fontWeight: 400, minWidth: 28,
            }}>{d.numeral}</span>
            <div>
              <div style={{
                fontFamily: FONTS.display, fontSize: 16,
                color: isActive ? C.cream : C.creamDim,
                fontWeight: 400, letterSpacing: '-0.01em',
              }}>{d.short}</div>
              <div className="mt-0.5">
                <Tracked size={9} color={isActive ? d.accent : C.creamFaint}>
                  {d.code === 'TOUS' ? 'Vue consolidée' : `Domaine n° ${d.numeral}`}
                </Tracked>
              </div>
            </div>
          </div>
        </button>
      );
    })}
  </div>
);

const KpiCard = ({ label, value, unit, sub, trend, icon: Icon, accent }) => (
  <div className="p-7 relative" style={{
    background: C.card, border: `1px solid ${C.border}`,
    borderLeft: `2px solid ${accent || C.gold}`,
  }}>
    <div className="flex items-start justify-between mb-7">
      <Tracked size={10}>{label}</Tracked>
      {Icon && <Icon size={16} strokeWidth={1.3} color={C.creamFaint} />}
    </div>
    <div className="flex items-baseline gap-2">
      <Numeral size={44} color={C.cream} weight={300}>{value}</Numeral>
      {unit && (
        <span style={{
          fontFamily: FONTS.display, fontSize: 16, color: C.creamDim,
          fontWeight: 300, fontStyle: 'italic',
        }}>{unit}</span>
      )}
    </div>
    {(sub || trend) && (
      <div className="mt-4 pt-3 flex items-center gap-2"
           style={{ borderTop: `1px solid ${C.border}` }}>
        {trend && (
          <span className="flex items-center gap-1" style={{
            fontFamily: FONTS.body, fontSize: 11,
            color: trend.dir === 'up' ? C.sage : C.burgundy,
          }}>
            {trend.dir === 'up'
              ? <ArrowUpRight size={12} strokeWidth={1.5} />
              : <ArrowDownRight size={12} strokeWidth={1.5} />}
            {trend.value}
          </span>
        )}
        {sub && (
          <span style={{ fontFamily: FONTS.body, fontSize: 11, color: C.creamFaint }}>
            {sub}
          </span>
        )}
      </div>
    )}
  </div>
);

const SectionTitle = ({ kicker, title, action, actionHref }) => {
  const ActionEl = ({ children }) =>
    actionHref
      ? <Link href={actionHref} className="flex items-center gap-1 transition-opacity hover:opacity-70" style={{
          fontFamily: FONTS.body, fontSize: 11, color: C.gold,
          letterSpacing: '0.1em', textTransform: 'uppercase',
        }}>{children}</Link>
      : <button className="flex items-center gap-1 transition-opacity hover:opacity-70" style={{
          fontFamily: FONTS.body, fontSize: 11, color: C.gold,
          letterSpacing: '0.1em', textTransform: 'uppercase',
          background: 'none', border: 'none', cursor: 'pointer',
        }}>{children}</button>;

  return (
    <div className="flex items-end justify-between mb-5">
      <div>
        <Tracked size={10}>{kicker}</Tracked>
        <div className="mt-1" style={{
          fontFamily: FONTS.display, fontSize: 22, color: C.cream,
          fontWeight: 400, letterSpacing: '-0.01em',
        }}>{title}</div>
      </div>
      {action && (
        <ActionEl>
          {action} <ChevronRight size={12} strokeWidth={1.5} />
        </ActionEl>
      )}
    </div>
  );
};

const Card = ({ children, className = '', noPadding = false }) => (
  <div className={className} style={{
    background: C.card, border: `1px solid ${C.border}`,
    padding: noPadding ? 0 : 28,
  }}>{children}</div>
);

// ==========================================================================
// CHARTS
// ==========================================================================
const StockVracChart = ({ selected }) => {
  const isAll = selected === 'TOUS';
  const data = STOCK_VRAC_12M.map(m => ({
    mois: m.mois,
    total: isAll ? m.Viallet + m.Quenard + m.Bouvet + m.Rocailles + m.Perrier
                 : m[DOMAINES.find(d => d.code === selected)?.short],
  }));

  return (
    <ResponsiveContainer width="100%" height={240}>
      <AreaChart data={data} margin={{ top: 5, right: 8, left: -8, bottom: 0 }}>
        <defs>
          <linearGradient id="stockGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"  stopColor={C.gold} stopOpacity={0.32} />
            <stop offset="100%" stopColor={C.gold} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke={C.border} strokeDasharray="2 4" vertical={false} />
        <XAxis dataKey="mois"
               tick={{ fill: C.creamFaint, fontSize: 11, fontFamily: FONTS.body }}
               axisLine={{ stroke: C.border }} tickLine={false} />
        <YAxis tick={{ fill: C.creamFaint, fontSize: 11, fontFamily: FONTS.body }}
               axisLine={false} tickLine={false} />
        <Tooltip
          contentStyle={{
            background: C.inkDeep, border: `1px solid ${C.gold}`,
            fontFamily: FONTS.body, fontSize: 12, color: C.cream, padding: '8px 12px',
          }}
          labelStyle={{ color: C.gold, fontFamily: FONTS.display, fontStyle: 'italic' }}
          formatter={(v) => [`${v} hl`, 'Stock vrac']}
        />
        <Area type="monotone" dataKey="total" stroke={C.gold}
              strokeWidth={1.5} fill="url(#stockGrad)" />
      </AreaChart>
    </ResponsiveContainer>
  );
};

const CaParDomaineChart = () => (
  <ResponsiveContainer width="100%" height={240}>
    <BarChart data={CA_PAR_DOMAINE} margin={{ top: 5, right: 8, left: -8, bottom: 0 }}>
      <CartesianGrid stroke={C.border} strokeDasharray="2 4" vertical={false} />
      <XAxis dataKey="domaine"
             tick={{ fill: C.creamFaint, fontSize: 11, fontFamily: FONTS.body }}
             axisLine={{ stroke: C.border }} tickLine={false} />
      <YAxis tick={{ fill: C.creamFaint, fontSize: 11, fontFamily: FONTS.body }}
             axisLine={false} tickLine={false}
             tickFormatter={(v) => `${v}k€`} />
      <Tooltip
        cursor={{ fill: C.cardEdge }}
        contentStyle={{
          background: C.inkDeep, border: `1px solid ${C.gold}`,
          fontFamily: FONTS.body, fontSize: 12, color: C.cream, padding: '8px 12px',
        }}
        labelStyle={{ color: C.gold, fontFamily: FONTS.display, fontStyle: 'italic' }}
        formatter={(v) => [`${v} k€`, 'CA HT']}
      />
      <Bar dataKey="ca" radius={[2, 2, 0, 0]}>
        {CA_PAR_DOMAINE.map((d, i) => <Cell key={i} fill={d.accent} />)}
      </Bar>
    </BarChart>
  </ResponsiveContainer>
);

const RepartitionAop = () => {
  return (
    <div className="flex items-center gap-8">
      <ResponsiveContainer width={180} height={180}>
        <PieChart>
          <Pie data={REPARTITION_AOP} dataKey="hl" innerRadius={50} outerRadius={80}
               stroke={C.card} strokeWidth={2} startAngle={90} endAngle={-270}>
            {REPARTITION_AOP.map((r, i) => <Cell key={i} fill={r.color} />)}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="flex-1 space-y-3">
        {REPARTITION_AOP.map((r, i) => (
          <div key={i} className="flex items-center gap-3">
            <div style={{ width: 8, height: 8, background: r.color }} />
            <div className="flex-1 flex items-baseline justify-between">
              <span style={{ fontFamily: FONTS.body, fontSize: 12, color: C.creamDim }}>
                {r.aop}
              </span>
              <span style={{
                fontFamily: FONTS.display, fontSize: 14, color: C.cream,
                fontFeatureSettings: '"lnum"', fontWeight: 400,
              }}>
                {r.hl} <span style={{
                  fontSize: 11, color: C.creamFaint, fontStyle: 'italic',
                }}>hl</span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ==========================================================================
// TABLE DRM (avec liens vers /drm)
// ==========================================================================
const DrmTable = () => {
  const statutMap = {
    envoyee:   { label: 'Envoyée',    color: C.sage,     dot: C.sage     },
    attente:   { label: 'En attente', color: C.copper,   dot: C.copper   },
    brouillon: { label: 'Brouillon',  color: C.steel,    dot: C.steel    },
  };
  return (
    <div>
      {DRM_STATUT.map((row, i) => {
        const s = statutMap[row.statut];
        const ecartNeg = row.ecart.startsWith('−');
        const isQuenard = row.code === 'QUENARD';
        const Wrapper = isQuenard ? Link : 'div';
        const wrapperProps = isQuenard
          ? { href: '/drm', className: 'flex items-center justify-between py-3 transition-colors hover:bg-white/5' }
          : { className: 'flex items-center justify-between py-3' };
        return (
          <Wrapper key={i} {...wrapperProps}
            style={{ borderBottom: i < DRM_STATUT.length - 1 ? `1px solid ${C.border}` : 'none' }}>
            <div className="flex items-center gap-3 flex-1">
              <CircleDot size={8} fill={s.dot} stroke="none" />
              <div>
                <div style={{
                  fontFamily: FONTS.display, fontSize: 14,
                  color: isQuenard ? C.gold : C.cream, fontWeight: 400,
                }}>
                  {row.domaine}
                  {isQuenard && (
                    <ChevronRight size={12} className="inline ml-1" color={C.gold} strokeWidth={1.5} />
                  )}
                </div>
                <div className="mt-0.5" style={{
                  fontFamily: FONTS.mono, fontSize: 10, color: C.creamFaint, letterSpacing: '0.05em',
                }}>{row.accise} · {row.periode}</div>
              </div>
            </div>
            <div className="text-right" style={{ minWidth: 90 }}>
              <div style={{
                fontFamily: FONTS.body, fontSize: 11, color: s.color,
                letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 500,
              }}>{s.label}</div>
              <div className="mt-0.5" style={{
                fontFamily: FONTS.mono, fontSize: 11,
                color: ecartNeg ? C.burgundy : C.creamDim, fontFeatureSettings: '"tnum"',
              }}>{row.ecart}</div>
            </div>
          </Wrapper>
        );
      })}
    </div>
  );
};

const ActiviteList = () => (
  <div>
    {ACTIVITE.map((a, i) => {
      const dom = DOMAINES.find(d => d.code === a.dom);
      return (
        <div key={i} className="flex gap-4 py-3" style={{
          borderBottom: i < ACTIVITE.length - 1 ? `1px solid ${C.border}` : 'none',
        }}>
          <div className="text-right" style={{ minWidth: 48 }}>
            <div style={{
              fontFamily: FONTS.mono, fontSize: 11, color: C.creamFaint,
              fontFeatureSettings: '"tnum"',
            }}>{a.h}</div>
          </div>
          <div style={{ width: 1, background: C.border }} />
          <div className="flex-1">
            <div className="flex items-baseline gap-2">
              <div style={{
                fontFamily: FONTS.display, fontSize: 14, color: C.cream, fontWeight: 400,
              }}>{a.action}</div>
              <div style={{
                fontFamily: FONTS.body, fontSize: 10, color: dom.accent,
                letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 600,
              }}>{dom.short}</div>
            </div>
            <div className="mt-1" style={{
              fontFamily: FONTS.body, fontSize: 12, color: C.creamDim, lineHeight: 1.4,
            }}>{a.detail}</div>
            <div className="mt-1" style={{
              fontFamily: FONTS.body, fontSize: 10, color: C.creamFaint, fontStyle: 'italic',
            }}>{a.user}</div>
          </div>
        </div>
      );
    })}
  </div>
);

const AlertesBlock = () => {
  const colorMap = { haute: C.burgundy, moyenne: C.copper, basse: C.steel };
  return (
    <div className="space-y-3">
      {ALERTES.map((a, i) => {
        const dom = DOMAINES.find(d => d.code === a.dom);
        return (
          <div key={i} className="p-4 flex items-start gap-3" style={{
            background: C.inkDeep, border: `1px solid ${C.border}`,
            borderLeft: `2px solid ${colorMap[a.gravite]}`,
          }}>
            <AlertTriangle size={14} strokeWidth={1.4}
                           color={colorMap[a.gravite]} className="mt-0.5" />
            <div className="flex-1">
              <div className="flex items-baseline justify-between">
                <span style={{
                  fontFamily: FONTS.display, fontSize: 13, color: C.cream, fontWeight: 400,
                }}>{a.sujet}</span>
                <span style={{
                  fontFamily: FONTS.body, fontSize: 9, color: dom.accent,
                  letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 600,
                }}>{dom.short}</span>
              </div>
              <div className="mt-1" style={{
                fontFamily: FONTS.body, fontSize: 11, color: C.creamDim, lineHeight: 1.4,
              }}>{a.detail}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

const Footer = () => (
  <div className="px-10 py-6 flex items-center justify-between" style={{
    borderTop: `1px solid ${C.border}`, background: C.inkDeep,
  }}>
    <div style={{
      fontFamily: FONTS.display, fontSize: 12, color: C.creamFaint, fontStyle: 'italic',
    }}>
      « De la parcelle à la cave, de la cave à la table. »
    </div>
    <div className="flex items-center gap-6">
      <Tracked size={9}>v 1.0 · MVP</Tracked>
      <Tracked size={9}>Données mises à jour il y a 4 min</Tracked>
    </div>
  </div>
);

// ==========================================================================
// PAGE
// ==========================================================================
export default function ClosReserveDashboard() {
  const [selected, setSelected] = useState('TOUS');
  const kpi = KPI_BY_DOMAINE[selected];
  const dom = DOMAINES.find(d => d.code === selected);
  const isAll = selected === 'TOUS';

  return (
    <div style={{ background: C.ink, minHeight: '100vh', fontFamily: FONTS.body, color: C.cream }}>
      <Header />
      <DomainSelector selected={selected} onSelect={setSelected} />

      <div className="px-10 pt-10 pb-6 flex items-end justify-between">
        <div>
          <Tracked size={10}>Tableau de bord · Avril 2026</Tracked>
          <h1 className="mt-2" style={{
            fontFamily: FONTS.display, fontSize: 42, color: C.cream,
            fontWeight: 300, letterSpacing: '-0.02em', lineHeight: 1,
          }}>{dom.nom}</h1>
          <div className="mt-3" style={{
            fontFamily: FONTS.display, fontSize: 14, color: C.creamDim,
            fontStyle: 'italic', fontWeight: 300,
          }}>
            {isAll
              ? 'Vue consolidée des cinq domaines · holding Clos Réservé'
              : `Domaine n° ${dom.numeral} · périmètre individuel`}
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-right">
            <Tracked size={9}>Période fiscale</Tracked>
            <div className="mt-1" style={{
              fontFamily: FONTS.display, fontSize: 16, color: C.cream, fontWeight: 400,
            }}>Mars 2026</div>
          </div>
          <HairlineDivider vertical />
          <Link href="/marges" className="px-5 py-2.5 transition-colors inline-block" style={{
            background: 'transparent', border: `1px solid ${C.border}`, color: C.creamDim,
            fontFamily: FONTS.body, fontSize: 11, letterSpacing: '0.14em',
            textTransform: 'uppercase', fontWeight: 500,
          }}>Analyser les marges</Link>
          <Link href="/drm" className="px-5 py-2.5 transition-colors inline-block" style={{
            background: 'transparent', border: `1px solid ${C.gold}`, color: C.gold,
            fontFamily: FONTS.body, fontSize: 11, letterSpacing: '0.14em',
            textTransform: 'uppercase', fontWeight: 500,
          }}>Générer DRM</Link>
        </div>
      </div>

      <div className="px-10 grid grid-cols-4 gap-5">
        <KpiCard label="Stock vrac" value={kpi.stockVrac.toLocaleString('fr-FR')} unit="hl"
          sub="à date" trend={{ dir: 'up', value: '+4,2 %' }} icon={Wine} accent={dom.accent} />
        <KpiCard label="Bouteilles en stock" value={(kpi.bouteilles / 1000).toFixed(0)} unit="K cols"
          sub={`${kpi.bouteilles.toLocaleString('fr-FR')} unités`} icon={Package} accent={dom.accent} />
        <KpiCard label="CA mois en cours" value={kpi.ca} unit="K€ HT"
          trend={{ dir: 'up', value: '+8,7 %' }} sub="vs avril 2025"
          icon={TrendingUp} accent={dom.accent} />
        <KpiCard label="DRM"
          value={isAll ? `${5 - kpi.drmEnAttente}/5` : (kpi.drmEnAttente === 0 ? 'À jour' : 'À valider')}
          sub={isAll ? `${kpi.drmEnAttente} en attente de validation` : 'mars 2026'}
          icon={FileCheck2} accent={kpi.drmEnAttente > 0 ? C.copper : C.sage} />
      </div>

      <div className="px-10 mt-10 grid grid-cols-3 gap-5">
        <Card className="col-span-2">
          <SectionTitle kicker="Évolution sur douze mois" title="Stock vrac" action="Détail" />
          <StockVracChart selected={selected} />
        </Card>
        <Card>
          <SectionTitle kicker="Mois en cours" title="Chiffre d'affaires" />
          <CaParDomaineChart />
        </Card>
      </div>

      <div className="px-10 mt-5 grid grid-cols-3 gap-5">
        <Card>
          <SectionTitle kicker="Cinq déclarations · cinq agréments"
            title="État des DRM" action="Voir Quenard" actionHref="/drm" />
          <DrmTable />
        </Card>
        <Card>
          <SectionTitle kicker="Journal · aujourd'hui"
            title="Activité de cave" action="Tout voir" />
          <ActiviteList />
        </Card>
        <div className="space-y-5">
          <Card>
            <SectionTitle kicker="Stock vrac par appellation" title="Répartition AOP" />
            <RepartitionAop />
          </Card>
          <Card>
            <SectionTitle kicker="À traiter" title="Alertes" />
            <AlertesBlock />
          </Card>
        </div>
      </div>

      <div className="h-12" />
      <Footer />
    </div>
  );
}
