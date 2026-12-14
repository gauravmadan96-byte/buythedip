import 'server-only';
import { google } from 'googleapis';

/**
 * Appends lead rows to Google Sheets, either through a Google Apps Script
 * web app (LEADS_WEBHOOK_URL, simplest) or with a service account.
 * Sheet tab "Leads", columns A–M:
 * Lead ID | Submission Date | Name | Mobile | Email | Stock Searched | Lead Source |
 * Interest | Downloaded Report | UTM Source | UTM Campaign | Lead Status | Message
 */

export type LeadRow = {
  leadId: string;
  submittedAt: string;
  name: string;
  mobile: string;
  email: string;
  stock: string;
  leadSource: string;
  interest: string;
  downloadedReport: 'Yes' | 'No';
  utmSource: string;
  utmCampaign: string;
  status: string;
  message: string;
};

const SHEET_TAB = process.env.LEADS_SHEET_TAB || 'Leads';

const WEBHOOK = process.env.LEADS_WEBHOOK_URL || '';

export function sheetsConfigured(): boolean {
  return Boolean(WEBHOOK || (process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL && process.env.GOOGLE_PRIVATE_KEY && process.env.LEADS_SHEET_ID));
}

/** Posts the lead to the Apps Script web app that writes it into the sheet. */
async function appendViaWebhook(row: LeadRow): Promise<void> {
  const clean = Object.fromEntries(Object.entries(row).map(([k, v]) => [k, safeCell(String(v ?? ''))]));
  const res = await fetch(WEBHOOK, {
    method: 'POST',
    // text/plain avoids a CORS preflight and is what Apps Script parses most reliably
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(clean),
    redirect: 'follow',
    signal: AbortSignal.timeout(10_000),
  });
  const text = await res.text();
  if (!res.ok || !/"ok"\s*:\s*true/.test(text)) throw new Error(`Lead webhook failed: ${res.status} ${text.slice(0, 200)}`);
}

/** Prevent formula injection: a cell starting with = + - @ would be executed by Sheets. */
export function safeCell(v: string): string {
  const s = v.replace(/[\r\n\t]+/g, ' ').trim();
  return /^[=+\-@]/.test(s) ? `'${s}` : s;
}

function client() {
  const auth = new google.auth.JWT({
    email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    // Env vars store the key with literal "\n" sequences.
    key: process.env.GOOGLE_PRIVATE_KEY!.replace(/\\n/g, '\n'),
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });
  return google.sheets({ version: 'v4', auth });
}

export async function appendLead(row: LeadRow): Promise<void> {
  if (WEBHOOK) return appendViaWebhook(row);
  const values = [
    [
      row.leadId,
      row.submittedAt,
      row.name,
      row.mobile,
      row.email,
      row.stock,
      row.leadSource,
      row.interest,
      row.downloadedReport,
      row.utmSource,
      row.utmCampaign,
      row.status,
      row.message,
    ].map((v) => safeCell(String(v ?? ''))),
  ];
  await client().spreadsheets.values.append({
    spreadsheetId: process.env.LEADS_SHEET_ID,
    range: `${SHEET_TAB}!A:M`,
    valueInputOption: 'RAW', // never interpret user input as formulas
    insertDataOption: 'INSERT_ROWS',
    requestBody: { values },
  });
}
