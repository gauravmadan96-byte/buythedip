/**
 * Legal page content. These are sensible starting templates written for
 * an Indian education website. Have them reviewed by a legal professional
 * and fill in your business name and contact details before launch.
 */
import { site } from '../site';

export type LegalSection = { heading: string; paragraphs: string[] };

const contactLine = () =>
  site.contact.email
    ? `email us at ${site.contact.email}`
    : 'contact us through the contact form on this website';

export const privacyPolicy: LegalSection[] = [
  {
    heading: 'Who we are',
    paragraphs: [
      `This policy explains how ${site.name} (“we”, “us”) handles personal information collected through this website. If you have questions, ${contactLine()}.`,
    ],
  },
  {
    heading: 'Information we collect',
    paragraphs: [
      'When you request a research report, send an enquiry or contact us, we collect the details you enter: your name, mobile number, email address, your stated interest or experience level, any message you write, and the stock you were viewing.',
      'We also record the page the form was submitted from, the submission time, and marketing source information such as UTM parameters or the referring website. To protect our forms from abuse we briefly process your IP address for rate limiting; it is not stored with your details.',
      'If analytics are enabled, Google Analytics (via Google Tag Manager) collects anonymous usage data using cookies, such as pages visited and searches made.',
    ],
  },
  {
    heading: 'How we use it',
    paragraphs: [
      'We use your details to send you the report you asked for, to respond to your enquiry, and to contact you by phone, WhatsApp or email about our tools, learning content and offline classes. We use anonymous analytics to understand which features are useful and to improve the website.',
      'We do not sell your personal information.',
    ],
  },
  {
    heading: 'Where it is stored',
    paragraphs: [
      'Form submissions are stored in a Google Sheet in our Google Workspace account, accessed only by our team. The website is hosted on Vercel. These providers process data on our behalf under their own security and privacy commitments.',
    ],
  },
  {
    heading: 'How long we keep it',
    paragraphs: ['We keep enquiry and lead information for as long as it is needed for the purposes above, and delete it when you ask us to or when it is no longer needed.'],
  },
  {
    heading: 'Your rights',
    paragraphs: [
      `Under India’s Digital Personal Data Protection Act, 2023 and other applicable laws, you can ask to access, correct or delete your personal data, and withdraw your consent to being contacted at any time. To do so, ${contactLine()}. We will respond within a reasonable time.`,
    ],
  },
  {
    heading: 'Changes to this policy',
    paragraphs: ['We may update this policy from time to time. The latest version will always be on this page.'],
  },
];

export const terms: LegalSection[] = [
  {
    heading: 'Using this website',
    paragraphs: [
      `By using ${site.name} you agree to these terms. The website, its free analysis tools, reports and learning content are provided for educational and informational purposes only.`,
    ],
  },
  {
    heading: 'No investment advice',
    paragraphs: [
      'Nothing on this website is investment, financial, tax or legal advice, or a recommendation to buy, sell or hold any security. Scores, ratings and technical signals are generated automatically by rules applied to public data and do not consider your personal circumstances. You are solely responsible for your investment decisions.',
    ],
  },
  {
    heading: 'Accuracy of data',
    paragraphs: [
      'Market data and company financials come from third-party providers and may be delayed, incomplete or contain errors. We do not guarantee the accuracy, completeness or timeliness of any data, analysis or report. Always verify important information with official company filings and exchange sources.',
    ],
  },
  {
    heading: 'Acceptable use',
    paragraphs: [
      'You may use the tools for personal, non-commercial purposes. You must not scrape, overload or attempt to disrupt the website, submit false information through our forms, or republish our reports or content as your own.',
    ],
  },
  {
    heading: 'Intellectual property',
    paragraphs: ['The website design, text, illustrations and software are owned by us or our licensors. Charts are powered by TradingView Lightweight Charts.'],
  },
  {
    heading: 'Limitation of liability',
    paragraphs: [
      'To the fullest extent permitted by law, we are not liable for any loss or damage arising from your use of, or reliance on, this website, its data, tools, reports or content.',
    ],
  },
  {
    heading: 'Governing law',
    paragraphs: ['These terms are governed by the laws of India. We may update them at any time; continued use of the website means you accept the updated terms.'],
  },
];

export const disclaimer: LegalSection[] = [
  {
    heading: 'Educational purpose only',
    paragraphs: [
      `${site.name} provides stock analysis tools, reports and learning content for educational and informational purposes only. Nothing on this website constitutes investment advice, a research report, or a recommendation or solicitation to buy, sell or hold any security.`,
    ],
  },
  {
    heading: 'Not a registered adviser',
    paragraphs: [
      'The analysis on this website is generated automatically and does not come from a SEBI-registered investment adviser or research analyst. It does not take into account your financial situation, objectives or risk tolerance. Please consult a SEBI-registered investment adviser before making investment decisions.',
    ],
  },
  {
    heading: 'Market risk',
    paragraphs: [
      'Investments in the securities market are subject to market risks. Prices can go down as well as up and you may lose some or all of your capital. Past performance is not a guide to future returns.',
    ],
  },
  {
    heading: 'Data sources and accuracy',
    paragraphs: [
      'Prices and financial data are obtained from third-party sources and may be delayed (typically by 15 minutes or more) or contain errors. Fundamental scores, ratings, trend labels and signals are based on fixed rules and thresholds that we publish on each report; they are simplifications and can be wrong.',
    ],
  },
  {
    heading: 'Courses and training',
    paragraphs: [
      'Our offline classes teach analysis methods and market concepts. They do not provide stock tips or guaranteed returns, and nothing taught should be taken as a personal recommendation.',
    ],
  },
];
