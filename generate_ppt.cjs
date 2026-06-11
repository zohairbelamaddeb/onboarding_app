const pptxgenjs = require("pptxgenjs");

const pptx = new pptxgenjs();

// ---- Modern dark theme ----
const COLORS = {
  bgDark: "0F172A",
  bgCard: "1E293B",
  accent1: "6366F1",
  accent2: "8B5CF6",
  accent3: "06B6D4",
  textWhite: "F1F5F9",
  textGray: "94A3B8",
  textLight: "CBD5E1",
  success: "10B981",
  warning: "F59E0B",
};

// Slide dimensions
pptx.defineSlides({ w: 13.333, h: 7.5 });
const W = 13.333;
const H = 7.5;

// ---------- Helper functions ----------
function addBg(slide, color = COLORS.bgDark) {
  slide.background = { fill: color };
}

function addGradientBg(slide) {
  slide.background = {
    fill: [
      { type: "solid", color: "0F172A", alpha: 1 },
    ],
  };
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: W,
    h: H,
    fill: {
      type: "gradient",
      color1: COLORS.bgDark,
      color2: "1E293B",
      gradAngle: 135,
    },
  });
  // Decorative circles
  slide.addShape(pptx.ShapeType.ellipse, {
    x: -1.5,
    y: -1.5,
    w: 5,
    h: 5,
    fill: { color: COLORS.accent1, transparency: 95 },
    line: { color: COLORS.accent1, width: 0.5, transparency: 70 },
  });
  slide.addShape(pptx.ShapeType.ellipse, {
    x: 9.5,
    y: 4,
    w: 6,
    h: 6,
    fill: { color: COLORS.accent2, transparency: 95 },
    line: { color: COLORS.accent2, width: 0.5, transparency: 70 },
  });
}

function addDecoLine(slide, y, color = COLORS.accent1) {
  slide.addShape(pptx.ShapeType.rect, {
    x: 0.6,
    y: y,
    w: 1.2,
    h: 0.06,
    fill: { color: color },
  });
}

function addTitle(slide, text, y = 0.5, size = 28, color = COLORS.textWhite) {
  slide.addText(text, {
    x: 0.6,
    y: y,
    w: W - 1.2,
    h: 0.8,
    fontSize: size,
    fontFace: "Calibri Light",
    color: color,
    bold: true,
  });
}

function addBodyText(slide, text, y, size = 14, color = COLORS.textLight, opts = {}) {
  slide.addText(text, {
    x: 0.6,
    y: y,
    w: W - 1.2,
    h: 0.5,
    fontSize: size,
    fontFace: "Calibri",
    color: color,
    ...opts,
  });
}

function addBulletCard(slide, items, startY, title = null) {
  let y = startY;
  if (title) {
    slide.addText(title, {
      x: 0.6,
      y: y,
      w: W - 1.2,
      h: 0.4,
      fontSize: 16,
      fontFace: "Calibri",
      color: COLORS.accent1,
      bold: true,
    });
    y += 0.5;
  }
  items.forEach((item, i) => {
    const isLast = i === items.length - 1;
    slide.addText([
      {
        text: `▸  ${item}`,
        options: {
          fontSize: 13,
          fontFace: "Calibri",
          color: COLORS.textLight,
          bullet: false,
          lineSpacing: 22,
        },
      },
    ], {
      x: 0.8,
      y: y,
      w: W - 2,
      h: 0.35,
    });
    y += isLast ? 0.35 : 0.35;
  });
  return y + 0.1;
}

function addTable(slide, headers, rows, x, y, w) {
  const tableRows = [];
  const headerRow = headers.map((h) => ({
    text: h,
    options: {
      fontSize: 11,
      fontFace: "Calibri",
      color: COLORS.textWhite,
      bold: true,
      fill: { color: COLORS.accent1 },
      align: "center",
      valign: "middle",
    },
  }));
  tableRows.push(headerRow);
  rows.forEach((row, idx) => {
    const isAlt = idx % 2 === 0;
    const cells = row.map((cell) => ({
      text: cell,
      options: {
        fontSize: 10,
        fontFace: "Calibri",
        color: COLORS.textLight,
        fill: { color: isAlt ? COLORS.bgCard : "253247" },
        align: "center",
        valign: "middle",
        border: { type: "solid", color: "334155", pt: 0.5 },
      },
    }));
    tableRows.push(cells);
  });
  slide.addTable(tableRows, {
    x: x,
    y: y,
    w: w || W - 1.2,
    colW: headers.map(() => (w || W - 1.2) / headers.length),
    rowH: 0.35,
    border: { type: "solid", color: "334155", pt: 0.5 },
  });
}

