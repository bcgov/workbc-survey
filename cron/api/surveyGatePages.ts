import { renderSurveyPage } from "./surveyPage";

export const COMPLETED_PAGE_EN = renderSurveyPage({
  lang: "en",
  title: "Survey completed",
  paragraph: "This survey has already been completed.",
});
export const COMPLETED_PAGE_FR = renderSurveyPage({
  lang: "fr",
  title: "Sondage terminé",
  paragraph: "Ce sondage a déjà été rempli.",
});
export const EXPIRED_PAGE_EN = renderSurveyPage({
  lang: "en",
  title: "Survey expired",
  paragraph: "This survey has expired.",
});
export const EXPIRED_PAGE_FR = renderSurveyPage({
  lang: "fr",
  title: "Sondage expiré",
  paragraph: "Ce sondage est expiré.",
});
export const ERROR_PAGE = renderSurveyPage({
  lang: "en",
  title: "Survey link error",
  paragraph: "Something went wrong. Please try again later.",
});
