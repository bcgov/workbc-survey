import { Router, type RequestHandler, type Response } from "express";
import { getEnv } from "../config/config";
import {
  findSurveyGateRecipient,
  insertSurveyGateClick,
} from "../services/recipient.service";
import {
  COMPLETED_PAGE_EN,
  COMPLETED_PAGE_FR,
  ERROR_PAGE,
  EXPIRED_PAGE_EN,
  EXPIRED_PAGE_FR,
} from "./surveyGatePages";

const EXPIRY_DAYS = 90;

export function buildSurveyGateLink({
  surveyType,
  contactId,
}: {
  surveyType: string;
  contactId: string;
}): string {
  const base = getEnv().surveyGateBaseUrl
  return `${base}/survey/${encodeURIComponent(surveyType)}/${encodeURIComponent(contactId)}?`;
}

export function surveyGateRouter(): Router {
  const router = Router();
  router.get("/survey/:surveyType/:contactId", surveyGateHandler);
  return router;
}

const surveyGateHandler: RequestHandler = async (req, res) => {
  const { surveyType, contactId } = req.params;

  try {
    const recipient = await findSurveyGateRecipient({ surveyType, contactId });
    if (recipient === undefined) {
      sendPage(res, 500, ERROR_PAGE);
      return;
    }

    const isFrench = isFrenchLanguage(recipient.language);
    if (recipient.surveyCompleted) {
      sendPage(res, 200, isFrench ? COMPLETED_PAGE_FR : COMPLETED_PAGE_EN);
      return;
    }

    if (recipient.daysSinceSurvey > EXPIRY_DAYS) {
      sendPage(res, 200, isFrench ? EXPIRED_PAGE_FR : EXPIRED_PAGE_EN);
      return;
    }

    const target = redirectTarget(recipient.surveyLink, req.originalUrl);
    if (req.method === "GET") {
      void insertSurveyGateClick({
        recipientId: recipient.id,
        contactId,
        surveyType,
      }).catch((error) => {
        console.error(`Survey gate click log failed: ${String(error)}`);
      });
    }
    res.status(302).set("Location", target).end();
  } catch (error) {
    console.error(`Survey gate request failed: ${String(error)}`);
    if (!res.headersSent) {
      sendPage(res, 500, ERROR_PAGE);
    }
  }
};

function sendPage(res: Response, status: number, body: string): void {
  res.status(status).type("text/html; charset=utf-8").send(body);
}

function isFrenchLanguage(language: string | null): boolean {
  return typeof language === "string" && language.trim().toUpperCase() === "FR";
}

function redirectTarget(surveyLink: string, originalUrl: string): string {
  const url = new URL(surveyLink);
  const queryStart = originalUrl.indexOf("?");
  const rawQuery = queryStart === -1 ? "" : originalUrl.slice(queryStart + 1);
  const suffix = rawQuery.replace(/^[?&]+/, "");
  if (suffix === "") {
    return surveyLink;
  }
  const hash = url.hash;
  url.hash = "";
  const base = url.href;
  if (base.endsWith("?")) {
    return `${base}${suffix}${hash}`;
  }
  const separator = url.search === "" ? "?" : "&";
  return `${base}${separator}${suffix}${hash}`;
}
