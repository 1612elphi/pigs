const INCH_TO_MM = 25.4;

const withInches = ({ widthMm, heightMm, widthIn, heightIn, ...rest }) => {
  const derivedWidthMm = widthMm ?? (widthIn != null ? widthIn * INCH_TO_MM : null);
  const derivedHeightMm =
    heightMm ?? (heightIn != null ? heightIn * INCH_TO_MM : null);

  const derivedWidthIn = widthIn ?? (widthMm != null ? widthMm / INCH_TO_MM : null);
  const derivedHeightIn = heightIn ?? (heightMm != null ? heightMm / INCH_TO_MM : null);

  return {
    ...rest,
    widthMm: derivedWidthMm,
    heightMm: derivedHeightMm,
    widthIn: derivedWidthIn,
    heightIn: derivedHeightIn,
  };
};

const commonSize = (label, widthMm, heightMm) =>
  withInches({
    id: label.toLowerCase(),
    label,
    series: "Common",
    region: "International",
    widthMm,
    heightMm,
  });

const isoASize = (label, widthMm, heightMm) =>
  withInches({
    id: label.toLowerCase(),
    label,
    series: "ISO A",
    region: "International",
    widthMm,
    heightMm,
  });

const isoBSize = (label, widthMm, heightMm) =>
  withInches({
    id: label.toLowerCase(),
    label,
    series: "ISO B",
    region: "International",
    widthMm,
    heightMm,
  });

const isoCSize = (label, widthMm, heightMm) =>
  withInches({
    id: label.toLowerCase(),
    label,
    series: "ISO C",
    region: "International",
    widthMm,
    heightMm,
  });

const raSize = (label, widthMm, heightMm) =>
  withInches({
    id: label.toLowerCase(),
    label,
    series: "Raw Format",
    region: "International",
    widthMm,
    heightMm,
  });

const sraSize = (label, widthMm, heightMm) =>
  withInches({
    id: label.toLowerCase(),
    label,
    series: "SRA",
    region: "International",
    widthMm,
    heightMm,
  });

const usSize = (id, label, widthIn, heightIn) =>
  withInches({
    id,
    label,
    series: "US Classic",
    region: "North America",
    widthIn,
    heightIn,
  });

const usAnsiSize = (id, label, widthMm, heightMm) =>
  withInches({
    id,
    label,
    series: "US ANSI",
    region: "North America",
    widthMm,
    heightMm,
  });

const usArchSize = (id, label, widthMm, heightMm) =>
  withInches({
    id,
    label,
    series: "US Arch",
    region: "North America",
    widthMm,
    heightMm,
  });

const japaneseSize = (id, label, widthMm, heightMm) =>
  withInches({
    id,
    label,
    series: "Japanese JIS",
    region: "Japan",
    widthMm,
    heightMm,
  });

const chineseSize = (id, label, widthMm, heightMm) =>
  withInches({
    id,
    label,
    series: "Chinese",
    region: "China",
    widthMm,
    heightMm,
  });

const swedishSize = (id, label, widthMm, heightMm) =>
  withInches({
    id,
    label,
    series: "Swedish SIS",
    region: "Sweden",
    widthMm,
    heightMm,
  });

const frenchSize = (id, label, widthMm, heightMm) =>
  withInches({
    id,
    label,
    series: "French Traditional",
    region: "France",
    widthMm,
    heightMm,
  });

const imperialSize = (id, label, widthMm, heightMm) =>
  withInches({
    id,
    label,
    series: "Imperial",
    region: "UK Traditional",
    widthMm,
    heightMm,
  });