function addFooter(slide, text = "NexusBoard — Gestion d'Onboarding") {
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: H - 0.4,
    w: W,
    h: 0.4,
    fill: { color: COLORS.bgCard },
  });
  slide.addText(text, {
    x: 0.6,
    y: H - 0.4,
    w: W - 1.2,
    h: 0.4,
    fontSize: 9,
    fontFace: "Calibri",
    color: COLORS.textGray,
    align: "left",
    valign: "middle",
  });
}

function addPageNum(slide, num, total) {
  slide.addText(`${num} / ${total}`, {
    x: W - 1.5,
    y: H - 0.4,
    w: 1.2,
    h: 0.4,
    fontSize: 9,
    fontFace: "Calibri",
    color: COLORS.textGray,
    align: "right",
    valign: "middle",
  });
}

// ==============================
// SLIDE 1 — PAGE DE GARDE
// ==============================
const slide1 = pptx.addSlide();
addGradientBg(slide1);

slide1.addShape(pptx.ShapeType.rect, {
  x: 0,
  y: 0,
  w: W,
  h: 0.08,
  fill: { color: COLORS.accent1 },
});

slide1.addText("NEXUSBOARD", {
  x: 0.6,
  y: 1.8,
  w: W - 1.2,
  h: 1,
  fontSize: 48,
  fontFace: "Calibri Light",
  color: COLORS.textWhite,
  bold: true,
  letterSpacing: 4,
});

slide1.addText("Application de Gestion d'Onboarding", {
  x: 0.6,
  y: 2.7,
  w: W - 1.2,
  h: 0.6,
  fontSize: 20,
  fontFace: "Calibri Light",
  color: COLORS.accent2,
  letterSpacing: 2,
});

addDecoLine(slide1, 3.4, COLORS.accent2);

slide1.addText("Présentation du Projet", {
  x: 0.6,
  y: 3.6,
  w: W - 1.2,
  h: 0.5,
  fontSize: 16,
  fontFace: "Calibri",
  color: COLORS.textGray,
});

slide1.addText("Encadré par : Mme. Bouchra EL KORSO\nPrésenté par : [Ton Nom]\nClasse : [Ta Classe]  |  Année Universitaire 2025-2026", {
  x: 0.6,
  y: 4.3,
  w: W - 1.2,
  h: 1.5,
  fontSize: 13,
  fontFace: "Calibri",
  color: COLORS.textLight,
  lineSpacing: 26,
});

// Decorative accent box
slide1.addShape(pptx.ShapeType.roundRect, {
  x: W - 3,
  y: H - 1.8,
  w: 2.5,
  h: 1.2,
  fill: { color: COLORS.accent1, transparency: 85 },
  rectRadius: 0.1,
  line: { color: COLORS.accent1, width: 1, transparency: 60 },
});
slide1.addText("Full-Stack\nLaravel + React", {
  x: W - 3,
  y: H - 1.8,
  w: 2.5,
  h: 1.2,
  fontSize: 11,
  fontFace: "Calibri",
  color: COLORS.accent2,
  align: "center",
  valign: "middle",
});
addFooter(slide1, "NexusBoard © 2026 — Projet de fin d'études");
addPageNum(slide1, 1, 10);

// ==============================
// SLIDE 2 — INTRODUCTION
// ==============================
const slide2 = pptx.addSlide();
addGradientBg(slide2);
addFooter(slide2);
addPageNum(slide2, 2, 10);

addTitle(slide2, "Introduction");
addDecoLine(slide2, 1.2);

addBodyText(slide2, "Contexte du projet", 1.6, 16, COLORS.accent1, { bold: true });

const introItems = [
  "L'intégration des nouveaux employés (onboarding) est une étape critique dans toute entreprise",
  "Elle implique une coordination entre plusieurs services : RH, IT et le nouvel employé",
  "Le processus traditionnel est souvent manuel, papier, et source d'erreurs",
  "Notre projet vise à digitaliser et automatiser ce processus",
  "Création d'une plateforme web centralisée pour gérer l'ensemble du parcours d'intégration",
];
addBulletCard(slide2, introItems, 2.1);

slide2.addShape(pptx.ShapeType.roundRect, {
  x: 0.6,
  y: 5.2,
  w: W - 1.2,
  h: 0.7,
  fill: { color: COLORS.accent1, transparency: 90 },
  rectRadius: 0.08,
  line: { color: COLORS.accent1, width: 0.5, transparency: 60 },
});
slide2.addText("💡  L'onboarding est le premier contact de l'employé avec l'entreprise — il doit être fluide et professionnel", {
  x: 0.8,
  y: 5.2,
  w: W - 1.6,
  h: 0.7,
  fontSize: 12,
  fontFace: "Calibri",
  color: COLORS.textLight,
  italic: true,
  valign: "middle",
});

