import { renderSurveyPage } from "./surveyPage";

const DID_YOU_KNOW_EN =
  "Did you know, each year over 25,000 individuals find employment through WorkBC? You can too and we hope you will continue with your journey accessing WorkBC Employment Services, like so many others around the province using WorkBC to find jobs that work.";

const WORKBC_HELP_EN =
  'WorkBC can help you with personal employment planning, resume assistance, job coaching, skills enhancement, work experience placements, and access to assistive technologies. These are just a few of the employment services available. Feel free to visit the <a href="https://apply.workbc.ca/">WorkBC Online Employment Services portal</a>, to learn more about WorkBC, and to communicate directly with WorkBC staff and access a range of services and supports anytime.';

const DID_YOU_KNOW_FR =
  "Saviez-vous que chaque année, plus de 25 000 personnes trouvent un emploi grâce à WorkBC? Vous le pouvez également, et nous espérons que vous continuerez à profiter des services à l’emploi de WorkBC, comme tant d’autres partout dans la province, en vue de trouver un emploi qui vous convient.";

const WORKBC_HELP_FR =
  'WorkBC peut vous aider en vous offrant des services de planification personnelle de l’emploi, d’aide à la rédaction de curriculum vitæ, d’encadrement professionnel, d’amélioration des compétences, de placement en milieu de travail, et en vous permettant d’accéder à des technologies d’assistance. Ce ne sont là que quelques services à l’emploi offerts. N’hésitez pas à consulter le <a href="https://apply.workbc.ca/">portail des services à l’emploi en ligne de WorkBC</a>, pour en apprendre plus au sujet de WorkBC, et pour communiquer directement avec le personnel de WorkBC et accéder à un éventail de services et de mesures de soutien en tout temps.';

export const COMPLETED_PAGE_EN = renderSurveyPage({
  lang: "en",
  title: "Survey completed",
  paragraph: "This survey has already been completed.",
  greeting:
    "Thank you for taking the time to share your feedback about WorkBC. Your contribution is appreciated and will help improve the WorkBC program.",
  didYouKnow: DID_YOU_KNOW_EN,
  workbcHelp: WORKBC_HELP_EN,
});
export const COMPLETED_PAGE_FR = renderSurveyPage({
  lang: "fr",
  title: "Sondage terminé",
  paragraph: "Ce sondage a déjà été rempli.",
  greeting:
    "Merci d’avoir pris le temps de nous faire part de votre rétroaction sur WorkBC. Nous vous sommes reconnaissants pour votre contribution, qui permettra d’améliorer le programme WorkBC.",
  didYouKnow: DID_YOU_KNOW_FR,
  workbcHelp: WORKBC_HELP_FR,
});
export const EXPIRED_PAGE_EN = renderSurveyPage({
  lang: "en",
  title: "Survey expired",
  paragraph: "This survey has expired.",
  didYouKnow: DID_YOU_KNOW_EN,
  workbcHelp: WORKBC_HELP_EN,
});
export const EXPIRED_PAGE_FR = renderSurveyPage({
  lang: "fr",
  title: "Sondage expiré",
  paragraph: "Ce sondage est expiré.",
  didYouKnow: DID_YOU_KNOW_FR,
  workbcHelp: WORKBC_HELP_FR,
});
export const ERROR_PAGE = renderSurveyPage({
  lang: "en",
  title: "Survey link error",
  paragraph: "Something went wrong. Please try again later.",
});
