const db = require("../db/db");
const format = require("pg-format");

export const getRecipients = async () => {
  let recipients: any;
  try {
    await db
      .query(
        `SELECT * FROM api.recipients WHERE "emailSent" IS FALSE AND "emailError" IS FALSE AND "surveyCompleted" IS FALSE LIMIT 10000`
      )
      .then((resp: any) => {
        recipients = {
          count: resp.rowCount,
          recipients: resp.rows.map((c: any) => {
            return {
              id: c.id,
              firstName: c.firstName,
              email: c.email,
              surveyType: c.surveyType,
              contactId: c.contactId,
              language: c.language,
              lastName: c.lastName,
            };
          }),
        };
      })
      .catch((err: any) => {
        console.error("error while querying: ", err);
        throw new Error(err.message);
      });

    return recipients;
  } catch (e: any) {
    console.log(e);
    throw new Error(e.response?.status);
  }
};

export const updateRecipient = async (
  emailId: string,
  id: number,
  emailSent: boolean,
  emailError: boolean,
  emailDate: Date | null
) => {
  let recipients: any;
  try {
    await db
      .query(
        `UPDATE api.recipients SET "emailId" = $1, "emailSent" = $2, "emailError" = $3, "surveyDate" = $4 WHERE id= $5`,
        [emailId, emailSent, emailError, emailDate, id]
      )
      .then((resp: any) => {
        return resp;
      })
      .catch((err: any) => {
        console.error("error while querying: ", err);
        throw new Error(err.message);
      });

    return recipients;
  } catch (e: any) {
    console.log(e);
    throw new Error(e.response?.status);
  }
};

export const updateRecipientSurveyCompletion = async (id: string) => {
  let recipients: any;
  try {
    await db
      .query(
        `UPDATE api.recipients SET "surveyCompleted" = $1 WHERE "contactId" = $2`,
        [true, id]
      )
      .then((resp: any) => {
        return resp;
      })
      .catch((err: any) => {
        console.error("error while querying: ", err);
        throw new Error(err.message);
      });

    return recipients;
  } catch (e: any) {
    console.log(e);
    throw new Error(e.response?.status);
  }
};

export const updateRecipientReminder = async (reminder: any, id: string) => {
  let recipients: any;
  try {
    await db
      .query(
        format(
          `UPDATE api.recipients SET "reminders" = coalesce(reminders::jsonb, '{}'::jsonb) || '%s'::jsonb WHERE id = %L`,
          reminder,
          id
        )
      )
      .then((resp: any) => {
        return resp;
      })
      .catch((err: any) => {
        console.error("error while querying: ", err);
        throw new Error(err.message);
      });

    return recipients;
  } catch (e: any) {
    console.log(e);
    throw new Error(e.response?.status);
  }
};

type RecipientRow = {
  id: number;
  emailSent: boolean | null;
  surveyType: string | null;
  surveyDate: Date | null;
  language: string | null;
  surveyCompleted: boolean | null;
};

export const findSurveyGateRecipient = async ({
  surveyType,
  contactId,
}: {
  surveyType: string;
  contactId: string;
}) => {
  const recipients: { rows: RecipientRow[] } = await db.query(
    `SELECT * FROM api.recipients WHERE "contactId" = $1 ORDER BY id`,
    [contactId]
  );
  if (recipients.rows.length === 0) {
    return undefined;
  }

  const recipient = recipients.rows[0];

  if (
    recipient.surveyType !== surveyType ||
    recipient.emailSent !== true ||
    !(recipient.surveyDate instanceof Date) ||
    Number.isNaN(recipient.surveyDate.getTime())
  ) {
    return undefined;
  }

  const surveys: { rows: { surveyLink: string | null }[] } = await db.query(
    `SELECT "surveyLink" FROM api.surveys WHERE "surveyId" = $1`,
    [surveyType]
  );
  const surveyLink = surveys.rows[0]?.surveyLink;
  if (surveyLink == null) {
    return undefined;
  }

  return {
    id: recipient.id,
    surveyCompleted: recipient.surveyCompleted ?? false,
    language: recipient.language,
    daysSinceSurvey: calendarDaysSince(recipient.surveyDate),
    surveyLink,
  };
};

export const insertSurveyGateClick = async ({
  recipientId,
  contactId,
  surveyType,
}: {
  recipientId: number;
  contactId: string;
  surveyType: string;
}) => {
  await db.query(
    `INSERT INTO api.survey_gate_clicks ("recipientId", "contactId", "surveyType")
     VALUES ($1, $2, $3)`,
    [recipientId, contactId, surveyType]
  );
};

function calendarDaysSince(surveyDate: Date): number {
  const sent = Date.UTC(surveyDate.getFullYear(), surveyDate.getMonth(), surveyDate.getDate());
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((today - sent) / 86_400_000);
}

export const getReminderRecipients = async (
  interval: number,
  surveyType: string,
  reminder: string
) => {
  let recipients: any;
  const query = format(
    `SELECT * FROM api.recipients WHERE "surveyCompleted" IS FALSE AND "surveyDate" < (NOW() - '%s day'::interval) AND "surveyType" = %L AND "emailError" IS FALSE AND NOT coalesce(reminders::jsonb, '{}'::jsonb) ? %L`,
    interval,
    surveyType,
    reminder
  );
  try {
    await db
      .query(query)
      .then((resp: any) => {
        recipients = {
          count: resp.rowCount,
          recipients: resp.rows.map((c: any) => {
            return {
              id: c.id,
              firstName: c.firstName,
              email: c.email,
              surveyType: c.surveyType,
              contactId: c.contactId,
              language: c.language,
              surveyDate: c.surveyDate,
              lastName: c.lastName,
            };
          }),
        };
      })
      .catch((err: any) => {
        console.error("error while querying: ", err);
        throw new Error(err.message);
      });

    return recipients;
  } catch (e: any) {
    console.log(e);
    throw new Error(e.response?.status);
  }
};