// ==============================
// SLIDE 3 — PROBLÉMATIQUE
// ==============================
const slide3 = pptx.addSlide();
addGradientBg(slide3);
addFooter(slide3);
addPageNum(slide3, 3, 10);

addTitle(slide3, "Problématique");
addDecoLine(slide3, 1.2);

const probItems = [
  "Processus manuel : formulaires papier, e-mails non structurés, suivi inexistant",
  "Manque de centralisation : chaque service travaille de son côté sans vision globale",
  "Coordination difficile entre RH, IT et employé — risque d'oublis et de retards",
  "Absence de suivi en temps réel : impossible de savoir où en est chaque employé",
  "Multiplicité des supports : emails, fichiers Excel, documents physiques — perte d'information",
  "Expérience employé dégradée : lenteur, manque de visibilité sur son propre parcours",
];
addBulletCard(slide3, probItems, 1.6);

slide3.addShape(pptx.ShapeType.roundRect, {
  x: 0.6,
  y: 5.6,
  w: W - 1.2,
  h: 0.6,
  fill: { color: COLORS.warning, transparency: 85 },
  rectRadius: 0.08,
});
slide3.addText("❓  Comment centraliser, automatiser et suivre efficacement le processus d'intégration des nouveaux employés ?", {
  x: 0.8,
  y: 5.6,
  w: W - 1.6,
  h: 0.6,
  fontSize: 13,
  fontFace: "Calibri",
  color: COLORS.textWhite,
  bold: true,
  valign: "middle",
});

// ==============================
// SLIDE 4 — OBJECTIFS
// ==============================
const slide4 = pptx.addSlide();
addGradientBg(slide4);
addFooter(slide4);
addPageNum(slide4, 4, 10);

addTitle(slide4, "Objectifs du Projet");
addDecoLine(slide4, 1.2);

const objectives = [
  { icon: "🎯", title: "Centraliser", desc: "Toutes les données et étapes d'intégration sur une plateforme unique" },
  { icon: "⚡", title: "Automatiser", desc: "Envoi d'e-mails, création de comptes, attribution de formations" },
  { icon: "👥", title: "Séparer les rôles", desc: "RH, IT et Employé avec des interfaces et permissions distinctes" },
  { icon: "📊", title: "Suivi en temps réel", desc: "Visualisation de l'avancement de chaque employé étape par étape" },
  { icon: "📱", title: "Expérience moderne", desc: "Interface web réactive, moderne et intuitive" },
];

objectives.forEach((obj, i) => {
  const y = 1.9 + i * 1.0;
  slide4.addShape(pptx.ShapeType.roundRect, {
    x: 0.6,
    y: y,
    w: W - 1.2,
    h: 0.75,
    fill: { color: COLORS.bgCard },
    rectRadius: 0.06,
    line: { color: i === 0 ? COLORS.accent1 : "334155", width: 0.5 },
  });
  slide4.addText(obj.icon, {
    x: 0.8,
    y: y,
    w: 0.6,
    h: 0.75,
    fontSize: 22,
    valign: "middle",
    align: "center",
  });
  slide4.addText(obj.title, {
    x: 1.5,
    y: y + 0.05,
    w: 3,
    h: 0.35,
    fontSize: 13,
    fontFace: "Calibri",
    color: COLORS.textWhite,
    bold: true,
    valign: "middle",
  });
  slide4.addText(obj.desc, {
    x: 1.5,
    y: y + 0.35,
    w: 9,
    h: 0.35,
    fontSize: 11,
    fontFace: "Calibri",
    color: COLORS.textGray,
    valign: "middle",
  });
});

// ==============================
// SLIDE 5 — SOLUTION PROPOSÉE
// ==============================
const slide5 = pptx.addSlide();
addGradientBg(slide5);
addFooter(slide5);
addPageNum(slide5, 5, 10);

addTitle(slide5, "Solution Proposée");
addDecoLine(slide5, 1.2);

slide5.addText("Une application web full-stack avec un workflow d'intégration en 7 étapes", {
  x: 0.6,
  y: 1.6,
  w: W - 1.2,
  h: 0.4,
  fontSize: 14,
  fontFace: "Calibri",
  color: COLORS.textLight,
  italic: true,
});

