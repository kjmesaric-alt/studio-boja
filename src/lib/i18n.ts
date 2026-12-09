// Two languages: English at /…, Dutch at /nl/…
export type Lang = "en" | "nl";

/** Page address in the given language, e.g. ("nl", "/about/") → "/nl/about/". */
export function localPath(lang: Lang, path: string): string {
  return lang === "nl" ? `/nl${path}` : path;
}

/** The same page in English, e.g. "/nl/about/" → "/about/". */
export function englishPath(path: string): string {
  return path.replace(/^\/nl(\/|$)/, "/");
}

/** Short words used on every page. */
export const ui = {
  en: {
    work: "WORK",
    services: "SERVICES",
    about: "ABOUT",
    contact: "CONTACT",
    menu: "MENU",
    residential: "residential",
    commercial: "commercial",
    graphic: "graphic design",
    interiorDesignBy: "interior design by studio boja.",
    by: "by",
    in: "in",
    image: "image",
    view: "View",
    previousImage: "Previous image",
    nextImage: "Next image",
    modelLoading: "loading 3D model…",
    modelError: "3D model could not be loaded",
    modelHint: "move",
    modelLabel: "3D model, drag to turn",
  },
  nl: {
    work: "WERK",
    services: "DIENSTEN",
    about: "OVER",
    contact: "CONTACT",
    menu: "MENU",
    residential: "residentieel",
    commercial: "commercieel",
    graphic: "grafisch ontwerp",
    interiorDesignBy: "interieurontwerp door studio boja.",
    by: "door",
    in: "in",
    image: "afbeelding",
    view: "Bekijk",
    previousImage: "Vorige afbeelding",
    nextImage: "Volgende afbeelding",
    modelLoading: "3D-model wordt geladen…",
    modelError: "Het 3D-model kon niet worden geladen",
    modelHint: "beweeg",
    modelLabel: "3D-model, sleep om te draaien",
  },
} as const;
