export type SurveyPageContent = {
  lang: "en" | "fr";
  title: string;
  paragraph: string;
  greeting?: string;
  didYouKnow?: string;
  workbcHelp?: string;
};

const GOV_BC_HOME = "https://www2.gov.bc.ca";

const LOGO_ALT = {
  en: "B.C. Government Logo",
  fr: "Logo du gouvernement de la C.-B.",
} as const;

export function renderSurveyPage(content: SurveyPageContent): string {
  const extraParagraphs = [content.greeting, content.didYouKnow, content.workbcHelp]
    .filter((text): text is string => Boolean(text))
    .map((text) => `\n    <p>${text}</p>`)
    .join("");

  return `<!DOCTYPE html>
<html lang="${content.lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${content.title}</title>
  <link rel="stylesheet" href="/survey-assets/survey-page.css">
</head>
<body>
  <header class="gov-header">
    <a href="${GOV_BC_HOME}">
      <img src="/survey-assets/bc_logo.svg" alt="${LOGO_ALT[content.lang]}" width="160" height="56">
    </a>
  </header>
  <main>
    <h1>${content.title}</h1>
    <p>${content.paragraph}</p>${extraParagraphs}
  </main>
</body>
</html>`;
}