// Workflow steps
const steps = [
  ["1", "Création du Profil", "RH"],
  ["2", "Email de Bienvenue", "RH (auto)"],
  ["3", "Config. IT", "IT"],
  ["4", "Envoi des Accès", "IT (auto)"],
  ["5", "Formations", "Employé"],
  ["6", "Vérification Dossier", "RH"],
  ["7", "Clôture", "RH (auto)"],
];

const stepColors = [COLORS.accent1, COLORS.accent1, COLORS.accent2, COLORS.accent2, COLORS.accent3, COLORS.accent1, COLORS.accent1];

steps.forEach((s, i) => {
  const x = 0.6 + i * 1.75;
  const y = 2.5;

  // Circle for step number
  slide5.addShape(pptx.ShapeType.ellipse, {
    x: x + 0.38,
    y: y,
    w: 0.55,
    h: 0.55,
    fill: { color: stepColors[i] },
  });
  slide5.addText(s[0], {
    x: x + 0.38,
    y: y,
    w: 0.55,
    h: 0.55,
    fontSize: 14,
    fontFace: "Calibri",
    color: "FFFFFF",
    bold: true,
    align: "center",
    valign: "middle",
  });

  // Connecting line
  if (i < steps.length - 1) {
    slide5.addShape(pptx.ShapeType.rect, {
      x: x + 0.93,
      y: y + 0.24,
      w: 0.82,
      h: 0.04,
      fill: { color: stepColors[i], transparency: 50 },
    });
  }

  // Step title
  slide5.addText(s[1], {
    x: x - 0.1,
    y: y + 0.7,
    w: 1.5,
    h: 0.35,
    fontSize: 10,
    fontFace: "Calibri",
    color: COLORS.textWhite,
    bold: true,
    align: "center",
    valign: "middle",
  });

  // Handled by
  slide5.addText(s[2], {
    x: x - 0.1,
    y: y + 1.0,
    w: 1.5,
    h: 0.3,
    fontSize: 9,
    fontFace: "Calibri",
    color: COLORS.textGray,
    align: "center",
    valign: "middle",
  });
});

// Architecture summary
slide5.addShape(pptx.ShapeType.roundRect, {
  x: 0.6,
  y: 4.5,
  w: W - 1.2,
  h: 1.8,
  fill: { color: COLORS.bgCard },
  rectRadius: 0.08,
});
slide5.addText("Architecture de la solution", {
  x: 0.8,
  y: 4.6,
  w: 5,
  h: 0.35,
  fontSize: 14,
  fontFace: "Calibri",
  color: COLORS.accent1,
  bold: true,
});
addTable(slide5,
  ["Couche", "Technologie", "Rôle"],
  [
    ["Backend", "Laravel 13 + Sanctum", "API, Auth, Logique métier"],
    ["Frontend", "React 18 + Inertia.js", "SPA, UI réactive"],
    ["Base de données", "MySQL", "Persistance des données"],
    ["UI/UX", "TailwindCSS + Lucide", "Design moderne responsive"],
    ["Email", "Laravel Mail", "Notifications automatisées"],
  ],
  0.8, 5.0, 11.5
);

// ==============================
// SLIDE 6 — DIAGRAMME USE CASE
// ==============================
const slide6 = pptx.addSlide();
addGradientBg(slide6);
addFooter(slide6);
addPageNum(slide6, 6, 10);

addTitle(slide6, "Diagramme de Cas d'Utilisation");
addDecoLine(slide6, 1.2);

slide6.addText("Acteurs et fonctionnalités du système", {
  x: 0.6,
  y: 1.6,
  w: W - 1.2,
  h: 0.4,
  fontSize: 14,
  fontFace: "Calibri",
  color: COLORS.textGray,
  italic: true,
});

// HR section
slide6.addShape(pptx.ShapeType.roundRect, {
  x: 0.6,
  y: 2.2,
  w: 3.8,
  h: 4.5,
  fill: { color: COLORS.bgCard },
  rectRadius: 0.08,
  line: { color: COLORS.accent1, width: 0.5, transparency: 60 },
});
slide6.addText("👤  Acteur RH", {
  x: 0.8,
  y: 2.3,
  w: 3.4,
  h: 0.4,
  fontSize: 13,
  fontFace: "Calibri",
  color: COLORS.accent1,
  bold: true,
});
const rhUseCases = [
  "Créer / Modifier un employé",
  "Lancer le processus d'onboarding",
  "Valider les étapes (1, 6)",
  "Gérer le catalogue de formations",
  "Consulter les archives",
  "Restaurer / Supprimer un employé",
  "Visualiser le tableau de bord",
];
addBulletCard(slide6, rhUseCases, 2.8);

