'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ChevronRight, FileText, Download, FileCheck2, AlertTriangle,
  CircleDot, Mountain, Check, Lock, Clock, ShieldCheck,
  ArrowDownToLine, Eye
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
  zoneEntree: 'rgba(122,139,111,0.05)',
  zoneSortie: 'rgba(176,122,74,0.05)',
};

const FONTS = {
  display: '"Fraunces", "Cormorant Garamond", Georgia, serif',
  body:    '"Manrope", system-ui, sans-serif',
  mono:    '"JetBrains Mono", "SF Mono", monospace',
};

// ==========================================================================
// DONNÉES DRM — QUENARD MARS 2026
// ==========================================================================
const DRM = {
  domaine:        'Les Fils de René Quenard',
  domaineCode:    'QUENARD',
  domaineNumeral: 'II',
  numeroAccise:   'FR012346',
  numeroSiret:    '412 345 678 00012',
  adresse:        '73800 Chignin · Savoie',
  periode:        'Mars 2026',
  periodeCode:    '2026-03',
  statut:         'attente',
  dateGeneration: '4 avril 2026 · 09 h 14',
  echeance:       '10 avril 2026',
  generePar:      'Consolidation automatique',
};

const STOCK_RECAP = {
  debut:        642.18, entrees: 78.50, sorties: 89.32,
  finTheorique: 631.36, finPhysique: 628.96, ecart: -2.40,
};

const LIGNES = [
  { cat:'VTAOP',  aop:'Vin de Savoie Chignin',          couleur:'Blanc',
    debut:142.50, prod:0, livrDae:18.20, livrA:4.50, exp:0, pertes:0.08, autoC:0,
    finTh:119.72, finPh:119.72, ecart:0 },
  { cat:'VTAOP',  aop:'Vin de Savoie Chignin-Bergeron', couleur:'Blanc',
    debut:98.40,  prod:0, livrDae:12.60, livrA:2.40, exp:1.80, pertes:0.05, autoC:0,
    finTh:81.55,  finPh:81.55,  ecart:0 },
  { cat:'VTAOP',  aop:'Mondeuse de Savoie',             couleur:'Rouge',
    debut:112.30, prod:0, livrDae:14.30, livrA:3.20, exp:0, pertes:0.04, autoC:0,
    finTh:94.76,  finPh:92.36,  ecart:-2.40, alerte:true },
  { cat:'VTAOP',  aop:'Roussette de Savoie',            couleur:'Blanc',
    debut:76.20,  prod:0, livrDae:8.40, livrA:1.80, exp:0, pertes:0.03, autoC:0,
    finTh:65.97,  finPh:65.97,  ecart:0 },
  { cat:'VMQAOP', aop:'Crémant de Savoie',              couleur:'Blanc',
    debut:168.40, prod:78.50, livrDae:22.50, livrA:0, exp:0, pertes:0.06, autoC:0,
    finTh:224.34, finPh:224.34, ecart:0 },
  { cat:'VMQAOP', aop:'Crémant de Savoie',              couleur:'Rosé',
    debut:44.38,  prod:0, livrDae:0, livrA:0.65, exp:0, pertes:0.02, autoC:0,
    finTh:43.71,  finPh:43.71,  ecart:0 },
];

const DAE_EMIS = [
  { num:'26FR042185001', date:'06 mars', dest:'Le Bouchon Lyonnais',     ville:'Lyon 2ᵉ',     vol:4.32,  cat:'VTAOP' },
  { num:'26FR042192448', date:'12 mars', dest:'Caves Albert',            ville:'Annecy',      vol:7.85,  cat:'VMQAOP' },
  { num:'26FR042204771', date:'18 mars', dest:'L\'Étape Gourmande',      ville:'Chambéry',    vol:3.20,  cat:'VTAOP' },
  { num:'26FR042218903', date:'24 mars', dest:'Cellier des Alpes',       ville:'Grenoble',    vol:12.60, cat:'VTAOP' },
  { num:'26FR042225167', date:'27 mars', dest:'Maison Viallet (intra)',  ville:'Les Marches', vol:24.80, cat:'VMQAOP' },
  { num:'26FR042231084', date:'30 mars', dest:'Domaine Lafont',          ville:'Bordeaux',    vol:1.83,  cat:'VTAOP' },
];

