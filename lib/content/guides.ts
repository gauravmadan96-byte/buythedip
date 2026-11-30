/**
 * Guide bodies for /learn/<slug>. Plain data so content can be edited
 * without touching components. In paragraphs, [text](/path) becomes an
 * internal link.
 */

export type GuideSection = { heading: string; paragraphs: string[]; bullets?: string[] };
export type Guide = { intro: string; sections: GuideSection[]; keyTakeaways: string[] };

export const guides: Record<string, Guide> = {
  'stock-market-basics': {
    intro:
      'The stock market can look complicated from the outside, but the core ideas are simple. This guide explains what a share is, how exchanges work, why prices move and what you need to start investing, without jargon.',
    sections: [
      {
        heading: 'What is the stock market?',
        paragraphs: [
          'A share (or stock) is a small piece of ownership in a company. When you buy one share of a company, you own a tiny fraction of its business and are entitled to a share of its profits, usually through dividends and a rising share price.',
          'The stock market is the network of exchanges where these shares are bought and sold. In India, the two main exchanges are the National Stock Exchange (NSE) and the BSE (formerly the Bombay Stock Exchange). In the US, the largest are the NYSE and Nasdaq. Exchanges do not set prices; they match buyers and sellers.',
        ],
      },
      {
        heading: 'Why do companies list on the stock market?',
        paragraphs: [
          'Companies sell shares to the public, first through an initial public offering (IPO), to raise money for growth without taking on debt. After listing, the shares trade between investors every day, which gives existing shareholders an easy way to buy more or sell.',
        ],
      },
      {
        heading: 'How do stock prices move?',
        paragraphs: [
          'A share price is simply the last price at which a buyer and a seller agreed to trade. If more people want to buy than sell at the current price, the price rises; if more want to sell, it falls.',
          'Over the short term, prices react to news, interest rates, market mood and large orders. Over the long term, they tend to follow the company’s profits. That is why investors study a company’s business and financial statements, known as [fundamental analysis](/learn/fundamental-analysis), and why traders study price patterns, known as [technical analysis](/learn/technical-analysis).',
        ],
      },
      {
        heading: 'Indices: measuring the whole market',
        paragraphs: [
          'An index tracks a basket of shares to show how the market is doing overall. The Nifty 50 follows 50 large companies on the NSE, the Sensex follows 30 large companies on the BSE, and the S&P 500 follows 500 large US companies. When people say “the market is up today”, they usually mean one of these indices rose.',
        ],
      },
      {
        heading: 'How to start investing in India',
        paragraphs: ['To buy shares in India you need three things, which most brokers open together online:'],
        bullets: [
          'A demat account, which holds your shares electronically (via NSDL or CDSL).',
          'A trading account with a SEBI-registered stockbroker, used to place buy and sell orders.',
          'A bank account linked to both, for paying for shares and receiving sale proceeds and dividends.',
        ],
      },
      {
        heading: 'Placing your first order',
        paragraphs: [
          'NSE and BSE equity trading normally runs from 9:15 am to 3:30 pm IST on weekdays. A market order buys or sells immediately at the best available price; a limit order only executes at your chosen price or better. Beginners usually prefer limit orders because they control the price paid.',
          'Indian equity trades settle on a T+1 basis: the shares reach your demat account one working day after you buy.',
        ],
      },
      {
        heading: 'Investing vs trading',
        paragraphs: [
          'Investors buy shares in good businesses and hold them for years, aiming to benefit from growing profits and compounding. Traders hold positions for days or weeks and try to profit from price swings. Trading needs much more time, discipline and [risk management](/learn/risk-management); most beginners do better starting as long-term investors.',
        ],
      },
    ],
    keyTakeaways: [
      'A share is part-ownership of a real business.',
      'Prices move on supply and demand short term, and on profits long term.',
      'In India you need a demat account, a trading account and a linked bank account.',
      'Start small, use limit orders, and learn before you trade.',
    ],
  },

  'fundamental-analysis': {
    intro:
      'Fundamental analysis means judging a company by its business and its financial statements rather than its share price chart. This guide covers how to analyse a stock step by step and how to calculate and interpret the most important ratios.',
    sections: [
      {
        heading: 'What is fundamental analysis?',
        paragraphs: [
          'Fundamental analysis asks one question: is this a good business, and is its share price reasonable for what you get? It combines a qualitative look at the business (what it sells, its competitors, its management) with a quantitative look at its numbers (growth, profitability, debt, cash flow and valuation).',
          'Our free [fundamental analysis tool](/fundamental-analysis) does the number-crunching for any NSE, BSE or US stock and explains each result.',
        ],
      },
      {
        heading: 'How to analyse a stock in five steps',
        paragraphs: [],
        bullets: [
          'Understand the business: what it sells, who its customers are and why they choose it.',
          'Check growth: has revenue and net profit grown steadily over 3–5 years?',
          'Check profitability: are ROE, ROCE and profit margins healthy for its industry?',
          'Check financial health: is debt manageable, and do profits turn into real cash?',
          'Check valuation: is the P/E or P/B reasonable compared with its growth and its peers?',
        ],
      },
      {
        heading: 'How to calculate the P/E ratio',
        paragraphs: [
          'P/E ratio = share price ÷ earnings per share (EPS). EPS is net profit divided by the number of shares. For example, if a share costs ₹500 and the company earned ₹25 per share over the last year, the P/E is 500 ÷ 25 = 20. You are paying 20 years of current profits for the share.',
          'A high P/E is not automatically bad: fast-growing companies often deserve one. A low P/E is not automatically cheap: profits may be falling. Always compare P/E with the company’s own history and with similar companies.',
        ],
      },
      {
        heading: 'ROE and ROCE: how well is capital used?',
        paragraphs: [
          'Return on equity (ROE) = net profit ÷ shareholders’ equity. It shows the return the company earns on shareholders’ money. Above 15% is generally good.',
          'Return on capital employed (ROCE) = operating profit (EBIT) ÷ capital employed, where capital employed is total assets minus current liabilities. It includes borrowed money, so a company cannot flatter it with debt the way it can with ROE.',
        ],
      },
      {
        heading: 'Debt and cash flow',
        paragraphs: [
          'Debt-to-equity = total debt ÷ shareholders’ equity. Below 0.5 is conservative; above 1 means the company owes more than shareholders have invested, which becomes risky if profits fall.',
          'Profits can be shaped by accounting choices, but cash is harder to fake. Compare operating cash flow with net profit: healthy companies convert most of their profit into cash. Free cash flow (operating cash flow minus capital expenditure) is what is left to pay dividends, reduce debt or reinvest.',
        ],
      },
      {
        heading: 'Common mistakes',
        paragraphs: [],
        bullets: [
          'Judging a company on one ratio. Always look at growth, profitability, debt and valuation together.',
          'Comparing ratios across industries. Banks, software firms and steel makers have very different normal margins and debt levels.',
          'Ignoring the business itself. Numbers describe the past; competition and management decide the future.',
        ],
      },
    ],
    keyTakeaways: [
      'Fundamental analysis combines understanding the business with checking its numbers.',
      'P/E = price ÷ EPS; compare it with growth and with peers.',
      'ROE and ROCE above 15% usually signal a quality business.',
      'Low debt and strong cash flow make a company resilient.',
    ],
  },

  'technical-analysis': {
    intro:
      'Technical analysis studies price charts and trading volume to understand trends and momentum. This guide explains the main ideas and the most widely used indicators, RSI and MACD, plus how to find support and resistance.',
    sections: [
      {
        heading: 'What is technical analysis?',
        paragraphs: [
          'Technical analysis assumes that price already reflects available information, and that crowd behaviour creates patterns that tend to repeat. Instead of reading balance sheets, technical analysts read charts to judge the trend, its strength and where buyers or sellers have stepped in before.',
          'It is most used by traders, but investors also use it to time entries. Try it on any stock with our [technical analysis tool](/technical-analysis).',
        ],
      },
      {
        heading: 'Trends and moving averages',
        paragraphs: [
          'A trend is the general direction of price: higher highs and higher lows in an uptrend, lower highs and lower lows in a downtrend. Moving averages smooth out daily noise to make the trend easier to see. The 20-day average shows the short term, the 50-day the medium term and the 200-day the long term.',
          'When the 50-day average crosses above the 200-day, it is called a “golden cross”, often read as a bullish shift. The opposite is a “death cross”.',
        ],
      },
      {
        heading: 'RSI indicator explained',
        paragraphs: [
          'The Relative Strength Index (RSI) measures how fast and how far price has moved recently, on a scale from 0 to 100. It is usually calculated over 14 periods.',
          'Above 70 is called overbought: the rise may be stretched and due a pause. Below 30 is called oversold: the fall may be stretched. In strong trends, RSI can stay overbought or oversold for a long time, so it works best alongside the trend rather than against it.',
        ],
      },
      {
        heading: 'MACD indicator explained',
        paragraphs: [
          'MACD (Moving Average Convergence Divergence) is the difference between a 12-period and a 26-period exponential moving average. A 9-period average of the MACD, called the signal line, is drawn alongside it.',
          'When MACD crosses above its signal line, upward momentum is building; when it crosses below, momentum is fading. The histogram shows the gap between the two lines, so a shrinking histogram warns that momentum is slowing.',
        ],
      },
      {
        heading: 'How to identify support and resistance',
        paragraphs: [
          'Support is a price zone where falling prices have repeatedly stopped and turned up, because buyers stepped in. Resistance is a zone where rising prices have repeatedly stalled, because sellers stepped in. To find them, look for several swing lows (support) or swing highs (resistance) at roughly the same level.',
          'The more times a level has held, the more significant it is. When price finally breaks through on high volume, old resistance often becomes new support, and vice versa.',
        ],
      },
      {
        heading: 'Volume confirms the move',
        paragraphs: [
          'Volume is the number of shares traded. A breakout or a sharp fall on much higher than average volume shows strong participation and is more likely to continue. A move on thin volume is easier to reverse.',
        ],
      },
      {
        heading: 'Limits of technical analysis',
        paragraphs: [
          'Indicators describe the past; none of them predict the future with certainty. Signals often conflict, and false breakouts are common. Use technical analysis to plan entries, exits and stop-losses, and combine it with [risk management](/learn/risk-management) rather than treating any single signal as a guarantee.',
        ],
      },
    ],
    keyTakeaways: [
      'Trade with the trend; moving averages make it visible.',
      'RSI above 70 is overbought, below 30 oversold, but trends can persist.',
      'MACD crossing its signal line shows momentum changing.',
      'Support and resistance come from repeated swing lows and highs.',
    ],
  },

  'candlestick-patterns': {
    intro:
      'Candlestick charts pack four prices into one simple shape. Once you can read a single candle, patterns of two or three candles start to tell a story about the battle between buyers and sellers.',
    sections: [
      {
        heading: 'How to read a candlestick',
        paragraphs: [
          'Each candle represents one period, such as a day. The thick body spans the open and close prices. The thin lines above and below, called wicks or shadows, reach the highest and lowest prices of the period.',
          'A green (or hollow) candle closed higher than it opened, so buyers won the period. A red (or filled) candle closed lower than it opened, so sellers won. A long body shows conviction; long wicks show that price was pushed somewhere and then rejected.',
        ],
      },
      {
        heading: 'Single-candle patterns',
        paragraphs: [],
        bullets: [
          'Doji: open and close are almost equal. It shows indecision, and after a strong trend it can warn of a pause or reversal.',
          'Hammer: a small body near the top with a long lower wick, after a fall. Sellers pushed price down but buyers drove it back up.',
          'Shooting star: a small body near the bottom with a long upper wick, after a rise. Buyers pushed price up but sellers drove it back down.',
          'Marubozu: a long body with little or no wick, showing strong one-sided control.',
        ],
      },
      {
        heading: 'Two- and three-candle patterns',
        paragraphs: [],
        bullets: [
          'Bullish engulfing: a green candle whose body completely covers the previous red body, after a decline.',
          'Bearish engulfing: a red candle whose body covers the previous green body, after a rise.',
          'Morning star: a red candle, a small indecisive candle, then a strong green candle. It is a three-step bullish reversal.',
          'Evening star: the bearish mirror of the morning star, seen at the top of a rise.',
        ],
      },
      {
        heading: 'Using patterns sensibly',
        paragraphs: [
          'A pattern matters most where it appears. A hammer at a well-tested [support level](/learn/technical-analysis) is far more meaningful than one in the middle of nowhere. Look for confirmation from the next candle and from higher volume, and always decide in advance where you would exit if the pattern fails.',
          'Practise spotting patterns on real charts in our [technical analysis tool](/technical-analysis). Switching between daily and weekly views shows how the same pattern carries more weight on a longer timeframe.',
        ],
      },
    ],
    keyTakeaways: [
      'The body shows open-to-close; wicks show rejected prices.',
      'Location matters: patterns at support or resistance are more reliable.',
      'Wait for confirmation and plan your exit before you act.',
    ],
  },

  'risk-management': {
    intro:
      'Successful investors are not the ones who are always right; they are the ones who survive being wrong. Risk management is the set of habits that keep one bad decision from causing serious damage.',
    sections: [
      {
        heading: 'Why risk management comes first',
        paragraphs: [
          'Losses and gains are not symmetrical. If a portfolio falls 50%, it needs a 100% gain just to get back to where it started. Protecting capital is therefore more important than chasing the biggest possible return.',
        ],
      },
      {
        heading: 'Position sizing: how much to risk per trade',
        paragraphs: [
          'A common rule for traders is to risk no more than 1–2% of total capital on any single trade. Risk here means the amount you would lose if your stop-loss is hit, not the amount you invest.',
          'Example: with ₹5,00,000 of capital and a 1% risk limit, you can lose at most ₹5,000 on a trade. If you buy at ₹200 with a stop-loss at ₹190, you risk ₹10 per share, so the maximum position is 500 shares.',
        ],
      },
      {
        heading: 'How stop-losses work',
        paragraphs: [
          'A stop-loss is a pre-decided exit price. Placing it below a [support level](/learn/technical-analysis) gives the trade room to breathe while still capping the loss. Decide the stop before entering, and do not move it further away once the trade goes against you.',
        ],
      },
      {
        heading: 'Diversification',
        paragraphs: [
          'Spreading money across different companies and sectors means a problem in one business does not sink the whole portfolio. Long-term investors often hold 10–20 stocks across several sectors, or use index funds for broad diversification.',
        ],
      },
      {
        heading: 'Other habits that protect you',
        paragraphs: [],
        bullets: [
          'Avoid borrowing to invest, and be very careful with leverage and derivatives until you are experienced.',
          'Keep an emergency fund outside the market so you are never forced to sell at a bad time.',
          'Write down why you bought each stock, and re-check that reason regularly.',
          'Never invest money you will need within the next few years.',
        ],
      },
    ],
    keyTakeaways: [
      'A 50% loss needs a 100% gain to recover, so protect capital first.',
      'Risk a small, fixed percentage per trade and size positions from your stop-loss.',
      'Diversify across companies and sectors.',
    ],
  },

  'trading-psychology': {
    intro:
      'Most investing mistakes are not caused by a lack of information but by emotions. Understanding the common psychological traps is one of the fastest ways to improve your results.',
    sections: [
      {
        heading: 'Fear and greed',
        paragraphs: [
          'Greed pushes people to buy after big rises, chasing what has already happened. Fear pushes them to sell after big falls, locking in losses just before recoveries. Both lead to buying high and selling low, the opposite of what investors intend.',
        ],
      },
      {
        heading: 'Common biases',
        paragraphs: [],
        bullets: [
          'Loss aversion: losses feel roughly twice as painful as equal gains feel good, so people hold losing stocks too long hoping to “get back to even”.',
          'Confirmation bias: seeking only the news that supports what you already believe.',
          'Overconfidence: a few winning trades lead to bigger, riskier bets.',
          'Herd behaviour: buying because everyone else is, especially after a stock is in the news.',
          'Recency bias: assuming whatever happened last month will keep happening.',
        ],
      },
      {
        heading: 'How to stay disciplined',
        paragraphs: [
          'Rules made in advance protect you from decisions made in the moment. Before buying, write down why you are buying, what would make you sell, and how much you are willing to lose. Use [stop-losses and position sizing](/learn/risk-management) so that no single outcome feels catastrophic.',
          'Keep a simple journal of your decisions and their results. Reviewing it monthly reveals your personal patterns far better than any book can.',
        ],
      },
      {
        heading: 'Reduce the noise',
        paragraphs: [
          'Checking prices constantly increases emotional decisions. Long-term investors often do better looking at their portfolio less frequently and focusing on business performance rather than daily price moves.',
        ],
      },
    ],
    keyTakeaways: [
      'Fear and greed make people buy high and sell low.',
      'Decide entry, exit and risk before you buy, and write it down.',
      'A trading journal is the best tool for spotting your own biases.',
    ],
  },

  'long-term-investing': {
    intro:
      'Long-term investing is the simplest approach to the stock market and, for most people, the most rewarding: buy good businesses at sensible prices and give them time to grow.',
    sections: [
      {
        heading: 'Why invest for the long term?',
        paragraphs: [
          'In the short term, share prices are driven by news and sentiment and can be very volatile. Over many years, they tend to follow the growth of company profits. Holding for the long term lets you benefit from that growth while short-term swings matter less.',
        ],
      },
      {
        heading: 'How compounding works',
        paragraphs: [
          'Compounding means earning returns on your past returns. At 12% a year, ₹1,00,000 grows to about ₹3.1 lakh in 10 years, about ₹9.6 lakh in 20 years and about ₹30 lakh in 30 years. The last decade adds more than the first two combined, which is why starting early and staying invested matter so much.',
          'These figures are illustrations of the maths, not a forecast; real returns vary from year to year and can be negative.',
        ],
      },
      {
        heading: 'What makes a good long-term stock?',
        paragraphs: [],
        bullets: [
          'A business you understand, with a lasting advantage over competitors.',
          'Consistent growth in revenue and profit over many years.',
          'High return on capital (ROE and ROCE above 15%) with modest debt.',
          'Profits backed by strong operating cash flow.',
          'Honest, capable management.',
        ],
      },
      {
        heading: 'Buying the dip, sensibly',
        paragraphs: [
          'Market falls are uncomfortable, but for long-term investors they are often the best opportunities to buy quality businesses at lower prices. The key word is quality: a falling price is only an opportunity if the business itself is still healthy. Check the fundamentals first with our [fundamental analysis tool](/fundamental-analysis).',
          'Investing a fixed amount regularly, for example through a monthly plan, automatically buys more shares when prices are low and removes the need to time the market.',
        ],
      },
      {
        heading: 'Review, don’t react',
        paragraphs: [
          'Review your holdings once or twice a year, mainly checking whether each company’s business is still performing as expected. Sell when the reason you bought no longer holds, not because the price moved.',
        ],
      },
    ],
    keyTakeaways: [
      'Over long periods, share prices follow profits.',
      'Compounding rewards starting early and staying invested.',
      'Market dips are opportunities only for genuinely good businesses.',
    ],
  },
};