// IT section
slide6.addShape(pptx.ShapeType.roundRect, {
  x: 4.7,
  y: 2.2,
  w: 3.8,
  h: 4.5,
  fill: { color: COLORS.bgCard },
  rectRadius: 0.08,
  line: { color: COLORS.accent2, width: 0.5, transparency: 60 },
});
slide6.addText("🛠️  Acteur IT", {
  x: 4.9,
  y: 2.3,
  w: 3.4,
  h: 0.4,
  fontSize: 13,
  fontFace: "Calibri",
  color: COLORS.accent2,
  bold: true,
});
const itUseCases = [
  "Configurer l'équipement IT",
  "Créer l'email professionnel",
  "Envoyer les accès (login/password)",
  "Consulter l'historique des configs",
  "Visualiser le tableau de bord",
];
addBulletCard(slide6, itUseCases, 2.8);

// Employee section
slide6.addShape(pptx.ShapeType.roundRect, {
  x: 8.8,
  y: 2.2,
  w: 3.8,
  h: 4.5,
  fill: { color: COLORS.bgCard },
  rectRadius: 0.08,
  line: { color: COLORS.accent3, width: 0.5, transparency: 60 },
});
slide6.addText("👨‍💼  Acteur Employé", {
  x: 9.0,
  y: 2.3,
  w: 3.4,
  h: 0.4,
  fontSize: 13,
  fontFace: "Calibri",
  color: COLORS.accent3,
  bold: true,
});
const empUseCases = [
  "Suivre son parcours d'intégration",
  "Visualiser les étapes complétées",
  "Suivre les formations assignées",
  "Marquer une formation comme terminée",
  "Consulter son équipement IT",
];
addBulletCard(slide6, empUseCases, 2.8);

// ==============================
// SLIDE 7 — DIAGRAMME DE CLASSES
// ==============================
const slide7 = pptx.addSlide();
addGradientBg(slide7);
addFooter(slide7);
addPageNum(slide7, 7, 10);

addTitle(slide7, "Diagramme de Classes");
addDecoLine(slide7, 1.2);

slide7.addText("Modèle de données principal — 5 entités clés", {
  x: 0.6,
  y: 1.6,
  w: W - 1.2,
  h: 0.4,
  fontSize: 14,
  fontFace: "Calibri",
  color: COLORS.textGray,
  italic: true,
});

// Class boxes
const classDefs = [
  {
    name: "User", x: 0.3, y: 2.3, w: 2.5, h: 0.35,
    fields: [
      "id: bigint PK",
      "name: string",
      "personal_email: string",
      "email: string (nullable)",
      "password: string (nullable)",
      "role: enum {rh, it, employee}",
      "employment_type: enum (nullable)",
      "department_id: FK (nullable)",
      "start_date: date (nullable)",
      "manager_id: FK self (nullable)",
      "it_equipment: json (nullable)",
      "deleted_at: timestamp (nullable)",
    ],
    color: COLORS.accent1,
  },
  {
    name: "WorkflowStep", x: 3.1, y: 2.3, w: 2.5, h: 0.35,
    fields: [
      "id: bigint PK",
      "user_id: FK",
      "step_number: tinyint (1-7)",
      "title: string",
      "description: text (nullable)",
      "status: enum {pending, completed}",
      "handled_by_role: enum",
    ],
    color: COLORS.accent2,
  },
  {
    name: "Training", x: 5.9, y: 2.3, w: 2.5, h: 0.35,
    fields: [
      "id: bigint PK",
      "title: string",
      "description: text (nullable)",
      "target_audience: enum",
      "content_type: enum (nullable)",
      "content_url: string (nullable)",
      "content_body: text (nullable)",
    ],
    color: COLORS.accent3,
  },
  {
    name: "Department", x: 8.7, y: 2.3, w: 2.2, h: 0.35,
    fields: [
      "id: bigint PK",
      "name: string (unique)",
    ],
    color: COLORS.warning,
  },
  {
    name: "employee_training", x: 5.9, y: 5.6, w: 2.5, h: 0.35,
    fields: [
      "id: bigint PK",
      "user_id: FK",
      "training_id: FK",
      "status: string (default: in_progress)",
    ],
    color: COLORS.success,
  },
];