export const paperSizeGroups = [
  {
    id: "common",
    label: "Common Paper Sizes",
    description: "Common sizes for quick access.",
    sizes: [
      isoASize("A4", 210, 297),
      isoASize("A3", 297, 420),
      sraSize("SRA3", 320, 450),
      usSize("letter", "Letter", 8.5, 11),
    ],
  },{
    id: "iso-a",
    label: "ISO A Series",
    description: "International standard sizes with 1:√2 aspect ratio.",
    sizes: [
      isoASize("4A0", 1682, 2378),
      isoASize("2A0", 1189, 1682),
      isoASize("A0", 841, 1189),
      isoASize("A0+", 914, 1292),
      isoASize("A1", 594, 841),
      isoASize("A1+", 609, 914),
      isoASize("A2", 420, 594),
      isoASize("A3", 297, 420),
      isoASize("A3+", 329, 483),
      isoASize("A4", 210, 297),
      isoASize("A5", 148, 210),
      isoASize("A6", 105, 148),
      isoASize("A7", 74, 105),
      isoASize("A8", 52, 74),
      isoASize("A9", 37, 52),
      isoASize("A10", 26, 37),
      isoASize("A11", 18, 26),
      isoASize("A12", 13, 18),
      isoASize("A13", 9, 13),
    ],
  },
  {
    id: "iso-b",
    label: "ISO B Series",
    description: "International B series - geometric mean between A series sizes.",
    sizes: [
      isoBSize("B0", 1000, 1414),
      isoBSize("B1", 707, 1000),
      isoBSize("B2", 500, 707),
      isoBSize("B3", 353, 500),
      isoBSize("B4", 250, 353),
      isoBSize("B5", 176, 250),
      isoBSize("B6", 125, 176),
      isoBSize("B7", 88, 125),
      isoBSize("B8", 62, 88),
      isoBSize("B9", 44, 62),
      isoBSize("B10", 31, 44),
      isoBSize("B11", 22, 31),
      isoBSize("B12", 15, 22),
      isoBSize("B13", 11, 15),
    ],
  },
  {
    id: "iso-c",
    label: "ISO C Series",
    description: "International envelope sizes - geometric mean between A and B series.",
    sizes: [
      isoCSize("C0", 917, 1297),
      isoCSize("C1", 648, 917),
      isoCSize("C2", 458, 648),
      isoCSize("C3", 324, 458),
      isoCSize("C4", 229, 324),
      isoCSize("C5", 162, 229),
      isoCSize("C6", 114, 162),
      isoCSize("C7", 81, 114),
      isoCSize("C8", 57, 81),
      isoCSize("C9", 40, 57),
      isoCSize("C10", 28, 40),
    ],
  },
  {
    id: "raw-format",
    label: "Raw Format (RA Series)",
    description: "Raw format sizes for printing industry before trimming.",
    sizes: [
      raSize("RA0", 860, 1220),
      raSize("RA1", 610, 860),
      raSize("RA2", 430, 610),
      raSize("RA3", 305, 430),
      raSize("RA4", 215, 305),
    ],
  },
  {
    id: "sra-series",
    label: "SRA Series",
    description: "Supplementary Raw Format A - larger than RA for additional bleed area.",
    sizes: [
      sraSize("SRA0", 900, 1280),
      sraSize("SRA1", 640, 900),
      sraSize("SRA1+", 660, 920),
      sraSize("SRA2", 450, 640),
      sraSize("SRA2+", 480, 650),
      sraSize("SRA3", 320, 450),
      sraSize("SRA3+", 320, 460),
      sraSize("SRA3++", 320, 464),
      sraSize("SRA4", 225, 320),
      sraSize("A0U", 880, 1230),
      sraSize("A1U", 625, 880),
      sraSize("A2U", 450, 625),
      sraSize("A3U", 330, 450),
      sraSize("A4U", 240, 330),
    ],
  },
  {
    id: "us-classic",
    label: "US Classic",
    description: "North American office and press standards.",
    sizes: [
      usSize("letter", "Letter", 8.5, 11),
      usSize("legal", "Legal", 8.5, 14),
      usSize("tabloid", "Tabloid", 11, 17),
      usSize("ledger", "Ledger", 17, 11),
      usSize("junior-legal", "Junior Legal", 5, 8),
      usSize("half-letter", "Half Letter", 5.5, 8.5),
      usSize("government-letter", "Government Letter", 8, 10.5),
      usSize("government-legal", "Government Legal", 8.5, 13),
    ],
  },
  {
    id: "us-ansi",
    label: "US ANSI Series",
    description: "American National Standards Institute paper sizes.",
    sizes: [
      usAnsiSize("ansi-a", "ANSI A", 216, 279),
      usAnsiSize("ansi-b", "ANSI B", 279, 432),
      usAnsiSize("ansi-c", "ANSI C", 432, 559),
      usAnsiSize("ansi-d", "ANSI D", 559, 864),
      usAnsiSize("ansi-e", "ANSI E", 864, 1118),
    ],
  },
  {
    id: "us-arch",
    label: "US Architectural",
    description: "American architectural drawing standards.",
    sizes: [
      usArchSize("arch-a", "Arch A", 229, 305),
      usArchSize("arch-b", "Arch B", 305, 457),
      usArchSize("arch-c", "Arch C", 457, 610),
      usArchSize("arch-d", "Arch D", 610, 914),
      usArchSize("arch-e", "Arch E", 914, 1219),
      usArchSize("arch-e1", "Arch E1", 762, 1067),
      usArchSize("arch-e2", "Arch E2", 660, 965),
      usArchSize("arch-e3", "Arch E3", 686, 991),
    ],
  },
  {
    id: "japanese",
    label: "Japanese JIS",
    description: "Japanese Industrial Standard paper sizes.",
    sizes: [
      japaneseSize("jb0", "JB0", 1030, 1456),
      japaneseSize("jb1", "JB1", 728, 1030),
      japaneseSize("jb2", "JB2", 515, 728),
      japaneseSize("jb3", "JB3", 364, 515),
      japaneseSize("jb4", "JB4", 257, 364),
      japaneseSize("jb5", "JB5", 182, 257),
      japaneseSize("jb6", "JB6", 128, 182),
      japaneseSize("jb7", "JB7", 91, 128),
      japaneseSize("jb8", "JB8", 64, 91),
      japaneseSize("jb9", "JB9", 45, 64),
      japaneseSize("jb10", "JB10", 32, 45),
      japaneseSize("jb11", "JB11", 22, 32),
      japaneseSize("jb12", "JB12", 16, 22),
      japaneseSize("shiroku-ban-4", "Shiroku ban 4", 264, 379),
      japaneseSize("shiroku-ban-5", "Shiroku ban 5", 189, 262),
      japaneseSize("shiroku-ban-6", "Shiroku ban 6", 127, 188),
      japaneseSize("kiku-4", "Kiku 4", 227, 306),
      japaneseSize("kiku-5", "Kiku 5", 151, 227),
    ],
  },
  {
    id: "chinese",
    label: "Chinese Standard",
    description: "Chinese national standard paper sizes (GB/T series).",
    sizes: [
      // Note: These are common Chinese sizes, though specific GB/T standards weren't fully detailed in the source
      chineseSize("d0", "D0", 764, 1064),
      chineseSize("d1", "D1", 532, 760),
      chineseSize("d2", "D2", 380, 532),
      chineseSize("d3", "D3", 266, 380),
      chineseSize("d4", "D4", 190, 266),
      chineseSize("d5", "D5", 133, 190),
      chineseSize("d6", "D6", 95, 133),
    ],
  },
  {
    id: "swedish",
    label: "Swedish SIS",
    description: "Swedish standard paper sizes (SIS series).",
    sizes: [
      swedishSize("sis-d0", "SIS D0", 1091, 1542),
      swedishSize("sis-d1", "SIS D1", 771, 1091),
      swedishSize("sis-d2", "SIS D2", 545, 771),
      swedishSize("sis-d3", "SIS D3", 386, 545),
      swedishSize("sis-d4", "SIS D4", 273, 386),
      swedishSize("sis-d5", "SIS D5", 193, 273),
      swedishSize("sis-d6", "SIS D6", 136, 193),
      swedishSize("sis-e0", "SIS E0", 878, 1242),
      swedishSize("sis-e1", "SIS E1", 621, 878),
      swedishSize("sis-e2", "SIS E2", 439, 621),
      swedishSize("sis-e3", "SIS E3", 310, 439),
      swedishSize("sis-e4", "SIS E4", 220, 310),
      swedishSize("sis-e5", "SIS E5", 155, 220),
      swedishSize("sis-f0", "SIS F0", 958, 1354),
      swedishSize("sis-f1", "SIS F1", 677, 958),
      swedishSize("sis-f2", "SIS F2", 479, 677),
      swedishSize("sis-f3", "SIS F3", 339, 479),
      swedishSize("sis-f4", "SIS F4", 239, 339),
      swedishSize("sis-g0", "SIS G0", 1044, 1477),
      swedishSize("sis-g1", "SIS G1", 738, 1044),
      swedishSize("sis-g2", "SIS G2", 522, 738),
      swedishSize("sis-g3", "SIS G3", 369, 522),
      swedishSize("sis-g4", "SIS G4", 261, 369),
    ],
  },
  {
    id: "french",
    label: "French Traditional",
    description: "Traditional French paper sizes.",
    sizes: [
      frenchSize("cloche", "Cloche", 300, 400),
      frenchSize("pot-ecolier", "Pot, écolier", 310, 400),
      frenchSize("telliere", "Tellière", 340, 440),
      frenchSize("couronne-ecriture", "Couronne écriture", 360, 360),
      frenchSize("couronne-edition", "Couronne édition", 370, 470),
      frenchSize("roberto", "Roberto", 390, 500),
      frenchSize("ecu", "Écu", 400, 520),
      frenchSize("coquille", "Coquille", 440, 560),
      frenchSize("carre", "Carré", 450, 560),
      frenchSize("cavalier", "Cavalier", 460, 620),
      frenchSize("demi-raisin", "Demi-raisin", 325, 500),
      frenchSize("raisin", "Raisin", 500, 650),
      frenchSize("double-raisin", "Double Raisin", 650, 1000),
      frenchSize("jesus", "Jésus", 560, 760),
      frenchSize("soleil", "Soleil", 600, 800),
      frenchSize("colombier-affiche", "Colombier affiche", 600, 800),
      frenchSize("colombier-commercial", "Colombier commercial", 630, 900),
      frenchSize("petit-aigle", "Petit Aigle", 700, 940),
      frenchSize("grand-aigle", "Grand Aigle", 750, 1050),
      frenchSize("grand-monde", "Grand Monde", 900, 1260),
      frenchSize("univers", "Univers", 1000, 1130),
    ],
  },
  {
    id: "imperial",
    label: "Imperial",
    description: "Traditional British Imperial paper sizes.",
    sizes: [
      imperialSize("antiquarian", "Antiquarian", 787, 1346),
      imperialSize("atlas", "Atlas", 660, 864),
      imperialSize("broadsheet", "Broadsheet", 457, 610),
      imperialSize("cartridge", "Cartridge", 533, 660),
      imperialSize("columbier", "Columbier", 597, 876),
      imperialSize("crown", "Crown", 381, 508),
      imperialSize("demy", "Demy", 445, 572),
      imperialSize("double-demy", "Double Demy", 572, 902),
      imperialSize("elephant", "Elephant", 584, 711),
      imperialSize("double-elephant", "Double Elephant", 678, 1016),
      imperialSize("emperor", "Emperor", 1219, 1829),
      imperialSize("foolscap", "Foolscap", 343, 432),
      imperialSize("imperial", "Imperial", 559, 762),
      imperialSize("medium", "Medium", 470, 584),
      imperialSize("post", "Post", 394, 489),
      imperialSize("royal", "Royal", 508, 635),
      imperialSize("super-royal", "Super Royal", 483, 686),
    ],
  },
];