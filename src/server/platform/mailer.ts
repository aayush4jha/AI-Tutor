import { logger } from "./logger";

export type Email = { to: string; subject: string; text: string };

export interface Mailer {
  send(email: Email): Promise<void>;
}

/**
 * Development transport: prints the email to the server log.
 * Production must configure a real provider implementing `Mailer` (e.g. SES, Postmark) before launch.
 */
class ConsoleMailer implements Mailer {
  async send(email: Email) {
    if (process.env.NODE_ENV === "production") {
      logger.warn("mailer.not_configured", { subject: email.subject });
      return;
    }
    console.log(`\n──── email (dev transport) ────\nTo: ${email.to}\nSubject: ${email.subject}\n\n${email.text}\n───────────────────────────────\n`);
  }
}

let mailer: Mailer = new ConsoleMailer();
export const getMailer = () => mailer;
export const setMailerForTesting = (m: Mailer) => {
  mailer = m;
};