classDefs.forEach((cls) => {
  // Class header
  slide7.addShape(pptx.ShapeType.roundRect, {
    x: cls.x,
    y: cls.y,
    w: cls.w,
    h: cls.h,
    fill: { color: cls.color },
    rectRadius: 0.04,
  });
  slide7.addText(cls.name, {
    x: cls.x,
    y: cls.y,
    w: cls.w,
    h: cls.h,
    fontSize: 11,
    fontFace: "Calibri",
    color: "FFFFFF",
    bold: true,
    align: "center",
    valign: "middle",
  });

  // Class body
  const bodyH = cls.fields.length * 0.22 + 0.15;
  slide7.addShape(pptx.ShapeType.roundRect, {
    x: cls.x,
    y: cls.y + cls.h,
    w: cls.w,
    h: bodyH,
    fill: { color: COLORS.bgCard },
    rectRadius: 0.04,
    line: { color: cls.color, width: 0.5, transparency: 60 },
  });

  // Divider line
  slide7.addShape(pptx.ShapeType.rect, {
    x: cls.x,
    y: cls.y + cls.h + 0.05,
    w: cls.w,
    h: 0.02,
    fill: { color: cls.color, transparency: 70 },
  });

  cls.fields.forEach((f, i) => {
    slide7.addText(f, {
      x: cls.x + 0.1,
      y: cls.y + cls.h + 0.08 + i * 0.22,
      w: cls.w - 0.2,
      h: 0.2,
      fontSize: 7.5,
      fontFace: "Calibri",
      color: COLORS.textLight,
    });
  });
});

// Relationship arrows text
slide7.addText("Relations clés :", {
  x: 0.3, y: 6.6, w: 3, h: 0.3,
  fontSize: 11, fontFace: "Calibri", color: COLORS.accent1, bold: true,
});
slide7.addText("User 1 ──── * WorkflowStep      User * ──── * Training (via employee_training)      User * ──── 1 Department", {
  x: 0.3, y: 6.9, w: W - 0.6, h: 0.3,
  fontSize: 9, fontFace: "Calibri", color: COLORS.textGray,
});

// ==============================
// SLIDE 8 — USER FLOW
// ==============================
const slide8 = pptx.addSlide();
addGradientBg(slide8);
addFooter(slide8);
addPageNum(slide8, 8, 10);

addTitle(slide8, "User Flow — Parcours utilisateur");
addDecoLine(slide8, 1.2);

// Flow boxes
const flowSteps = [
  { label: "Connexion", role: "Tous", color: COLORS.accent1 },
  { label: "Dashboard\n(vue d'ensemble)", role: "Tous", color: COLORS.accent1 },
  { label: "Création\nEmployé", role: "RH", color: COLORS.accent1 },
  { label: "Validation\nProfil", role: "RH", color: COLORS.accent1 },
  { label: "Config.\nIT", role: "IT", color: COLORS.accent2 },
  { label: "Envoi\nAccès", role: "IT (auto)", color: COLORS.accent2 },
  { label: "Formations", role: "Employé", color: COLORS.accent3 },
  { label: "Validation\nFinale", role: "RH", color: COLORS.accent1 },
  { label: "Clôture\n+ Archivage", role: "RH (auto)", color: COLORS.accent1 },
];

flowSteps.forEach((s, i) => {
  const x = 0.3 + i * 1.4;
  const y = 2.0;
  const boxW = 1.25;
  const boxH = 0.8;

  if (i > 0) {
    slide8.addShape(pptx.ShapeType.rect, {
      x: x - 1.4 + boxW,
      y: y + boxH / 2 - 0.02,
      w: 0.15,
      h: 0.04,
      fill: { color: s.color, transparency: 50 },
    });
    // Arrow head
    slide8.addText("▶", {
      x: x - 1.4 + boxW - 0.08,
      y: y + boxH / 2 - 0.15,
      w: 0.3,
      h: 0.3,
      fontSize: 8,
      color: s.color,
      align: "center",
      valign: "middle",
    });
  }

  slide8.addShape(pptx.ShapeType.roundRect, {
    x: x,
    y: y,
    w: boxW,
    h: boxH,
    fill: { color: COLORS.bgCard },
    rectRadius: 0.06,
    line: { color: s.color, width: 0.5, transparency: 50 },
  });

  // Role badge at top
  slide8.addShape(pptx.ShapeType.roundRect, {
    x: x + 0.1,
    y: y + 0.05,
    w: 0.5,
    h: 0.2,
    fill: { color: s.role === "RH" || s.role === "RH (auto)" ? COLORS.accent1 : s.role === "IT" || s.role === "IT (auto)" ? COLORS.accent2 : s.role === "Employé" ? COLORS.accent3 : COLORS.accent1 },
    transparency: s.role.includes("auto") ? 50 : 0,
    rectRadius: 0.03,
  });
  slide8.addText(s.role, {
    x: x + 0.1,
    y: y + 0.05,
    w: 0.5,
    h: 0.2,
    fontSize: 5,
    fontFace: "Calibri",
    color: "FFFFFF",
    bold: true,
    align: "center",
    valign: "middle",
  });

  slide8.addText(s.label, {
    x: x + 0.05,
    y: y + 0.28,
    w: boxW - 0.1,
    h: 0.5,
    fontSize: 8,
    fontFace: "Calibri",
    color: COLORS.textWhite,
    align: "center",
    valign: "middle",
  });
});