const CRD = [
  { type:'CRD VTAOP rouge',  debut:8500,  recus:0,    consommes:1840, fin:6660 },
  { type:'CRD VTAOP blanc',  debut:12200, recus:0,    consommes:3920, fin:8280 },
  { type:'CRD VMQAOP',       debut:5800,  recus:2000, consommes:2980, fin:4820 },
];

const PERTES = [
  { date:'08 mars', motif:'Évaporation barriques · élevage chai 2',     vol:0.18, cat:'VTAOP rouge'   },
  { date:'15 mars', motif:'Soutirage · résidus de lies',                vol:0.05, cat:'VTAOP blanc'   },
  { date:'22 mars', motif:'Évaporation foudre n°3',                     vol:0.03, cat:'VTAOP blanc'   },
  { date:'28 mars', motif:'Mise — non-conformité (verre)',              vol:0.02, cat:'VMQAOP blanc'  },
];

// ==========================================================================
// HELPERS
// ==========================================================================
const fmt = (v, dec = 2) => v.toLocaleString('fr-FR', {
  minimumFractionDigits: dec, maximumFractionDigits: dec,
});
const fmtInt = (v) => v.toLocaleString('fr-FR');

const Tracked = ({ children, size = 11, color = C.creamFaint, weight = 500 }) => (
  <span style={{
    fontFamily: FONTS.body, fontSize: size, color, fontWeight: weight,
    letterSpacing: '0.18em', textTransform: 'uppercase',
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
// HEADER avec breadcrumb cliquable vers /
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
          letterSpacing: '0.01em', transition: 'color 200ms',
        }} className="hover:text-yellow-400">Clos Réservé</Link>
        <ChevronRight size={12} color={C.creamFaint} strokeWidth={1.4} />
        <span style={{ color: C.creamDim }}>Quenard</span>
        <ChevronRight size={12} color={C.creamFaint} strokeWidth={1.4} />
        <span style={{ color: C.creamDim }}>Déclarations · DRM</span>
        <ChevronRight size={12} color={C.creamFaint} strokeWidth={1.4} />
        <span style={{ color: C.cream }}>Mars 2026</span>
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

const StatusPill = ({ statut }) => {
  const map = {
    brouillon: { label: 'Brouillon',  color: C.steel,    bg: 'rgba(92,112,136,0.12)'  },
    attente:   { label: 'À valider',  color: C.copper,   bg: 'rgba(176,122,74,0.12)'  },
    validee:   { label: 'Validée',    color: C.gold,     bg: 'rgba(201,169,97,0.12)'  },
    envoyee:   { label: 'Envoyée',    color: C.sage,     bg: 'rgba(122,139,111,0.12)' },
  };
  const s = map[statut];
  return (
    <span className="inline-flex items-center gap-2 px-3 py-1.5" style={{
      background: s.bg, border: `1px solid ${s.color}`,
    }}>
      <CircleDot size={8} fill={s.color} stroke="none" />
      <span style={{
        fontFamily: FONTS.body, fontSize: 10, color: s.color,
        letterSpacing: '0.16em', textTransform: 'uppercase', fontWeight: 600,
      }}>{s.label}</span>
    </span>
  );
};

const DocumentHeader = () => (
  <div className="px-10 pt-10 pb-8" style={{ borderBottom: `1px solid ${C.border}` }}>
    <div className="flex items-start justify-between gap-12">
      <div className="flex-1">
        <div className="flex items-center gap-3 mb-3">
          <Tracked size={10}>Déclaration récapitulative mensuelle</Tracked>
          <div style={{ width: 24, height: 1, background: C.border }} />
          <Tracked size={10}>Domaine n° {DRM.domaineNumeral}</Tracked>
        </div>
        <h1 style={{
          fontFamily: FONTS.display, fontSize: 46, color: C.cream,
          fontWeight: 300, letterSpacing: '-0.02em', lineHeight: 1,
        }}>{DRM.domaine}</h1>
        <div className="mt-3 flex items-baseline gap-3">
          <span style={{
            fontFamily: FONTS.display, fontSize: 22, color: C.gold,
            fontStyle: 'italic', fontWeight: 400,
          }}>{DRM.periode}</span>
          <span style={{ fontFamily: FONTS.body, fontSize: 12, color: C.creamFaint }}>
            · Période fiscale {DRM.periodeCode}
          </span>
        </div>
      </div>
      <div className="flex items-start gap-10">
        <div>
          <Tracked size={9}>Numéro d'accise</Tracked>
          <div className="mt-1.5" style={{
            fontFamily: FONTS.mono, fontSize: 16, color: C.cream, letterSpacing: '0.04em',
          }}>{DRM.numeroAccise}</div>
          <div className="mt-2" style={{ fontFamily: FONTS.body, fontSize: 11, color: C.creamFaint }}>
            SIRET {DRM.numeroSiret}
          </div>
          <div style={{ fontFamily: FONTS.body, fontSize: 11, color: C.creamFaint }}>
            {DRM.adresse}
          </div>
        </div>
        <div style={{ width: 1, background: C.border, alignSelf: 'stretch' }} />
        <div className="text-right">
          <div className="mb-3"><StatusPill statut={DRM.statut} /></div>
          <div style={{ fontFamily: FONTS.body, fontSize: 11, color: C.creamFaint }}>Générée le</div>
          <div style={{ fontFamily: FONTS.body, fontSize: 12, color: C.creamDim }}>{DRM.dateGeneration}</div>
          <div className="mt-2" style={{ fontFamily: FONTS.body, fontSize: 11, color: C.creamFaint }}>
            Échéance ProDouane
          </div>
          <div style={{ fontFamily: FONTS.body, fontSize: 12, color: C.gold, fontWeight: 500 }}>
            {DRM.echeance}
          </div>
        </div>
      </div>
    </div>
  </div>
);

const ActionButton = ({ icon: Icon, label }) => (
  <button className="flex items-center gap-2 px-3 py-2 transition-colors" style={{
    background: 'transparent', border: `1px solid ${C.border}`, color: C.creamDim,
    fontFamily: FONTS.body, fontSize: 11, letterSpacing: '0.1em',
    textTransform: 'uppercase', cursor: 'pointer', fontWeight: 500,
  }}>
    <Icon size={12} strokeWidth={1.4} />
    {label}
  </button>
);

const ActionBar = ({ onValidate }) => (
  <div className="px-10 py-4 flex items-center justify-between" style={{
    borderBottom: `1px solid ${C.border}`, background: C.cardSoft,
  }}>
    <div className="flex items-center gap-2">
      <ActionButton icon={Eye} label="Aperçu PDF" />
      <ActionButton icon={Download} label="Export CSV ProDouane" />
      <ActionButton icon={ArrowDownToLine} label="Export XML" />
      <ActionButton icon={FileText} label="Annexes" />
    </div>
    <div className="flex items-center gap-3">
      <span className="flex items-center gap-2" style={{
        fontFamily: FONTS.body, fontSize: 11, color: C.creamFaint,
      }}>
        <Clock size={12} strokeWidth={1.4} />
        Échéance dans 6 jours
      </span>
      <button onClick={onValidate} className="flex items-center gap-2 px-5 py-2.5 transition-all" style={{
        background: C.gold, color: C.inkDeep, border: `1px solid ${C.gold}`,
        fontFamily: FONTS.body, fontSize: 11, letterSpacing: '0.16em',
        textTransform: 'uppercase', fontWeight: 700, cursor: 'pointer',
      }}>
        <ShieldCheck size={14} strokeWidth={1.8} />
        Valider la DRM
      </button>
    </div>
  </div>
);

const AlertBanner = () => (
  <div className="mx-10 mt-8 p-5 flex items-start gap-4" style={{
    background: 'rgba(156,61,61,0.07)', border: `1px solid ${C.burgundy}`,
    borderLeft: `3px solid ${C.burgundy}`,
  }}>
    <AlertTriangle size={20} strokeWidth={1.4} color={C.burgundy} className="mt-0.5" />
    <div className="flex-1">
      <div style={{
        fontFamily: FONTS.display, fontSize: 16, color: C.cream, fontWeight: 500,
      }}>Écart d'inventaire à justifier avant validation</div>
      <div className="mt-1.5" style={{
        fontFamily: FONTS.body, fontSize: 13, color: C.creamDim, lineHeight: 1.5,
      }}>
        Une différence de <Mono size={13} color={C.burgundy}>−2,40 hl</Mono> a été constatée
        sur la <strong style={{ color: C.cream, fontWeight: 600 }}>Mondeuse de Savoie (rouge)</strong> —
        lot QUE-LV-2024-012. Stock physique <Mono size={13}>92,36 hl</Mono> contre
        un théorique de <Mono size={13}>94,76 hl</Mono>. Une justification est requise
        (perte non déclarée, erreur d'inventaire, dégustation, casse) avant la transmission ProDouane.
      </div>
    </div>
    <button className="px-4 py-2 transition-colors flex-shrink-0" style={{
      background: 'transparent', border: `1px solid ${C.burgundy}`, color: C.burgundy,
      fontFamily: FONTS.body, fontSize: 11, letterSpacing: '0.14em',
      textTransform: 'uppercase', fontWeight: 600, cursor: 'pointer',
    }}>Justifier l'écart</button>
  </div>
);

const StockResume = () => {
  const items = [
    { label:'Stock début',         value: STOCK_RECAP.debut,        unit:'hl', color: C.creamDim },
    { label:'Total entrées',       value: STOCK_RECAP.entrees,      unit:'hl', color: C.sage,    sign:'+' },
    { label:'Total sorties',       value: STOCK_RECAP.sorties,      unit:'hl', color: C.copper,  sign:'−' },
    { label:'Stock fin théorique', value: STOCK_RECAP.finTheorique, unit:'hl', color: C.cream },
    { label:'Stock physique',      value: STOCK_RECAP.finPhysique,  unit:'hl', color: C.cream },
    { label:'Écart',               value: STOCK_RECAP.ecart,        unit:'hl', color: C.burgundy, isEcart: true },
  ];
  return (
    <div className="px-10 mt-8 grid grid-cols-6">
      {items.map((it, i) => (
        <div key={i} className="px-6 py-5" style={{
          borderRight: i < items.length - 1 ? `1px solid ${C.border}` : 'none',
        }}>
          <Tracked size={9}>{it.label}</Tracked>
          <div className="mt-3 flex items-baseline gap-1">
            {it.sign && <span style={{
              fontFamily: FONTS.display, fontSize: 22, color: it.color,
              fontWeight: 300, fontStyle: 'italic',
            }}>{it.sign}</span>}
            <span style={{
              fontFamily: FONTS.display, fontSize: 30, color: it.color,
              fontWeight: 300, letterSpacing: '-0.01em',
              fontFeatureSettings: '"lnum","tnum"',
            }}>{fmt(Math.abs(it.value))}</span>
            <span style={{
              fontFamily: FONTS.display, fontSize: 12, color: C.creamFaint, fontStyle: 'italic',
            }}>{it.unit}</span>
          </div>
          {it.isEcart && it.value !== 0 && (
            <div className="mt-1.5" style={{
              fontFamily: FONTS.body, fontSize: 10, color: C.burgundy,
              letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600,
            }}>À justifier</div>
          )}
        </div>
      ))}
    </div>
  );
};

const DrmTable = () => {
  const Th = ({ children, align = 'right', sub, zone }) => (
    <th className="py-3 px-3" style={{
      background: zone || 'transparent',
      borderBottom: `1px solid ${C.border}`,
      textAlign: align, verticalAlign: 'bottom',
    }}>
      <div style={{
        fontFamily: FONTS.body, fontSize: 9, color: C.creamFaint,
        letterSpacing: '0.16em', textTransform: 'uppercase', fontWeight: 600,
      }}>{children}</div>
      {sub && <div style={{
        fontFamily: FONTS.body, fontSize: 8, color: C.creamFaint, marginTop: 2, fontStyle: 'italic',
      }}>{sub}</div>}
    </th>
  );

  const Td = ({ children, align = 'right', zone }) => (
    <td className="py-3 px-3" style={{
      background: zone || 'transparent',
      borderBottom: `1px solid ${C.borderSoft}`,
      textAlign: align,
    }}>{children}</td>
  );

  const totaux = LIGNES.reduce((acc, l) => ({
    debut: acc.debut + l.debut, prod: acc.prod + l.prod,
    livrDae: acc.livrDae + l.livrDae, livrA: acc.livrA + l.livrA,
    exp: acc.exp + l.exp, pertes: acc.pertes + l.pertes,
    finTh: acc.finTh + l.finTh, finPh: acc.finPh + l.finPh, ecart: acc.ecart + l.ecart,
  }), { debut:0, prod:0, livrDae:0, livrA:0, exp:0, pertes:0, finTh:0, finPh:0, ecart:0 });

  return (
    <Card className="mx-10 mt-8" noPadding>
      <div className="px-7 pt-7 pb-5">
        <SectionTitle kicker="Ventilation par catégorie · AOP · couleur"
                      title="Détail comptable de la déclaration" />
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 1280 }}>
          <thead>
            <tr>
              <Th align="left">Catégorie</Th>
              <Th align="left">Appellation</Th>
              <Th align="left">Couleur</Th>
              <Th sub="hl">Stock début</Th>
              <Th sub="hl" zone={C.zoneEntree}>Production</Th>
              <Th sub="hl" zone={C.zoneEntree}>Acq. susp.</Th>
              <Th sub="hl" zone={C.zoneEntree}>Acq. DA</Th>
              <Th sub="hl" zone={C.zoneEntree}>∑ entrées</Th>
              <Th sub="hl" zone={C.zoneSortie}>Livr. DAE</Th>
              <Th sub="hl" zone={C.zoneSortie}>Livr. DA</Th>
              <Th sub="hl" zone={C.zoneSortie}>Export</Th>
              <Th sub="hl" zone={C.zoneSortie}>Pertes</Th>
              <Th sub="hl" zone={C.zoneSortie}>∑ sorties</Th>
              <Th sub="hl">Stock fin th.</Th>
              <Th sub="hl">Physique</Th>
              <Th sub="hl">Écart</Th>
            </tr>
          </thead>
          <tbody>
            {LIGNES.map((l, i) => {
              const tE = l.prod;
              const tS = l.livrDae + l.livrA + l.exp + l.pertes + l.autoC;
              return (
                <tr key={i} style={{
                  background: l.alerte ? 'rgba(156,61,61,0.06)' : 'transparent',
                }}>
                  <Td align="left">
                    <span style={{
                      fontFamily: FONTS.mono, fontSize: 11,
                      color: l.cat === 'VTAOP' ? C.gold : C.copper,
                      letterSpacing: '0.06em', fontWeight: 500,
                    }}>{l.cat}</span>
                  </Td>
                  <Td align="left">
                    <div style={{
                      fontFamily: FONTS.display, fontSize: 13, color: C.cream, fontWeight: 400,
                    }}>{l.aop}</div>
                  </Td>
                  <Td align="left">
                    <span style={{
                      fontFamily: FONTS.body, fontSize: 11, color: C.creamDim, fontStyle: 'italic',
                    }}>{l.couleur}</span>
                  </Td>
                  <Td><Mono>{fmt(l.debut)}</Mono></Td>
                  <Td zone={C.zoneEntree}><Mono dim={l.prod===0}>{l.prod===0?'—':fmt(l.prod)}</Mono></Td>
                  <Td zone={C.zoneEntree}><Mono dim>—</Mono></Td>
                  <Td zone={C.zoneEntree}><Mono dim>—</Mono></Td>
                  <Td zone={C.zoneEntree}>
                    <Mono color={tE>0?C.sage:C.creamFaint} dim={tE===0}>
                      {tE===0?'—':fmt(tE)}
                    </Mono>
                  </Td>
                  <Td zone={C.zoneSortie}><Mono dim={l.livrDae===0}>{l.livrDae===0?'—':fmt(l.livrDae)}</Mono></Td>
                  <Td zone={C.zoneSortie}><Mono dim={l.livrA===0}>{l.livrA===0?'—':fmt(l.livrA)}</Mono></Td>
                  <Td zone={C.zoneSortie}><Mono dim={l.exp===0}>{l.exp===0?'—':fmt(l.exp)}</Mono></Td>
                  <Td zone={C.zoneSortie}><Mono dim={l.pertes===0}>{l.pertes===0?'—':fmt(l.pertes)}</Mono></Td>
                  <Td zone={C.zoneSortie}>
                    <Mono color={tS>0?C.copper:C.creamFaint} dim={tS===0}>
                      {tS===0?'—':fmt(tS)}
                    </Mono>
                  </Td>
                  <Td><Mono>{fmt(l.finTh)}</Mono></Td>
                  <Td><Mono>{fmt(l.finPh)}</Mono></Td>
                  <Td>
                    {l.ecart === 0
                      ? <Mono dim>0,00</Mono>
                      : <Mono color={C.burgundy} weight={600}>
                          {l.ecart < 0 ? '−' : '+'}{fmt(Math.abs(l.ecart))}
                        </Mono>}
                  </Td>
                </tr>
              );
            })}
            <tr style={{ background: C.inkDeep }}>
              <Td align="left"><Tracked size={10} color={C.gold}>Totaux</Tracked></Td>
              <Td align="left" /><Td align="left" />
              <Td><Mono color={C.cream} size={13}>{fmt(totaux.debut)}</Mono></Td>
              <Td zone={C.zoneEntree}><Mono color={C.cream} size={13}>{fmt(totaux.prod)}</Mono></Td>
              <Td zone={C.zoneEntree}><Mono dim>—</Mono></Td>
              <Td zone={C.zoneEntree}><Mono dim>—</Mono></Td>
              <Td zone={C.zoneEntree}>
                <Mono color={C.sage} size={13} weight={600}>{fmt(STOCK_RECAP.entrees)}</Mono>
              </Td>
              <Td zone={C.zoneSortie}><Mono color={C.cream} size={13}>{fmt(totaux.livrDae)}</Mono></Td>
              <Td zone={C.zoneSortie}><Mono color={C.cream} size={13}>{fmt(totaux.livrA)}</Mono></Td>
              <Td zone={C.zoneSortie}><Mono color={C.cream} size={13}>{fmt(totaux.exp)}</Mono></Td>
              <Td zone={C.zoneSortie}><Mono color={C.cream} size={13}>{fmt(totaux.pertes)}</Mono></Td>
              <Td zone={C.zoneSortie}>
                <Mono color={C.copper} size={13} weight={600}>{fmt(STOCK_RECAP.sorties)}</Mono>
              </Td>
              <Td><Mono color={C.cream} size={13}>{fmt(totaux.finTh)}</Mono></Td>
              <Td><Mono color={C.cream} size={13}>{fmt(totaux.finPh)}</Mono></Td>
              <Td>
                <Mono color={C.burgundy} size={13} weight={600}>
                  {totaux.ecart < 0 ? '−' : '+'}{fmt(Math.abs(totaux.ecart))}
                </Mono>
              </Td>
            </tr>
          </tbody>
        </table>
      </div>
    </Card>
  );
};

