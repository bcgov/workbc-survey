export type SurveyPageContent = {
  lang: "en" | "fr";
  title: string;
  paragraph: string;
};

const GOV_BC_HOME = "https://www2.gov.bc.ca/";

export function renderSurveyPage(content: SurveyPageContent): string {
  return `<!DOCTYPE html>
<html lang="${content.lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${content.title}</title>
  <link rel="stylesheet" href="/survey-assets/survey-page.css">
</head>
<body>
  <header>
    <div>
      <a href="${GOV_BC_HOME}">
        <img src="/survey-assets/BCID_H_rgb_pos.svg" alt="Government of British Columbia" width="129" height="50">
      </a>
      <span>WorkBC</span>
    </div>
  </header>
  <main>
    <h1>${content.title}</h1>
    <p>${content.paragraph}</p>
  </main>
</body>
</html>`;
}