// Flow explanation
slide8.addShape(pptx.ShapeType.roundRect, {
  x: 0.6,
  y: 3.5,
  w: W - 1.2,
  h: 3.2,
  fill: { color: COLORS.bgCard },
  rectRadius: 0.08,
});

slide8.addText("Détail du flux utilisateur", {
  x: 0.8,
  y: 3.6,
  w: 5,
  h: 0.35,
  fontSize: 14,
  fontFace: "Calibri",
  color: COLORS.accent1,
  bold: true,
});

const flowDetail = [
  "1. RH crée le profil de l'employé → les 7 étapes sont générées automatiquement",
  "2. RH valide l'étape 1 → Email de bienvenue envoyé automatiquement à l'employé",
  "3. L'employé apparaît dans les tâches IT → IT configure l'équipement et l'email pro",
  "4. IT valide → Email avec identifiants envoyé automatiquement à l'employé",
  "5. L'employé se connecte → suit ses formations et les valide une par une",
  "6. RH vérifie le dossier complet et valide l'étape 6",
  "7. Onboarding clôturé automatiquement → Email de confirmation + archivage",
];

addBulletCard(slide8, flowDetail, 4.0);

// ==============================
// SLIDE 9 — TECHNOLOGIES
// ==============================
const slide9 = pptx.addSlide();
addGradientBg(slide9);
addFooter(slide9);
addPageNum(slide9, 9, 10);

addTitle(slide9, "Technologies Utilisées");
addDecoLine(slide9, 1.2);

const techStack = [
  { name: "Laravel 13", type: "Backend", cat: "Backend", desc: "Framework PHP moderne (MVC, Eloquent ORM, Queues, Mail)" },
  { name: "React 18", type: "Frontend", cat: "Frontend", desc: "Bibliothèque JavaScript pour l'interface utilisateur réactive" },
  { name: "Inertia.js v2", type: "Bridge", cat: "Bridge", desc: "Pont entre Laravel et React — SPA sans API" },
  { name: "TailwindCSS v4", type: "CSS", cat: "Frontend", desc: "Framework CSS utilitaire pour un design moderne" },
  { name: "MySQL", type: "DB", cat: "Database", desc: "SGBD relationnel pour la persistance des données" },
  { name: "Laravel Sanctum", type: "Auth", cat: "Backend", desc: "Authentification API légère + gestion des tokens" },
  { name: "Vite", type: "Build", cat: "Build", desc: "Build tool rapide avec HMR pour le développement" },
  { name: "Lucide React", type: "Icons", cat: "Frontend", desc: "Icônes SVG élégantes et cohérentes" },
  { name: "Ziggy", type: "Routes", cat: "Bridge", desc: "Routes Laravel typées côté JavaScript" },
  { name: "Headless UI", type: "UI", cat: "Frontend", desc: "Composants UI accessibles et headless" },
];

const catColors = {
  "Backend": COLORS.accent1,
  "Frontend": COLORS.accent3,
  "Bridge": COLORS.accent2,
  "Database": COLORS.warning,
  "Build": COLORS.success,
};

techStack.forEach((tech, i) => {
  const col = i % 2;
  const row = Math.floor(i / 2);
  const x = 0.6 + col * 6.2;
  const y = 1.8 + row * 1.35;
  const catColor = tech.cat === "Backend" ? COLORS.accent1 : tech.cat === "Frontend" ? COLORS.accent3 : tech.cat === "Bridge" ? COLORS.accent2 : tech.cat === "Database" ? COLORS.warning : COLORS.success;

  slide9.addShape(pptx.ShapeType.roundRect, {
    x: x,
    y: y,
    w: 5.9,
    h: 1.15,
    fill: { color: COLORS.bgCard },
    rectRadius: 0.06,
    line: { color: catColor, width: 0.5, transparency: 70 },
  });

  // Category badge
  slide9.addShape(pptx.ShapeType.roundRect, {
    x: x + 0.1,
    y: y + 0.08,
    w: 0.65,
    h: 0.22,
    fill: { color: catColor },
    rectRadius: 0.03,
  });
  slide9.addText(tech.cat, {
    x: x + 0.1,
    y: y + 0.08,
    w: 0.65,
    h: 0.22,
    fontSize: 7,
    fontFace: "Calibri",
    color: "FFFFFF",
    bold: true,
    align: "center",
    valign: "middle",
  });

  slide9.addText(tech.name, {
    x: x + 0.85,
    y: y + 0.05,
    w: 4.5,
    h: 0.3,
    fontSize: 13,
    fontFace: "Calibri",
    color: COLORS.textWhite,
    bold: true,
    valign: "middle",
  });

  slide9.addText(tech.desc, {
    x: x + 0.85,
    y: y + 0.35,
    w: 4.8,
    h: 0.3,
    fontSize: 10,
    fontFace: "Calibri",
    color: COLORS.textGray,
    valign: "middle",
  });
});