const DaeList = () => (
  <Card>
    <SectionTitle kicker={`${DAE_EMIS.length} documents émis`}
                  title="DAE de la période" action="Détail" />
    <div>
      {DAE_EMIS.map((d, i) => (
        <div key={i} className="flex items-center gap-4 py-3" style={{
          borderBottom: i < DAE_EMIS.length - 1 ? `1px solid ${C.borderSoft}` : 'none',
        }}>
          <div style={{ minWidth: 56 }}><Tracked size={9}>{d.date}</Tracked></div>
          <div className="flex-1">
            <div style={{ fontFamily: FONTS.display, fontSize: 13, color: C.cream, fontWeight: 400 }}>
              {d.dest}
            </div>
            <div className="mt-0.5 flex items-center gap-2">
              <span style={{ fontFamily: FONTS.body, fontSize: 10, color: C.creamFaint, fontStyle: 'italic' }}>
                {d.ville}
              </span>
              <span style={{ color: C.borderSoft }}>·</span>
              <span style={{
                fontFamily: FONTS.mono, fontSize: 10, color: C.creamFaint, letterSpacing: '0.05em',
              }}>{d.num}</span>
            </div>
          </div>
          <div className="text-right" style={{ minWidth: 80 }}>
            <Mono color={C.cream} size={13}>{fmt(d.vol)} <span style={{
              fontFamily: FONTS.display, fontSize: 11, color: C.creamFaint, fontStyle: 'italic',
            }}>hl</span></Mono>
            <div className="mt-0.5">
              <span style={{
                fontFamily: FONTS.mono, fontSize: 9,
                color: d.cat === 'VTAOP' ? C.gold : C.copper, letterSpacing: '0.06em',
              }}>{d.cat}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  </Card>
);

const CrdBlock = () => (
  <Card>
    <SectionTitle kicker="Capsules représentatives de droits" title="Suivi CRD" />
    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          {['Type', 'Début', 'Reçus', 'Consommés', 'Fin'].map((h, i) => (
            <th key={i} className="py-2.5" style={{
              borderBottom: `1px solid ${C.border}`,
              textAlign: i === 0 ? 'left' : 'right',
            }}><Tracked size={9}>{h}</Tracked></th>
          ))}
        </tr>
      </thead>
      <tbody>
        {CRD.map((r, i) => (
          <tr key={i}>
            <td className="py-3" style={{ borderBottom: `1px solid ${C.borderSoft}` }}>
              <div style={{ fontFamily: FONTS.display, fontSize: 13, color: C.cream, fontWeight: 400 }}>
                {r.type}
              </div>
            </td>
            <td className="py-3 text-right" style={{ borderBottom: `1px solid ${C.borderSoft}` }}>
              <Mono>{fmtInt(r.debut)}</Mono>
            </td>
            <td className="py-3 text-right" style={{ borderBottom: `1px solid ${C.borderSoft}` }}>
              <Mono dim={r.recus===0} color={r.recus>0?C.sage:C.cream}>
                {r.recus===0?'—':`+${fmtInt(r.recus)}`}
              </Mono>
            </td>
            <td className="py-3 text-right" style={{ borderBottom: `1px solid ${C.borderSoft}` }}>
              <Mono color={C.copper}>−{fmtInt(r.consommes)}</Mono>
            </td>
            <td className="py-3 text-right" style={{ borderBottom: `1px solid ${C.borderSoft}` }}>
              <Mono color={C.cream}>{fmtInt(r.fin)}</Mono>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </Card>
);

const PertesBlock = () => {
  const total = PERTES.reduce((s, p) => s + p.vol, 0);
  return (
    <Card>
      <SectionTitle kicker={`${fmt(total)} hl déclarés`} title="Pertes justifiées" />
      <div>
        {PERTES.map((p, i) => (
          <div key={i} className="flex items-start gap-4 py-2.5" style={{
            borderBottom: i < PERTES.length - 1 ? `1px solid ${C.borderSoft}` : 'none',
          }}>
            <div style={{ minWidth: 56 }}><Tracked size={9}>{p.date}</Tracked></div>
            <div className="flex-1">
              <div style={{ fontFamily: FONTS.body, fontSize: 12, color: C.creamDim, lineHeight: 1.4 }}>
                {p.motif}
              </div>
              <div className="mt-0.5">
                <span style={{
                  fontFamily: FONTS.mono, fontSize: 9, color: C.creamFaint, letterSpacing: '0.05em',
                }}>{p.cat}</span>
              </div>
            </div>
            <Mono color={C.copper}>{fmt(p.vol)} hl</Mono>
          </div>
        ))}
      </div>
    </Card>
  );
};

const ValidationPanel = ({ onValidate }) => {
  const checks = [
    { ok: true,  label: 'Mouvements consolidés depuis les opérations cave et commandes' },
    { ok: true,  label: 'Stock physique d\'inventaire saisi par les chefs de chai' },
    { ok: true,  label: 'DAE et CRD réconciliés avec EMCS' },
    { ok: false, label: 'Justification de l\'écart d\'inventaire (Mondeuse rouge, −2,40 hl)' },
    { ok: false, label: 'Validation finale par la direction' },
  ];
  const ready = checks.every(c => c.ok);

  return (
    <div className="mx-10 my-10 p-7" style={{
      background: C.inkDeep, border: `1px solid ${C.gold}`,
      borderLeft: `3px solid ${C.gold}`,
    }}>
      <div className="flex items-start justify-between gap-10">
        <div className="flex-1">
          <Tracked size={10} color={C.gold}>Étape finale</Tracked>
          <div className="mt-1.5" style={{
            fontFamily: FONTS.display, fontSize: 24, color: C.cream,
            fontWeight: 400, letterSpacing: '-0.01em',
          }}>Validation et transmission ProDouane</div>
          <div className="mt-2" style={{
            fontFamily: FONTS.body, fontSize: 13, color: C.creamDim, lineHeight: 1.5,
          }}>
            La validation est irréversible. Une fois transmise, la déclaration est consignée
            dans le registre fiscal du domaine et un accusé ProDouane sera attaché.
          </div>
          <div className="mt-6 space-y-2.5">
            {checks.map((c, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="flex items-center justify-center" style={{
                  width: 18, height: 18,
                  border: `1px solid ${c.ok ? C.sage : C.copper}`,
                  background: c.ok ? 'rgba(122,139,111,0.15)' : 'transparent',
                }}>
                  {c.ok && <Check size={11} strokeWidth={2.5} color={C.sage} />}
                </div>
                <span style={{
                  fontFamily: FONTS.body, fontSize: 13,
                  color: c.ok ? C.creamDim : C.cream,
                }}>{c.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col items-end gap-3" style={{ minWidth: 280 }}>
          <div className="text-right" style={{
            padding: '12px 16px', background: C.card, border: `1px solid ${C.border}`,
          }}>
            <Tracked size={9}>Validateur attendu</Tracked>
            <div className="mt-1" style={{
              fontFamily: FONTS.display, fontSize: 15, color: C.cream, fontWeight: 400,
            }}>Direction · Guy Chifflot</div>
            <div style={{ fontFamily: FONTS.body, fontSize: 11, color: C.creamFaint }}>
              Avant le {DRM.echeance}
            </div>
          </div>
          <button onClick={onValidate} disabled={!ready}
            className="flex items-center justify-center gap-2 px-7 py-3.5 transition-all w-full"
            style={{
              background: ready ? C.gold : 'transparent',
              color: ready ? C.inkDeep : C.creamFaint,
              border: `1px solid ${ready ? C.gold : C.border}`,
              fontFamily: FONTS.body, fontSize: 11,
              letterSpacing: '0.18em', textTransform: 'uppercase',
              fontWeight: 700, cursor: ready ? 'pointer' : 'not-allowed',
            }}>
            {ready ? <ShieldCheck size={14} strokeWidth={1.8} /> : <Lock size={14} strokeWidth={1.8} />}
            {ready ? 'Valider et envoyer' : '2 actions requises'}
          </button>
          {!ready && (
            <div className="text-right" style={{
              fontFamily: FONTS.body, fontSize: 10, color: C.creamFaint,
              fontStyle: 'italic', letterSpacing: '0.04em',
            }}>Compléter les étapes en attente avant transmission</div>
          )}
        </div>
      </div>
    </div>
  );
};

const ValidationModal = ({ open, onClose }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 flex items-center justify-center" style={{
      background: 'rgba(10,16,24,0.85)', zIndex: 50,
    }}>
      <div className="p-10 max-w-lg" style={{ background: C.card, border: `1px solid ${C.gold}` }}>
        <ShieldCheck size={36} strokeWidth={1} color={C.gold} />
        <div className="mt-5" style={{
          fontFamily: FONTS.display, fontSize: 26, color: C.cream,
          fontWeight: 400, letterSpacing: '-0.01em',
        }}>Compléter d'abord la justification</div>
        <div className="mt-3" style={{
          fontFamily: FONTS.body, fontSize: 14, color: C.creamDim, lineHeight: 1.6,
        }}>
          Avant de pouvoir valider la DRM, l'écart d'inventaire de
          <Mono color={C.burgundy} size={14}> −2,40 hl</Mono> sur la Mondeuse rouge
          doit être justifié et tracé. Choisissez l'origine la plus probable :
        </div>
        <div className="mt-5 space-y-2">
          {[
            'Perte par évaporation (élevage barrique)',
            'Casse / non-conformité non déclarée',
            'Erreur de saisie d\'inventaire',
            'Dégustation / autoconsommation',
            'Autre — saisir un motif libre',
          ].map((m, i) => (
            <button key={i} className="w-full text-left px-4 py-3 transition-colors" style={{
              background: 'transparent', border: `1px solid ${C.border}`,
              fontFamily: FONTS.body, fontSize: 13, color: C.creamDim, cursor: 'pointer',
            }}>{m}</button>
          ))}
        </div>
        <div className="mt-6 flex justify-end">
          <button onClick={onClose} className="px-5 py-2" style={{
            background: 'transparent', border: `1px solid ${C.border}`, color: C.creamDim,
            fontFamily: FONTS.body, fontSize: 11, letterSpacing: '0.14em',
            textTransform: 'uppercase', cursor: 'pointer',
          }}>Fermer</button>
        </div>
      </div>
    </div>
  );
};

// ==========================================================================
// PAGE
// ==========================================================================
export default function DrmDetailPage() {
  const [modal, setModal] = useState(false);

  return (
    <div style={{ background: C.ink, minHeight: '100vh', fontFamily: FONTS.body, color: C.cream }}>
      <HeaderBar />
      <DocumentHeader />
      <ActionBar onValidate={() => setModal(true)} />
      <AlertBanner />
      <StockResume />
      <DrmTable />

      <div className="mx-10 mt-8 grid grid-cols-2 gap-5">
        <DaeList />
        <div className="space-y-5">
          <CrdBlock />
          <PertesBlock />
        </div>
      </div>

      <ValidationPanel onValidate={() => setModal(true)} />

      <div className="px-10 py-6 flex items-center justify-between" style={{
        borderTop: `1px solid ${C.border}`, background: C.inkDeep,
      }}>
        <div style={{
          fontFamily: FONTS.display, fontSize: 12, color: C.creamFaint, fontStyle: 'italic',
        }}>
          Document fiscal · Conservé 6 ans · Référence DRM-{DRM.domaineCode}-{DRM.periodeCode}
        </div>
        <div className="flex items-center gap-6">
          <Tracked size={9}>Généré par {DRM.generePar}</Tracked>
          <Tracked size={9}>Format ProDouane CSV / XML</Tracked>
        </div>
      </div>

      <ValidationModal open={modal} onClose={() => setModal(false)} />
    </div>
  );
}
