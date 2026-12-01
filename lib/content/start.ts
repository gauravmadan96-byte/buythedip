/**
 * "Start here" roadmap for people who have a demat account but have
 * never invested. Same structure in English and Hindi; the page
 * component renders either.
 */

export type StartContent = {
  lang: 'en' | 'hi';
  title: string;
  intro: string;
  stepsTitle: string;
  steps: { title: string; body: string; link?: { label: string; href: string } }[];
  checklistTitle: string;
  checklistIntro: string;
  checklist: string[];
  checklistDone: string;
  checklistProgress: (done: number, total: number) => string;
  checklistReset: string;
  mistakesTitle: string;
  mistakes: { title: string; body: string }[];
  statNote: string;
  ctaTitle: string;
  ctaBody: string;
  ctaPrimary: { label: string; href: string };
  ctaSecondary: { label: string; href: string };
  disclaimer: string;
  switchLabel: string;
  switchHref: string;
};

export const startEn: StartContent = {
  lang: 'en',
  title: 'New to investing? Start here.',
  intro:
    'You opened a demat account, maybe months ago, but haven’t bought anything yet. You’re not alone: most demat accounts in India are inactive. This roadmap takes you from zero to a first investment you actually understand.',
  stepsTitle: 'Your roadmap, one step at a time',
  steps: [
    {
      title: 'Get your foundations in place',
      body: 'Before investing, keep an emergency fund of 3–6 months of expenses in a savings account or liquid fund, pay off expensive debt like credit cards, and have health and term insurance. Investing money you might need next month forces you to sell at the worst time.',
    },
    {
      title: 'Learn how the market works',
      body: 'Understand what a share is, how NSE and BSE work, what an index like the Nifty 50 measures, and how orders are placed. It takes an evening, and it removes most of the fear.',
      link: { label: 'Read: Stock market basics', href: '/learn/stock-market-basics' },
    },
    {
      title: 'Choose a calm approach',
      body: 'Most beginners do best as long-term investors, not traders. Many build a core through regular investing in diversified funds, and learn stock-picking with a small share of their money. Stay away from futures and options until you have years of experience.',
      link: { label: 'Read: Long-term investing', href: '/learn/long-term-investing' },
    },
    {
      title: 'Understand a company before you own it',
      body: 'For any stock you’re considering, answer five questions: What does it sell? Is it growing? Does it make real profit and cash? Is its debt manageable? Is the price reasonable for what you get? Our free analysis answers each in plain language.',
      link: { label: 'Analyse a company', href: '/fundamental-analysis' },
    },
    {
      title: 'Start small and write it down',
      body: 'Make your first purchase small, using a limit order. Write one line on why you bought it and what would make you sell. Review your holdings once or twice a year, not every day.',
      link: { label: 'Read: Risk management', href: '/learn/risk-management' },
    },
    {
      title: 'Keep learning',
      body: 'Read one guide a week, or join a classroom course if you learn better with structure and someone to ask.',
      link: { label: 'See the offline course', href: '/offline-stock-market-classes' },
    },
  ],
  checklistTitle: 'Before you buy your first stock',
  checklistIntro: 'Tick each one honestly. Your answers stay on this device.',
  checklist: [
    'I have an emergency fund outside the stock market',
    'I won’t need this money for at least five years',
    'I can explain in one sentence what this company does',
    'Its revenue and profit have grown over several years',
    'Its debt is manageable and its profits turn into cash',
    'I know why I’m buying and what would make me sell',
    'I’m not acting on a tip from social media, TV or a WhatsApp group',
  ],
  checklistDone: 'You’ve done the homework most people skip. Whatever you decide, it will be your own informed decision.',
  checklistProgress: (d, t) => `${d} of ${t} done`,
  checklistReset: 'Reset',
  mistakesTitle: 'Five mistakes that cost beginners the most',
  mistakes: [
    { title: 'Following tips', body: 'Tip groups and “sure-shot” calls rarely explain the risk, and you can’t judge what you don’t understand.' },
    { title: 'Starting with F&O', body: 'Options and futures are where most beginners lose money fast. Learn to invest first.' },
    { title: 'Putting everything in one stock', body: 'One bad result can wipe out years of savings. Spread your money across companies and sectors.' },
    { title: 'Panic-selling in a dip', body: 'Markets fall regularly. If the business is still healthy, a lower price isn’t a reason to sell.' },
    { title: 'Investing borrowed money', body: 'Loans and margin turn a temporary fall into a permanent loss.' },
  ],
  statNote: 'SEBI found that 87.7% of individual F&O traders made a net loss in FY26.',
  ctaTitle: 'Ready to look at a real company?',
  ctaBody: 'Search any company you’ve heard of and read its health check in plain language. It’s free and needs no sign-up.',
  ctaPrimary: { label: 'Analyse a company', href: '/fundamental-analysis' },
  ctaSecondary: { label: 'Join a classroom course', href: '/offline-stock-market-classes' },
  disclaimer:
    'This roadmap is general education, not personal financial advice. Your situation may differ; consider speaking with a SEBI-registered investment adviser.',
  switchLabel: 'हिंदी में पढ़ें',
  switchHref: '/hi/start-here',
};

