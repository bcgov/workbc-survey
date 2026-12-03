import moment from "moment";
import { sendEmail } from "../services/email.service";
import {
  getReminderRecipients,
  updateRecipientReminder,
} from "../services/recipient.service";
import { getSurveyData } from "../services/survey.service";
import { getToken } from "../services/common.service";
import { getEnv } from "../config/config";
import { buildSurveyGateLink } from "../api/surveyGate";
import { type ReminderInterval } from "./catalog";

type SendReminderParams = {
  interval: ReminderInterval["days"];
  surveyType: string;
  reminder: ReminderInterval["key"];
};

const config = getEnv();
const env = config.environment;
const emailIntercept = config.emailIntercept;

const generateHTMLEmail = require("../utils/htmlEmail");

export const sendReminder = async ({
  interval,
  surveyType,
  reminder,
}: SendReminderParams) => {
  try {
    let token = await getToken();
    const recipients = await getReminderRecipients(
      interval,
      surveyType,
      reminder,
    );
    console.log(
      `Sending ${recipients.count} survey reminder for ${interval} days for ${surveyType}`,
    );
    let counter = 0;
    let tokenCounter = 0;
    if (recipients.count > 0) {
      for (const recipient of recipients.recipients) {
        const survey = await getSurveyData(
          recipient.surveyType,
          recipient.language.toUpperCase(),
        );
        let emailContent;
        let result: { reminder1?: any; reminder2?: any };
        if (interval === 14) {
          emailContent = survey.email.reminder1;
          result = { reminder1: {} };
        } else if (interval === 30) {
          emailContent = survey.email.reminder2;
          result = { reminder2: {} };
        } else {
        }
        let email = "";
        if (env === "DEV" || env === "TEST") {
          if (recipient.contactId > 555555000) {
            email = recipient.email;
          } else {
            email = emailIntercept;
          }
        } else {
          email = recipient.email;
        }
        const daysLeft = 30 - interval; // magic number 30 is the current survey lifespan (see app.ts)
        await sendEmail(
          token as string,
          generateHTMLEmail(
            emailContent.title,
            emailContent.start,
            emailContent.box,
            emailContent.end,
          ),
          emailContent.subject,
          [
            {
              to: [email],
              delayTS: 0,
              tag: `workbc_survey_${surveyType}_${reminder}`,
              context: {
                firstName: recipient.firstName,
                surveyLink: buildSurveyGateLink({
                  surveyType: recipient.surveyType,
                  contactId: recipient.contactId,
                }),
                surveyType: recipient.surveyType,
                contactId: recipient.contactId,
                endDate:
                  recipient.language.toUpperCase() === "FR"
                    ? moment().locale("fr").add(daysLeft, "days").format("LL")
                    : moment().add(daysLeft, "days").format("LL"),
                lastName: recipient.lastName,
              },
            },
          ],
        )
          .then(async (emailResult) => {
            if (interval === 14) {
              result.reminder1 = {
                emailId: emailResult,
                sentDate: moment().format("YYYY-MM-DD"),
              };
            } else if (interval === 30) {
              result.reminder2 = {
                emailId: emailResult,
                sentDate: moment().format("YYYY-MM-DD"),
              };
            }

            await updateRecipientReminder(result, recipient.id);
            //wait 1 second between emails
            await new Promise((resolve) => setTimeout(resolve, 1000));
          })
          .catch(async (error) => {
            console.log(error);
          });
        tokenCounter++;
        counter++;
        //refresh token every 100 emails
        if (tokenCounter === 100) {
          console.log("Refreshing token");
          token = await getToken();
          tokenCounter = 0;
        }
        console.log(`Progress ${counter}/${recipients.count}`);
      }
    }
  } catch (error: any) {
    console.log(error);
  }
};