// Architecture summary
slide9.addShape(pptx.ShapeType.roundRect, {
  x: 0.6,
  y: 6.2,
  w: W - 1.2,
  h: 0.5,
  fill: { color: COLORS.bgCard },
  rectRadius: 0.06,
  line: { color: COLORS.accent1, width: 0.5, transparency: 70 },
});
slide9.addText("Stack : Laravel 13 (PHP 8.3) + React 18 + Inertia.js v2 + TailwindCSS v4 + MySQL + Vite 8", {
  x: 0.8,
  y: 6.2,
  w: W - 1.6,
  h: 0.5,
  fontSize: 11,
  fontFace: "Calibri",
  color: COLORS.accent2,
  bold: true,
  align: "center",
  valign: "middle",
});

// ==============================
// SLIDE 10 — CONCLUSION
// ==============================
const slide10 = pptx.addSlide();
addGradientBg(slide10);
addFooter(slide10);
addPageNum(slide10, 10, 10);

addTitle(slide10, "Conclusion");
addDecoLine(slide10, 1.2);

// Summary
slide10.addShape(pptx.ShapeType.roundRect, {
  x: 0.6,
  y: 1.8,
  w: W - 1.2,
  h: 2.8,
  fill: { color: COLORS.bgCard },
  rectRadius: 0.08,
});

slide10.addText("Bilan du projet", {
  x: 0.8,
  y: 1.9,
  w: 5,
  h: 0.35,
  fontSize: 14,
  fontFace: "Calibri",
  color: COLORS.accent1,
  bold: true,
});

const conclusionPoints = [
  "✅  Application fonctionnelle avec 3 rôles distincts (RH, IT, Employé)",
  "✅  Workflow complet en 7 étapes avec validation progressive",
  "✅  Automatisation des notifications par email à chaque étape clé",
  "✅  Gestion des formations avec ciblage par type de contrat",
  "✅  Interface moderne, réactive, et agréable à utiliser",
];
addBulletCard(slide10, conclusionPoints, 2.3);

// Perspectives
slide10.addShape(pptx.ShapeType.roundRect, {
  x: 0.6,
  y: 4.9,
  w: W - 1.2,
  h: 1.5,
  fill: { color: COLORS.bgCard },
  rectRadius: 0.08,
});

slide10.addText("Perspectives d'amélioration", {
  x: 0.8,
  y: 5.0,
  w: 5,
  h: 0.35,
  fontSize: 14,
  fontFace: "Calibri",
  color: COLORS.accent2,
  bold: true,
});

const perspectives = [
  "🔹  Intégration de signatures électroniques pour les documents RH",
  "🔹  Module de chat / messagerie intégrée pour la communication interne",
  "🔹  Export PDF des dossiers d'intégration complets",
  "🔹  Déploiement cloud (Docker / CI/CD) pour une mise en production",
];
addBulletCard(slide10, perspectives, 5.35);

// Thank you box
slide10.addShape(pptx.ShapeType.roundRect, {
  x: 3.7,
  y: 6.6,
  w: 6,
  h: 0.6,
  fill: { color: COLORS.accent1 },
  rectRadius: 0.06,
});
slide10.addText("Merci pour votre attention 🚀", {
  x: 3.7,
  y: 6.6,
  w: 6,
  h: 0.6,
  fontSize: 18,
  fontFace: "Calibri",
  color: "FFFFFF",
  bold: true,
  align: "center",
  valign: "middle",
});

// ==============================
// SAVE
// ==============================
const outPath = "/home/zohair/Bureau/My_app/app_stage/presentation_nexusboard.pptx";
pptx.writeFile({ fileName: outPath }).then(() => {
  console.log("✅ Présentation créée avec succès !");
  console.log("📁 Fichier : " + outPath);
}).catch((err) => {
  console.error("❌ Erreur :", err);
});