export const startHi: StartContent = {
  lang: 'hi',
  title: 'निवेश में नए हैं? यहाँ से शुरू करें।',
  intro:
    'आपने डीमैट खाता खोल लिया है, शायद कई महीने पहले, लेकिन अभी तक कुछ खरीदा नहीं है। आप अकेले नहीं हैं: भारत में ज़्यादातर डीमैट खाते निष्क्रिय हैं। यह रोडमैप आपको शून्य से एक ऐसे पहले निवेश तक ले जाता है जिसे आप सच में समझते हों।',
  stepsTitle: 'आपका रोडमैप, एक-एक कदम',
  steps: [
    {
      title: 'पहले नींव मज़बूत करें',
      body: 'निवेश से पहले 3–6 महीने के खर्च के बराबर इमरजेंसी फंड बचत खाते या लिक्विड फंड में रखें, क्रेडिट कार्ड जैसे महँगे कर्ज़ चुकाएँ, और हेल्थ व टर्म इंश्योरेंस लें। जो पैसा अगले महीने चाहिए, उसे निवेश करेंगे तो सबसे खराब समय पर बेचना पड़ेगा।',
    },
    {
      title: 'समझें कि शेयर बाज़ार कैसे काम करता है',
      body: 'शेयर क्या है, NSE और BSE कैसे काम करते हैं, Nifty 50 जैसा इंडेक्स क्या मापता है, और ऑर्डर कैसे लगाए जाते हैं, यह समझ लें। इसमें एक शाम लगती है और ज़्यादातर डर दूर हो जाता है।',
      link: { label: 'पढ़ें: शेयर बाज़ार की बुनियादी बातें', href: '/hi/learn/stock-market-basics' },
    },
    {
      title: 'शांत और धैर्यवान तरीका चुनें',
      body: 'ज़्यादातर शुरुआती लोग ट्रेडर नहीं, लंबी अवधि के निवेशक बनकर बेहतर करते हैं। कई लोग विविध फंडों में नियमित निवेश से अपना मुख्य हिस्सा बनाते हैं, और थोड़े पैसे से शेयर चुनना सीखते हैं। सालों के अनुभव से पहले फ्यूचर्स और ऑप्शंस से दूर रहें।',
    },
    {
      title: 'खरीदने से पहले कंपनी को समझें',
      body: 'जिस भी शेयर पर विचार कर रहे हैं, पाँच सवालों के जवाब दें: कंपनी क्या बेचती है? क्या वह बढ़ रही है? क्या वह असली मुनाफ़ा और नकदी कमाती है? क्या उसका कर्ज़ संभालने लायक है? क्या कीमत उचित है? हमारा मुफ़्त विश्लेषण हर सवाल का जवाब आसान भाषा में देता है।',
      link: { label: 'किसी कंपनी का विश्लेषण करें', href: '/fundamental-analysis' },
    },
    {
      title: 'छोटी शुरुआत करें और लिखकर रखें',
      body: 'पहली खरीद छोटी रखें और लिमिट ऑर्डर का इस्तेमाल करें। एक लाइन में लिखें कि आपने क्यों खरीदा और किस हालत में बेचेंगे। अपने निवेश की समीक्षा साल में एक-दो बार करें, रोज़ नहीं।',
      link: { label: 'पढ़ें: जोखिम प्रबंधन', href: '/hi/learn/risk-management' },
    },
    {
      title: 'सीखते रहें',
      body: 'हर हफ़्ते एक गाइड पढ़ें, या अगर आप तय ढाँचे और सवाल पूछने के मौके के साथ बेहतर सीखते हैं तो क्लासरूम कोर्स से जुड़ें।',
      link: { label: 'ऑफ़लाइन कोर्स देखें', href: '/offline-stock-market-classes' },
    },
  ],
  checklistTitle: 'पहला शेयर खरीदने से पहले',
  checklistIntro: 'हर बात पर ईमानदारी से टिक करें। आपके जवाब सिर्फ़ इसी डिवाइस पर रहते हैं।',
  checklist: [
    'मेरे पास शेयर बाज़ार से बाहर इमरजेंसी फंड है',
    'मुझे यह पैसा कम से कम पाँच साल तक नहीं चाहिए',
    'मैं एक वाक्य में बता सकता/सकती हूँ कि यह कंपनी क्या करती है',
    'इसकी आय और मुनाफ़ा कई सालों से बढ़ रहे हैं',
    'इसका कर्ज़ संभालने लायक है और मुनाफ़ा नकदी में बदलता है',
    'मुझे पता है कि मैं क्यों खरीद रहा/रही हूँ और कब बेचूँगा/बेचूँगी',
    'मैं सोशल मीडिया, टीवी या व्हाट्सऐप ग्रुप की टिप पर काम नहीं कर रहा/रही',
  ],
  checklistDone: 'आपने वह होमवर्क कर लिया है जो ज़्यादातर लोग छोड़ देते हैं। आप जो भी तय करें, वह आपका अपना सोचा-समझा फ़ैसला होगा।',
  checklistProgress: (d, t) => `${t} में से ${d} पूरे`,
  checklistReset: 'फिर से शुरू करें',
  mistakesTitle: 'पाँच गलतियाँ जो शुरुआती निवेशकों को सबसे महँगी पड़ती हैं',
  mistakes: [
    { title: 'टिप्स के पीछे चलना', body: 'टिप ग्रुप और “पक्की” कॉल शायद ही कभी जोखिम बताती हैं, और जो आप समझते नहीं उसे आप परख नहीं सकते।' },
    { title: 'F&O से शुरुआत करना', body: 'ऑप्शंस और फ्यूचर्स में ज़्यादातर नए लोग तेज़ी से पैसा गँवाते हैं। पहले निवेश करना सीखें।' },
    { title: 'सारा पैसा एक शेयर में लगाना', body: 'एक खराब नतीजा सालों की बचत मिटा सकता है। पैसा अलग-अलग कंपनियों और सेक्टरों में बाँटें।' },
    { title: 'गिरावट में घबराकर बेचना', body: 'बाज़ार नियमित रूप से गिरते हैं। अगर कारोबार अब भी मज़बूत है, तो कम कीमत बेचने की वजह नहीं है।' },
    { title: 'उधार के पैसे से निवेश', body: 'लोन और मार्जिन एक अस्थायी गिरावट को स्थायी नुकसान में बदल देते हैं।' },
  ],
  statNote: 'SEBI के अध्ययन के अनुसार FY26 में 87.7% व्यक्तिगत F&O ट्रेडरों को शुद्ध नुकसान हुआ।',
  ctaTitle: 'किसी असली कंपनी को देखने के लिए तैयार हैं?',
  ctaBody: 'जिस कंपनी के बारे में आपने सुना है उसे खोजें और उसकी सेहत की जाँच आसान भाषा में पढ़ें। यह मुफ़्त है और साइन-अप की ज़रूरत नहीं।',
  ctaPrimary: { label: 'कंपनी का विश्लेषण करें', href: '/fundamental-analysis' },
  ctaSecondary: { label: 'क्लासरूम कोर्स से जुड़ें', href: '/offline-stock-market-classes' },
  disclaimer:
    'यह रोडमैप सामान्य शिक्षा के लिए है, व्यक्तिगत वित्तीय सलाह नहीं। आपकी स्थिति अलग हो सकती है; SEBI-पंजीकृत निवेश सलाहकार से बात करने पर विचार करें।',
  switchLabel: 'Read in English',
  switchHref: '/start-here',
};
