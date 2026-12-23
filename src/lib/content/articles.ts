// AUTO-GENERATED from debt-app-seo-icm/03-content-strategy/output/articles/*.md.
// Regenerate: python scripts/gen_articles.py <articles_dir> src/lib/content/articles.ts
// Metadata (description, kicker, ctaLead, ctaSub) comes from meta.json in the articles dir.

export interface GuideSection { heading: string; paragraphs: string[]; bullets?: string[] | null; numbered?: string[] | null; subheadings?: { text: string; paragraphs: string[] }[] | null; table?: { headers: string[]; rows: string[][] } | null; }
export interface GuideFaq { q: string; a: string; }
export interface GuideResource { label: string; blurb: string; href: string; cta: string; }
export interface GuideArticleData {
  slug: string; title: string; description: string; kicker: string; tldr: string;
  sections: GuideSection[]; faq: GuideFaq[]; ctaLead: string; ctaSub: string;
  resource?: GuideResource | null;
}

export const ARTICLE_LIST: GuideArticleData[] = [
  {
    "slug": "which-debt-to-pay-off-first",
    "title": "Which Debt Should You Pay Off First? Snowball vs Avalanche for Filipino Debts",
    "description": "Avalanche vs snowball explained with real Philippine lender rates, and why the method only works once every debt is visible in one place.",
    "kicker": "Snowball vs avalanche",
    "tldr": "Pick avalanche (highest interest first) to pay the least total interest. Pick snowball (smallest balance first) if you need quick wins to stay motivated. Either way, the method only works once you can see every debt side by side, which most people trying this by hand never actually get to.",
    "sections": [
      {
        "heading": "The real problem is not the method, it is that you cannot see all your debts at once",
        "paragraphs": [
          "Every article on this topic, and there are a few now, starts with the same two definitions: avalanche attacks the highest interest rate first, snowball attacks the smallest balance first. That part is not the hard part. The hard part is that almost nobody doing this by hand actually has all their numbers in one place at the same time.",
          "Say you have a Tala loan, a BDO credit card, and an SSS salary loan. Each one lives in a different app or a different physical bill. The Tala app shows your Tala balance. Your bank app shows your card. Your SSS contribution record shows the salary loan, if you even check it. None of them show you the other two. So \"which debt should I pay off first\" turns into a guess made from memory, usually the guess that whichever bill is shouting loudest this week (the one that just sent a collection text) wins, regardless of what it is actually costing you.",
          "That is the gap this piece is here to close: not just explain the two methods, which takes four paragraphs, but show you what changes once you can actually see the whole picture at once."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Avalanche, explained with real Philippine numbers",
        "paragraphs": [
          "Avalanche means: pay the minimum on every debt, then throw every extra peso at whichever debt has the highest interest rate. Once that one is gone, move to the next highest rate. Repeat.",
          "Here is why rate order matters so much in the Philippines specifically. Monthly rates on common Filipino debts are not close to each other the way they might be in a country where everyone borrows from a bank. A rough, commonly cited range looks like this:",
          "(These are commonly published ranges, not a guarantee of what any specific account charges you today. Check your own statement. Rates change and vary by lender and by borrower.)",
          "Look at that spread. A Tala loan at 11 to 12 percent a month effective is not slightly more expensive than an SSS salary loan at roughly 0.8 percent a month, it is more than ten times more expensive, every single month, for as long as the balance sits there. If you have both and you are putting extra money toward the SSS loan because it feels responsible to pay the \"official\" one first, the Tala balance is quietly costing you far more while you do that.",
          "Avalanche says: ignore which one feels more official, which one is smaller, or which one sent the scariest text this week. Rank every debt by its actual monthly rate, and send every extra peso to the top of that list. Mathematically, this is the method that gets you to zero debt for the least total interest paid, full stop."
        ],
        "bullets": [
          "SSS salary loan: around 0.8 to 1 percent a month",
          "Pag-IBIG Multi-Purpose Loan: around 0.85 to 1 percent a month",
          "Bank personal loan: around 1.5 to 2 percent a month",
          "Credit card (BSP cap): up to 3 percent a month on the unpaid balance",
          "Home Credit, BillEase, Cashalo type installment loans: often 3 to 4 percent a month",
          "GCash GCredit: about 4.15 percent a month",
          "Tala: 11 to 12 percent a month effective, per its own published disclosure"
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Snowball, explained with the same numbers",
        "paragraphs": [
          "Snowball ignores interest rate completely and instead ranks debts from smallest balance to largest. You pay the smallest one off first, no matter its rate, then take the payment you were making on it and add it to the next smallest, and so on. Each payoff makes the next one faster, which is where the name comes from.",
          "Using the same three debts: if your Tala loan is only 8,000 pesos, your SSS salary loan is 20,000, and your credit card is 45,000, snowball says clear the 8,000 first even though it has the highest rate. The reason people choose this anyway is not that they do not understand the math. It is that clearing an entire account, start to finish, in month two of a plan, is a real psychological reset. It proves the plan works, on a debt you can actually see disappear, not just a number that drops a little every month for two years.",
          "The honest trade-off: snowball almost always costs more total interest than avalanche, because you are letting a higher-rate debt sit longer while you clear smaller, cheaper ones first. The size of that gap depends on your numbers. Sometimes it is small. Sometimes, if your smallest balance is also your lowest rate (common with SSS and Pag-IBIG loans, since government loan amounts tend to be modest), snowball and avalanche land on nearly the same order anyway, and the \"which one\" question barely matters."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Which one is actually right for you",
        "paragraphs": [
          "Neither method is correct in the abstract. The honest version of this advice is:",
          "That last point is the one almost no generic article tells you, because almost no generic article can actually run your numbers. They explain the concept and leave you to do the math yourself, on debts spread across three apps and a drawer of paper bills."
        ],
        "bullets": [
          "If you have stopped a debt payoff plan before, and the reason was that progress felt invisible, pick snowball. The quick win is the plan.",
          "If your highest-rate debt is also a large balance (a maxed credit card, for instance) and letting it ride even one more month genuinely costs real money, pick avalanche.",
          "If you are not sure, run both and look at the actual difference in total interest and in months to debt-free. For a lot of real debt combinations, the gap between the two is smaller than people assume, and in that case picking whichever one you will actually stick with wins."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Why most advice on this topic stops at \"it depends\"",
        "paragraphs": [
          "Search this exact question and you will find real, well-written explanations of snowball versus avalanche written for a Filipino audience. Some of them are genuinely good. What none of them do is let you plug in your own three, four, or five debts and see your own answer in the next ten minutes, with your own numbers, not an illustrative example written by someone who has never seen your statements.",
          "A couple of Filipino debt-tracking apps come closer: they will calculate a payoff order inside the app itself once you have downloaded it and entered everything. That is a real, useful thing those apps do, and if an app-based tracker with a community feature or a lender-review database fits what you need, it is worth looking at. But an explainer article that only explains, with no way to see your own plan on the same page you are reading, leaves you back where you started: understanding the theory, still guessing at your own order."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "See your own plan, not an example",
        "paragraphs": [
          "You do not have to take any of that on faith, either: the calculator below runs right here on this page. It comes preloaded with the three example debts from the sections above, and you can edit the balances, rates, and payments, add a fourth debt, and watch both orders recompute instantly. Nothing you type is saved or sent anywhere; it is a quick sandbox for seeing your own situation instead of imagining it.",
          "This is the part most articles cannot do and Goodbye Debt was built specifically to do: add your real debts, in the free plan if you have two or fewer, and see your actual avalanche-ordered payoff plan in the time it takes to read this far. No bank linking. Manual entry or a CSV if you already have your balances in a spreadsheet. No card required, and nothing to pay, before you see the plan.",
          "What you get on the free plan: the full avalanche engine running on your two biggest debts, your projected debt-free date, and the real interest difference between your current plan and doing nothing differently. That is the entire point of \"see the math before you decide anything\": the numbers come first, every time, and what you do with them after that is up to you."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "What if I have three or more debts, or want to compare snowball too",
        "paragraphs": [
          "The free plan runs avalanche on your two biggest debts. If you are juggling a Tala loan, a credit card, and an SSS salary loan, that is already three, and this is exactly the situation where guessing costs you the most, because the spread between a 5 percent app loan and a 0.8 percent government loan is the single biggest lever in your whole plan.",
          "The paid tier removes the two-debt limit and adds snowball and a custom hybrid strategy, so you can compare all three methods side by side on your actual numbers instead of taking a stranger's word for which one fits your situation. It also adds bulk CSV import if you are tracking several accounts already, and a what-if simulator so you can test \"what happens if I add 2,000 pesos a month\" before you commit to it."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "You are not the only one doing this right now",
        "paragraphs": [
          "Part of what makes a payoff plan hard to stick to is that it can feel like a private, slightly embarrassing project. Goodbye Debt's community, Debt Slayers, exists because the opposite is true: a meaningful number of people are working through exactly this, at the same time, and sharing a progress percentage with people who are not going to judge the number. Nobody in that community is further along by accident. They are further along because they picked a method and an order, and stuck with it."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "Is avalanche or snowball better for Filipino debts specifically?",
        "a": "Avalanche usually saves more total interest because of how wide the rate gap can be here, for example between a government salary loan and an app-based lending platform. Snowball usually wins on consistency because clearing a full account fast feels like proof the plan works. If you are not sure which matters more to you, running both on your real numbers and comparing the actual peso difference is faster than debating it in the abstract."
      },
      {
        "q": "Do I need to close my smallest debt first even if it has a low interest rate?",
        "a": "Only if you are using snowball on purpose, for the motivation effect. If your goal is minimizing total interest paid, a low-rate small debt should usually wait behind a high-rate debt of any size, which is exactly what avalanche is for."
      },
      {
        "q": "What if two of my debts have almost the same interest rate?",
        "a": "Then the order between those two barely affects your total interest, and you can safely break the tie by paying off whichever one is smaller first, which gets you a quick win without meaningfully changing your total cost. This is a common real-world case where snowball and avalanche effectively agree."
      },
      {
        "q": "Can I switch strategies partway through my plan?",
        "a": "Yes. A hybrid approach, clearing one or two small debts first for momentum, then switching to strict avalanche for the rest, is a normal and reasonable way to run this. The paid tier's custom hybrid mode is built for exactly this kind of mixed approach."
      },
      {
        "q": "Does this work if some of my debt is informal, like money owed to a relative or a 5-6 lender?",
        "a": "You can enter any debt with a balance and a rate, including an estimated rate on an informal loan. The math works the same way regardless of who the lender is. What the method cannot do is make an informal lender agree to a payment schedule; that conversation is still yours to have."
      }
    ],
    "ctaLead": "See your own payoff order, free",
    "ctaSub": "Add your real debts and see your avalanche-ordered plan, your projected debt-free date, and the interest you would save. No bank linking, manual entry or a CSV, and nothing to pay before you see the numbers."
  },
  {
    "slug": "debt-consolidation",
    "title": "Is Debt Consolidation Worth It in the Philippines? What It Actually Costs",
    "description": "When a consolidation loan genuinely helps, when it quietly hurts, and what avalanche order gets you without a new loan.",
    "kicker": "What consolidation actually costs",
    "tldr": "Debt consolidation only helps if the new loan's rate is clearly lower than what you are paying now, and you still qualify for that lower rate after your current debt is already counted against you. Often, running your existing debts through avalanche order gets you most of the same savings without taking on a new loan at all.",
    "sections": [
      {
        "heading": "What debt consolidation actually is",
        "paragraphs": [
          "Debt consolidation means taking out one new loan, ideally at a lower interest rate, and using it to pay off several existing debts at once. Afterward you owe one lender instead of three or four, on one due date instead of several. The appeal is obvious: fewer bills to track, one payment to remember, and in theory a lower total cost.",
          "The part that gets skipped in most explanations is the word \"in theory.\" Consolidation is not automatically cheaper. It is cheaper only under specific conditions, and it can quietly cost you more if those conditions are not met."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The real cost comparison, with real Philippine rates",
        "paragraphs": [
          "Here is what consolidation is actually competing against. Commonly cited monthly rate ranges on debt Filipinos typically carry:",
          "(These are commonly published ranges, not guaranteed figures for any specific account. Lenders set their own rates and they move over time. Check your actual statement before deciding.)",
          "Now look at what a consolidation loan is realistically priced at: a bank personal loan, which sits at roughly 21 to 29 percent a year at today's published rates. If your current mix of debt is mostly credit cards at 36 percent and app loans at 4 to 15 percent a month depending on the lender, consolidating into a 21 to 29 percent personal loan is a real, meaningful savings. If your current mix is mostly an SSS salary loan and a Pag-IBIG loan, both already under 11 percent, consolidating them into a personal loan at 21 to 29 percent would make your situation worse, not better. People do this by accident more often than you would expect, because the pitch (\"one payment, lower rate\") sounds universally true when it is actually conditional on what you already owe."
        ],
        "bullets": [
          "SSS salary loan: 8 percent a year on a diminishing balance for an initial loan; 10 percent for the SSS Conso-Loan and for renewals that follow a penalty condonation within 5 years",
          "Pag-IBIG Multi-Purpose Loan: roughly 10 to 10.5 percent a year",
          "Bank personal loan (the usual consolidation product): roughly 21 to 29 percent a year at today's published rates",
          "Credit card: capped by the BSP at 3 percent a month, which is 36 percent a year",
          "BNPL and installment apps (Home Credit, BillEase, Cashalo): typically 3 to 4 percent a month, at or above the card's cap on an annualized basis",
          "GCash GCredit: about 4.15 percent a month",
          "Tala: 11 to 12 percent a month effective, per its own published disclosure"
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The part the sales pitch leaves out",
        "paragraphs": [
          "A consolidation loan is a new credit application. That means:",
          "None of this means consolidation is a bad idea. It means it is a decision that deserves the actual numbers, not the pitch."
        ],
        "bullets": [
          "A new credit check, which can be harder to pass the deeper in debt you already are. The applicants who need consolidation most are sometimes the ones least likely to qualify for a good rate.",
          "Processing time, typically days to a few weeks, during which your existing debts keep accruing interest and due dates as normal.",
          "Possible processing or origination fees on the new loan, which eat into whatever rate advantage you were expecting.",
          "A real risk, well documented in how people actually use consolidation loans: the old credit cards get paid off, then slowly used again, because the card is still open and the temptation is still there. Now you have the new consolidation loan AND a refreshed credit card balance. This is the single most common way consolidation makes things worse instead of better."
        ],
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Your situation",
            "Does consolidation help?"
          ],
          "rows": [
            [
              "Mostly credit card and app loan debt, and you qualify for a rate in the low 20s percent or better",
              "Yes, a real and meaningful savings"
            ],
            [
              "Mostly an SSS or Pag-IBIG loan already under 11 percent a year",
              "No, folding cheap debt into a pricier blended rate costs you more"
            ],
            [
              "Cannot qualify for a rate lower than what you already pay",
              "No, avalanche order or a restructuring call is the realistic path"
            ],
            [
              "Planning to keep the old cards in your wallet after the loan pays them off",
              "Do not consolidate until that changes; the refreshed card is how consolidation backfires"
            ]
          ]
        }
      },
      {
        "heading": "What avalanche order gets you without a new loan",
        "paragraphs": [
          "Here is the comparison nobody selling a consolidation loan will walk you through: running your existing debts in avalanche order, highest rate first, with no new loan, no credit check, and no risk of refreshing a paid-off card.",
          "Take a representative mix: a Tala loan at 11 to 12 percent a month effective, a credit card at 3 percent a month (the BSP cap), and an SSS salary loan at under 1 percent a month. Avalanche order means every extra peso goes to the Tala loan first, specifically because it is costing you roughly five times more per month than the SSS loan. Once it is cleared, the freed-up payment rolls into the credit card. The SSS loan, already cheap, gets paid down last, on schedule.",
          "Compare the result: a consolidation loan at the published 21 to 29 percent replacing all three accounts would mean paying 21 to 29 percent on money that was costing you under 1 percent a month (the SSS loan) for the entire life of the new loan. Avalanche order never does that. It only ever concentrates extra payment on the most expensive balance, and leaves the cheap debt exactly where it is, cheap.",
          "This is not an argument that consolidation never makes sense. When most of your balance really is sitting in high-rate revolving debt (cards, BNPL, app loans) and you can genuinely qualify for a meaningfully lower consolidation rate, it can be the right call. The point is that \"I have multiple debts\" is not, by itself, a reason to consolidate. \"My debts are mostly high-rate and I can get approved for something clearly lower\" is the actual reason, and most people never check whether that is true for their specific numbers before applying."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Running the actual numbers on a real example",
        "paragraphs": [
          "Take a reader with three debts: a 150,000 peso credit card balance at the BSP-capped 3 percent a month, a 60,000 peso Tala-style app loan at 11 to 12 percent a month effective, and a 100,000 peso SSS salary loan at under 1 percent a month, total debt 310,000 pesos. Two paths, assuming 15,000 pesos a month available above minimums:",
          "Path one, a consolidation loan at 28.67 percent a year, BPI's published Salary Loan maximum annual contractual rate (about 2.39 percent a month; the Regular Personal Loan caps higher, at 31.76 percent), replacing all three: the blended rate on the new loan is a flat 2.39 percent a month on the full 310,000. That is a clear improvement over the credit card and the app loan's rates, but it is more than the SSS loan's own rate, meaning the 100,000 pesos that used to cost under 1 percent a month now costs 2.39 percent a month for the life of the new loan, a real increase on that portion.",
          "Path two, avalanche order with no new loan: the 15,000 pesos a month goes entirely to the Tala-style loan first, since its rate is by far the most expensive. Once it clears, the freed payment rolls to the credit card. The SSS loan continues at its own low rate the whole time, untouched by any new, higher blended rate.",
          "The exact total interest difference depends on your real payoff timeline, which is the entire reason to run your own numbers rather than someone else's example. But the direction of the comparison holds for almost anyone in a similar mix: consolidating a cheap government loan into a pricier blended rate works against you, even while the same consolidation genuinely helps the expensive app loan and card balance it is also absorbing."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "How to tell if you would actually qualify for a meaningfully lower rate",
        "paragraphs": [
          "Before applying anywhere, add up your current balances and rates, and calculate your own blended rate: total monthly interest across every debt, divided by total balance. That number is the rate a consolidation loan needs to beat to be worth doing at all. Banks price personal loans based on your income, existing obligations, and credit history, the same factors that got you into multiple debts in the first place, so there is no guarantee the rate you are quoted beats your blended rate. Asking for a rate quote costs nothing and does not obligate you to proceed; comparing that quoted rate against your own blended number, calculated honestly beforehand, is the actual decision point."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "See the math before you apply for anything",
        "paragraphs": [
          "This is exactly the comparison Goodbye Debt's free plan is built to show you before you commit to anything: see your avalanche-ordered payoff plan, your projected debt-free date, and the actual interest you would pay under your current accounts. No bank linking, manual entry or a CSV, nothing to pay before you see the numbers. If your own math shows avalanche getting you to debt-free in a reasonable timeline without taking on a new loan, you have your answer without ever submitting a consolidation application. If the gap is wide enough that consolidation would genuinely help, you will see that in the numbers too, and you can go into that application knowing exactly what rate you need to beat."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "Is debt consolidation always cheaper than paying debts separately?",
        "a": "No. It is cheaper only when the new loan's rate is clearly lower than the weighted average of what you currently owe. If part of your existing debt is already low-rate (an SSS or Pag-IBIG loan, for example), folding it into a higher-rate consolidation loan can increase what you pay on that portion."
      },
      {
        "q": "Will debt consolidation hurt my credit standing?",
        "a": "Applying for a new loan involves a credit check, which is a normal part of any loan application and not unique to consolidation. What matters more for your standing afterward is whether you keep the old accounts you consolidated at a zero balance, rather than using them again on top of the new loan."
      },
      {
        "q": "Can I consolidate an app loan like Tala or GCredit into a bank loan?",
        "a": "Generally yes, the bank loan proceeds are yours to use however you choose, including paying off app loans directly. Approval and the rate you get still depend on your income and credit history, the same as any personal loan application."
      },
      {
        "q": "What if I cannot qualify for a lower rate than what I already have?",
        "a": "Then consolidation does not help you, and this is common for people who are already struggling, since lenders price risk into the rate they offer. In that case, running your current debts in avalanche order, or negotiating a hardship restructuring directly with your existing bank or card issuer, is usually the more realistic path."
      },
      {
        "q": "Is there a faster way to compare consolidation against my current plan?",
        "a": "Running your actual balances and rates through a payoff calculator takes about the same time as filling out a consolidation loan's pre-qualification form, and it shows you the comparison before you apply anywhere, not after."
      }
    ],
    "ctaLead": "See your own payoff order, free",
    "ctaSub": "Add your real debts and see your avalanche-ordered plan, your projected debt-free date, and the interest you would save. No bank linking, manual entry or a CSV, and nothing to pay before you see the numbers."
  },
  {
    "slug": "jail-for-unpaid-debt",
    "title": "Can You Go to Jail for Unpaid Debt in the Philippines?",
    "description": "The constitutional ban on debt imprisonment, the three real criminal exceptions, and what collectors cannot legally do.",
    "kicker": "The real law, explained calmly",
    "tldr": "No. The 1987 Constitution directly bans imprisonment for ordinary debt. You can only face criminal charges if separate conduct is involved, mainly a bounced check or proven fraud at the time you got the loan, not simply being unable to pay it back later.",
    "sections": [
      {
        "heading": "The one sentence that settles this",
        "paragraphs": [
          "Article III, Section 20 of the 1987 Philippine Constitution states: \"No person shall be imprisoned for debt or non-payment of a poll tax.\" That is not a loophole or a technicality. It is a direct constitutional guarantee, and the Supreme Court has upheld it consistently. A credit card balance, a personal loan, an app loan like Tala or GCredit, money borrowed from a bank: all of these are civil obligations. Being unable to pay one, by itself, cannot put you in jail, no matter how many collection calls or texts tell you otherwise.",
          "If a collector, a text message, or even a legitimate-sounding letter threatens arrest or imprisonment over an unpaid balance alone, that threat does not describe how Philippine law actually works. It describes a pressure tactic."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "When debt actually can become a criminal matter",
        "paragraphs": [
          "Three situations turn an ordinary debt problem into something a prosecutor can act on. All three require something beyond simply not paying.",
          "Issuing a check that bounces: Batas Pambansa 22, the Bouncing Checks Law. If you write a post-dated check to pay a loan or credit card bill, and that check is later dishonored because the account did not have enough funds, BP 22 can apply. The penalty is a fine up to double the check's amount, capped at 200,000 pesos, or imprisonment of 30 days to a year, or both. The Supreme Court case Lozano v. Martinez (1986) established why this holds up against the constitutional ban on debt imprisonment: BP 22 punishes the act of issuing a bad check, not the underlying debt itself. Courts are also directed to favor a fine over jail time where possible, and many cases settle once the check amount is paid.",
          "Estafa, swindling under Article 315 of the Revised Penal Code. This is the one most often misunderstood. Estafa requires proof of fraud or deceit that existed at the time you got the loan or credit, not frustration from a creditor after you later could not pay. If you borrowed in good faith, intending to repay, and your circumstances changed, that is a civil matter, not estafa, even if you eventually default. Philippine courts have repeatedly ruled this way. Estafa applies to cases like using fake income documents to get approved, or a paluwagan organizer who takes contributions and never intends to pass them along.",
          "Credit card fraud under RA 8484, the Access Devices Regulation Act. This law exists specifically for credit cards, and it is explicit that ordinary non-payment is not a violation. Criminal liability only arises from things like using a stolen or counterfeit card, applying with false identity documents, or (a specific trigger worth knowing) abandoning your stated address or job without notice while more than 10,000 pesos is past due for over 90 days, which the law treats as evidence of intent to defraud. Simply falling behind on a card you honestly applied for and used does not trigger this law."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "What this means if a collector is threatening you right now",
        "paragraphs": [
          "If you are behind on a Tala loan, a credit card, a bank personal loan, or any similar debt, and the messages you are receiving threaten jail, warrants, or police action over the unpaid amount itself: that threat is not an accurate description of the law, in the overwhelming majority of cases. The actual civil remedy available to a lender is to sue you for collection in civil court and pursue your assets through a judgment, not your liberty.",
          "There is a separate, real problem worth naming directly: harassment. Some online lending apps and informal collectors cross into illegal territory by contacting your family, your employer, or your phone contacts, or by threatening to post your information publicly. This is banned under the Data Privacy Act (RA 10173) and SEC Memorandum Circular 18-2019, which specifically prohibits contact blasting and public shaming by lending platforms, regardless of whether you actually owe the money. If this is happening to you, documenting it (screenshots, call logs) is worth doing for your own protection, separately from whatever you decide about the debt itself."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The one real exception: writing checks",
        "paragraphs": [
          "If any part of your current debt involves post-dated checks you have already issued, that is the one place this article's reassurance narrows. A bounced check carries real BP 22 exposure, separate from the constitutional protection on debt itself. If you have outstanding post-dated checks tied to a loan you may not be able to cover, talking to the lender about restructuring before a check is presented and bounces is a meaningfully different, safer position than letting it happen and dealing with the aftermath."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "What actually happens if you simply cannot pay",
        "paragraphs": [
          "Removing the jail threat does not mean there are no consequences, and the honest version of this article covers that too. The real civil path a lender can take looks like this: the account goes delinquent, collection calls and letters follow, and if it stays unpaid long enough, the lender (or a collection agency it sells or assigns the account to) can file a civil case for a sum of money. For many personal debts, this can go through Small Claims Court, a simplified process under Supreme Court rules where no lawyer is required and cases move faster than ordinary civil litigation. If the court rules against you, the result is a judgment: a legal order that you owe the amount, which the winning creditor can enforce against your assets, commonly through garnishment of money owed to you or attachment of specific property, never through imprisonment.",
          "That path is slower, more procedural, and far less dramatic than the \"you will be arrested\" messages suggest, which is itself useful to know: it gives you time to negotiate, restructure, or build a payoff plan before a case ever reaches a courtroom, something collectors relying on fear rarely mention."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Hardship restructuring: the option collectors rarely lead with",
        "paragraphs": [
          "Philippine banks, under BSP guidance, commonly offer hardship or restructuring programs for borrowers in genuine difficulty: a reduced interest rate, sometimes close to 0 percent for a fixed period, an extended term, or temporarily paused penalties. These programs are not automatically offered. You generally have to call and ask specifically about restructuring or an internal debt relief program, even if you are not yet in default. This is worth doing before a debt reaches the collections stage, not after, since lenders are typically more willing to work with an account that is still current or only recently late.",
          "The jail threat works because it is designed to make you act from panic instead of from a plan: borrowing from a new app to cover an old one, agreeing to repayment terms you cannot actually sustain, or avoiding the problem entirely because looking at the full picture feels unsafe. None of that is necessary once the actual legal exposure is clear. A civil debt you cannot currently pay is a math and negotiation problem, not a liberty problem.",
          "That is also the entire premise behind Goodbye Debt's \"no judgment\" framing, and the Debt Slayers community built into the app: the people in it are managing exactly this kind of debt, in the open, without the fear tactics working on them anymore. Seeing your actual numbers, your real payoff order, and your real debt-free date is the calm version of a problem that collectors want to feel urgent and frightening."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "Can a bank or lending app have me arrested for an unpaid balance?",
        "a": "No, not for the balance alone. Arrest requires an actual criminal case, such as BP 22 for a bounced check or proven estafa, with a court-issued warrant based on probable cause. An unpaid credit card, personal loan, or app loan by itself is a civil matter."
      },
      {
        "q": "What if I used a credit card knowing I might not be able to pay it back?",
        "a": "Ordinary financial difficulty is not the same as fraud. Estafa and RA 8484 both require deceit or fraudulent intent that existed when you got the credit, such as fake documents or a stolen card, not a later inability to pay that you did not intend from the start."
      },
      {
        "q": "Does filing for insolvency under Philippine law erase a BP 22 or estafa case?",
        "a": "No. The Financial Rehabilitation and Insolvency Act (FRIA) can suspend certain civil collection actions during a formal insolvency proceeding, but it does not erase or suspend criminal liability under BP 22 or estafa."
      },
      {
        "q": "Can online lending apps legally contact my family or employer about my debt?",
        "a": "No. Contacting people other than the borrower to pressure repayment, sometimes called contact blasting, is banned under the Data Privacy Act and specific SEC rules for lending companies, regardless of whether the underlying debt is real."
      },
      {
        "q": "If I am scared of a debt collector, what should I actually do first?",
        "a": "Confirm what you actually owe and to whom, in one place, so the picture stops feeling bigger than it is. Document any harassment separately. Then build an actual payoff order based on real interest rates, which replaces a vague fear with a specific, finishable plan."
      }
    ],
    "ctaLead": "See your own payoff order, free",
    "ctaSub": "Add your real debts and see your avalanche-ordered plan, your projected debt-free date, and the interest you would save. No bank linking, manual entry or a CSV, and nothing to pay before you see the numbers."
  },
  {
    "slug": "ipon-challenge",
    "title": "Ipon Challenge Philippines: Which Savings Challenge Actually Works (and What to Do If You Also Have Debt)",
    "description": "Every ipon challenge variant compared honestly, where each one fails, and why challenge money belongs in the payoff plan.",
    "kicker": "Savings challenges plus the debt question",
    "tldr": "Savings challenges work because they convert a vague goal into a specific, weekly, countable action, and the flat-amount weekly variant is the most sustainable. If you also carry debt, challenge money aimed at a 2 to 15 percent a month loan balance does more good than the same money parked in savings, so the challenge and the payoff plan need to be the same plan.",
    "sections": [
      {
        "heading": "Why savings challenges work when ordinary saving fails",
        "paragraphs": [
          "The mechanics are simple and worth stating, because they explain what to copy if you design your own. An ordinary goal (\"save more this year\") is open ended, has no deadline, and no visible progress, which is why it usually dies by February. A savings challenge replaces it with three things: a fixed amount, a fixed schedule, and a visible running count. Each week's deposit is a completed action, not a good intention, and the progress is countable, which is the same psychological mechanism that makes clearing an entire debt feel so different from watching a balance drop slowly.",
          "That mechanism, countable visible progress, is worth more than the specific amounts in any particular challenge. It is also the same reason the snowball payoff order works for people who have quit avalanche before: completed actions beat abstract progress."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The main variants, honestly compared",
        "paragraphs": [
          "The 52-week challenge. Save a set amount in week 1, increase it by a fixed step every week, and finish with a larger amount 52 weeks later. The classic version starts at 50 pesos and steps up 50 pesos a week, ending at 2,600 pesos in week 52 for a total of 68,900 pesos. The honest weakness: the back half of the year carries the heavy deposits, right when holiday spending peaks in the Philippines, and a missed week or two in the heavy zone is where most attempts die. The common fix is to run it in reverse (heaviest deposits first, while motivation is fresh) or to shuffle the order and cross off whichever weekly amount fits that week's budget. The printable tracker in the download above lays the whole 52 weeks out on one page, with a box to tick each week, a flat-weekly version for your own amount, and space to write your missed-week rule before you need it, so the shuffling does not have to happen in your head.",
          "The flat-amount weekly challenge. Pick one amount you can genuinely sustain, say 500 pesos a week, and deposit it every single week without variation. A year of that is 26,000 pesos. The honest strength: it is the most survivable variant, because the amount never grows past what your budget already proved it can carry. The honest weakness: it builds less than the stepped versions, and it produces no escalating sense of momentum.",
          "The fixed-target challenges (10k, 20k, 50k). Pick a target and a deadline, then work backward to a weekly or biweekly amount: 10,000 pesos in 25 weeks is 400 pesos a week; 20,000 in a year is about 385. These are the most motivating variants because the target is a concrete number, and they fail for the same reason ordinary saving fails if the derived weekly amount was never realistic for the actual budget.",
          "The no-spend challenge. A week or a month with a defined list of banned spending categories, where the money not spent gets counted and moved to savings on every defined day. As a permanent habit it is not sustainable, but as a one-month jolt that funds the first deposit of a real plan, it works, because it finds money that already exists in the budget rather than requiring new money.",
          "(All peso figures in this section are illustrative math on the stated rules, not a promised result; the amounts depend entirely on the weekly step and the starting amount you actually choose.)"
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Challenge",
            "How it works",
            "Where it fails",
            "Best for"
          ],
          "rows": [
            [
              "52-week stepped",
              "Start small, step up weekly; the classic 50 peso step totals 68,900 pesos",
              "Heavy deposits land on the holiday months",
              "Building the most, with discipline"
            ],
            [
              "Flat weekly",
              "One sustainable amount, every week, no variation",
              "Builds less than the stepped versions",
              "First-timers and irregular income"
            ],
            [
              "Fixed target",
              "Work backward from a target and deadline",
              "Fails if the derived weekly amount was never realistic",
              "Concrete-goal savers"
            ],
            [
              "No-spend month",
              "Ban spending categories, bank the difference",
              "Not sustainable as a permanent habit",
              "Funding the first deposit of a real plan"
            ]
          ]
        }
      },
      {
        "heading": "Where the challenges fail, and how to survive the failure point",
        "paragraphs": [
          "Every variant above has the same failure point, and it is worth naming precisely because it is predictable: the week where the deposit amount exceeds what that week's budget genuinely has spare. For the stepped 52-week challenge this lands in the back half of the year, right at the Philippine holiday season, which is why so many attempts that survive cleanly through September die in November and December. For fixed-target challenges it lands wherever the derived weekly amount turns out to be too aggressive, commonly within the first quarter. For no-spend challenges it lands the first week, because banning categories cold without replacing them is harder than it looks.",
          "The survival fix is the same for all three: set the challenge amount from the bottom up (what the budget genuinely spares weekly) instead of the top down (what the challenge's rules demand), and pre-plan the failure response. A plan with a pre-decided rule for a missed week (make it up partially next week, never abandon the count) survives setbacks that kill a plan with no rule, because the setback was expected and the response was already decided. This is the same structure that makes a debt payoff plan survive a bad month: the plan that accounts for failure outlives the plan that assumes none."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The part most ipon challenge content leaves out: what the money is for",
        "paragraphs": [
          "Here is the honest question almost none of this content asks: what happens to the 68,900 pesos at the end of the 52 weeks? A challenge with no destination is a parking lot, and the money parked there has a real opportunity cost if you also carry debt. A balance on a Tala loan, a GCredit draw, a BillEase installment, or a credit card costs 2 to 15 percent a month, every month. Savings parked next to that debt earns a small fraction of that in interest. Every month the challenge money sits in a savings wallet while a high-rate balance sits too, the spread between those two rates is real money lost, not saved.",
          "This is not an argument against saving. An emergency buffer is a genuine need, and a plan that leaves zero room for an emergency tends to fail the first time a real one arrives. The honest structure: a small starter buffer first, enough to absorb one unexpected expense, then challenge money and payoff money become the same money, directed at the highest-rate balance instead of a savings wallet."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "What to do differently if you have debt and want to run a challenge anyway",
        "paragraphs": [
          "The workable version looks like this:",
          "Run that way, a 500-peso weekly challenge is not a savings hobby, it is 2,000 pesos a month of extra payment on the most expensive balance you carry, which on a 100,000 peso debt at a 2 percent a month blended rate shortens a decade-long minimum-payment timeline by years and saves tens of thousands of pesos in interest. The challenge supplies the weekly action and the visible count; the payoff plan supplies the destination and the math. Each supplies exactly what the other is missing, which is why this combination works better than either alone."
        ],
        "bullets": null,
        "numbered": [
          "Build the actual payoff plan first: every debt listed with its real balance and real rate, in one place, ranked in avalanche order. This is the destination the challenge money is working toward.",
          "Set the challenge amount to whatever the budget genuinely sustains weekly, using the flat-amount variant if honest budgeting says the stepped versions are too aggressive in their back half.",
          "Direct each week's deposit at the top of the payoff order, the highest-rate balance, not a savings wallet, once a small starter buffer exists.",
          "Track both in the same weekly five-minute check: the challenge count and the payoff progress are the same progress, viewed two ways."
        ],
        "subheadings": null
      },
      {
        "heading": "See the destination your challenge money is working toward",
        "paragraphs": [
          "Enter your real debts alongside the weekly amount you plan to deposit, and Goodbye Debt's free plan shows your avalanche-ordered priority, your projected debt-free date, and the real interest difference the weekly deposit makes, so the challenge and the plan are one view instead of two guesses. No bank linking, manual entry or a CSV, and nothing to pay before you see the numbers."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "Which ipon challenge is most realistic for a first-timer?",
        "a": "The flat-amount weekly variant, set to an amount one normal week of your actual budget already proved sustainable, is the most survivable. The stepped 52-week version builds more but concentrates its heavy deposits in the holiday months, where most attempts fail, unless you run it in reverse or shuffle the weekly amounts."
      },
      {
        "q": "Should I save in an ipon challenge or pay off debt first?",
        "a": "Both, in a specific order: a small starter buffer first, then every extra peso, including challenge deposits, directed at the highest-rate balance. Challenge money parked in savings next to a loan balance costing 2 to 15 percent a month loses the spread between those rates every month it sits."
      },
      {
        "q": "How much does the 52-week challenge actually total?",
        "a": "Depends entirely on the step you choose: the classic 50-peso step starting at 50 pesos totals 68,900 pesos over 52 weeks. Halve the step and the total halves; the math is fully under your control, which is exactly why checking it against your real budget before starting matters more than copying any published version."
      },
      {
        "q": "Can I run an ipon challenge with an irregular income?",
        "a": "Yes, with the flat-amount variant set at your lowest reliably expected weekly amount, treating any higher week as a bonus deposit toward the priority balance rather than the baseline you are counting on."
      },
      {
        "q": "Where should ipon challenge money be kept?",
        "a": "Somewhere separate from spending money, visible, and cheap to move out of: a separate e-wallet or savings account you do not carry a card for. The separation is what protects the count; the cheap-to-move part matters because, once the starter buffer exists, the money's real job is paying down the highest-rate balance, not accumulating."
      }
    ],
    "ctaLead": "See your own payoff order, free",
    "ctaSub": "Add your real debts and see your avalanche-ordered plan, your projected debt-free date, and the interest you would save. No bank linking, manual entry or a CSV, and nothing to pay before you see the numbers.",
    "resource": {
      "label": "Free printable",
      "blurb": "The 52-week tracker on one printable page: every week's amount, a box to tick, a blank version for your own weekly figure, and a space to write your missed-week rule before you need it.",
      "href": "/guides/ipon-challenge-chart.pdf",
      "cta": "Download the tracker (PDF)"
    }
  },
  {
    "slug": "pag-ibig-home-loan-requirements",
    "title": "Pag-IBIG Home Loan Requirements: The Full Checklist",
    "description": "Who qualifies, how much you can actually borrow, the full document checklist, and where the Pag-IBIG loan belongs in your payoff priority.",
    "kicker": "Requirements, rates, documents",
    "tldr": "You need at least 24 monthly Pag-IBIG contributions, to be under 65 at application, proof of income matched to your employment type, and property documents for the home itself. Rates run roughly 3 to 9.75 percent depending on your repricing term, and your actual loanable amount depends on your income and the property's appraisal, not the published ceiling alone.",
    "sections": [
      {
        "heading": "Who qualifies, before anything else",
        "paragraphs": [
          "Four conditions apply across every source on this program, consistently:",
          "OFWs qualify on the same contribution basis and can appoint someone else to process the application through a Special Power of Attorney authenticated by the Philippine consulate."
        ],
        "bullets": [
          "You are an active Pag-IBIG Fund member with at least 24 monthly contributions. These do not need to be consecutive, and if you are short, you can pay the gap as a lump sum to reach 24.",
          "You made at least one contribution within the 6 months before you apply.",
          "You are not over 65 at the time of application, and the loan must mature before you turn 70. A 45 year old applicant, for example, tops out at a 25 year term.",
          "You have no existing Pag-IBIG housing loan that was foreclosed, cancelled, bought back, or voluntarily surrendered, and no other Pag-IBIG loan currently in default. Pag-IBIG also requires that you have no short-term loan (multi-purpose loan) in arrears at the time of application, and that any existing housing loan where you are a borrower or co-borrower is current."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "How much you can actually borrow",
        "paragraphs": [
          "The published ceiling is 10,000,000 pesos per member, raised from the long-standing 6,000,000 peso limit under the 2026 program update tied to the government's Expanded Pambansang Pabahay para sa Pilipino (4PH) Program, and documented in Pag-IBIG Fund Circular No. 491. You can also add up to two co-borrowers, whose incomes combine with yours when Pag-IBIG computes capacity to pay. Treat the circulars Pag-IBIG publishes at the time you apply as the binding figures, not any single article, including this one, because program ceilings and promotional terms do change.",
          "Separately from the ceiling, your actual approved amount is the lowest of four things:",
          "On capacity to pay, the standard rule Pag-IBIG applies is that your monthly amortization should not exceed 35 percent of your gross monthly income, the figure used in Pag-IBIG's own borrower orientation materials and loanable-amount tables. Some program variants and secondary calculators apply a lower band on larger loans, and the number Pag-IBIG's evaluators compute for your specific application is the one that binds. Plan around 35 percent until your Notice of Approval confirms what was applied to your case.",
          "Pag-IBIG sends its own appraiser, and that appraised value is commonly lower than the price you agreed to pay the seller or developer. The gap between the loan Pag-IBIG approves and the price you owe the seller is cash you need to cover yourself, on top of transfer taxes and fees."
        ],
        "bullets": null,
        "numbered": [
          "Your actual need: the purchase price, construction cost, or the outstanding balance you are refinancing.",
          "The amount you ask for.",
          "Your loanable amount based on capacity to pay, meaning your monthly amortization has to fit within the share of your gross monthly income that Pag-IBIG allows (the standard rule is below).",
          "The loan-to-appraised-value ratio: a percentage of the property's appraised value (not the selling price), commonly near 95 percent for lower-priced properties and lower above that, and lower still for a lot purchased without a house."
        ],
        "subheadings": null
      },
      {
        "heading": "Interest rates, and why the number you see online often is not your number",
        "paragraphs": [
          "Pag-IBIG prices its housing loan by repricing period: the shorter the period you lock in, the lower your starting rate, but the rate can move at the end of that period. The published schedule, valid for applications until December 31, 2026 under the Expanded 4PH promotional rates:",
          "The promotional 4.5 and 5.75 percent rates hold for the first three years and apply to applications received until December 31, 2026; after the fixed period the loan reprices at the schedule for the repricing period you chose. The 3 percent socialized rate is a subsidized, slot-capped program with income qualifications, so do not assume you qualify until Pag-IBIG confirms it."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Rate option",
            "Interest rate",
            "Applies to"
          ],
          "rows": [
            [
              "Socialized (subsidized)",
              "3 percent",
              "Eligible socialized housing borrowers: house and lot priced up to 950,000 pesos, or a qualifying condo up to 1.8 million pesos"
            ],
            [
              "Promotional, first 3 years fixed",
              "4.5 percent",
              "Loans above the socialized price ceilings, up to 4.9 million pesos"
            ],
            [
              "Promotional, first 3 years fixed",
              "5.75 percent",
              "Loans above 4.9 million pesos, up to the 10 million peso ceiling"
            ],
            [
              "Regular, 3-year repricing",
              "6.25 percent",
              "Any loan, chosen instead of the promo"
            ],
            [
              "Regular, 5-year repricing",
              "6.5 percent",
              "Any loan"
            ],
            [
              "Regular, 10-year repricing",
              "7.125 percent",
              "Any loan"
            ],
            [
              "Regular, 15-year repricing",
              "7.75 percent",
              "Any loan"
            ],
            [
              "Regular, 20-year repricing",
              "8.5 percent",
              "Any loan"
            ],
            [
              "Regular, 25-year repricing",
              "9.125 percent",
              "Any loan"
            ],
            [
              "Regular, 30-year repricing",
              "9.75 percent",
              "Any loan"
            ]
          ]
        }
      },
      {
        "heading": "Documents you need, organized by the thing that actually changes: your income proof",
        "paragraphs": [
          "Every applicant needs the Pag-IBIG Housing Loan Application Form, a valid government ID, a PSA-issued birth certificate, and a PSA-issued marriage certificate if applicable. Where the paperwork actually differs is proof of income:",
          "For the property itself: a certified true copy of the Transfer Certificate of Title or Condominium Certificate of Title, a lot plan with vicinity map certified by a licensed geodetic engineer, a tax declaration, the latest real property tax receipt, and either a Contract to Sell or Deed of Absolute Sale for a purchase, or building plans and a bill of materials if you are financing construction instead."
        ],
        "bullets": [
          "Locally employed: Certificate of Employment showing compensation, plus your latest payslips (commonly 1 to 3 months).",
          "Self-employed: Income Tax Return, business registration documents, and financial statements.",
          "OFW: employment contract, proof of remittance, POEA or OWWA documents, and the Special Power of Attorney if someone else is filing on your behalf."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "How to apply, step by step",
        "paragraphs": [],
        "bullets": null,
        "numbered": [
          "Confirm your contribution count through the Virtual Pag-IBIG portal. If you are short of 24, pay the difference as a lump sum.",
          "Submit a pre-qualification application, online or at a branch, to get an estimate of what you can borrow based on your income.",
          "Submit the full application with every document above for your employment type.",
          "Wait for the preliminary assessment, commonly 3 to 5 business days for the initial review, longer for the full loan process.",
          "Receive your Notice of Approval, which states your actual approved amount, rate, term, and any remaining conditions before release."
        ],
        "subheadings": null
      },
      {
        "heading": "A worked example of the actual monthly payment",
        "paragraphs": [
          "Numbers make this concrete. A 1,800,000 peso loan at the 4.5 percent promotional rate, fixed for 3 years, over a 20 year term, runs an estimated monthly amortization around 11,400 pesos, before mortgage redemption insurance and the other loan charges. The same loan at the standard 6.25 percent three-year repricing rate runs around 13,200 pesos a month. That difference, roughly 1,800 pesos every month during the promotional period, is exactly why confirming which rate bracket actually applies to your loan amount and chosen repricing period matters more than the headline number on any single page you read, including this one."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "What happens if you miss a payment",
        "paragraphs": [
          "Pag-IBIG housing loans are not exempt from penalties. A missed amortization adds a late payment charge, and repeated missed payments put the loan at risk of default, which can affect your eligibility for any future Pag-IBIG loan, not just future housing loans. If you know a payment will be difficult, contacting Pag-IBIG before missing it, to ask about restructuring, is a meaningfully better position than missing it and dealing with the penalty and default risk afterward. This mirrors how bank personal loans and credit cards work: the lender almost always has more flexibility to offer before a default than after one."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Already have a Pag-IBIG loan, plus other debt",
        "paragraphs": [
          "A Pag-IBIG housing loan is one of the cheapest, most stable debts a Filipino household can carry, which is exactly why it is usually the wrong place to send extra money if you are also holding a credit card, an app loan, or a BillEase or Cashalo balance at several times the rate. The housing loan's low, long-term rate means it should typically sit at the bottom of your payoff priority, paid on schedule, while anything else you owe at a higher monthly rate gets the extra peso. If you are juggling a Pag-IBIG loan alongside other debts and are not sure which one is actually costing you the most right now, that is a two minute check with real numbers, not a guess based on which bill feels heaviest."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "Can I have a Pag-IBIG housing loan and a Pag-IBIG Multi-Purpose Loan at the same time?",
        "a": "Generally yes, the restriction that disqualifies you applies to an existing or defaulted housing loan specifically, not to other Pag-IBIG loan types, though both still count against your overall capacity-to-pay assessment."
      },
      {
        "q": "What happens if the appraised value is lower than what I agreed to pay?",
        "a": "Your loan is based on the lower appraised value, not the selling price you negotiated. You cover the difference, plus transfer taxes and fees, out of pocket as your cash equity."
      },
      {
        "q": "Is the lowest advertised rate the rate I will actually get?",
        "a": "Usually not. The lowest published rates belong to limited, slot-capped socialized or promotional programs with income ceilings and application windows (the current one runs until December 31, 2026). Most standard borrowers land on the regular repricing schedule, 6.25 percent on a 3-year fixing up to 6.5 percent on a 5-year fixing, unless their loan amount and eligibility put them in the promotional or socialized brackets."
      },
      {
        "q": "Should I pay off other debts before applying for a Pag-IBIG housing loan?",
        "a": "Depends on the debt. A high-rate app loan or credit card balance can hurt your approved capacity-to-pay figure and is worth addressing first if possible. A low-rate, current loan like an SSS salary loan is less likely to be the deciding factor."
      },
      {
        "q": "Is it better to pay extra toward my Pag-IBIG housing loan or toward a credit card I also carry?",
        "a": "In almost every real case, the credit card, at a rate several times higher than the housing loan, should get the extra payment first. The housing loan's low fixed rate is the reason it belongs at the bottom of the list, not the top."
      }
    ],
    "ctaLead": "See your own payoff order, free",
    "ctaSub": "Add your real debts and see your avalanche-ordered plan, your projected debt-free date, and the interest you would save. No bank linking, manual entry or a CSV, and nothing to pay before you see the numbers."
  },
  {
    "slug": "billease-interest-rate",
    "title": "BillEase Loan: Interest Rate, Requirements, and How It Compares",
    "description": "What BillEase costs, the zero percent catch, and where it sits against cards, app loans, and government loans.",
    "kicker": "3.49 percent a month",
    "tldr": "BillEase charges 3.49 percent a month on its standard cash loan and buy-now-pay-later plans, with a 0 percent option at select partner merchants. That puts it in the middle of the Philippine BNPL field: cheaper than GCash GCredit or Tala, more expensive than a bank loan or a government salary loan.",
    "sections": [
      {
        "heading": "What BillEase actually offers",
        "paragraphs": [
          "BillEase runs two connected products. The buy-now-pay-later option lets you shop at partner merchants and split the cost into installments, commonly with a down payment covering part of the item's price, the rest spread over your chosen term. The cash loan converts your approved credit limit into money sent to your bank account or e-wallet directly, usable for anything.",
          "Both run on the same core rate: 3.49 percent a month, charged on the declining balance for most plans. BillEase also offers an EasyPace option with a longer term, up to 24 months, at 4.16 percent a month recalculated on your declining principal, which trades a slightly higher rate for more time to repay and lower individual installments."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The requirements",
        "paragraphs": [
          "To apply, you need to be at least 18 years old with a stable source of income. Documents commonly requested:",
          "Signing up happens entirely in the app: enter your phone number and email, scan a valid ID, and your credit limit activates once approved, commonly within minutes. First-time limits have historically started in the 30,000 peso range, growing as you repay on time; BillEase's own current marketing describes limits up to 50,000 pesos, so treat the exact starting figure as something that moves and confirm it in your own app at signup rather than a fixed number."
        ],
        "bullets": [
          "A valid government-issued ID",
          "Proof of income (payslips, a Certificate of Employment, or BIR Form 2316 for employed applicants)",
          "Proof of billing"
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Where the 3.49 percent rate actually sits",
        "paragraphs": [
          "Rate comparisons only mean something next to what else is out there. Commonly cited monthly rates on similar Filipino lending products:",
          "(These are commonly published ranges, not a guarantee of your specific rate. Every lender's actual terms depend on your application, and rates move. Check your own loan agreement.)",
          "Read that list honestly: BillEase is not the cheapest way to borrow in the Philippines, but it is also not the most expensive. A government salary loan or a bank personal loan both beat it clearly on rate. An app loan like Tala or GCredit typically costs more than BillEase for the same amount borrowed the same length of time."
        ],
        "bullets": [
          "SSS salary loan or Pag-IBIG Multi-Purpose Loan: under 1 percent a month",
          "Bank personal loan: roughly 1.2 to 1.5 percent a month",
          "Home Credit cash loan: commonly cited around 2.8 percent a month",
          "Credit card: capped by the BSP at 3 percent a month",
          "BillEase: 3.49 percent a month (standard), 4.16 percent on EasyPace",
          "Cashalo: a combined daily interest and service fee structure that, in a published worked example, worked out to roughly 15 percent of the principal over a 90 day term, higher in effective monthly terms than the headline rate suggests",
          "GCash GCredit: 4.15 percent a month, published",
          "Tala: 11 to 12 percent a month effective, per its own disclosure"
        ],
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Lender product",
            "Monthly rate",
            "Notes"
          ],
          "rows": [
            [
              "SSS or Pag-IBIG salary loan",
              "Under 1 percent",
              "The cheapest money in the list"
            ],
            [
              "Bank personal loan",
              "About 1.2 to 1.5 percent",
              "Requires an application and a credit check"
            ],
            [
              "Credit card",
              "Up to 3 percent a month (BSP cap)",
              "Cheaper than BillEase if you revolve a balance"
            ],
            [
              "Home Credit cash loan",
              "About 2.8 percent effective",
              "Varies by product and term"
            ],
            [
              "BillEase",
              "3.49 percent (4.16 on EasyPace)",
              "Published, consistent, one number"
            ],
            [
              "GCredit",
              "4.15 percent, published",
              "Pricier than BillEase"
            ],
            [
              "Cashalo",
              "Daily rates, up to about 15 percent effective",
              "Highest of the group in the published example"
            ],
            [
              "Tala",
              "11 to 12 percent effective, own disclosure",
              "Priciest mainstream app loan"
            ]
          ]
        }
      },
      {
        "heading": "The zero percent option, and what it actually requires",
        "paragraphs": [
          "BillEase's 0 percent interest offer applies at select partner merchants, generally tied to a specific repayment term (the \"Pay with Grace\" structure runs interest free for a 3 or 6 month grace period). If the balance is not cleared in full within that window, the standard 3.49 percent monthly rate applies retroactively from the first installment. Read that condition before counting on the 0 percent headline: it is a real offer, but it is conditional, not a flat discount regardless of how you pay."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "A worked example across the actual plans",
        "paragraphs": [
          "Borrowing 20,000 pesos over 3 months makes the comparison concrete. On the standard 3.49 percent monthly plan, declining balance, total interest over 3 months runs roughly 1,200 to 1,400 pesos, for a total repayment near 21,300 to 21,400 pesos. On EasyPace at 4.16 percent over a longer 12 month term instead, the per-installment amount drops substantially since the same principal is spread across four times the payments, but total interest paid over the full term is higher in absolute pesos, the standard trade-off of a longer term at a higher rate: smaller bites, more of them, more total interest. At a 0 percent partner merchant offer with full repayment inside the grace period, total repayment equals the 20,000 principal exactly, provided every payment lands inside the grace window; miss that window and the standard 3.49 percent rate applies retroactively from the first installment, which can erase the advantage entirely.",
          "The practical takeaway: the 0 percent offer is genuinely the cheapest option, but only for someone confident they can clear the balance inside the grace period. For anyone likely to need more time, the standard plan's flat, predictable rate is easier to budget around than a 0 percent offer that reverts to a worse rate than the standard plan if the deadline slips."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Applying step by step",
        "paragraphs": [],
        "bullets": null,
        "numbered": [
          "Download the BillEase app and sign up with your phone number and email, which takes about two minutes.",
          "Scan a valid government ID; the app reads your details automatically and asks you to confirm them.",
          "Submit proof of income if requested (payslips, a Certificate of Employment, or BIR Form 2316 for employed applicants).",
          "Receive your approved limit, commonly within minutes once verification clears.",
          "Use the limit at a partner merchant checkout for BNPL, or request a cash loan disbursed to your bank account or e-wallet directly."
        ],
        "subheadings": null
      },
      {
        "heading": "If BillEase is one of several things you owe",
        "paragraphs": [
          "The comparison that actually matters is not \"is BillEase a fair lender,\" it clearly is a licensed, mainstream option, but \"where does a 3.49 percent monthly balance rank against everything else I currently owe.\" If you also carry a Tala loan at 11 to 12 percent a month effective and an SSS salary loan at under 1 percent, the honest priority order sends extra payment to Tala first, keeps BillEase on its normal schedule in the middle, and lets the SSS loan ride at minimum payments since it is already the cheapest money you have. Most people juggling three or four of these accounts are guessing at that order from memory, usually prioritizing whichever bill feels most urgent that week rather than whichever one is actually costing the most."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "What happens if you miss a BillEase payment",
        "paragraphs": [
          "A missed installment adds a late fee, commonly a fixed peso charge or a percentage of the unpaid amount depending on your plan, and repeated missed payments can suspend your BillEase limit and affect your standing for future offers. BillEase reports to credit bureaus, so a delinquent BillEase account can also affect how other lenders evaluate your applications, the same way a delinquent credit card would. If you know an installment will be hard to cover, contacting BillEase before missing it is a meaningfully better position than missing it first; like most lenders, it has more flexibility to offer before an account goes delinquent than after one."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "BillEase for everyday spending versus a credit card",
        "paragraphs": [
          "A common use of BillEase is not borrowing a lump sum at all, it is splitting purchases at partner merchants into installments instead of putting them on a card. Compared at the same balance: a credit card is capped at 3 percent a month on an unpaid revolving balance, below BillEase's 3.49 percent, so revolving a balance still costs more on BillEase than on a card, though at the cap the gap is under half a point a month. The counterweight: BillEase's installment plans have a fixed end date, and a card balance can sit for years if you pay minimums, which is the trap covered elsewhere in this series. The honest comparison for a one-off purchase you will clear inside a few months: the card's 3 percent monthly cap is cheaper if you actually clear it, and a 0 percent BillEase partner offer beats both if the balance is genuinely cleared inside the grace window. For someone carrying balances long term, neither product is cheap, which is the point of ranking everything you owe by its real rate instead of by which product feels more official."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "See where BillEase actually ranks in your own plan",
        "paragraphs": [
          "Enter your BillEase balance alongside anything else you owe, and Goodbye Debt's free plan shows you the avalanche-ordered priority across all of it, your projected debt-free date, and the real interest difference between paying in that order versus guessing. No bank linking, manual entry or a CSV, and nothing to pay before you see the numbers."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "Is BillEase's interest rate fixed for the life of the loan?",
        "a": "The standard 3.49 percent monthly rate applies to the plan you choose at signup. EasyPace runs at a different rate, 4.16 percent, recalculated on your declining balance, so your chosen plan determines which rate structure applies for that loan's full term."
      },
      {
        "q": "Does BillEase require a credit card to apply?",
        "a": "No. BillEase explicitly markets itself as not requiring a credit card, approving based on a valid ID and income information submitted in the app."
      },
      {
        "q": "How is BillEase's rate different from Cashalo's or Tala's?",
        "a": "BillEase quotes a single, consistent monthly rate. Some competitors combine a lower-sounding headline rate with a separate daily service fee, which can add up to a higher effective cost than the headline number implies. Comparing the total amount you would repay, not just the advertised rate, is the only reliable way to compare across lenders."
      },
      {
        "q": "Can I pay off a BillEase loan early without a penalty?",
        "a": "BillEase's own terms describe overpayments as applied toward your principal, which generally reduces your total interest when you pay ahead. Confirm your specific plan's early repayment terms in your loan agreement before assuming this applies uniformly."
      },
      {
        "q": "If I have a BillEase balance and a credit card, which should I pay off first?",
        "a": "Compare the two rates directly. A standard Philippine credit card is capped at 3 percent a month by the BSP, just under BillEase's 3.49 percent, so the BillEase balance is still the more expensive one to clear first, though at the cap the gap is narrow, about half a point a month."
      }
    ],
    "ctaLead": "See your own payoff order, free",
    "ctaSub": "Add your real debts and see your avalanche-ordered plan, your projected debt-free date, and the interest you would save. No bank linking, manual entry or a CSV, and nothing to pay before you see the numbers."
  },
  {
    "slug": "how-to-become-debt-free",
    "title": "How to Become Debt-Free in the Philippines: A Realistic Timeline",
    "description": "What actually moves your debt-free date, month by month, and why the extra peso matters more than the method.",
    "kicker": "18 to 36 months",
    "tldr": "Most Filipinos carrying a mix of credit card, app loan, and government debt can realistically be debt-free in 18 to 36 months with a consistent payoff order and steady extra payments. The timeline depends far more on how much extra you can pay each month than on which method you pick, and seeing your actual date beats guessing at one.",
    "sections": [
      {
        "heading": "Why \"how long will this take\" rarely gets a straight answer",
        "paragraphs": [
          "Search this question and most articles give you a range (18 to 36 months is a genuinely common one, cited by several Philippine personal finance sources) without explaining why the range is so wide. The honest answer: your timeline depends on three things, in order of how much they actually matter.",
          "Most generic timelines you will find online average across all three factors and hand you a single number. That number is not wrong, but it is not your number either."
        ],
        "bullets": null,
        "numbered": [
          "How much extra you can put toward debt each month, above your minimums. This single number moves your date more than anything else.",
          "How your current debt is split between high-rate and low-rate balances. A mix that is mostly a cheap SSS or Pag-IBIG loan clears faster than the same total balance sitting mostly in app loans or credit cards.",
          "Which method you use, snowball or avalanche. This affects total interest paid more than it affects your exact debt-free month, for most realistic debt combinations."
        ],
        "subheadings": null
      },
      {
        "heading": "What actually changes your date the most",
        "paragraphs": [
          "Take two people with the identical 200,000 pesos in debt, same interest rates. One has 5,000 pesos a month available above minimums. The other has 10,000. Doubling the extra payment roughly halves the time to debt-free, not exactly, since the math compounds, but close enough that the direction is unmistakable. This is why the single most useful thing you can do before worrying about method or motivation is find a genuinely honest number for how much you can actually send to debt each month, including money found by cutting one or two real, specific expenses rather than a vague \"I'll try to save more.\"",
          "A smaller, often overlooked lever: your interest rate mix. If your 200,000 pesos is mostly a 5 percent a month app loan, you are losing roughly 10,000 pesos a month to interest alone before any principal moves. If the same balance is mostly an under 1 percent SSS loan, interest is eating closer to 2,000 pesos a month. The gap between those two numbers is the entire reason paying the highest rate down first (avalanche) accelerates your real debt-free date beyond what extra payment alone would do."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "A realistic month-by-month shape, not a fantasy one",
        "paragraphs": [
          "Here is what an honest 24 month plan tends to look like, not the version that assumes nothing ever goes wrong:",
          "A genuine setback, a reduced income month, an emergency expense, a missed payment, pushes this out, and a realistic plan accounts for that rather than pretending it will not happen. The honest answer to \"what if something goes wrong\" is: the date moves, the order usually does not need to change, and a plan that survives one bad month is more valuable than a plan that only works if nothing ever does."
        ],
        "bullets": [
          "Months 1 to 3: get every debt listed in one place with real balances and rates, confirm minimums are all current, and direct every extra peso at the highest-rate balance. This phase is mostly setup, and progress can feel slow because the biggest balance has not moved much yet.",
          "Months 4 to 10: the highest-rate debt, often an app loan or a BNPL balance, clears if it was moderate sized, or drops sharply if it was large. This is usually where the plan starts to feel real, because a full account disappearing is a visible, countable win.",
          "Months 11 to 18: the freed-up payment from the cleared debt rolls into the next highest rate, commonly a credit card. Progress compounds here: each payment is larger than the last because it carries the weight of everything already paid off.",
          "Months 19 to 24 and beyond: remaining low-rate debt, often a government loan, clears last, frequently on close to its original minimum schedule since it was never the priority target."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "How much extra a month is actually realistic",
        "paragraphs": [
          "Because extra payment moves the date more than anything else, the honest number for it deserves more than a guess. A common framework in Philippine personal finance content is the 50/30/20 split of net income: roughly half to needs, roughly a third to wants, roughly a fifth to savings and debt. Applied to a take-home pay of 30,000 pesos a month, that frame puts around 6,000 pesos a month toward savings and debt combined. Real Filipino median household incomes sit lower, and 50/30/20 is a framework, not a rule with any enforcement behind it, so treat it as a starting structure to adjust against your actual expenses.",
          "The more reliable method is bottom-up: list what actually leaves your account every month, find one or two specific, cuttable expenses (a subscription, a weekly food delivery habit, a data plan tier you do not use), and price them honestly. Two cuts of 1,500 pesos each are a 3,000 peso a month extra payment, which on a 200,000 peso debt at a 2 percent a month blended rate moves a minimum-plus-minimum timeline of over a decade down to roughly five and a half years, and on a plan already attacking the highest-rate balance first, shaves months off an already faster date. Small cuts, applied consistently, beat a large aspirational number that never materializes, because the plan built on the large number stalls the first month it fails."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Why \"a realistic timeline\" beats motivational advice",
        "paragraphs": [
          "A lot of debt-free content leans on motivation: discipline, sacrifice, willpower. Those things matter, but they are not what actually tells you when you will be done. What tells you that is your real balances, your real rates, and your real extra payment amount, run through an actual payoff order. Motivational framing without that math leaves you with resolve and no finish line to resolve toward, which is part of why debt payoff attempts stall: the goal is open ended, and open ended goals are harder to sustain than ones with a visible date."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "How to track the plan without obsessing over it",
        "paragraphs": [
          "A payoff plan needs tracking, but the tracking frequency matters more than most people realize. Checking balances daily produces anxiety without producing information: daily balance movement is almost entirely interest accrual and noise, and it does not change any decision. The useful cadence is weekly: one look at every balance in one place, confirm every minimum due is scheduled or paid, confirm the extra payment went out, done. A monthly view is too slow to catch a missed payment before it becomes a penalty, and a daily view is too fast to feel like anything except dread. The weekly middle, five minutes, same day each week, is the cadence that most consistently survives a full payoff plan, which matters because a plan you stop looking at is a plan you stop following.",
          "This is also why the single-location requirement keeps coming up in this series: a weekly check only works if every balance is genuinely visible in one place. Spread across five apps, the weekly check becomes five logins, and five logins is enough friction that the habit dies within a month for most people."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "See your actual debt-free date",
        "paragraphs": [
          "This is the exact number Goodbye Debt's free plan calculates for you: add your real debts, and see your projected debt-free date based on your actual balances, rates, and however much extra you can realistically send each month, not a generic range pulled from an article. No bank linking, manual entry or a CSV, and the date updates the moment any of your numbers change."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "Is 18 to 36 months a realistic range for most Filipino debt situations?",
        "a": "It is a commonly cited range for moderate debt loads with consistent extra payments, but your own number depends heavily on your total balance, your rate mix, and how much extra you can pay monthly. Treat any generic range, including this one, as a starting expectation to check against your real numbers, not a promise."
      },
      {
        "q": "Does switching between snowball and avalanche change my debt-free date significantly?",
        "a": "Usually less than people expect. The two methods mostly change how much total interest you pay and how the milestones feel along the way, not the final month by a wide margin, unless your rate spread between debts is unusually large."
      },
      {
        "q": "What if my income is irregular, can I still build a realistic timeline?",
        "a": "Yes, plan around your lowest reliably expected extra payment amount rather than your best month, and treat any month that comes in higher as a bonus payment toward your priority debt rather than the baseline you are counting on."
      },
      {
        "q": "Should I pause debt payoff to build an emergency fund first?",
        "a": "A small starter buffer, even a few thousand pesos, before aggressively attacking debt is a common and reasonable approach, since it prevents one unexpected expense from becoming a brand new loan. Beyond that small buffer, extra money is generally better used against high-rate debt than sitting in savings earning far less than that debt is costing you."
      },
      {
        "q": "What happens to my timeline if I miss a payment along the way?",
        "a": "A single missed payment typically adds a penalty and pushes your date out by roughly that same disruption, rather than derailing the whole plan. Getting back to the payoff order the following month matters more than the setback itself."
      }
    ],
    "ctaLead": "See your own payoff order, free",
    "ctaSub": "Add your real debts and see your avalanche-ordered plan, your projected debt-free date, and the interest you would save. No bank linking, manual entry or a CSV, and nothing to pay before you see the numbers."
  },
  {
    "slug": "cashalo-application",
    "title": "Cashalo Loan Application: Step-by-Step Guide",
    "description": "Documents, timeline, and why the headline daily rate understates the real cost of a CashaLoan.",
    "kicker": "Requirements plus real cost",
    "tldr": "Apply through the Cashalo app with one valid government ID, proof of income, and a bank or e-wallet account matching your registered mobile number. Approval commonly arrives within a day, with funds credited in 1 to 3 days after that, and the real cost depends on reading the combined interest and service fee structure, not just the headline rate.",
    "sections": [
      {
        "heading": "What you need before you start",
        "paragraphs": [
          "Cashalo asks for the same core documents regardless of how you earn:"
        ],
        "bullets": [
          "One valid government-issued ID: UMID, SSS ID, driver's license, passport, or a PhilSys national ID.",
          "Proof of income. Employed applicants submit payslips, a Certificate of Employment, or BIR Form 2316. Self-employed applicants submit DTI or SEC registration, a business permit, bank statements, or BIR Form 1701.",
          "A bank account or e-wallet, such as GCash, registered under the same mobile number you use for your Cashalo account, since that is where approved funds are released."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Applying step by step",
        "paragraphs": [],
        "bullets": null,
        "numbered": [
          "Download the Cashalo app and register using your mobile number.",
          "Complete your profile: full legal name, birth date, address, and employment details.",
          "Upload your valid ID and complete a facial verification selfie so the photo can be matched against the ID.",
          "Upload your proof of income document for your employment type.",
          "Choose your loan amount and term from what you are offered; first-time borrowers are typically offered a smaller amount and smaller limits that grow with on-time repayment history.",
          "Submit the application and wait for an SMS notification with the decision, commonly within a day.",
          "Once approved, funds are released to your linked bank account or e-wallet, credited in 1 to 3 days on the site's own figure, typically less than 24 hours per the application banner, and in real time per the store listings."
        ],
        "subheadings": null
      },
      {
        "heading": "The rate structure, and why the headline number can mislead you",
        "paragraphs": [
          "This is the part worth reading slowly, because it is also the clearest real-world lesson in why \"the advertised rate\" and \"what you actually pay\" are not always the same number. Cashalo's cost is commonly split into two separate charges: a daily interest rate and a separate daily service fee, both calculated on your outstanding balance, rather than one single combined monthly rate the way a bank or BillEase prices a loan.",
          "The published worked example, printed on both store listings and reproduced exactly: a 2,000 peso loan over a 90 day term, charged 0.2 percent interest a day plus a 0.2 percent service fee a day, totals 360 pesos of interest and 360 pesos of service fee, or 720 pesos in combined charges on top of the original 2,000 pesos borrowed, for a total repayment of 2,720 pesos. That is a real cost of 36 percent of the principal over three months, which annualizes to a far higher effective rate than a single quoted \"monthly\" or \"annual\" number would suggest if you only read the headline.",
          "This is not unique to Cashalo; several Philippine lending apps use a similar daily rate plus daily fee structure. The current disclosure, identical on the Play listing and the App Store listing as of December 21, 2026, summarizes it as a 0.4 percent daily EIR, a 12 percent monthly EIR, and a maximum APR of 144 percent including all fees. Loans of 10,000 pesos or less with terms of 4 months or shorter are also protected by the SEC caps in force since April 1, 2026: 6 percent monthly interest, 12 percent total monthly cost, a 5 percent monthly late penalty, and total charges that can never exceed 100 percent of what you borrowed. Those ceilings tell you the legal maximum, not necessarily what you will be quoted, but they are a useful sanity check against any offer you receive."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Charge",
            "Rate",
            "On a 2,000 peso loan over 90 days"
          ],
          "rows": [
            [
              "Daily interest",
              "0.2 percent a day",
              "360 pesos"
            ],
            [
              "Daily service fee",
              "0.2 percent a day",
              "360 pesos"
            ],
            [
              "Combined interest and fees",
              "",
              "720 pesos"
            ],
            [
              "Total repayment",
              "",
              "2,720 pesos"
            ]
          ]
        }
      },
      {
        "heading": "Common application mistakes, and how to avoid them",
        "paragraphs": [
          "Three mistakes commonly slow down or sink a first-time Cashalo application. First, a name or detail mismatch between your valid ID, your profile, and your linked bank or e-wallet account: the facial verification and fraud checks compare these against each other, and a middle name present on the ID but missing from the profile is a common cause of a declined or delayed application. Enter your legal name exactly as it appears on the ID. Second, income proof that is too old: payslips older than the last one or two pay periods, or an outdated BIR filing, commonly trigger a request for newer documents, so submit your latest available records the first time. Third, poor facial verification conditions: the selfie needs even lighting and no hat or glasses where they obscure the match, and repeated failed attempts can lock the application while the system reviews it manually.",
          "One more worth naming: applying for the maximum amount on a first loan. First-time offers are typically smaller regardless, and asking for more than your first offer does not usually raise it, it just adds risk to the approval decision. A smaller first loan, repaid fully and on time, is what actually grows your limit for the next loan, which is the real path to larger amounts with this app."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Cashalo's products, and which one you are actually being offered",
        "paragraphs": [
          "Cashalo runs two connected products, and the cost structure differs between them, so knowing which one is in your app matters before comparing anything. Cash Loan is the cash loan: 1,000 to 13,000 pesos disbursed to your bank account or e-wallet, repaid as a single payment over a 61 to 180 day term, priced with the daily interest and service fee structure described above. Cashalo Credit Line is the newer product: a spending limit of up to 200,000 pesos usable at QR Ph merchants with one monthly bill, at 0 percent interest when you pay the monthly bill in full by the 15th, with no processing, annual, monthly, or transaction fees. A Credit Line bill cleared in full on schedule is the cheapest thing in Cashalo's lineup, and a Cash Loan at the published daily rates is the most expensive, which is why the two should never be compared as if they were one product."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "What happens if you miss a Cashalo payment",
        "paragraphs": [
          "A missed payment adds a penalty charged on the amount past due at the rate in your loan agreement, and for loans of 10,000 pesos or less and 4 months or shorter the SEC caps that penalty at 5 percent per month on the overdue amount. Repeated missed payments can affect your standing for future Cashalo offers and your credit record, since Cashalo reports your borrower standing to the CIC. On loans inside the SEC cap window, all charges combined can never exceed 100 percent of what you borrowed, so the worst case has a hard published floor. If a payment will be hard to cover, contacting Cashalo before the due date, to ask about restructuring or a revised schedule, is a meaningfully better position than missing it first."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Repaying a Cashalo loan, step by step",
        "paragraphs": [],
        "bullets": null,
        "numbered": [
          "Check your total due in the app before your due date, since the daily accrual means the exact figure moves until you settle.",
          "Pay through a published channel: bills payment in GCash, Maya, ShopeePay, GoTyme, Maribank, PalawanPay, or Cebuana Xpress with biller CASHALO, over the counter at 7-Eleven through the Cliqq kiosk and cashier, or at ECPay outlets, keeping the confirmation receipt until the payment posts.",
          "Pay in full on or before the due date when possible; because both charges accrue daily, early settlement genuinely reduces total cost.",
          "Confirm the payment posted and your balance shows zero, then keep the settlement confirmation for your own records.",
          "If you need more time, contact support before the due date rather than after, since a revised schedule agreed in advance is treated differently from a missed payment."
        ],
        "subheadings": null
      },
      {
        "heading": "How to actually compare this to your other debts",
        "paragraphs": [
          "Because the cost is split into two daily components instead of one headline rate, the only reliable way to compare a Cashalo balance against a credit card, a BillEase loan, or an SSS salary loan is to calculate the total amount you would actually repay over the loan's term, then convert that into an effective monthly rate yourself. Doing this by hand for every lender you owe is exactly the kind of math most people skip, which is part of why multi-lender prioritization so often defaults to \"pay whichever bill feels most urgent\" instead of \"pay whichever balance is actually costing the most.\""
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "See where a Cashalo balance actually ranks",
        "paragraphs": [
          "Enter your real total repayment amount and term, alongside anything else you owe, and Goodbye Debt's free plan converts it into an effective rate and shows you where it actually ranks in your avalanche-ordered payoff plan, rather than leaving you to annualize a daily fee structure by hand. No bank linking, manual entry or a CSV, and nothing to pay before you see the numbers."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "How fast does Cashalo approve a first-time loan application?",
        "a": "Commonly within a day of submitting a complete application with all required documents, though first-time approved amounts tend to be smaller than what repeat, on-time borrowers are later offered."
      },
      {
        "q": "Is Cashalo's combined daily rate actually more expensive than a flat monthly rate lender?",
        "a": "Often yes, once you calculate the full term's total interest and fees and convert it to an effective monthly figure, it can land above lenders that quote a single flat monthly rate like BillEase's 3.49 percent. Comparing total repayment amount, not the headline daily percentage, is the only accurate way to check."
      },
      {
        "q": "Can I repay a Cashalo loan early?",
        "a": "Early repayment generally reduces the total interest and service fee you owe, since both are calculated on your outstanding balance over time. Confirm the exact early settlement terms in your specific loan agreement before assuming the full discount applies."
      },
      {
        "q": "What documents does a self-employed applicant need that an employed applicant does not?",
        "a": "Self-employed applicants generally substitute DTI or SEC business registration, a business permit, and bank statements or a BIR 1701 filing in place of the payslips and Certificate of Employment an employed applicant would submit."
      },
      {
        "q": "If my Cashalo application is declined, can I reapply?",
        "a": "Lending apps commonly allow reapplication after a waiting period, often with updated income documentation. Since each app weighs approval differently, a decline from one lender does not necessarily predict the outcome with another."
      }
    ],
    "ctaLead": "See your own payoff order, free",
    "ctaSub": "Add your real debts and see your avalanche-ordered plan, your projected debt-free date, and the interest you would save. No bank linking, manual entry or a CSV, and nothing to pay before you see the numbers."
  },
  {
    "slug": "bankruptcy-philippines",
    "title": "Do You Need to File Bankruptcy in the Philippines? Read This First",
    "description": "FRIA's 500,000-peso threshold, the two real tracks, and why most consumer debt has a faster, quieter path.",
    "kicker": "Probably not",
    "tldr": "Probably not, for most credit card, app loan, or personal loan debt. The closest Philippine equivalent, under the Financial Rehabilitation and Insolvency Act, is built for debts of at least 500,000 pesos and requires a court case, a lawyer, and public notice. Most people in debt have a faster, cheaper path: a real payoff plan or direct negotiation with creditors.",
    "sections": [
      {
        "heading": "There is no simple \"declare bankruptcy\" button in Philippine law",
        "paragraphs": [
          "In some countries, an individual with unmanageable debt can file a relatively standardized personal bankruptcy case. The Philippines does not have an equivalent process built for ordinary consumer debt. What exists instead is the Financial Rehabilitation and Insolvency Act of 2010 (FRIA, Republic Act 10142), and its provisions for individual debtors sit in a specific, narrower lane than most people expect when they search \"bankruptcy Philippines.\""
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The two real tracks FRIA actually offers individuals",
        "paragraphs": [
          "Suspension of payments. This track is for someone who has enough property or assets to cover their debts, but cannot currently meet payments as they fall due. You file a petition with the court, propose a payment plan to your creditors, and if creditors holding at least three-fifths of your total liabilities agree, the court can approve it and suspend pending collection actions, commonly for a period around 3 months while this plays out. This is closer to a court-supervised restructuring than anything resembling \"erasing debt.\"",
          "Voluntary or involuntary liquidation. This is the track closer to what people picture as bankruptcy: a debtor whose liabilities exceed their assets, specifically where total debt is at least 500,000 pesos, can petition to be discharged from debts through liquidation. Creditors can also force this (involuntary liquidation) if their combined claims reach that same threshold. The process involves a court-appointed liquidator, asset disclosure, and public notice through newspaper publication, then liquidation of what you own to pay creditors, after which remaining qualifying debts can be discharged."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The word \"bankruptcy\" in Philippine searches, decoded",
        "paragraphs": [
          "Most people searching this term are feeling one of three things: panic from a collector's threats (covered separately in this series: an unpaid debt by itself cannot put you in jail), overwhelm at a balance that has grown past what extra payments alone can fix, or confusion between Philippine law and the bankruptcy systems they have read about from other countries. All three are worth untangling, because each points to a different real next step.",
          "For the panic: the actual legal exposure of ordinary consumer debt is civil, not criminal, and knowing that precisely removes the fear that makes bad decisions feel urgent. For the overwhelm: the honest question is not \"how do I escape this debt\" but \"what does a realistic timeline on my actual numbers look like,\" which is answerable, usually in minutes. For the confusion: the systems in the US (Chapter 7, Chapter 13) and other countries do not map onto Philippine law, and searching with those terms in mind leads to articles that describe processes that do not exist here."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The court process, so it holds no mystery either",
        "paragraphs": [
          "If a formal FRIA proceeding is genuinely on the table, knowing the actual mechanics removes some of the dread. A voluntary petition starts with filing at the Regional Trial Court with jurisdiction over your location, along with a schedule of your assets and liabilities, a list of creditors with their addresses and claim amounts, and your proposed payment plan or liquidation intentions. The court issues a stay order suspending collection actions while the case proceeds, creditors meet and vote on a proposed plan in the suspension track, and a liquidator is appointed in the liquidation track to take inventory of assets, sell them, and distribute proceeds to creditors by legal priority. Secured creditors generally have stronger claims than unsecured ones, and the process commonly runs months to over a year depending on the complexity of the estate.",
          "Two practical realities worth naming: legal representation is effectively necessary, since the process involves formal pleadings and hearings no article can walk you through, and the public notice requirement means your financial situation becomes part of a public court record, which matters to people who took on private debt specifically to keep their situation private. Both realities are exactly why a payoff plan or a negotiated restructuring is the better first option for anything under the threshold."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Why this almost never applies to the debt that actually sends people searching this term",
        "paragraphs": [
          "The 500,000 peso threshold is doing a lot of work here. Most individual Filipinos dealing with a credit card balance, an app loan, a BNPL account, or even a bank personal loan are carrying total debt well under that figure. For that debt, a formal FRIA liquidation case is not just unnecessary, it is usually impractical: it requires legal representation, court filing costs, a public notice requirement that most people dealing with private debt specifically want to avoid, and a timeline measured in months at minimum. The process exists, correctly, for genuinely large-scale individual insolvency, not as a general-purpose debt relief tool for a stack of consumer loans."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "What FRIA does not do",
        "paragraphs": [
          "Two limits matter if you are considering this path at all. First, FRIA does not erase criminal liability. If any part of your situation involves an actual criminal matter, a bounced check under BP 22, or proven fraud under estafa, a FRIA proceeding can pause certain civil actions but does not touch the criminal case. Second, discharge under liquidation is not automatic or guaranteed; the court process examines your assets and conduct, and certain obligations can survive the proceeding depending on the circumstances."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "What most people actually need instead",
        "paragraphs": [
          "For debt under the FRIA threshold, two paths are both faster and more realistic than a court filing:",
          "Direct negotiation with your creditor. Banks and card issuers, under BSP guidance, commonly have hardship or restructuring programs: a reduced rate, an extended term, or a temporary payment pause for borrowers who ask. This is available well before any formal legal process and does not require a lawyer or a court filing, just a phone call and, usually, documentation of your financial hardship.",
          "A structured payoff plan. If your debt is manageable with a realistic timeline rather than genuinely impossible, ranking every debt by rate and directing extra payment at the most expensive balance first (avalanche order) is the most direct route to zero, without a new loan, a court case, or a public filing. This is the path that applies to the overwhelming majority of people who land on this article worried about a word, bankruptcy, that describes a process most of them do not actually need."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "When a lawyer, not an article, is the right next step",
        "paragraphs": [
          "If your total debt is genuinely above the 500,000 peso FRIA threshold, if creditors are actively pursuing a civil case against you, or if any part of your situation involves a bounced check or a fraud allegation, that is the point to talk to an actual lawyer rather than continue researching on your own. Nothing here replaces legal advice for a situation that has already reached that stage; it is meant to tell you whether you are actually in that territory before you assume you are."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "See whether a payoff plan gets you there without any of this",
        "paragraphs": [
          "Before assuming a formal legal process is your only option, it is worth seeing what a real payoff plan on your actual numbers looks like. Goodbye Debt's free plan shows your avalanche-ordered priority, your projected debt-free date, and the real interest difference a consistent plan makes, often revealing that a debt which felt overwhelming has a realistic, calm path to zero that does not involve a courtroom at all."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "Is there a Philippine equivalent to Chapter 7 or Chapter 13 bankruptcy in the US?",
        "a": "Not a direct equivalent for ordinary consumer debt. The closest formal process, FRIA's individual insolvency provisions, is narrower, built around a 500,000 peso debt threshold and a formal court proceeding, not a routine filing for consumer debt relief."
      },
      {
        "q": "Can I use FRIA to get out of a small personal loan or credit card balance?",
        "a": "Generally no, both the suspension-of-payments and liquidation tracks are built around either a repayment proposal to creditors or a debt load meeting the 500,000 peso threshold, not a quick discharge mechanism for a single smaller account."
      },
      {
        "q": "Does filing under FRIA stop debt collectors from contacting me?",
        "a": "A court-approved suspension of payments can pause certain pending legal collection actions while the proposal is considered, but it is a formal court order obtained through a filed petition, not an automatic shield simply by announcing you intend to file."
      },
      {
        "q": "If my debt is under 500,000 pesos, what is actually my best option?",
        "a": "Directly negotiating a hardship or restructuring arrangement with your creditor, combined with a realistic payoff plan ranking your debts by rate, resolves the overwhelming majority of cases without any court involvement."
      },
      {
        "q": "Does FRIA protect my cosigner or guarantor from the debt?",
        "a": "Generally no, FRIA addresses the petitioning debtor's own obligations; a cosigner or guarantor's separate liability on the same debt is not automatically discharged just because the primary debtor's case proceeds."
      }
    ],
    "ctaLead": "See your own payoff order, free",
    "ctaSub": "Add your real debts and see your avalanche-ordered plan, your projected debt-free date, and the interest you would save. No bank linking, manual entry or a CSV, and nothing to pay before you see the numbers."
  },
  {
    "slug": "tala-vs-gcredit",
    "title": "Tala vs GCash GCredit: Which Costs You More?",
    "description": "GCredit's published rate against Tala's own disclosed effective monthly rate, with a worked 10,000-peso example.",
    "kicker": "11 to 12 percent vs 4.15 percent",
    "tldr": "GCredit publishes 5 to 7 percent a month. Tala's own disclosures put its effective monthly rate at 11 to 12 percent, before a late fee. For most borrowers, GCredit costs roughly half of Tala's monthly rate or less, and the gap is big enough that it should decide which balance gets paid off first, not just where you borrow next.",
    "sections": [
      {
        "heading": "The two structures, side by side",
        "paragraphs": [
          "These two do not price loans the same way, so a fair comparison starts with the structure of each.",
          "GCash GCredit publishes 5 to 7 percent a month, a published range set by how active you are on GCash; the more you use the app, the lower your rate can sit. Your activity moves you inside that range, and your GScore affects your credit limit. Interest is prorated daily at the monthly rate divided by 30, and a balance paid on the same day as the transaction accrues nothing.",
          "Tala splits its cost into two separate charges on every loan: a one-time processing fee of 3.99 to 11.99 percent of the principal, charged each time you borrow, plus a daily service fee of 0.21 to 0.43 percent of the principal per day, charged until you finish repaying or until 61 days, whichever comes first. Loan terms run 15 to 61 days, limits run 1,000 to 25,000 pesos, and offers are personalized per customer. Tala's own published disclosure states the resulting effective monthly interest rate at 11.00 to 12.00 percent, with a maximum annual percentage rate of 141.76 percent.",
          "(These figures come from Tala's own support documentation and app listing, and GCash's published GCredit rate, as of the dates checked. Both lenders update pricing periodically, so confirm the offer in your own app before deciding.)"
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "",
            "GCash GCredit",
            "Tala"
          ],
          "rows": [
            [
              "Monthly rate",
              "5 to 7 percent, published",
              "11 to 12 percent effective, per Tala's own disclosure"
            ],
            [
              "How it is charged",
              "Flat monthly rate on the amount drawn",
              "One-time processing fee (3.99 to 11.99 percent of principal) plus a daily service fee (0.21 to 0.43 percent a day)"
            ],
            [
              "Term",
              "Monthly, renew as needed",
              "15 to 61 days"
            ],
            [
              "Credit limit",
              "Set by your GScore",
              "1,000 to 25,000 pesos, grows with on-time repayment"
            ],
            [
              "Late fee",
              "None beyond interest",
              "5 percent of the outstanding balance"
            ],
            [
              "Rate rises if you pay late",
              "No",
              "Yes, your next loan prices at the higher end"
            ],
            [
              "15,000 balance for one month",
              "About 750 to 1,050 pesos",
              "About 1,650 to 1,800 pesos"
            ]
          ]
        }
      },
      {
        "heading": "What the comparison actually shows",
        "paragraphs": [
          "Put the two effective monthly rates next to each other and the gap is not close: GCredit at 5 to 7 percent a month, Tala's own disclosure at 11 to 12 percent a month. On a 15,000 peso balance held for one month, that difference is roughly 600 to 1,050 pesos a month in interest, every month, for as long as both balances sit. The daily percentages behind Tala's structure are charged on the full borrowed amount every day, so they compound into far larger effective monthly figures than a monthly-rate lender would charge for the same balance, which is exactly why a rate table alone cannot capture the difference.",
          "A concrete 30 day example makes Tala's structure visible: borrow 10,000 pesos at a 3.99 percent processing fee plus a 0.43 percent daily service fee, and 30 days later you owe the original 10,000, plus roughly 400 pesos of processing fee, plus roughly 1,290 pesos of daily service fees, for a total near 11,700 pesos. That is roughly 17 percent of the principal in 30 days, which is what the 11 to 12 percent effective monthly rate, plus the fee structure's details, adds up to in practice.",
          "Two honest caveats. First, Tala's rates are personalized: a long, on-time borrowing history prices at the low end of each range, so an established Tala borrower pays less than a first-time one, though even that low end sits well above GCredit's published rate. Second, Tala charges you only for the days you actually need the money, so borrowing for 15 days costs meaningfully less than borrowing for 61; the effective monthly comparison assumes the balance actually sits for a month, which is exactly the situation of someone carrying the balance rather than paying it off quickly."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "What this means for which one you pay off first",
        "paragraphs": [
          "If you owe both, the honest priority order is almost always the same: avalanche order sends every extra peso to the Tala balance first, because 11 to 12 percent a month sits well above GCredit's published 5 to 7 percent range. Clearing Tala first, while keeping GCredit on its normal schedule, minimizes the total interest you pay across the two. If you only owe one of them, the comparison matters less for payoff priority and more the next time you are choosing where to borrow: all else equal, GCredit's published rate costs roughly half or less of what Tala's structure costs for a balance held a month."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The late fee, and the cost that worsens when you struggle",
        "paragraphs": [
          "One more structural difference worth naming directly. Tala charges a late fee equal to 5 percent of your outstanding balance when a loan goes unpaid past its term, and its personalized pricing means a shaky repayment history can price your next loan at the higher end of the fee ranges. GCredit's published pricing is set by how active you are on GCash rather than by your repayment behavior the way Tala's repricing is, and your GScore affects your limit. If your income is irregular, that difference matters before you borrow from either, and it is exactly the kind of behavior-sensitive pricing detail that generic loan comparisons skip."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The rate math, in a single worked example",
        "paragraphs": [
          "Borrow 10,000 pesos from Tala at a 3.99 percent processing fee plus a 0.43 percent daily service fee, and repay after 30 days: you owe the original 10,000, plus roughly 400 pesos of processing fee, plus roughly 1,290 pesos of daily service fees, for a total near 11,700 pesos. Borrow the same 10,000 on GCredit at its published 5 to 7 percent a month, and 30 days later you owe 10,500 to 10,700 pesos. The difference is roughly 1,000 to 1,200 pesos on the same principal, over the same month, every time you do it.",
          "That gap is not a rounding error, it is the entire decision: on repeated monthly borrowing, the Tala structure costs well above what GCredit's published range costs, which is why this comparison deserves a full article rather than a sentence. The only common situation where the gap narrows is a borrower with a long, established on-time Tala history pricing at the bottom of Tala's fee ranges, and even that borrower typically pays more than GCredit's published rate, just by less than a first-time borrower would."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "If you owe both plus other debts, the full picture",
        "paragraphs": [
          "The Tala-versus-GCredit comparison usually sits inside a larger mix, and the honest version of this article covers that too. Take a reader with a 12,000 peso Tala loan, a 9,000 peso GCredit balance, a 40,000 peso credit card at the 3 percent cap, and an SSS salary loan at under 1 percent, with 10,000 pesos a month available above minimums. Avalanche order after converting every balance to the same unit: the Tala loan, at its disclosed 11 to 12 percent effective monthly rate, gets every extra peso first, despite being neither the largest balance nor the loudest bill. GCredit is second, the card third, and the SSS loan rides at minimums as the cheapest money in the plan. A snowball order would clear the GCredit 9,000 first for the quick win, and the cost of that choice is several hundred pesos a month in avoidable interest while the Tala balance sits, every month it sits, which is the clearest possible illustration of why rate order beats balance order at these rate gaps.",
          "The exception that actually changes the order: a GCredit balance inside its billing cycle that can be cleared interest free, or a Tala loan small enough to clear in one payment before meaningful service fees accrue. Tala charges only for the days you hold the balance, so a balance cleared within days costs a fraction of the monthly equivalent, which is why the honest answer always starts with your own numbers rather than a general ranking."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "See both balances ranked against everything else you owe",
        "paragraphs": [
          "Enter your Tala and GCredit balances with their real rates, alongside any other debt you carry, and Goodbye Debt's free plan ranks all of it in avalanche order and shows which balance is actually costing you the most right now. No bank linking, manual entry or a CSV, and nothing to pay before you see the priority list."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "Is GCredit cheaper than Tala?",
        "a": "For a balance held a month, almost always yes. GCredit's published 5 to 7 percent range sits well below Tala's own disclosed effective monthly rate of 11 to 12 percent, even at the top of GCredit's range."
      },
      {
        "q": "What is Tala's maximum interest rate?",
        "a": "Tala's published disclosure states a maximum annual percentage rate of 141.76 percent, with an effective monthly interest rate of 11.00 to 12.00 percent, plus a late fee equal to 5 percent of the outstanding balance. Actual offers are personalized per borrower."
      },
      {
        "q": "How much does a 10,000 peso Tala loan actually cost for 30 days?",
        "a": "At Tala's published example rates (a 3.99 percent processing fee and a 0.43 percent daily service fee), roughly 1,700 pesos above the principal over 30 days, for a total near 11,700 pesos. Your own offer may differ since Tala personalizes fees per customer."
      },
      {
        "q": "Does Tala's rate go up if I pay late?",
        "a": "A payment past the term adds a late fee of 5 percent of the outstanding balance, and Tala personalizes each new loan's fees based on your repayment history, so a shaky history can price your next loan at the higher end of its ranges."
      },
      {
        "q": "If I have both a Tala loan and GCredit, which should I clear first?",
        "a": "The Tala balance, in almost every realistic case, since its effective monthly cost runs well above GCredit's published 5 to 7 percent. Enter both into a payoff plan with real rates and the order confirms itself from your actual numbers rather than a general rule."
      }
    ],
    "ctaLead": "See your own payoff order, free",
    "ctaSub": "Add your real debts and see your avalanche-ordered plan, your projected debt-free date, and the interest you would save. No bank linking, manual entry or a CSV, and nothing to pay before you see the numbers."
  },
  {
    "slug": "personal-loan-for-credit-card",
    "title": "Should I Get a Personal Loan to Pay Off My Credit Card?",
    "description": "The rate math is nearly a wash between the two good options; the decision turns on which behavior risk you can manage.",
    "kicker": "Three conditions",
    "tldr": "Usually yes on the rate math, if you can qualify. A card's rate is capped at 3 percent a month, 36 percent a year, and a typical bank personal loan runs 14 to 18 percent a year, so the structured loan is far cheaper. The two conditions that actually decide it: qualifying for the loan, and keeping the card at zero afterward.",
    "sections": [
      {
        "heading": "Why this question comes up at all",
        "paragraphs": [
          "A credit card at the BSP cap of 3 percent a month is 36 percent a year. A typical bank personal loan runs 14 to 18 percent a year. On a 100,000 peso card balance, interest alone runs 3,000 pesos a month for as long as the balance lasts, while a three-year personal loan at 15 percent carries that same 100,000 balance for about 24,800 pesos in total interest and ends on a fixed date. That gap is the honest math behind the pitch, and at the current cap it is not a small gap.",
          "The reason it still fails for a lot of people has nothing to do with the rates. It has to do with what happens after."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The failure mode nobody in the pitch mentions",
        "paragraphs": [
          "Here is the sequence that makes card-to-loan consolidation backfire: the loan pays off the card, the card's balance resets to zero, and the card is still open in your wallet. Then one month of overspending, or one emergency, and the card has a new balance again, at 36 percent a year, while the personal loan is still running its full term on the same money you already borrowed for once. Now you are paying interest on the same debt twice, through two products, and your total monthly obligations are higher than before you started.",
          "This is not a hypothetical. It is the most common real-world outcome of card-to-loan consolidation, and it is the reason the honest answer to \"should I get a personal loan to pay off my credit card\" is conditional: the loan helps only if the card stays at zero afterward, and whether the card stays at zero is a behavior question, not a rate question."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The conditions under which it genuinely helps",
        "paragraphs": [
          "Three conditions, all of which need to be true at once:",
          "All three conditions true: the loan saves real money, ends on a fixed date, and simplifies your bills into one payment. Any one of them false: you are taking on new credit to avoid a behavior problem, and the loan will likely make the situation worse within a year."
        ],
        "bullets": [
          "The loan's rate is clearly below your card's rate. This one is nearly automatic now. The BSP caps card rates at 3 percent a month, 36 percent a year, under Circular No. 1165, s.2023, and 139 of the 141 Philippine cards with a published rate charge the full 3 percent. Any bank personal loan at 14 to 18 percent a year clears that bar by a wide margin. What does not clear it: many online lending apps, whose effective rates commonly land above the card's cap. If you saw the older 2 percent monthly cap quoted somewhere, that was the COVID-era ceiling, replaced in January 2023.",
          "You can actually qualify for that lower rate. A new loan application involves a credit check, and banks weigh your existing obligations. If your card is maxed and your income is tight, you may be declined entirely, and qualification becomes the binding condition rather than the rate.",
          "The card stays at zero afterward. The only reliable ways to make this likely: close the card or stop carrying it, remove it from one-click checkout sites, and make sure your monthly budget genuinely has room for the loan payment on top of everything else. If none of those feel doable, the loan is not the fix, because the behavior it depends on is not there."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "What to do instead if the conditions are not there",
        "paragraphs": [
          "If the bank declines the loan, or you honestly do not trust yourself to keep the card at zero, two paths are more realistic than a new loan:",
          "Call your card issuer and ask about restructuring. Under BSP guidance, card issuers commonly offer hardship programs: a reduced rate, sometimes close to 0 percent for a fixed period, a frozen penalty, or a longer term. This does not require a new credit application or a new lender, does not add a loan payment to your budget, and does not leave you with a refreshed card. You have to call and ask specifically about restructuring or a hardship program; it is not offered automatically.",
          "Run your balances in avalanche order. If you have a card plus other debts, ranking everything by rate and sending every extra peso to the highest one minimizes total interest without a new loan, a new credit check, or the refresh risk at all. If the card is your only debt, a disciplined payoff plan plus a restructuring call covers the same ground."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "A worked example with the actual peso amounts",
        "paragraphs": [
          "Concrete numbers make the decision visible. Take a 120,000 peso credit card balance at the 3 percent monthly cap, 36 percent a year. The month's finance charge alone is 3,600 pesos. Path one, a personal loan at 15 percent a year over 3 years: the monthly payment runs about 4,160 pesos, total interest about 29,750 pesos, and the card goes to zero the same week and stays there under a fixed schedule. Path two, paying the card directly at 5,000 pesos a month: the balance clears in 44 months, and total interest runs about 95,300 pesos. Path three, a minimum-style payment of 3,000 pesos a month: the balance never clears, because 3,000 does not even cover the 3,600 peso monthly charge, so the debt grows by itself every month.",
          "Read those three paths honestly, because the conclusion at the real cap is the opposite of what the retired 2 percent cap suggested. The structured loan is not roughly a wash with the disciplined direct payoff; it is about 65,600 pesos cheaper and it ends 8 months sooner. (The direct path's 44th payment is only about 370 pesos, which is why the exact total is 95,300 and not 100,000.) The direct payoff's remaining advantage is access: no application, no credit check, no new lender, and no refreshed card to resist. The loan's advantage is now decisive on both price and deadline. That makes the decision simpler than it used to be: if you can qualify and you can keep the card at zero, the loan wins on the numbers alone. If you cannot qualify, the direct payoff still works, but the payment has to clear the finance charge with real margin, and 3,000 pesos a month does not."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Path",
            "Monthly payment",
            "Time to clear 120,000",
            "Total interest",
            "Main risk"
          ],
          "rows": [
            [
              "Personal loan at 15 percent a year",
              "About 4,160 pesos",
              "36 months, fixed",
              "About 29,750 pesos",
              "The card refreshes while the loan runs"
            ],
            [
              "Pay the card directly",
              "5,000 pesos",
              "44 months",
              "About 95,300 pesos",
              "No fixed deadline; needs discipline"
            ],
            [
              "Minimum-style payments",
              "3,000 pesos",
              "Never clears",
              "Grows; the monthly charge alone is 3,600 pesos",
              "The debt grows by itself"
            ]
          ]
        }
      },
      {
        "heading": "The restructuring call, in more detail",
        "paragraphs": [
          "Because this option does most of the work for people who cannot qualify for a loan, it is worth more than one sentence. Card issuers in the Philippines, under BSP consumer protection guidance, commonly offer restructuring or hardship arrangements that include some combination of: a reduced monthly interest rate, sometimes close to zero for a fixed promotional period; a freeze or waiver of accumulated penalties and late fees; an extended repayment term spreading the balance over more months; and a fixed installment plan with a defined end date. What you typically need when you call: your account number, an honest statement of your financial hardship (a job loss, a medical expense, a reduced income), and sometimes supporting documents.",
          "Three things worth knowing before you call. First, the person who answers the initial hotline is not always the person who can approve a restructuring, so asking specifically for the bank's debt relief or restructuring program matters. Second, a restructuring agreement usually appears on your credit record, which is not the same as a default but is a real mark; it is still generally the better outcome than an unpaid, delinquent balance. Third, a restructured card usually gets frozen or closed, meaning no new spending on it, which is a feature rather than a bug: it forces the behavior change that the new-loan route depends on you doing yourself."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The honest version of the decision",
        "paragraphs": [
          "The decision is not \"loan or no loan.\" It is two questions: can I qualify, and can I keep the card at zero after the loan pays it off. If both answers are yes, the numbers at the current cap favor the loan clearly, about 65,600 pesos less interest on the 120,000 example with a fixed end date 8 months earlier. If either answer is no, the loan is not the fix; a restructuring call and a payoff plan are, because they change the behavior instead of hiding it behind a new product."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "See the comparison on your actual numbers",
        "paragraphs": [
          "Goodbye Debt's free plan shows you your actual balances, rates, and payoff order, and the real interest difference between your current path and a structured one, before you apply for anything anywhere. If a personal loan genuinely beats your current path, you will see that in the numbers, and if it does not, you will see that too, before you have submitted an application or taken on the refresh risk."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "Is it smart to pay off a credit card with a personal loan?",
        "a": "It can be, under three conditions at once: the loan's rate is clearly below your card's 36 percent a year cap, you can actually qualify for that lower rate, and you keep the card at zero afterward. Miss any one of the three and the loan usually makes things worse, not better."
      },
      {
        "q": "Will a personal loan hurt my credit score?",
        "a": "The application involves a credit check, a normal part of any loan application. What matters more for your overall standing is whether the card you paid off stays at a zero balance instead of being used again on top of the new loan."
      },
      {
        "q": "Can I use a personal loan to pay off multiple cards at once?",
        "a": "Yes, loan proceeds are yours to allocate, including across several cards. The same three conditions apply, and with several cards the refresh risk is higher, since there are more open cards that can accumulate new balances while the loan runs."
      },
      {
        "q": "What is the typical interest rate on a bank personal loan in the Philippines?",
        "a": "Commonly 14 to 18 percent a year, well below the 36 percent a year cap on credit card rates, which is why card-to-loan consolidation saves real money at the current cap when the other conditions are met."
      },
      {
        "q": "What if I cannot qualify for a personal loan at a lower rate?",
        "a": "Then the loan does not help. Calling your card issuer about a hardship or restructuring program, combined with a disciplined payoff plan on your actual balances, is the more realistic path, and it does not require qualifying for new credit at all."
      }
    ],
    "ctaLead": "See your own payoff order, free",
    "ctaSub": "Add your real debts and see your avalanche-ordered plan, your projected debt-free date, and the interest you would save. No bank linking, manual entry or a CSV, and nothing to pay before you see the numbers."
  },
  {
    "slug": "credit-card-statement",
    "title": "How to Read Your Credit Card Statement (and What 3% Monthly Interest Actually Means)",
    "description": "The BSP rate cap, the minimum payment trap in real numbers, and the added charges that push costs past 3 percent a month.",
    "kicker": "The 3 percent question",
    "tldr": "The number that matters is your monthly rate: the BSP cap is 3 percent a month, 36 percent a year, and 139 of the 141 cards with a published rate charge the full 3 percent. Statement reading is finding three things: the rate, the minimum payment due, and the due date.",
    "sections": [
      {
        "heading": "The three things to find on every statement",
        "paragraphs": [
          "Credit card statements are dense, but almost all of it is detail you can skim past. Three items actually matter for how much the card is costing you:"
        ],
        "bullets": null,
        "numbered": [
          "The interest rate applied to your outstanding balance. Since January 2023, the BSP caps the monthly interest rate on a card's unpaid balance at 3 percent a month, 36 percent a year, under Circular No. 1165. On a 50,000 peso balance, that is up to 1,500 pesos a month in interest alone, before any other charges. Nearly every card in the market charges the full cap: 139 of the 141 Philippine cards with a published rate sit at 3 percent.",
          "The minimum payment due. This is the amount that keeps you out of delinquency but does not necessarily reduce your balance at all. On a 50,000 peso balance, the minimum is commonly a small percentage of the balance plus fees and past-due amounts. At the 3 percent cap, that minimum can be smaller than the month's interest alone, meaning a minimum-only payer's balance grows instead of shrinking.",
          "The payment due date. Missing it adds a late payment fee, and a missed payment can also add the unpaid interest to the balance, compounding the cost. Payments are considered on time if received on or before the due date."
        ],
        "subheadings": null
      },
      {
        "heading": "What the 3 percent monthly cap actually covers, and what it does not",
        "paragraphs": [
          "The BSP ceiling on the monthly interest rate for a credit card's unpaid balance is 3 percent, set by Circular No. 1165, s.2023, which replaced the 2 percent COVID-era cap in January 2023. The cap does not cover everything on the statement. Separate charges sit on top of it:",
          "So the cap limits the interest charge on your balance, not the total cost of a neglected card. A balance at the full 3 percent a month doubles roughly every two years if untouched, and the interest alone on a 50,000 peso balance is 1,500 pesos a month, every month, for as long as the balance sits there."
        ],
        "bullets": [
          "Late payment fees (capped separately, commonly a fixed peso amount or a percentage of the unpaid amount, whichever applies)",
          "Annual membership fees (waived or not, depending on the card)",
          "Cash advance interest at the same 3 percent monthly cap, plus a processing fee of at most 200 pesos per transaction, with no other fee allowed on the advance",
          "Installment purchases converted on the card, capped at a monthly add-on rate of 1 percent"
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The minimum payment trap, in real numbers",
        "paragraphs": [
          "Here is the arithmetic that makes minimum payments expensive, and at the current cap it is worse than most people assume. On a 50,000 peso balance at 3 percent a month interest, the monthly interest alone is 1,500 pesos. A common minimum payment formula is the greater of a small percentage of the balance or a flat minimum, commonly a few hundred pesos. If your minimum comes to 1,250 pesos, it is smaller than the month's 1,500 peso interest charge. The shortfall, 250 pesos this month, is added to the balance, and next month's interest is computed on the bigger number. At that pace the balance does not fall slowly; it rises by itself, before you spend a single peso on the card.",
          "That is the trap in its sharpest form: a minimum payment below the month's interest is the point where the debt grows with no help from you. Issuers set minimums by formula, so the exact crossover point depends on your card, but the honest check takes one line: compare your minimum due with the finance charge on the same statement. If the minimum is smaller, the account is growing at zero spending. The right target is always the full statement balance or at least the balance plus this month's interest, not the minimum."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The 3 percent question, answered directly",
        "paragraphs": [
          "The H1 of this article promises an answer on the 3 percent monthly figure, so here it is plainly. Three percent a month is the legal cap itself. Since January 2023, BSP Circular No. 1165 caps card interest on the unpaid balance at 3 percent a month, 36 percent a year, and 139 of the 141 Philippine cards with a published rate charge the full amount. If your statement's rate section shows 3 percent, that is the cap, not an anomaly and not a sign of a neglected card.",
          "The 2 percent figure you may still see on comparison sites is the retired COVID-era ceiling under the older circular, replaced in January 2023 and quoted by pages that have not updated. What pushes a card's cost past 3 percent a month is not the interest rate; it is the added charges: late fees after a missed due date, the annual membership fee, and cash advance costs, where the processing fee is capped at 200 pesos per transaction but the advance itself accrues interest at the same 3 percent cap while it is outstanding. A card paid on time and never used for cash advances costs its rate, and at the full cap that rate is 3 percent a month. Which is why reading the statement line by line matters: the rate line tells you the interest; the other lines tell you what you are actually paying."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The annual fee, the added charges, and what to question on your own statement",
        "paragraphs": [
          "Two statement items deserve a closer look than most people give them. The annual membership fee, commonly 1,500 to 3,500 pesos depending on the card, is charged automatically and is often waivable: a call to the issuer, especially before renewal, commonly gets it waived or reduced for cardholders in good standing, something the statement itself never advertises. The added charges section (late fees, cash advance fees and interest, anything outside the monthly finance charge) is worth checking line by line, because errors happen and because cash advance costs are easy to forget: the processing fee is capped at 200 pesos per transaction and no other fee is allowed on the advance, but the advance itself accrues interest at the same 3 percent monthly cap while outstanding, which is why using a cash advance for anything but a genuine emergency is usually the most expensive money on the whole card."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "How to actually pay off a card balance",
        "paragraphs": [
          "Once you know your real balance, real rate, and real minimum, the payoff path is straightforward:"
        ],
        "bullets": null,
        "numbered": [
          "Pay more than the minimum, every month, by a specific amount. On that same 50,000 balance at the 3 percent cap, the minimum plus 2,000 pesos a month (about 3,250) clears it in roughly 21 months with about 18,000 pesos of total interest, and it is the smallest realistic version of a payoff payment: at 1,250 the balance grows instead of falling. The specific extra amount matters less than its existence: a fixed, repeatable amount you can sustain, not a different amount every month based on what is left over.",
          "Stop using the card while you are paying it down. Every new purchase at 3 percent a month costs more than the same item on a debit card or cash. Every new purchase also resets the payoff math, because the balance you are attacking is now bigger again.",
          "Pay before the due date, every month, on time. This avoids late fees and keeps the account in good standing, which matters for your credit record and for any future restructuring conversation with the issuer."
        ],
        "subheadings": null
      },
      {
        "heading": "If the card is one of several debts you owe",
        "paragraphs": [
          "A card at 3 percent a month is usually not your most expensive debt in the Philippines, where app-based lending platforms commonly price at 4 to 15 percent a month depending on the lender. The honest priority order sends extra payment to the most expensive balance first (avalanche order), which often means a Tala or GCredit balance ahead of the card, with the card second and any low-rate government loan last. If you are juggling several accounts and are not sure which is actually costing you the most, that is a two minute check with real numbers, not a guess based on which bill feels most urgent this week."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "See the real cost of every balance you carry",
        "paragraphs": [
          "Enter your real card balance and rate, alongside anything else you owe, and Goodbye Debt's free plan shows your avalanche-ordered priority across all of it, your projected debt-free date, and the real interest difference between paying minimums forever and a consistent plan that actually clears the balances."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "Is credit card interest really capped at 2 percent a month in the Philippines?",
        "a": "No, not anymore. Two percent a month was the COVID-era ceiling under the older circular; it was replaced in January 2023 by BSP Circular No. 1165, which caps the monthly rate on the unpaid balance at 3 percent, 36 percent a year. 139 of the 141 Philippine cards with a published rate charge the full 3 percent. What sits on top of the cap is fees, not interest: late fees, annual fees, and the cash advance processing fee capped at 200 pesos per transaction."
      },
      {
        "q": "What happens if I pay only the minimum due?",
        "a": "The account stays current and out of delinquency, but at the 3 percent cap on a 50,000 peso balance, the monthly interest alone is 1,500 pesos. If your issuer's minimum formula lands below that, the balance grows at zero spending instead of slowly falling, so check the minimum against the finance charge on the same statement."
      },
      {
        "q": "Does paying before the due date reduce interest?",
        "a": "Paying on time avoids late fees and keeps the account current; interest is charged on the balance you carry, so paying more, earlier, is the only thing that meaningfully reduces the interest you pay. The due date matters for fees and standing, the balance matters for interest."
      },
      {
        "q": "What is the minimum payment on a 50,000 peso balance?",
        "a": "It depends on your issuer's formula, commonly the greater of a small percentage of the balance or a flat minimum. Whatever the exact figure, interest on that balance at the 3 percent cap is 1,500 pesos a month alone, so a minimum near 1,250 pesos does not reach principal at all; the shortfall adds to the balance instead."
      },
      {
        "q": "Should I pay off my card or my Tala loan first?",
        "a": "Compare effective monthly rates directly. A card is capped at 3 percent a month, below common app-based lender rates of 4 to 15 percent a month, so in most cases the app loan is the more expensive debt and gets the extra payment first, with the card second."
      }
    ],
    "ctaLead": "See your own payoff order, free",
    "ctaSub": "Add your real debts and see your avalanche-ordered plan, your projected debt-free date, and the interest you would save. No bank linking, manual entry or a CSV, and nothing to pay before you see the numbers."
  },
  {
    "slug": "full-lender-comparison",
    "title": "Tala vs Home Credit vs BillEase vs Cashalo: The Full Lender Comparison",
    "description": "Every major Philippine lender converted to the same unit and ranked cheapest to most expensive, with the worked payoff example.",
    "kicker": "All four, same unit",
    "tldr": "On a 20,000 peso loan over 30 days, effective monthly costs run cheapest first: BillEase at 3.49 percent a month, Home Credit around 2.8 to 4.4 percent effective, Tala's disclosed effective monthly rate at 11 to 12 percent, and Cashalo's combined daily structure highest of the four. Comparing total repayment, not headline rates, makes the order stick.",
    "sections": [
      {
        "heading": "The one rule that makes lender comparison work",
        "paragraphs": [
          "Lenders in the Philippines price loans in at least three different structures: a flat monthly rate, a daily rate, and a daily rate plus a separate daily fee. Comparing a 3.49 percent monthly rate directly against a 0.43 percent daily fee is meaningless without converting both to the same unit. The only reliable comparison is the total amount you would actually repay, over the same principal and the same term, converted to an effective monthly cost. Do that one conversion and the whole field falls into a clear order."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The four lenders, converted to the same unit",
        "paragraphs": [
          "All four price a 20,000 peso loan; here is what each structure produces, converted to an effective monthly cost:",
          "BillEase quotes a flat 3.49 percent a month on its standard plans, on the declining balance. On a 20,000 peso balance held for a month, that is roughly 700 pesos. EasyPace runs 4.16 percent a month for longer terms. The rate is published, consistent, and simple to compare, which makes BillEase the most transparent of the four.",
          "Home Credit prices its cash loan product with a commonly cited effective rate around 2.8 percent a month on some shorter plans, with longer installment plans pricing higher; a worked example on a 20,000 peso loan over 6 months commonly lands around a 15 percent total add-on charge, which converts to roughly a 4.4 percent effective monthly cost over that term. Home Credit's product mix is broad (installments, cash loans, device financing), so the exact structure depends on which product you are offered. Confirm which product applies before comparing.",
          "Tala splits its cost into a one-time processing fee (3.99 to 11.99 percent of the principal) plus a daily service fee (0.21 to 0.43 percent of the principal per day, charged until repayment or 61 days). Terms run 15 to 61 days, limits 1,000 to 25,000 pesos. Tala's own published disclosure states the resulting effective monthly interest rate at 11.00 to 12.00 percent, with a maximum APR of 141.76 percent. On a 20,000 balance held a month, that is roughly 2,200 to 2,400 pesos.",
          "Cashalo combines a daily interest rate and a separate daily service fee, both on the outstanding balance. A published worked example (a 2,000 peso loan over 90 days at roughly 0.2 percent plus 0.3 percent a day) worked out to roughly 45 percent of the principal in combined interest and fees over three months, which converts to roughly a 15 percent effective monthly cost. Regulatory rules cap the combined daily rate at 0.5 percent, which is the legal ceiling for this category, not necessarily what you will be quoted.",
          "(These figures come from each lender's own disclosures and published sources as of the dates checked. All four update pricing periodically, and Tala and Cashalo personalize offers per borrower, so confirm the offer in your own app before deciding.)"
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The order, cheapest to most expensive",
        "paragraphs": [
          "On a balance held for a month, cheapest first:",
          "The gap between cheapest and most expensive is more than four times, on the same principal, over the same month. That spread is the entire reason a payoff order built on real rates, rather than on which bill feels most urgent, saves real money: sending an extra 5,000 pesos to the wrong one of these four costs you several hundred pesos a month in avoidable interest for as long as the balance sits."
        ],
        "bullets": null,
        "numbered": [
          "BillEase, 3.49 percent a month, roughly 700 pesos on a 20,000 balance.",
          "Home Credit, commonly cited around 2.8 to 4.4 percent effective monthly depending on the product and term, roughly 560 to 880 pesos on the same balance.",
          "Tala, its own disclosed 11 to 12 percent effective monthly, roughly 2,200 to 2,400 pesos on the same balance.",
          "Cashalo, roughly 15 percent effective monthly in the published worked example, roughly 3,000 pesos on the same balance, at the top of this category's legal ceiling."
        ],
        "subheadings": null,
        "table": {
          "headers": [
            "Lender",
            "Pricing structure",
            "Effective monthly cost",
            "Cost on 20,000 for a month",
            "Rate type"
          ],
          "rows": [
            [
              "BillEase",
              "Flat rate on the declining balance",
              "3.49 percent",
              "About 700 pesos",
              "Published"
            ],
            [
              "Home Credit",
              "Add-on charges, vary by product and term",
              "About 2.8 to 4.4 percent",
              "About 560 to 880 pesos",
              "Offer screen"
            ],
            [
              "Tala",
              "Processing fee plus daily service fee",
              "11 to 12 percent (own disclosure)",
              "About 2,200 to 2,400 pesos",
              "Personalized"
            ],
            [
              "Cashalo",
              "Daily interest plus daily service fee",
              "Up to about 15 percent",
              "Up to about 3,000 pesos",
              "Personalized"
            ]
          ]
        }
      },
      {
        "heading": "What this means for your payoff order",
        "paragraphs": [
          "If you owe more than one of these four, avalanche order is simple once the rates are in the same unit: extra payment goes to Cashalo or Tala first, Home Credit second, BillEase last (all else equal, and adjusting for whatever your own app actually shows you, since Tala and Cashalo personalize). If you owe only one, the comparison matters for the next time you borrow rather than for payoff priority: all else equal, BillEase's flat, published rate is the most predictable, and its rate does not change based on your repayment behavior the way Tala's and Cashalo's personalized structures do."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The behavioral cost structures, worth naming",
        "paragraphs": [
          "Two of the four (Tala, Cashalo) personalize pricing to your repayment history, which means a late payment does not just add a penalty, it can raise the cost of your next loan. The other two (BillEase, Home Credit) price published rates that do not worsen based on behavior. If your income is irregular, that structural difference is worth factoring in before borrowing from any of the four, since the same late month can cost you more than the penalty alone with the personalized lenders."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "How BillEase and Home Credit actually differ structurally",
        "paragraphs": [
          "Since the two occupy adjacent positions in the ranking, the structural difference is worth spelling out. BillEase prices a flat monthly rate on the declining balance, applies it identically to BNPL and cash products, and publishes it openly. Home Credit prices its product mix with add-on charges that are disclosed at the offer screen but are less uniform across products: a cash loan's effective cost differs from a device installment plan's, and the effective rate depends on the term chosen. The practical difference for a borrower: BillEase's cost is predictable from one number, Home Credit's depends on the product and term you are actually offered, so the honest comparison requires reading the specific offer screen rather than a general rate table. Neither structure is wrong, but they answer \"how much does this cost\" differently: one with a single number, the other with a number per product per term, which is why the same-lens conversion in this article is the only comparison method that works across all four lenders."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "If you owe more than one of these, a worked payoff example",
        "paragraphs": [
          "Take a reader with three balances: a 15,000 peso CashaLoan, a 20,000 peso Tala loan, and a 10,000 peso BillEase balance, with 8,000 pesos a month available above minimums. Avalanche order after converting everything to the same unit: the CashaLoan (highest effective monthly cost) gets every extra peso first, Tala second, BillEase last on its normal schedule. The counterintuitive part is that the smallest balance, the BillEase 10,000, is the last one cleared, even though a snowball approach would clear it first for the psychological win. The reason: at these rate gaps, the interest saved by attacking the expensive balances first is several hundred pesos a month, real money, while the quick win of clearing the cheapest balance first saves almost nothing in interest. The honest exception: if the BillEase balance were a 0 percent partner offer inside its grace window, it would jump to the top of the list despite being the smallest and cheapest, because a 0 percent balance converts to the most expensive debt in the plan the moment the grace window closes and the standard rate applies retroactively."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "See all your lenders converted to the same unit",
        "paragraphs": [
          "Goodbye Debt's free plan does exactly this conversion for you: enter any debt with a balance and its real cost, and see every lender you owe ranked in avalanche order, in the same unit, with your projected debt-free date. No bank linking, manual entry or a CSV, and nothing to pay before you see the full ranked list."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "Which is cheapest: Tala, Home Credit, BillEase, or Cashalo?",
        "a": "On a balance held a month, BillEase's flat 3.49 percent a month is usually cheapest, followed by Home Credit's commonly cited 2.8 to 4.4 percent effective range, then Tala's disclosed 11 to 12 percent effective monthly, then Cashalo's structure, which landed near 15 percent effective monthly in a published worked example."
      },
      {
        "q": "Why can I not just compare the advertised rates directly?",
        "a": "Because the four lenders use different structures: a flat monthly rate, a daily rate, and a daily rate plus a daily fee. Direct comparison of numbers in different units is meaningless; converting all of them to total repayment over the same principal and term is the only reliable method."
      },
      {
        "q": "Does Tala really cost 11 to 12 percent a month?",
        "a": "That is Tala's own published disclosure of its effective monthly interest rate, derived from its processing fee plus daily service fee structure, before the 5 percent late fee. Personalized offers vary, and borrowing for fewer days costs less than the monthly equivalent."
      },
      {
        "q": "Is Cashalo's cost actually higher than Tala's?",
        "a": "In the published worked example, Cashalo's combined daily interest and fee structure landed near 45 percent of the principal over 90 days, which converts to a higher effective monthly cost than Tala's disclosed rate. Both personalize offers, so your own app's numbers can differ; calculate your own total repayment before deciding."
      },
      {
        "q": "Which one should I pay off first if I owe several of these?",
        "a": "Convert each to the same unit (total repayment over its own term, or effective monthly cost), rank them, and send every extra peso to the top of that list. In most real mixes that puts Cashalo or Tala first, Home Credit second, and BillEase last, but your own app's actual numbers decide the order."
      }
    ],
    "ctaLead": "See your own payoff order, free",
    "ctaSub": "Add your real debts and see your avalanche-ordered plan, your projected debt-free date, and the interest you would save. No bank linking, manual entry or a CSV, and nothing to pay before you see the numbers."
  },
  {
    "slug": "multiple-loan-app-installments",
    "title": "Juggling Multiple Loan App Installments? How to Tell Which One Is Actually Hurting You Most",
    "description": "Convert every installment plan to the same unit, rank them, and find the balance actually draining the most money.",
    "kicker": "The same-unit conversion",
    "tldr": "Convert every installment plan to the same unit, total repayment over its own term or effective monthly cost, then rank them. The loudest bill is rarely the most expensive one: installment plans with promotional headlines often hide the highest effective rates behind small per-installment amounts that look manageable.",
    "sections": [
      {
        "heading": "Why the loudest bill is usually not the most expensive debt",
        "paragraphs": [
          "When several installment plans are active at once, the natural instinct is to prioritize whichever one sends the most reminders or has the nearest due date. That instinct optimizes for this week's noise, not for total cost. A 1,200 peso installment due every two weeks feels heavier than a quiet balance quietly costing 4 percent a month, but the quiet balance is the one that actually drains the most money over time. Ranking by noise instead of by rate is one of the most common ways multi-debt prioritization goes wrong, and it is fixable with one conversion."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The three structures Philippine lenders actually use",
        "paragraphs": [
          "Nearly every plan you are juggling uses one of these three pricing structures:",
          "The reason juggling these feels impossible: a 0.43 percent daily fee, a 3.49 percent monthly rate, and a 15 percent total add-on are three different units. None of them can be compared to another directly. Converting all three to the same unit is the whole trick, and it takes minutes with a calculator."
        ],
        "bullets": [
          "Flat monthly rate on the declining balance. BillEase's 3.49 percent a month, bank personal loans, government salary loans. The cost is a single number, applied to what you still owe, and it falls as you pay down.",
          "One-time fee plus daily rate. Tala's structure: a one-time processing fee of 3.99 to 11.99 percent of the principal, plus a daily service fee of 0.21 to 0.43 percent of the principal per day until repayment or 61 days. Tala's own published disclosure puts the effective monthly rate at 11.00 to 12.00 percent.",
          "Daily rate plus daily fee, or add-on charges. Cashalo's combined daily structure, and BNPL offers priced as an add-on percentage of the principal (a published Home Credit example worked out to roughly 15 percent total add-on over a 6 month term, converting to roughly a 4.4 percent effective monthly cost)."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The conversion, step by step",
        "paragraphs": [
          "A worked example across three real plans: a 15,000 peso CashaLoan whose total repayment is roughly 21,000 pesos over 3 months (fees and charges: 6,000, monthly cost: 2,000, effective monthly rate: roughly 13 percent); a 20,000 peso Tala loan at its disclosed 11 to 12 percent effective monthly rate; and a 12,000 peso BillEase balance at 3.49 percent. The ranking that comes out: CashaLoan first, Tala second, BillEase last. Note what happened: the plan with the smallest advertised numbers (the CashaLoan's daily percentages sound tiny) ranked first, and the plan with the most official-sounding rate (BillEase's flat 3.49) ranked last. That inversion is the normal result of doing this conversion honestly, and it is why the loudest or most official-looking bill is so often not the most expensive one."
        ],
        "bullets": null,
        "numbered": [
          "For each plan, write down the total amount you would actually repay: the principal, plus every fee, plus every interest charge over the full term. Lender apps commonly show this as the total installment amount or the total due.",
          "Divide the total fees and charges (everything above the principal) by the number of months in the term. That is the average monthly cost of the plan.",
          "Divide that monthly cost by the principal. That is the effective monthly rate, in the same unit for every plan regardless of how the lender priced it.",
          "Rank the plans by that effective monthly rate. The top of the list is the one actually hurting you most."
        ],
        "subheadings": null
      },
      {
        "heading": "What to do with the ranking",
        "paragraphs": [
          "Once the list is ranked, the payoff logic is the standard one: pay every minimum on schedule to keep every account current, then send every extra peso to the top of the list. When the top plan clears, its payment rolls into the next one, and so on. This is avalanche order, applied to installment plans instead of balances, and it minimizes total interest across everything you owe.",
          "Two situations need special handling. A 0 percent promotional installment (a partner-merchant offer with a grace window) sits at the bottom of the rate ranking, but it becomes the most expensive debt in your plan the moment the grace window closes and the standard rate applies retroactively, so it belongs at the top of your attention even while its rate is zero. And an installment plan whose lender personalizes pricing to repayment history (Tala, Cashalo) means a late payment can raise the cost of your next loan, so keeping every account current is not just about penalties, it protects your future rates too."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "What this changes about how you juggle the payments",
        "paragraphs": [
          "Once the ranking exists, it changes three things about how the payments actually go out. First, payment order stops being decided by due-date proximity: every minimum still gets paid on its own schedule, but the extra peso goes to the top of the rate ranking regardless of which due date is nearest, which is the difference between optimizing for this week and optimizing for total cost. Second, the freed-up payment from a cleared plan rolls into the next one deliberately: when the CashaLoan in the worked example clears, its 2,000 pesos a month does not get absorbed back into spending, it adds to whatever was going to the Tala loan, which is the compounding mechanism that makes later payoffs faster than earlier ones. Third, the quiet balance stops being invisible: ranked in one place, the plan that sends the fewest reminders is seen every week in the same check as the loud ones, which removes the specific failure mode where a quiet, expensive balance sits untouched for months because nothing about it ever felt urgent."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The free tier limit, honestly stated",
        "paragraphs": [
          "Most juggling situations involve three or more active plans, which is more than Goodbye Debt's free plan runs its full engine on (two debts). The free plan still shows your two most expensive balances and the avalanche order between them, your projected debt-free date, and the real interest difference a consistent order makes. The paid tier removes the two-debt limit, adds snowball and a custom hybrid strategy, and adds bulk CSV import for getting several app statements in at once. If you are juggling four or five plans, that is the version built for exactly this situation.",
          "One more honest note on what the free plan does not do: it does not link to banks or lending apps automatically, so your installment plans are entered by hand, one at a time, from each lender's app or statement screen. That is deliberate (no bank credentials in a third-party app, which matters for accounts with collection powers) but it does mean the first setup takes fifteen to twenty minutes for a four or five plan situation, once, not every week. The weekly check after setup is the five-minute single-view habit described above, which is the whole point: one session of setup friction buys a permanent single view of every balance you owe."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "See which plan is actually hurting you most",
        "paragraphs": [
          "Enter your real plans with their real total repayment amounts, and Goodbye Debt converts every one to the same unit, ranks them, and shows your projected debt-free date. No bank linking, manual entry or a CSV, and nothing to pay before you see the ranked list."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "How do I compare a daily-rate loan against a monthly-rate loan?",
        "a": "Convert both to the same unit first: total repayment over each plan's own term, divided into an average monthly cost, then an effective monthly rate. Comparing a daily percentage directly against a monthly percentage is meaningless without that conversion."
      },
      {
        "q": "Which installment plan should I pay off first?",
        "a": "The one with the highest effective monthly rate after conversion, which in most real Philippine mixes puts a daily-rate app loan ahead of a flat-rate BNPL or bank loan. The exception is a 0 percent promotional offer: at zero interest it ranks last, but the moment its grace window closes and the standard rate applies retroactively, it becomes the most expensive debt in the plan."
      },
      {
        "q": "Is the installment with the smallest monthly payment the cheapest?",
        "a": "Usually not. Small per-installment amounts often hide high effective rates spread over long terms, which is exactly the pattern the conversion in this article exposes. The cheapest plan is the one with the lowest effective monthly rate, not the smallest payment."
      },
      {
        "q": "What if two plans have almost the same effective rate?",
        "a": "Then the order between them barely affects total interest, and you can break the tie by clearing whichever one is smaller first for the psychological win, a case where snowball logic genuinely agrees with avalanche logic."
      },
      {
        "q": "Can I track several installment plans without paying for anything?",
        "a": "Yes: Goodbye Debt's free plan shows your two most expensive balances in one view with your projected debt-free date, no bank linking and nothing to pay. If you are juggling four or five plans, the paid tier removes the limit and adds bulk CSV import for exactly that situation."
      }
    ],
    "ctaLead": "See your own payoff order, free",
    "ctaSub": "Add your real debts and see your avalanche-ordered plan, your projected debt-free date, and the interest you would save. No bank linking, manual entry or a CSV, and nothing to pay before you see the numbers."
  },
  {
    "slug": "utang-sss-credit-card-kamag-anak",
    "title": "Utang sa SSS, Credit Card, at Kamag-anak? Alin ang Babayaran Muna",
    "description": "SSS loan, credit card, at kamag-anak utang: ang totoong presyo ng bawat isa, ang tamang payoff order, at ang tunay na maximum ng SSS salary loan ngayon.",
    "kicker": "SSS, card, at kamag-anak",
    "tldr": "I-rank ang tatlong utang ayon sa tunay na interest, hindi sa lakas ng kulit. Sa halimbawa sa ibaba: credit card muna (3 percent kada buwan), SSS salary loan pangalawa (8 percent kada taon), kamag-anak kahuli-hulihan (zero interest). Bayaran ang minimum sa lahat, at ang bawat sobrang piso, sa pinakamahal na utang.",
    "sections": [
      {
        "heading": "Bakit delikado ang sundan ang lakas ng kulit",
        "paragraphs": [
          "Tatlong umutang sa iyo, tatlo rin ang magkaibang personalidad nila. Ang kamag-anak ay maaaring mag-text o magpaka-enggrande sa salu-salo, kaya siya ang palaging naririnig mo. Ang credit card ay tahimik: isang email kada buwan, isang statement na madaling ipagpaliban. Ang SSS salary loan, kung employed ka, ay hindi na nga humihingi sa iyo dahil kusa itong ibinabawas sa sahod.",
          "Ang natural na instinto ay bayaran ang pinakamakulit. Ang problema: hindi pera ang pinakamakulit, at madalas ang pinakatahimik na utang ang siyang kumakain ng pinakamalaking pera kada buwan. Ang utang na may 3 percent kada buwan na finance charge ay hindi nagsisigaw, ngunit kada buwan na hindi ito bumababa ay may 900 pesos kang nawawala sa isang 30,000 na balance. Ang pag-order base sa ingay, sa damdamin, o sa pinakamalapit na due date ay isa sa pinakakaraniwang pagkakamali sa prioritization, at kaya ito ng isang simpleng ranking."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Ang tunay na halaga ng bawat utang",
        "paragraphs": [
          "Bago mag-rank, kilalanin muna ang bawat isa sa totoong presyo nito.",
          "Ang credit card ang pinakamahal na utang sa listahan. Sa ilalim ng BSP Circular 1165 (s. 2023), ang interest o finance charge ng credit card ay may cap na 3 percent kada buwan, o 36 percent kada taon. At hindi ito teoretikal: sa 141 na Philippine card na may published rate, 139 ang siningil sa buong 3 percent. Sa 30,000 na balance, ang finance charge ay mga 900 pesos kada buwan. Ang mas malala, sa maraming card ay halos pantay o mas maliit pa ang minimum due kaysa finance charge: sa 50,000 na balance, ang buwanang singil ay mga 1,500 pesos habang ang karaniwang minimum na 1,250 ay hindi man lang nito natatakpan, kaya lumalaki ang utang kahit nagbabayad ka.",
          "Ang SSS salary loan ay mura pero may sariling mga patakaran. 8 percent kada taon sa diminishing balance ang presyo nito para sa member na malinis ang record (tataas sa 10 percent kada taon kung nag-avail ka ng penalty condonation sa nakalipas na 5 taon), 24 na buwanang installment, may 1 percent na service fee na ibabawas sa proceeds, at may pro-rated na advance interest din na ibabawas. Ang isang maximum na one-month loan na 20,000 pesos ay mga 904.55 kada buwan sa loob ng 24 buwan, kabuuang mga 21,709, kaya mga 1,709 lang ang interest sa buong term. Sa parehong halaga, ang credit card ay maaaring umabot ng sampung libo o higit pa. Pero tandaan: mura ito habang current ka. Kapag lumagpas sa due date, may 10 percent kada taon na interest at 1 percent kada buwan na parusa ayon sa Circular 2025-004 coverage, at hindi ka makakapag-renew habang may past due na salary loan.",
          "Ang kamag-anak ay zero interest pero walang kontrata. Walang statement, walang due date, walang naka-print na schedule. Ang interest nito sa pera ay zero, pero may iba itong gastos: lumalaki ang utang sa alaala hindi sa papel, at ang \"bayaran kita kapag may extra\" ay madalas hindi nangyayari. Ang utang na ito ang pinaka-stressful minsan kahit pinakamura sa math."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Ang rule: parehong yunit bago mag-rank",
        "paragraphs": [
          "Ang tatlong utang ay naka-price sa tatlong magkaibang yunit, kaya hindi sila diretsonag-pagtapat na mapagkukumpara. I-convert muna sa parehong yunit, ang effective na buwanang presyo:",
          "Pagkatapos ng conversion, ang rule ay simple: bayaran ang minimum ng bawat utang para walang maging past due, at ang bawat sobrang piso ay ipadala sa tuktok ng ranking. Kapag natapos ang una, ang pondo nito ay lumilipat sa susunod, at ganito tuloy-tuloy hanggang matapos. Ito ang avalanche order, at ito ang nagpapababa ng kabuuang interest."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Utang",
            "Presyo",
            "Effective kada buwan"
          ],
          "rows": [
            [
              "Credit card",
              "3 percent kada buwan na finance charge (BSP cap)",
              "3 percent"
            ],
            [
              "SSS salary loan",
              "8 percent kada taon, diminishing",
              "mga 0.67 percent"
            ],
            [
              "Kamag-anak",
              "walang interest",
              "0 percent"
            ]
          ]
        }
      },
      {
        "heading": "Worked example: 30,000 card, 20,000 SSS, 15,000 kamag-anak",
        "paragraphs": [
          "Ilagay natin sa totoong sitwasyon ang tatlo: 30,000 na credit card balance, 20,000 na natitira sa SSS salary loan, at 15,000 sa kamag-anak.",
          "Ang SSS loan, kung employed ka, nagbabayad na sa sarili nito sa payroll deduction, kaya hindi ito ang tunay na laban. Ang tunay na laban ay credit card laban sa kamag-anak, at hindi ito malapitang laban.",
          "Sa credit card na 30,000: kung 2,000 pesos kada buwan ang ilalagay mo, aabutin ito ng mga 21 na buwan at mga 10,456 pesos na interest. Kung kaya mong taasan sa 3,000, 13 buwan na lang at mga 6,203 pesos. Ang dagdag na 1,000 kada buwan ay pumapatay ng 8 buwan at mga 4,250 pesos ng interest, dahil bawat pisong pumapasok sa 3 percent kada buwan na utang ay kumikita sa iyo ng 36 percent kada taon sa naiwasang singil. Ang parehong piso sa SSS loan ay nag-iipon lang ng 8 percent kada taon, at sa kamag-anak ay zero.",
          "At kung hindi uusad ang card: ang 900 pesos kada buwan na finance charge ay sisingilin habang hindi bumababa ang principal. Ito ang tahimik na sugal na hindi mo naririnig dahil walang kumukulit sa iyo tungkol dito.",
          "Ang kamag-anak na 15,000, sa math, ay huli. Pero hindi nangangahulugang hindi ito babayaran. May paraan para maging totoong plano ito, at nasa susunod na mga seksyon iyon."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Mga SSS rule na nagpapabago ng plano",
        "paragraphs": [
          "Ilang detalye sa SSS side na madalas mali ang balita:",
          "Magkano ang tunay na maximum. One-month loan: katumbas ng average ng iyong huling 12 posted Monthly Salary Credits, o hanggang 20,000 pesos. Two-month loan: dobleng iyon, o hanggang 40,000 pesos. Kailangan ng 36 posted contributions para sa one-month at 72 para sa two-month, na may 6 sa huling 12 buwan bago ka mag-apply. Ang kumakalat na 70,000 na maximum ay mali sa ilalim ng kasalukuyang rules: ang formula ay kumukuha lang ng MSC sa ilalim ng Regular Social Security Program, at ayon mismo sa SSS contribution page, ang MSC na lagpas 20,000 hanggang 35,000 ay napupunta sa MySSS Pension Booster (MPF) at hindi binibilang sa salary loan. Kaya 20,000 at 40,000 ang praktikal na ceiling ngayon.",
          "Kung employed ka, hindi ikaw ang nagbabayad. Ang employer ang nagbabawas ng amortization sa payroll, at kung aalis ka sa trabaho, maaaring ibawas ang natitirang balance sa final pay mo. Ibig sabihin: hindi mo kontrolado ang pag-skip nito, na maganda, pero hindi rin ito ang utang na pwede mong dagdagan ng extra peso.",
          "Kung nag-past due ito, lumalala ang presyo. 10 percent kada taon na interest at 1 percent kada buwan na parusa ang nakalista sa Circular 2025-004 coverage, saka haharangan pa ang pag-renew mo. Kaya kung may SSS loan ka na delayed, ang unang gawin ay ayusin ito, kahit hindi ito ang pinakamura sa papel, dahil ang parusa at ang hinarang na renewal ay totoong gastos din."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Kailan unahin ang kamag-anak kahit zero interest",
        "paragraphs": [
          "May dalawang totoong dahilan para ilagay ang kamag-anak sa unahan, at parehong lehitimo:",
          "Una, ang presyo ng relasyon. Ang utang na walang schedule ay ang utang na hindi natatapos. Ang solusyon ay hindi ang pag-ignore, kundi ang pagbibigay dito ng nakasulat na schedule: halimbawa, 1,500 pesos kada kinsenas, tulad ng isang bill na may due date. Ang utang na may schedule ay natatapos; ang utang na \"kapag may extra\" ay hindi.",
          "Pangalawa, ang snowball na panalo. Sa halimbawa natin, ang kamag-anak ang pinakamaliit (15,000). Kung unahin mo ito ng 5,000 kada buwan, mga 3 buwan lang at wala na. Ang presyo ng pag-detour na ito ay mga 2,700 pesos na finance charge ng card sa mga buwang iyon, dahil habang nasa kamag-anak ang extra piso, kumikita pa rin ang 3 percent na singil ng card. Iyon ang totoong halaga ng panalo at ng panatahimik ng pinaka-stressful na creditors mo, at ikaw lang ang makakapagdesisyon kung sulit ito. Ang Goodbye Debt ay may avalanche at snowball toggle para makita mo ang eksaktong pagkakaiba ng dalawang order sa sarili mong numero, hindi sa puro teorya.",
          "Ang hindi pwede ay ang walang desisyon: ang utang na binabayaran \"kung kailan may pera\" ay ang utang na laging nandiyan."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Ang limitasyon ng free tier, sinabi nang tapat",
        "paragraphs": [
          "Ang sitwasyon sa artikulong ito ay tatlong utang, at ang libreng plano ng Goodbye Debt ay tumatakbo ng buong engine sa dalawang utang. Ang libreng plano pa rin ang nagpapakita ng dalawang pinakamahal mong balance, ng avalanche order sa pagitan nila, ng projected debt-free date mo, at ng totoong pagkakaiba ng interest ng isang consistent na order. Kung tatlo o higit pa ang utang mo, ang paid tier ang naka-design para eksakto sa sitwasyong iyon: inaalis ang two-debt limit, may snowball at custom hybrid strategy, at may bulk CSV import para maraming utang ang maipasok nang sabay-sabay.",
          "Isang tapat na paalala din: walang bank linking ang app, kaya mano-mano ang pagpasok ng bawat utang mula sa statement o app ng bawat lender. Deliberate iyon, walang bank credentials sa third-party app, pero ang unang setup ay aabutin ng mga 15 hanggang 20 minuto sa isang tatlong-utang na sitwasyon. Isang beses lang iyon, hindi kada linggo."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Makita ang sarili mong payoff order",
        "paragraphs": [
          "Ipasok ang totoong halaga ng bawat utang, kasama ang totoong interest rate ng bawat isa, at ipapakita ng Goodbye Debt ang ranked order, ang projected debt-free date, at ang perang matitipid mo. Kung gusto mong makita ang pagkakaiba ng \"math muna\" at \"panalo muna\", nandiyan ang avalanche at snowball toggle. Walang bayad bago mo makita ang sarili mong numero."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Mga madalas itanong",
        "paragraphs": [],
        "bullets": null,
        "numbered": null,
        "subheadings": [
          {
            "text": "Kamag-anak muna o credit card?:",
            "paragraphs": [
              "Sa math, credit card muna, dahil 3 percent kada buwan ang singil nito habang ang kamag-anak ay zero. Pero ang kamag-anak ay dapat may nakasulat na schedule at fixed na halaga kada sahod, hindi \"kapag may extra\", dahil ang utang na walang schedule ay hindi natatapos. Kung ang relasyon ang priority mo ngayon, ang snowball order ay totoong opsyon, at ang presyo nito ay makikita sa toggle."
            ]
          },
          {
            "text": "Magkano ang tunay na maximum na SSS salary loan?:",
            "paragraphs": [
              "Hanggang 20,000 pesos sa one-month loan at 40,000 pesos sa two-month loan sa ilalim ng kasalukuyang rules. Ang formula ay gumagamit lang ng MSC sa ilalim ng Regular SS Program na may 20,000 na ceiling; ang kontribusyon sa lagpas 20,000 ay napupunta sa MySSS Pension Booster at hindi binibilang. Kailangan ng 36 posted contributions para sa one-month at 72 para sa two-month."
            ]
          },
          {
            "text": "Ano ang mangyayari kung hindi mabayaran ang SSS salary loan?:",
            "paragraphs": [
              "Dadagdan ito ng 10 percent kada taon na interest at 1 percent kada buwan na parusa ayon sa Circular 2025-004 coverage, haharangan ang pag-renew mo hanggang mabayaran, at kung employed ka, maaaring singilin ang buong balance sa final pay mo kapag umalis ka sa trabaho. Kaya kung delayed ito, unahin ang pag-ayos nito."
            ]
          },
          {
            "text": "Bakit uunahin ang credit card kung zero interest ang utang sa kamag-anak?:",
            "paragraphs": [
              "Dahil ang zero interest na utang ay hindi lumalaki, pero ang 3 percent kada buwan na card ay lumalaki kada buwan na hindi ito nababawasan. Bawat pisong naiwasang singil sa card ay 36 percent kada taon na tipid. Ang kamag-anak ay may ibang presyo, ang relasyon, at iyon ang sinosolusyunan ng nakasulat na schedule, hindi ng paglalagay nito sa unahan ng math."
            ]
          },
          {
            "text": "Kaya ba ng libreng plano ang tatlong utang?:",
            "paragraphs": [
              "Ang libreng plano ay nagpapakita ng dalawang pinakamahal na balance at ng avalanche order sa pagitan nila, kasama ang debt-free date. Sa tatlong utang pataas, ang paid tier ang tugma: walang two-debt limit, may snowball at custom hybrid, at may bulk CSV import. Parehong may manual entry, walang bank linking."
            ]
          }
        ]
      }
    ],
    "faq": [],
    "ctaLead": "See your own payoff order, free",
    "ctaSub": "Add your real debts and see your avalanche-ordered plan, your projected debt-free date, and the interest you would save. No bank linking, manual entry or a CSV, and nothing to pay before you see the numbers."
  },
  {
    "slug": "home-credit-sss-credit-card-plano",
    "title": "Home Credit, SSS Loan, at Credit Card Utang: Paano Gumawa ng Isang Plano",
    "description": "Home Credit cash loan, SSS salary loan, at credit card utang: ang totoong effective na presyo ng bawat isa, ang tamang payoff order, at ang Home Credit late ladder.",
    "kicker": "Home Credit, SSS, at card",
    "tldr": "I-convert muna ang tatlong utang sa iisang yunit, ang effective na halaga kada buwan, bago magdesisyon. Sa halimbawa sa ibaba: credit card muna (3 percent kada buwan), Home Credit pangalawa (2.91 percent effective sa ginamit na offer), SSS salary loan kahuli-hulihan (mga 0.67 percent). Pero hindi fixed ang order: sa average na Home Credit offer na 3.89 percent effective, pwede itong umaakyat sa unahan.",
    "sections": [
      {
        "heading": "Bakit magkaiba ang hugis ng tatlong utang",
        "paragraphs": [
          "Hindi lang ang interest ang pinagkaiba ng tatlong ito. Iba rin ang hugis ng kada isa, at ang hugis ang nagdedetermina kung ano ang kaya mong kontrolin.",
          "Ang Home Credit cash loan ay fixed na installment: isang halaga kada buwan, pare-pareho, hanggang matapos ang term. Hindi mo ito pwedeng bawasan ng pansamantala kapag masikip ang buwan, at hindi rin ito lumalaki habang current ka. Ang kapalit ng katiyakan: hindi rin ito pwedeng pahintuin nang walang kasunod na parusa, at makikita mo sa ibaba kung gaano kalaki ang mga parusang iyon.",
          "Ang SSS salary loan, kung employed ka, ay ibinabawas mismo sa sahod mo. Hindi ikaw ang gumagawa ng bayad kada buwan, kaya hindi rin ito ang utang na pwede mong dagdagan ng extra piso. Ang kontrol mo dito ay nasa unahan: sa pag-apply at sa pag-iwas sa past due.",
          "Ang credit card ang kabaligtaran ng Home Credit: revolving ito. Kaya mong bayaran ang buo at walang interest, o i-revolve at magdala ng 3 percent kada buwan na finance charge. Ito ang utang na kaya mong gawing maliit o gagawing laki, kaya nasa iyo ang desisyon, at kaya nito sirain ang plano kapag iniwan lang sa minimum."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Ang tunay na halaga ng bawat utang",
        "paragraphs": [
          "Ang credit card: 3 percent kada buwan, at hindi teoretikal iyon. Sa ilalim ng BSP Circular 1165 (s. 2023), ang finance charge ng credit card ay may cap na 3 percent kada buwan, o 36 percent kada taon. Sa 141 na Philippine card na may published rate, 139 ang siningil sa buong 3 percent. Sa 30,000 na balance, mga 900 pesos kada buwan ang finance charge. At ang mas mapanira pa: sa 50,000 na balance, mga 1,500 pesos kada buwan ang singil habang ang karaniwang minimum na 1,250 ay kulang dito, kaya lumalaki ang utang kahit nagbabayad ka ng minimum.",
          "Ang Home Credit cash loan: maliit ang nakalagay na rate, pero may kasamang iba. Ang sariling Table of Fees and Charges ng Home Credit (updated as of October 2025) ay naglalista ng nominal interest rate na 1.49 hanggang 8.99 percent kada buwan, depende sa offer sa iyo, at isang average na 3.89 percent kada buwan na effective interest rate sa kabuuan. Ang unahan ng 1.49 ay ang pinakamababang offer, hindi ang karaniwan. May processing fee din na hanggang 500 pesos na ibabawas mismo sa proceeds, kaya ang 20,000 na loan ay mga 19,500 lang ang dating sa iyo. At may mga conditional charges na maaaring makasabit sa account: Loan Extra Care fee na hanggang 99 pesos kada buwan at Borrower Protection na hanggang 500 pesos kada buwan, depende sa mga produktong nakadugtong sa loan mo.",
          "Ang SSS salary loan: ang pinakamura sa tatlo. 8 percent kada taon sa diminishing balance, 24 na buwanang installment, at may 1 percent na service fee na ibabawas sa proceeds. Ang maximum na one-month loan na 20,000 pesos ay mga 904.55 kada buwan sa loob ng 24 buwan, kabuuang mga 21,709, kaya mga 1,709 lang ang buong interest. I-convert sa buwanan, mga 0.67 percent kada buwan iyan bago pa ang kaunting epekto ng service fee. Kumpara sa 900 pesos kada buwan na finance charge ng 30,000 card, malayo ang agwat."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Ang rule: parehong yunit bago mag-rank",
        "paragraphs": [
          "Ang tatlong utang ay naka-price sa magkaibang paraan: ang card ay kada buwan sa outstanding balance, ang Home Credit ay fixed installment na may kasamang fees, ang SSS ay taunang rate na binabawas sa sahod. Hindi sila diretso magkatapat, kaya i-convert muna:",
          "Ang overlap ang mahalagang kitaan: ang pinakamurang Home Credit offer ay mas mura pa sa card, pero ang average na offer na 3.89 percent effective ay mas mahal na. Kaya hindi pwede ang hula: ang offer screen mo mismo, o ang Loan Disclosure Statement mo, ang nagsasabi kung alin sa dalawa ang mas mahal sa iyo. Ang SSS, sa lahat ng makatotohanang senaryo, ay huli sa ranking.",
          "Pagkatapos ng conversion, ang rule ay iisa: bayaran ang minimum ng lahat para walang maging past due, at ang bawat sobrang piso ay ipadala sa tuktok. Kapag natapos ang una, lumilipat ang pondo sa susunod, hanggang matapos. Ito ang avalanche order."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Utang",
            "Presyo",
            "Effective kada buwan"
          ],
          "rows": [
            [
              "Credit card",
              "3 percent kada buwan na finance charge (BSP cap)",
              "3 percent, bago pa ang mga fee"
            ],
            [
              "Home Credit cash loan",
              "1.49 hanggang 8.99 percent nominal, depende sa offer",
              "mga 2.9 hanggang 3.9 percent sa tipikal na offer, kasama ang processing fee"
            ],
            [
              "SSS salary loan",
              "8 percent kada taon, diminishing",
              "mga 0.67 percent"
            ]
          ]
        }
      },
      {
        "heading": "Worked example: 30,000 card, 20,000 Home Credit, 20,000 SSS",
        "paragraphs": [
          "Ilagay natin sa isang totoong sitwasyon: 30,000 na credit card balance, 20,000 na natitira sa Home Credit cash loan, at 20,000 na SSS salary loan na binabawas sa sahod.",
          "Ang SSS ay nagbabayad sa sarili nito sa payroll deduction, kaya wala ito sa tunay na laban. Ang laban ay card laban Home Credit.",
          "Sa Home Credit na 20,000 sa 12 buwan sa 2.49 percent na nominal rate: mga 1,948.56 kada buwan, kabuuang mga 23,383, kaya mga 3,383 ang interest sa buong term. Idagdag ang 500 na processing fee na ibabawas sa proceeds at ang effective na halaga ay umaakyat sa mga 2.91 percent kada buwan. Sa kabilang panig, ang card na 30,000: kung 2,000 pesos kada buwan ang ilalagay mo, aabutin ito ng mga 21 na buwan at mga 10,456 pesos na interest sa 3 percent kada buwan na singil.",
          "Dito lumalabas ang desisyon: sa halimbawang ito, ang extra piso ay napupunta sa card, dahil 3 percent ito laban sa 2.91 percent effective ng Home Credit offer. Pero ang agwat ay halos wala. Kung ang offer na natanggap mo ay nasa average na 3.89 percent effective, babaliktad ang order: Home Credit muna, card pangalawa. Ang parehong piso sa SSS ay nagtitipid lang ng 8 percent kada taon, kaya huli ito sa lahat ng senaryo.",
          "May isa pang dahilan kung bakit delikado ang card na iwanan sa dulo: ang minimum na 1,250 sa 50,000 na balance ay hindi man lang natatakpan ng 1,500 na finance charge. Ang Home Credit na current ka ay hindi lumalaki; ang card na minimum lang ang binabayaran ay lumalaki kada buwan."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Mga Home Credit rule na nagpapabago ng plano",
        "paragraphs": [
          "Ang processing fee ay hindi dagdag sa utang, kural ito sa matatanggap mo. Hanggang 500 pesos, ibinabawas sa proceeds bago pa ito dumating sa iyo. Kaya ang totoong halaga ng loan ay hindi ang nakasulat na principal, kundi ang principal minus fee versus ang kabuuang binabayaran mo.",
          "May bayad ang pag-bago ng isip. Full o partial early repayment: 300 pesos. Change due date: 300 pesos. Kung plano mong bayaran nang maaga, isama ang 300 sa computation; kahit may fee, ang matitipid na interest sa maagang pagsara ay karaniwang mas malaki pa rin.",
          "Ang late ladder ay mabigat, at nagtatapos sa 40 percent. Ayon sa sariling disclosure table ng Home Credit: 5 araw na hindi pagbayad, hanggang 300 pesos; 30 araw, hanggang 700; 60 araw, hanggang 1,000; sa 90 araw na hindi pagbayad, termination fee na 40 percent ng outstanding principal; at bawat 120 araw hanggang 270 araw, dagdag na 2 percent ng outstanding principal. May 5,000 pesos pang attorney fee sa dulo. Ang mga \"hanggang\" na salita ay mahalaga, pero ang hugis ng ladder ay totoo: ang default na ito ay mas mabigat kaysa 1 percent kada buwan na parusa ng SSS loan.",
          "Hindi pwedeng i-pause ang installment. Walang \"next month na lang\" na opsyon na walang kasamang parusa mula sa ladder sa itaas. Kaya kung napipinto ang kagipitan, ang card at ang kamag-anak ay mas pwedeng paggalawan pansamantala kaysa Home Credit, at iyan ay dapat isaalang-alang sa pagpapili ng order, hindi lang ang interest."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Mga SSS rule, maikli lang",
        "paragraphs": [
          "Tatlo lang ang kailangan mong tandaan dito, dahil may kumpletong artikulo na para sa SSS side. Una, kung employed ka, ang employer ang nagbabawas, kaya hindi mo ito kontrolado kada buwan. Pangalawa, ang tunay na maximum ngayon ay 20,000 sa one-month loan at 40,000 sa two-month, dahil ang formula ay kumukuha lang ng Monthly Salary Credit sa ilalim ng Regular SS Program na may 20,000 na ceiling; ang kumakalat na 70,000 ay mali. Pangatlo, kapag nag-past due ito, may 10 percent kada taon na interest at 1 percent kada buwan na parusa, at haharangan pa ang pag-renew mo. Kung may SSS loan kang delayed, ayusin muna iyon kahit hindi ito ang pinakamura sa papel."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Kailan unahin ang Home Credit kahit installment na nga ito",
        "paragraphs": [
          "Dalawang sitwasyon ang naglalagay sa Home Credit sa unahan kahit fixed installment ito.",
          "Una, kung ang offer mo ay nasa average o mas mataas: 3.89 percent effective ay lumalagpas na sa 3 percent na cap ng card, at wala pang kasamang dagdag na fees ng card tulad ng cash advance fee o annual fee. Pangalawa, kung ang card mo ay nasa minimum-payment trap: ang balance na lumalaki kahit nagbabayad ka ay mas mapanira kaysa fixed installment na hindi lumalaki habang current ka. Sa ganyang sitwasyon, ang pagpapatahimik muna sa card ay pagtatanggol, hindi pagpapabinata ng plano.",
          "Ang hindi pwede ay ang paglapag ng Home Credit sa dulo dahil lang may fixed at komportableng halaga ito kada buwan. Ang komportableng utang ay hindi laging ang murang utang."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Ang limitasyon ng free tier, sinabi nang tapat",
        "paragraphs": [
          "Tatlong utang ang sitwasyon ng artikulong ito, at ang libreng plano ng Goodbye Debt ay tumatakbo ng buong engine sa dalawang utang. Ang libreng plano pa rin ang nagpapakita ng dalawang pinakamahal mong balance, ng avalanche order sa pagitan nila, ng projected debt-free date mo, at ng pagkakaiba ng interest ng isang consistent na order. Sa tatlong utang pataas, ang paid tier ang tugma: walang two-debt limit, may snowball at custom hybrid strategy, at may bulk CSV import.",
          "Tapat na paalala din: walang bank linking ang app, kaya mano-mano ang pagpasok ng bawat utang mula sa statement o offer screen ng bawat lender. Sa tatlong-utang na sitwasyon, mga 15 hanggang 20 minuto ang unang setup. Isang beses lang iyon."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Makita ang sarili mong payoff order",
        "paragraphs": [
          "Ipasok ang totoong halaga, totoong rate, at totoong buwanang bayad ng bawat utang, at ipapakita ng Goodbye Debt ang ranked order, ang projected debt-free date, at ang perang matitipid mo. Kung gusto mong makita ang dalawang order na magkatabi, nandiyan ang avalanche at snowball toggle. Walang bayad bago mo makita ang sarili mong numero."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Mga madalas itanong",
        "paragraphs": [],
        "bullets": null,
        "numbered": null,
        "subheadings": [
          {
            "text": "Alin ang unahin: Home Credit o credit card?:",
            "paragraphs": [
              "I-depende sa effective na halaga ng dalawa, hindi sa hugis. Kalkulahin ang Home Credit offer mo kasama ang processing fee: kung nasa 2.9 percent effective ito, mukhang ang card ang unahin dahil 3 percent ito; kung nasa 3.9 percent, Home Credit muna. Ang SSS ay laging huli sa math. Ang card na nasa minimum-payment trap lamang ang ekssepsyon: unahin ito dahil lumalaki ito kahit nagbabayad ka."
            ]
          },
          {
            "text": "Bakit mataas ang effective ng Home Credit kahit maliit ang nakalagay na rate?:",
            "paragraphs": [
              "Dahil ang nakalagay na rate ay nominal at per offer, habang ang totoong presyo ay may kasamang processing fee na ibinabawas sa proceeds at mga conditional charges na maaaring makasabit sa account. Ang sariling disclosure ng Home Credit ang nagsasabi ng average: 3.89 percent kada buwan na effective. Kaya ang 1.49 na nakikita mo ay hindi ang binabayaran mo kada buwan sa kabuuan."
            ]
          },
          {
            "text": "Ano ang mangyayari kung hindi mabayaran ang Home Credit cash loan?:",
            "paragraphs": [
              "Sumusunod ito sa late ladder ng disclosure table nila: hanggang 300 pesos sa 5 araw, hanggang 700 sa 30 araw, hanggang 1,000 sa 60 araw, at termination fee na 40 percent ng outstanding principal sa 90 araw, na may dagdag na 2 percent bawat 120 araw hanggang 270 araw at 5,000 na attorney fee. Kaya kung alam mong may masisiraang buwan, kausapin sila bago pa tumama ang unang parusa, at ilayo ang plano sa ladder na iyan."
            ]
          },
          {
            "text": "Pwede ba bayaran nang maaga ang Home Credit cash loan?:",
            "paragraphs": [
              "Pwede, full o partial, sa 300 pesos na fee bawat request. Sa karamihan ng kaso, ang matitipid na interest sa maagang pagsara ay mas malaki pa rin kaysa 300, kaya kalkulahin ang dalawa bago magdesisyon. Ang bayad na ito ay isa sa mga dahilan kung bakit dapat totoong binabasa ang offer screen bago ang loan, hindi pagkatapos."
            ]
          },
          {
            "text": "Kaya ba ng libreng plano ang tatlong utang?:",
            "paragraphs": [
              "Ang libreng plano ay nagpapakita ng dalawang pinakamahal na balance at ng avalanche order sa pagitan nila, kasama ang debt-free date. Sa tatlong utang pataas, ang paid tier ang tugma: walang two-debt limit, may snowball at custom hybrid, at may bulk CSV import. Parehong may manual entry at walang bank linking."
            ]
          }
        ]
      }
    ],
    "faq": [],
    "ctaLead": "See your own payoff order, free",
    "ctaSub": "Add your real debts and see your avalanche-ordered plan, your projected debt-free date, and the interest you would save. No bank linking, manual entry or a CSV, and nothing to pay before you see the numbers."
  },
  {
    "slug": "goodbye-debt-is-live",
    "title": "Goodbye Debt Is Live: Start Your Payoff Plan in 20 Minutes",
    "description": "Goodbye Debt is live. Add every debt, see your avalanche and snowball payoff orders with real debt-free dates, and keep unlimited tracking free forever as a founding member.",
    "kicker": "We are live",
    "tldr": "Goodbye Debt is now open to everyone. Add every debt you carry, and the calculator ranks them by real cost, shows your avalanche and snowball orders side by side, and projects your debt-free date. The first 100 people to join keep unlimited debt tracking free forever. Setup takes about twenty minutes.",
    "sections": [
      {
        "heading": "What launched, exactly",
        "paragraphs": [
          "Goodbye Debt started as a spreadsheet problem. Every debt payoff article says the same thing, rank your debts and pay them in order, and then leaves you alone with a calculator, a notebook, and six different apps that each show you one piece of the picture. The app that just launched is the thing we wished existed when we were doing it by hand: you enter every debt once, and the payoff plan maintains itself from that day forward.",
          "Here is what is in the box on day one:",
          "None of this required a bank connection, which was a deliberate choice we will come back to below."
        ],
        "bullets": [
          "A payoff calculator that takes every debt you carry, its balance, and its actual monthly interest rate, and builds your plan from the real numbers instead of from memory.",
          "Avalanche and snowball side by side. You see the payoff order each method produces, the projected debt-free date for each, and the total interest each one costs you. No debating the methods in the abstract, you just look at what your own numbers say.",
          "A payments log. Every payment you record updates your progress percentage, recalculates the plan, and moves your debt-free date. When you pay off an account, it closes out of the plan and the extra money rolls forward automatically.",
          "Debt Slayers, the community. Private by default, ranked by percentage paid off rather than peso amounts, so someone clearing 20,000 pesos of utang stands next to someone clearing 50,000 dollars of cards, and both are just people hitting their numbers.",
          "Install it as an app. On a phone or desktop you can add Goodbye Debt to your home screen and it runs like a native app, including offline, because a payoff plan you cannot open at the bank line is a plan you will stop updating."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "What the calculator does with your numbers",
        "paragraphs": [
          "The core of the app is the same math from our guide on which debt to pay off first, but running on your accounts instead of examples.",
          "You enter each debt with three things: a name, the current balance, and the interest rate as a monthly rate. That last detail matters in the Philippines specifically. Credit cards here quote a monthly rate on the unpaid balance, commonly up to 3 percent a month under the BSP cap. Lending apps like Tala publish effective monthly rates in the 11 to 12 percent range. Government loans sit under 1 percent a month. When your plan is built on monthly rates, the ranking between a GCredit balance and an SSS salary loan is obvious in a way that annual-rate comparisons constantly hide.",
          "Once your debts are in, the calculator produces three things you can act on immediately:",
          "If the two methods disagree on your numbers, you will see exactly how much the disagreement is worth in pesos. Sometimes it is hundreds of pesos. On app-loan-heavy stacks it can be more than ten times that. Either way you decide with the figure in front of you, and you can switch methods whenever life changes, because the plan is a live calculation, not a document."
        ],
        "bullets": null,
        "numbered": [
          "Your payoff order. Avalanche (highest monthly rate first) and snowball (smallest balance first) each get their own ordered list, and each debt shows what it is costing you per month while it waits in line.",
          "Your projected debt-free date. Both methods get one, based on what you can put toward debt every month above the minimums.",
          "Your savings line. The total interest each method would charge you between now and zero, so the cost of picking the comfortable order instead of the cheap order is a number, not a feeling."
        ],
        "subheadings": null
      },
      {
        "heading": "Your first twenty minutes, step by step",
        "paragraphs": [
          "Signing up takes an email and a password. No card details, no bank linking, no application. After that, here is the setup sequence that gets you to a real plan:",
          "From there the maintenance cost is one minute per payment. That is the entire ongoing workload of a Goodbye Debt plan, and it is the reason the notebook method falls apart around month three while this does not."
        ],
        "bullets": null,
        "numbered": [
          "Gather your statements. One statement or app screen per debt is enough. You need three figures from each: the current balance, the monthly interest rate, and the minimum payment. If a lender only quotes an annual rate, divide it by 12 for an estimate and correct it later from the statement.",
          "Add each debt. Name it the way you think about it, \"BDO card\" beats a fourteen-digit account number, and enter the balance, the monthly rate, and the minimum. The free plan runs the full engine on up to two debts, which is enough to see exactly how the calculator behaves before you commit an evening to data entry.",
          "Set your monthly amount. This is the money you can put toward all debts combined, minimums included. The calculator spreads it in your chosen order and everything downstream, dates, savings, payoff order, flows from this one figure. Honest in, honest out.",
          "Read the two plans. Look at the avalanche date and the snowball date, then the interest lines under each. Pick the one you will actually follow. The mathematically cheapest plan you abandon in month two is more expensive than the slightly pricier plan you stick to for two years.",
          "Log your first payment. Even if it is this month's minimums, record it. Your progress percentage starts moving and the plan starts recalculating, which is the habit that carries the whole thing."
        ],
        "subheadings": null
      },
      {
        "heading": "Why the first 100 members keep it free forever",
        "paragraphs": [
          "The app is freemium. The free plan runs the complete prioritization engine on up to two debts with no card required. Beyond two debts, every strategy mode, and CSV import, a paid tier applies.",
          "The first 100 people to create an account skip that entirely. Founding members get unlimited debt tracking free forever, no upgrade, no expiration, regardless of what the paid tier costs later. The counter on the homepage always shows how many founding seats are left, and there is no waiting list and no referral trick behind it. When the counter hits zero, it hits zero.",
          "Why run it this way? Because a payoff tool is only useful if it is still around in the year your plan takes to finish, and the founding model is how a small product pays for staying alive without charging the people who took a chance on it first. You are not user forty thousand to us. You are one of the hundred the whole thing was built with."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "What your data looks like on our side",
        "paragraphs": [
          "The design rule is that your paperwork stays yours.",
          "Statements and screenshots are read in your browser. When you use the statement import, the PDF or photo is processed on your device and only the figures you confirm, a balance, a rate, a minimum, are saved. The file itself never uploads.",
          "Your debts are visible to you alone. Accounts are isolated at the database level, your data is encrypted in transit and at rest, and there is no shared or staff-side view of what you owe.",
          "The community never sees amounts. A Debt Slayers profile is private by default. If you opt in, what becomes public is your display name, your country, your story if you write one, and your percentage paid off. Never your balances, never your lender names, never your payment history. You can switch it off any time and the leaderboard updates within a day."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "What Goodbye Debt will not do for you",
        "paragraphs": [
          "It is worth being plain about the edges of the tool, because trust compounds and overpromising spends it.",
          "Goodbye Debt does not negotiate with lenders. It cannot settle a debt, lower a rate, or stop collection calls. If you need a restructuring conversation with a bank, that conversation is yours to have, and the calculator's job is to make sure you walk into it knowing exactly what the debt costs you per month.",
          "It is not a lender and does not refer you to one. There is no loan product behind the app and no lead-selling arrangement behind the free plan. The business model is a subscription for people with more than two debts, not brokering your data to finance companies.",
          "It is not licensed financial advice. The math is standard debt payoff arithmetic, avalanche and snowball, applied to your inputs. For situations involving foreclosure risk, bankruptcy, or legal action, the right move is a licensed counselor or attorney, and the app will still be here doing the arithmetic when that is sorted."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "Is it really free?",
        "a": "The free plan runs the full prioritization engine on up to two debts, no card required and no trial clock. The first 100 accounts, the founding members, get unlimited debt tracking free forever. The paid tier only comes into play for more than two debts, every strategy mode, and CSV import, and founding members never see it."
      },
      {
        "q": "What happens when the 100 founding seats run out?",
        "a": "New signups after that get the free two-debt plan and can upgrade to the paid tier when they need more. Founding members keep everything they have at no cost, permanently. The homepage counter is the live source of truth for seats remaining."
      },
      {
        "q": "Does it work outside the Philippines?",
        "a": "Yes. Enter debts in whatever currency you carry them, pesos, dollars, pounds, and the engine works the same, because percentage math does not care where you live. The community leaderboard already has slayers from the Philippines, the United States, and the United Kingdom, ranked by percent paid off so the comparison is fair across currencies."
      },
      {
        "q": "Do I have to connect my bank account?",
        "a": "No. There is no bank linking anywhere in the app, by design. You enter debts by hand from your statements, or read a statement PDF or photo in your browser and confirm the figures it finds. On the paid tier you can import a CSV instead. Nothing in the app ever asks for your bank credentials."
      },
      {
        "q": "What if I only know my interest rate as an annual number?",
        "a": "Use the monthly rate printed on your statement when it shows one, which credit cards in the Philippines always do. If a lender only quotes annual, dividing by 12 gives a workable estimate, and you can refine it the next time the statement arrives. The ranking between debts rarely flips over a small estimate error, and the plan recalculates whenever you correct a figure."
      }
    ],
    "ctaLead": "Claim a founding seat, free forever",
    "ctaSub": "The first 100 members get unlimited debt tracking free forever, no upgrade and no expiration. Add your debts, see both payoff plans with real dates, and start your progress percentage tonight."
  },
  {
    "slug": "pagibig-billease-bank-loan",
    "title": "Pag-IBIG Loan Plus BillEase Plus a Bank Loan: One Payoff Plan",
    "description": "Pag-IBIG MPL, BillEase, and a bank personal loan in one payoff plan: the real converted rates, a worked three-loan example, and the order that saves the most interest.",
    "kicker": "Pag-IBIG, BillEase, at bank loan",
    "tldr": "Put all three on one unit first, the effective monthly cost. In the worked example below the order is BillEase at 3.49 percent a month, then the Pag-IBIG MPL at 1.4583 percent a month on a diminishing balance, about 17.5 percent a year, then the bank loan at 15 percent a year. A bank loan at 17.5 percent or higher flips the last two.",
    "sections": [
      {
        "heading": "The trap: a government loan is not automatically the cheapest money",
        "paragraphs": [
          "The instinct says the government loan goes last because government money is always the cheapest. For the Pag-IBIG Multi-Purpose Loan that instinct is wrong, and it is wrong by a measurable margin.",
          "The MPL is published as a 10.5 percent a year rate. The number that actually gets charged is different: Pag-IBIG's own application form (HQP-SLF-065, current version dated 10/2026) states the loan carries interest of 1.4583 percent per month, including the grace period, based on a diminishing balance method. Run that monthly figure forward and it lands at about 17.5 percent a year, which is the equivalence Pag-IBIG has published on this loan for years: 10.5 percent per annum, equivalent to 17.5 percent on a diminishing balance.",
          "Now put that next to the other two legs. A bank personal loan in the Philippines typically runs 14 to 18 percent a year. That means a Pag-IBIG MPL sits inside the bank loan range, not below it. At 14 percent the bank loan is cheaper than the MPL. At 18 percent the MPL is cheaper. And BillEase, at 3.49 percent a month, is more expensive than both by a wide margin, about 51 percent a year effective once the monthly charge compounds.",
          "The genuinely cheap government money is elsewhere. An SSS salary loan runs 8 percent a year. A Pag-IBIG Calamity Loan, when your area has a declared state of calamity, is being announced at 5.95 percent a year, roughly a third of the MPL's cost. The MPL is a flexible, useful loan, but a cheap one it is not.",
          "So the ranking for these three is not \"government first\" or \"bank last\". It is a conversion problem, and the conversion is four lines of arithmetic."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The real price of each of the three debts",
        "paragraphs": [
          "Pag-IBIG Multi-Purpose Loan. You borrow against your own savings, up to 90 percent of your Total Accumulated Value, subject to the lowest of three tests: the amount you asked for, your entitlement, and capacity to pay, which means the amortization cannot push your net take-home pay below the floor set by the General Appropriations Act or your company policy. Terms run one, two, or three years. There is a two month grace period before the first payment, but the form is explicit that interest runs during the grace period, so the loan is not free while it waits. Amortization is normally taken straight from your salary through your employer, which is the structural detail that changes how you run the payoff plan below. Miss a payment and the penalty is 1/20 of 1 percent of the unpaid amount for every day of delay, about 1.5 percent a month, higher than the loan's own monthly interest. The Calamity Loan is a separate program on the same savings base, up to 90 percent of Total Accumulated Value under Circular 470, at the lower 5.95 percent rate when a calamity window is open.",
          "BillEase. A standard cash loan or buy-now-pay-later plan runs 3.49 percent a month on the declining balance, with an EasyPace option up to 24 months at 4.16 percent a month. There is a 0 percent offer at select partner merchants, and it is real, but it is conditional: the balance has to be cleared inside the grace structure, commonly 3 or 6 months, and if it is not, the standard 3.49 percent applies retroactively from the first installment. Read that last clause twice before you count on the 0 percent headline.",
          "Bank personal loan. Commonly 14 to 18 percent a year, charged monthly on the declining balance, so about 1.17 to 1.5 percent a month. It requires a credit check and an application, and banks weigh your existing obligations, so qualification is a live condition, not a formality. The upside of the product is a fixed amortization with a defined end date, which is exactly what a revolving balance never has."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The rule: one unit before any ranking",
        "paragraphs": [
          "The three debts quote themselves differently. The MPL quotes a monthly rate on a diminishing balance. BillEase quotes a monthly rate. The bank quotes an annual rate. Before anything gets ranked, convert everything to the effective monthly cost on the outstanding balance.",
          "Here is what one peso of balance costs over a single year on each of them:",
          "The table is the whole method. Every extra peso earns the most by going to the row with the highest annual cost. Most people carry some version of this mix and rank it by which lender sounds most official or which bill arrived most recently, and that habit is expensive in exactly the rows where the numbers are furthest apart."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Debt",
            "Quoted as",
            "About this much a year per 1,000 pesos"
          ],
          "rows": [
            [
              "BillEase standard",
              "3.49 percent a month",
              "About 509 pesos"
            ],
            [
              "Bank personal loan",
              "18 percent a year",
              "About 180 pesos"
            ],
            [
              "Pag-IBIG Multi-Purpose Loan",
              "10.5 percent a year, 1.4583 percent a month diminishing",
              "About 175 pesos"
            ],
            [
              "Bank personal loan",
              "15 percent a year",
              "About 150 pesos"
            ],
            [
              "Bank personal loan",
              "14 percent a year",
              "About 140 pesos"
            ],
            [
              "SSS salary loan",
              "8 percent a year",
              "About 80 pesos"
            ],
            [
              "Pag-IBIG Calamity Loan",
              "5.95 percent a year",
              "About 60 pesos"
            ]
          ]
        }
      },
      {
        "heading": "Worked example: 100,000 MPL, 20,000 BillEase, 120,000 bank loan",
        "paragraphs": [
          "Three debts: a 100,000 peso Pag-IBIG MPL on the two year term at 1.4583 percent a month, a 20,000 peso BillEase balance at 3.49 percent a month, and a 120,000 peso bank personal loan at 15 percent a year over three years.",
          "Run each one on its own schedule first. The MPL amortizes at about 4,968 pesos a month, and the total interest across the two years is about 19,240 pesos. The bank loan amortizes at about 4,160 pesos a month, with total interest of about 29,750 pesos across its three years. The BillEase balance, paid at 2,500 pesos a month with no extra money, clears in about 10 months and costs roughly 3,870 pesos in interest over that span. Minimum payments across all three are about 11,628 pesos a month.",
          "Now add 1,000 pesos a month of extra money and run the plan twice, once in the converted order and once with the extra peso sent to the bank loan first, which is the order instinct tends to pick:",
          "Read that honestly, including the part that tempers the usual avalanche sermon. On this specific mix the order is worth about 1,650 pesos against the instinct order and about 1,300 pesos against an even split, real money, but not a transformation. The reason is that BillEase carries the highest rate but the smallest balance, so the amount of money sitting at 3.49 percent is limited. The order becomes decisive when the expensive balance is the big one, which is the common case for someone with a large app loan or a revolving card balance.",
          "The second reading is the more useful one. The 1,000 pesos is not doing the same work against each balance. At BillEase it avoids about 509 pesos a year in interest, at the MPL about 175, at the bank loan 150 at a 15 percent rate. That is where the flip lives: if your own bank loan is priced at 17.5 percent a year or higher, it costs more per peso than the MPL, and the order becomes BillEase, then the bank loan, then the MPL. At 14 or 15 percent, the MPL is the one that waits. Nothing about the lenders changed; only the numbers you were actually quoted."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Order of the extra 1,000 a month",
            "Months to clear all three",
            "Total interest"
          ],
          "rows": [
            [
              "BillEase, then MPL, then bank loan",
              "About 22",
              "About 39,960 pesos"
            ],
            [
              "MPL, then BillEase, then bank loan",
              "About 22",
              "About 40,720 pesos"
            ],
            [
              "Bank loan, then MPL, then BillEase",
              "About 22",
              "About 41,610 pesos"
            ],
            [
              "Split evenly across all three",
              "About 23",
              "About 41,280 pesos"
            ]
          ]
        }
      },
      {
        "heading": "The Pag-IBIG rules that change the plan",
        "paragraphs": [
          "The payment mostly comes out of your salary, and you do not steer it monthly. The amortization is remitted through your employer. That means the MPL is not the loan you feed extra pesos into, even when its rate justifies attention: your room to move is on the BillEase and bank loan side. Run the plan accordingly. The MPL pays itself on schedule, and the extra money goes where you can actually direct it.",
          "The grace period is not free. Interest runs at 1.4583 percent a month during the two month grace, so the balance is not standing still before the first payment. Budget for the full amortization from the start rather than treating the grace period as money saved.",
          "The late penalty outruns the loan. 1/20 of 1 percent per day of delay is about 1.5 percent a month on the unpaid amount, more than the loan's own monthly rate. Skipping the MPL to fund a higher-rate balance is a losing trade the moment it becomes habitual, because penalties at that rate can put the MPL back at the top of the ranking.",
          "The aggregate cap shapes what you can borrow. MPL and Calamity Loan are separate programs and you can hold both, but combined short-term loans cannot exceed 90 percent of your Total Accumulated Value, and the loanable amount is reduced by any existing MPL, Calamity Loan, or HELPs balance. That matters for planning: if you are already borrowing against savings, the next loan you qualify for may be smaller than the headline suggests.",
          "The Calamity Loan is the version of this money worth waiting for. Same savings base, 5.95 percent a year when a calamity window is declared for your area, and it can run 12, 24, or 36 months. If you have an MPL at 1.4583 percent a month and your area opens a calamity window, the honest arithmetic says the cheaper program is worth the paperwork."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The BillEase and bank rules that change the plan",
        "paragraphs": [
          "On BillEase, the 0 percent offer is a deadline, not a discount. It works only if the full balance clears inside the grace structure, and the standard 3.49 percent applies retroactively from the first installment if it does not. If you are unsure whether your cash flow can clear it in the window, the standard plan's flat, predictable rate is easier to plan around than a 0 percent offer that can revert to worse terms than the standard plan.",
          "On BillEase, the longer term is not the cheaper term. EasyPace at 4.16 percent over up to 24 months lowers the monthly bite and raises the total interest. Both facts are true at once, and which one matters depends on whether the constraint this month is cash flow or total cost.",
          "On the bank loan, qualification is the binding condition. The rate only exists if you are approved at it. If your existing obligations already crowd your income, the honest answer may be restructuring the card side rather than a new loan, and the restructuring conversation with your issuer costs nothing to have. This decision has a full walkthrough in the personal loan guide on this site, and the three conditions it sets (rate clearly below what you are replacing, real qualification at that rate, and the replaced balance staying at zero afterward) apply just as much when the thing being replaced is a BillEase balance.",
          "On the bank loan, a fixed end date is the product's real feature. Against the MPL the rate gap is a few tenths of a point in either direction depending on what you are quoted; against BillEase the gap is enormous. What the loan adds beyond rate is a schedule that ends, which a BNPL balance on a rolling top-up never has."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "How to run all three in one plan",
        "paragraphs": [
          "Pay the minimum on all three every month. This is not optional and it is not the place to be clever: the MPL's penalty rate and the bank loan's late fees both make a missed minimum more expensive than any ordering gain from the money you were late with.",
          "Then send every remaining peso to the highest row in the converted table, which in most versions of this mix is BillEase, followed by whichever of the MPL and the bank loan carries the higher real cost. When the top balance clears, its whole payment rolls to the next one, not back into spending. In the worked example that is what turns the 2,500 pesos BillEase was absorbing into accelerated progress on the MPL and the bank loan, and it is the step people most often skip.",
          "Two rules override the ranking. Never let the MPL go past due, because its daily penalty is the most expensive money in the plan. And never let a cleared BNPL balance refill, because a plan that reopens a paid balance has not made progress, it has just rearranged it.",
          "The free Goodbye Debt plan runs the full engine on up to two debts, forever, no bank linking, manual entry or a CSV import. Three debts and up is where the paid tier comes in: no two-debt limit, a snowball order and a custom hybrid alongside the avalanche, and bulk CSV import. In this mix that is the difference between ranking two of the three and seeing the real order across all of them."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "See your own order in two minutes",
        "paragraphs": [
          "The three loans in this article are placeholders for the three you actually hold. Enter your own balance and monthly rate for each, and the plan reports the order, the projected debt-free date, and the interest difference between the converted order and the one instinct picks. Manual entry or a CSV import, no bank linking, and nothing to pay before you see the numbers."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "Which of the three debts should I pay first?",
        "a": "The one with the highest effective monthly cost, which in most versions of this mix is BillEase at 3.49 percent a month. The exception to check before you assume: your own bank loan rate. At 17.5 percent a year or higher, the bank loan outranks the Pag-IBIG MPL, and the order below BillEase changes."
      },
      {
        "q": "Is a Pag-IBIG Multi-Purpose Loan cheaper than a bank personal loan?",
        "a": "Not automatically. The MPL charges 1.4583 percent a month on a diminishing balance, which is about 17.5 percent a year, and bank personal loans commonly run 14 to 18 percent a year. A bank loan at 14 percent is cheaper than the MPL; one at 18 percent is not. The cheap government loan in the Philippines is the SSS salary loan at 8 percent a year, or a Pag-IBIG Calamity Loan at 5.95 percent when a calamity window is open, not the MPL."
      },
      {
        "q": "Can I have a Pag-IBIG MPL, a Calamity Loan, and a housing loan at the same time?",
        "a": "Generally yes. The MPL, Calamity Loan, and HELPs programs are treated as separate and distinct, and you can hold an MPL alongside a calamity loan and vice versa. Two conditions matter: any existing Pag-IBIG loan must be current, and your combined short-term loans cannot exceed 90 percent of your Total Accumulated Value. Any existing housing loan must also be current for a new housing application."
      },
      {
        "q": "What happens if I miss a Pag-IBIG MPL payment?",
        "a": "A penalty of 1/20 of 1 percent of the unpaid amount applies for every day of delay, which is about 1.5 percent a month, higher than the loan's own interest. The employer side carries a separate penalty for failing to remit what it deducted, but the borrower's exposure is the daily charge on the unpaid amount, plus the knock-on effect: an account in default disqualifies you from renewing or taking a new short-term loan until it is settled."
      },
      {
        "q": "Should I take out a bank loan to pay off BillEase?",
        "a": "If you qualify and the replaced balance genuinely stays at zero, the rate gap is decisive, a bank personal loan at 15 percent a year against BillEase at about 51 percent effective. The three conditions from the consolidation playbook still have to hold: the loan's rate is clearly below what you are replacing, you actually qualify at that rate, and the BillEase balance stays closed afterward rather than refilling. Miss any of the three and the loan adds a payment without fixing the behavior that created the balance."
      }
    ],
    "ctaLead": "See your own three-loan order, free",
    "ctaSub": "Add your real debts and see your avalanche-ordered plan, your projected debt-free date, and the interest you would save. No bank linking, manual entry or a CSV, and nothing to pay before you see the numbers."
  },
  {
    "slug": "debt-consolidation-guide",
    "title": "Debt Consolidation in the Philippines: Complete 2026 Guide",
    "description": "The four consolidation routes in the Philippines compared at current published rates: personal loans, balance transfers, conversions, and restructuring, plus the add-on rate trap and the blended-rate test to run before applying.",
    "kicker": "Consolidation, end to end",
    "tldr": "Debt consolidation in the Philippines means one new loan or one balance transfer that pays off several debts. It only saves money when the new rate clearly beats the blended rate you already pay. Here are the four routes, what they actually cost at current published rates, and the math to run before you apply.",
    "sections": [
      {
        "heading": "What debt consolidation actually means in the Philippines",
        "paragraphs": [
          "Debt consolidation replaces several separate debts with a single new one. Instead of a credit card statement, two app loans, and a government loan each with its own due date, you end up with one lender, one monthly payment, and one rate. The pitch writes itself: simpler, cheaper, done.",
          "The part that the pitch skips is that consolidation is a trade, not a rescue. You are exchanging a mix of rates for one new rate, and the new rate has to be genuinely lower than the weighted average of the rates you are leaving behind for the trade to save you anything. When it is not, you end up paying more for the privilege of fewer due dates. This guide covers both halves: the routes that actually exist in the Philippine market, and the arithmetic that tells you whether any of them helps you specifically."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The four routes, compared",
        "paragraphs": [
          "There is no special product called a debt consolidation loan in most Philippine banks. Consolidation is something you assemble out of ordinary products. These are the four real routes:",
          "The first three routes all move your debt to a new, cheaper structure. The fourth keeps the debt where it is and changes the terms. Which one fits depends less on the rates and more on the shape of what you owe, which is what the rest of this guide is for."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Route",
            "How it works",
            "Published cost today",
            "The catch"
          ],
          "rows": [
            [
              "Bank personal loan",
              "Borrow a lump sum, pay off every debt yourself, repay the bank in installments",
              "BPI's Salary Loan quotes a maximum annual contractual rate of 28.67 percent and the Regular Personal Loan up to 31.76 percent; Security Bank quotes a 1.89 percent monthly add-on, an APR from 29.48 percent",
              "Approval is hardest for the people who need it most, and fees stack on top"
            ],
            [
              "Balance transfer",
              "Move card balances from other banks onto one card, paid in installments",
              "BPI balance transfer: 1 percent monthly add-on for 6 to 24 month terms, 0.99 percent at 36 months, an effective 21.01 to 21.64 percent a year",
              "Covers credit card balances only, and needs available limit on the receiving card"
            ],
            [
              "Balance conversion",
              "Convert one card's own balance into a fixed installment plan on the same card",
              "BPI balance conversion carries the same 1 percent add-on family; the bank's own example converts 20,000 pesos over 12 months at 1,866.67 a month",
              "One card at a time, and the card must stay otherwise healthy"
            ],
            [
              "Restructuring with your current lenders",
              "Negotiate adjusted terms directly with the lenders you already owe",
              "Not a published rate; outcomes vary by lender and by case",
              "Not guaranteed, must be requested, and works best before accounts go badly past due"
            ]
          ]
        }
      },
      {
        "heading": "What the routes cost at current published rates",
        "paragraphs": [
          "Here are the numbers the banks themselves publish right now, checked at the source before this guide went up. Use them as the realistic band for what consolidation costs, not as quotes for your own application.",
          "A bank personal loan is the workhorse route. BPI's Salary Loan quotes a maximum annual contractual rate of 28.67 percent and the Regular Personal Loan up to 31.76 percent, on terms of 12 to 36 months, with a 1,500 peso one-time processing fee deducted from the loan proceeds and documentary stamp tax at 75 percent of 1 percent on loans above 250,000 pesos. Security Bank's personal loan quotes a 1.89 percent monthly add-on rate on 12 to 36 month terms, which the bank itself translates into an APR beginning at 29.48 percent and an estimated 37.53 percent at 36 months, on amounts from 30,000 to 2,000,000 pesos. Converted to a monthly cost, these land in the same neighborhood: roughly 2.4 to 2.6 percent a month at the top of the published band.",
          "A balance transfer is the cheapest published route for pure credit card debt. BPI's balance transfer charges a 1 percent monthly add-on for 6 to 24 month terms and 0.99 percent for 36 months, which the bank's own rate table translates into an effective 21.01 to 21.64 percent a year. A service fee applies to each availment. The limits are structural: the receiving card must have enough available credit to absorb the transferred balance, and the route only handles credit card balances, not app loans and not government loans.",
          "A balance conversion works on the same rate family but operates inside one card, turning a revolving balance that costs up to the cap into a fixed installment with an end date. BPI's own published example: 20,000 pesos converted over 12 months at a 1 percent add-on becomes 1,866.67 pesos a month, 2,400 pesos total interest, an effective 1.79 percent a month.",
          "For contrast, what you are consolidating away from. Revolving credit card interest in the Philippines is capped by the BSP at 3 percent a month, a 36 percent a year ceiling, with the BSP reserving the right to review the ceiling periodically; a few card products price under the cap, BPI's Free+ card at 2.5 percent being one, and the BSP caps credit card installment purchases separately at a 1 percent monthly add-on. App loans and BNPL accounts run the widest range in the mix, from roughly 3 percent a month at the calm end to 11 to 12 percent a month effective for the priciest, depending entirely on the lender; the dedicated lender guides on the hub carry the verified per-lender figures."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The add-on rate trap: why 1 percent a month is not 12 percent a year",
        "paragraphs": [
          "The single most expensive misunderstanding in consolidation shopping is treating a monthly add-on rate as an annual rate. It is not, and the banks' own tables say so.",
          "Add-on interest is charged on the original principal every single month, even though your outstanding balance falls every month as you pay it down. On a 12 month loan you are, on average, using only about half the money while paying interest on all of it. That is why BPI's own balance transfer table shows a 1.00 percent monthly add-on producing a 21.46 percent effective annual rate at 12 months, and the bank's worked example converts the same 1 percent add-on into 1.79 percent effective per month. One percent add-on is not 12 percent a year. It is about 21.",
          "Two shopping rules fall out of this. First, never compare an add-on quote against an effective rate quote, or against a card's 3 percent monthly charge; convert everything to the same unit or the comparison is fiction. Second, when a bank publishes both an add-on rate and an EIR column, the EIR column is the honest one. The same trap runs in reverse on app loans, where a rate quoted per month on a small short-term balance annualizes into numbers far above anything a bank would print; the multi-loan installment guide on the hub walks through the same-unit conversion step by step."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Who qualifies, and what the application actually checks",
        "paragraphs": [
          "A consolidation loan is a normal credit-checked application, which creates the uncomfortable loop at the center of this whole topic: the applicants who would benefit most from a lower rate are often the hardest to approve, because banks price income stability, existing obligations, and credit history into both the approval and the rate.",
          "Practically, expect to document income and employment, expect the bank to see the obligations you already carry, and expect the fee stack on top of the rate: BPI deducts its 1,500 peso processing fee from the proceeds and adds documentary stamp tax above 250,000 pesos, and balance transfers and conversions each carry a service fee per availment. Approval amounts hinge on your debt-to-income picture. A person carrying 220,000 pesos across three accounts at the limit of their salary will often be offered less than they owe, or a rate that no longer beats their blend, or nothing at all.",
          "This is why the decision sequence matters. Check what the market will actually offer you before you build a plan that depends on being offered it. A rate quote costs nothing and commits you to nothing, and comparing that quote against your own blended rate, calculated before you apply, is the entire decision."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The blended rate test: the only math that decides it",
        "paragraphs": [
          "Every route above is worth doing or not worth doing based on one number: your blended rate. Total the interest each debt charges you per month, divide by your total balance, and you have it.",
          "A worked example with the real published numbers. A reader owes 220,000 pesos across three accounts: an 80,000 peso credit card at the 3 percent monthly cap, a 40,000 peso app loan at 11.5 percent a month effective (the middle of the range the priciest lenders publish), and a 100,000 peso SSS salary loan at 8 percent a year on a diminishing balance, about 0.67 percent a month. The monthly interest is 2,400 plus 4,600 plus about 670, roughly 7,670 pesos. Blended: 7,670 divided by 220,000, about 3.5 percent a month, or roughly 42 percent a year before compounding.",
          "Now the routes. A bank personal loan at the published maximums, 28.67 percent on the Salary Loan and up to 31.76 percent on the Regular Personal Loan, works out to about 2.39 to 2.65 percent a month: clearly cheaper than the blend, and a genuine win against the card and the app loan. A balance transfer at 21.46 percent effective is about 1.79 percent a month, cheaper still, but it can only absorb the card balance. Both routes, notice, would raise the cost of the SSS leg from 0.67 percent a month to their own higher rate if the SSS loan were folded in.",
          "So the example's honest conclusion is two moves, not one. Consolidate or transfer the expensive legs, which the math supports. Leave the cheap government loan exactly where it is, because no bank product on the published tables beats 8 percent a year. Consolidation done right is usually partial, not total."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "When consolidating is the wrong call",
        "paragraphs": [
          "Three situations where the trade works against you.",
          "First, folding cheap government money into expensive money. An SSS salary loan costs 8 percent a year on a diminishing balance for an initial loan, with a 1 percent service fee and pro-rated interest deducted up front, rising to 10 percent only for renewals that follow a penalty condonation. A Pag-IBIG multi-purpose loan publishes around 10.5 percent a year. Both are cheaper than every consolidation route on today's bank tables, which start around 21 percent effective and reach past 29. Rolling either one into a consolidation loan is a pay raise for the bank, and it happens by accident whenever someone consolidates \"everything\" because one payment sounds simpler. The SSS and Pag-IBIG guides on the hub carry the verified figures and the payoff treatment for each.",
          "Second, the refreshed card trap. The consolidation pays the card to zero, the card stays open, the card creeps back into use, and twelve months later you hold the consolidation loan and a rebuilt card balance at the same time. This is the most common way consolidation leaves people worse off than they started, and it is a behavior problem the rate math cannot fix. If the cards will not actually stay untouched, do not consolidate until that changes, or close the cards as part of the plan and accept the trade-off that comes with it.",
          "Third, approval below your blend. If the best rate you are offered is not clearly lower than your blended rate, the consolidation is just refinancing sideways with fees attached. In that case the realistic paths are running the debts in avalanche order with no new loan at all, or requesting a restructuring from the lenders you already owe, which the BSP's own debt management guidance tells borrowers to do before accounts deteriorate."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "How to consolidate without making things worse",
        "paragraphs": [
          "One, list every debt with its balance, its rate in the unit the lender quotes, the minimum payment, and the due date. Two, compute your blended rate from that list. Three, collect at least two route quotes and convert every quote to the same unit using the EIR tables the banks publish beside their add-on rates. Four, add the fee stack to each quote: processing fees, documentary stamp tax, service fees per availment. Five, apply only where the all-in cost clearly beats the blend, and only for the expensive legs. Six, the day the proceeds land, pay off the target balances in full and keep the confirmations, because a consolidation that does not actually retire the old debts is just more debt. Seven, remove the relapse path: stop using the paid-off cards the same week, set the new loan on auto-debit, and put the freed-up monthly cash flow into the remaining balances rather than into lifestyle.",
          "The whole sequence is arithmetic plus self-honesty, and the second one is the hard part. It is also why the order of operations matters more than the rate you negotiate."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Run your own numbers before you apply",
        "paragraphs": [
          "Everything in this guide reduces to one comparison: the route's all-in rate against your blend. Your blend takes five minutes to compute, and the payoff calculator embedded in the first guide on the hub runs the full version, your balances in, an avalanche-ordered plan out, with the debt-free date and the interest totals under your current structure versus any new structure you are considering. Goodbye Debt's free plan does the same inside the app, no bank linking, manual entry or a CSV, and nothing to pay before you see the numbers.",
          "If your blend is dominated by card and app loan debt and you can genuinely qualify well under it, consolidation is a real lever and you now know which route and which traps to check. If your mix is mostly government loans already under 11 percent, the math says leave them alone, and the avalanche plan will show you a debt-free date without a new application. Either answer is a good answer, as long as it comes from your numbers."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "Can I consolidate credit card debt and app loans together into one bank loan?",
        "a": "Usually yes, because a personal loan's proceeds are yours to spend, including on settling app loans and card balances directly. The approval and rate still depend on your income, obligations, and credit history, and remember the fee stack. A balance transfer cannot do this job; it moves credit card balances only."
      },
      {
        "q": "Is a 1 percent monthly add-on rate a cheap loan?",
        "a": "No. Add-on interest is charged on the original principal all year while your balance falls, so a 1 percent add-on works out to roughly 21 percent effective a year on a 12 month term, per the banks' own EIR tables. Compare effective rates to effective rates, never an add-on quote against a card's monthly charge."
      },
      {
        "q": "Will consolidating hurt my credit record?",
        "a": "The application itself is a routine credit check, the same one any loan triggers. What shapes your record afterward is behavior: keep every consolidated account at a zero balance, keep the new loan's payments on time, and do not re-spend the paid-off cards. Consolidation followed by re-spending is what damages people, not the paperwork."
      },
      {
        "q": "Should I roll my SSS or Pag-IBIG loan into the consolidation?",
        "a": "Almost never. An initial SSS salary loan runs 8 percent a year on a diminishing balance and a Pag-IBIG multi-purpose loan publishes around 10.5 percent a year, while bank consolidation products start near 21 percent effective. Folding either into the new loan raises their cost for the life of the loan. Consolidate the expensive legs and leave the government loans on their own schedules."
      },
      {
        "q": "What if no lender offers me a rate lower than my blended rate?",
        "a": "Then consolidation cannot help you today, and that outcome is common exactly when debts are highest. The workable paths are avalanche order on your existing debts, which needs no approval at all, and requesting a restructuring directly from your current lenders before accounts go badly past due. Both are cheaper than paying fees to refinance sideways."
      }
    ],
    "ctaLead": "See if consolidation actually beats your blend, free",
    "ctaSub": "Add your real debts and see your avalanche-ordered plan, your projected debt-free date, and what each consolidation route would have to beat. No bank linking, manual entry or a CSV, and nothing to pay before you see the numbers."
  },
  {
    "slug": "what-is-debt",
    "title": "What Is Debt (and How to Actually Get Rid of It): A Filipino's Guide",
    "description": "What debt legally is in the Philippines, the four shapes it takes, what a minimum payment really costs (BPI's own 20,000 peso sample), the credit registry behind every loan, and the order that ends it fastest.",
    "kicker": "Debt, defined plainly",
    "tldr": "Debt is money you are legally obliged to pay back, and Philippine law defines that obligation in Article 1156 of the Civil Code. The balance is only one of three numbers that matter. What decides whether you escape it is the rate, the way the balance behaves every month, and the order you attack it in.",
    "sections": [
      {
        "heading": "What debt actually is, in Philippine law",
        "paragraphs": [
          "The Civil Code is blunt about it. Article 1156 says an obligation is a juridical necessity to give, to do, or not to do. Translated out of legal language: a debt is not a favour you might repay, it is a duty the courts can enforce. Article 1157 lists where obligations come from, and a loan sits under contracts, which Article 1159 says have the force of law between the parties and must be complied with in good faith.",
          "Two consequences follow, and both matter more than most borrowers expect.",
          "The first is that the money is genuinely owed. Signing a loan agreement, swiping a card, or accepting an app loan creates a legal tie, not a moral one, and the lender can enforce it in court, add interest and fees while it waits, and turn to collection remedies if it wins.",
          "The second is that owing money is not a crime in itself. Article III, Section 20 of the 1987 Constitution says plainly that no person shall be imprisoned for debt or non-payment of a poll tax. Being unable to pay is a civil problem with civil consequences, not a jail sentence. What does land people in criminal court is a separate act: issuing a cheque that bounces, or committing estafa, which the companion guide on unpaid debt and the law covers in detail."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The shapes debt comes in",
        "paragraphs": [
          "Not all debt behaves the same way, and that difference decides everything. Four shapes cover almost every peso a Filipino household owes.",
          "Two of those shapes are cheap money held by people who often do not realise it. The SSS and Pag-IBIG lines price below every bank product on the list, which is why rolling them into a consolidation loan is usually a mistake, as the debt consolidation guide on the hub sets out with the arithmetic."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Shape",
            "What the balance does",
            "Published cost today",
            "Typical holders"
          ],
          "rows": [
            [
              "Revolving credit card",
              "Stays until you pay it down, and finance charges are added every cycle you carry a balance",
              "Capped by the BSP at 3 percent a month, or 36 percent a year",
              "Most households with any formal credit"
            ],
            [
              "Installment loan, bank or in-store",
              "Falls on a fixed schedule whether you pay attention or not",
              "BPI's Salary Loan quotes a maximum annual contractual rate of 28.67 percent and the Regular Personal Loan up to 31.76 percent; Security Bank quotes a 1.89 percent monthly add-on, an APR from 29.48 percent",
              "Salaried borrowers, appliance and gadget buyers"
            ],
            [
              "Government loan",
              "Falls on a fixed schedule, priced well below the market",
              "SSS salary loan at 8 percent a year on a diminishing balance for an initial loan; Pag-IBIG multi-purpose loan around 10.5 percent a year",
              "SSS and Pag-IBIG members"
            ],
            [
              "App loan or BNPL",
              "Short term, fast amortising, and costly",
              "The priciest licensed lenders publish effective monthly rates of 11 to 12 percent, with a maximum APR near 141.76 percent",
              "Younger borrowers, urgent cash needs"
            ],
            [
              "Informal utang",
              "Verbal, flexible, and quietly expensive",
              "Not published. The 5 6 lending pattern charges roughly 20 percent for a short term",
              "Neighbours, relatives, informal lenders"
            ]
          ]
        }
      },
      {
        "heading": "Every debt is really three numbers",
        "paragraphs": [
          "Balance is the number everyone knows and the least useful one. Behind it sit two more.",
          "The rate is the second number, and it only means anything once it is in a consistent unit. Lenders quote in whichever unit makes their product look cheapest: a card quotes 3 percent a month, a bank quotes 1.89 percent a month add-on, an app quotes a monthly effective rate, a government loan quotes a yearly figure. A 1 percent monthly add-on is not 12 percent a year. BPI's own published tables convert its 1 percent add-on installment into a 1.79 percent effective monthly rate and its card rate of 3 percent nominal into 2.73 percent effective. Comparing an add-on quote against an effective quote is comparing two different products and calling it a decision.",
          "The third number is the one almost nobody computes: how fast the balance actually falls each month. An installment loan retires its principal on a timetable. A revolving balance retires only what you pay above the finance charge, and the finance charge is charged on the whole unpaid balance, so a minimum payment that barely clears the interest leaves the principal almost standing still."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The same 20,000 pesos, three different structures",
        "paragraphs": [
          "BPI publishes worked samples of exactly this on its own site, and they make the point better than any argument. One 20,000 peso retail purchase, three ways of handling it, figures straight from the bank's tables.",
          "Read the first row slowly. Twelve months of on-time minimum payments on a 20,000 peso balance cost 5,242.24 pesos in interest and leave 10,650 pesos still owed. In the second month, the payment is 850 pesos and the finance charge on the standard card is 610 of it, so roughly 240 pesos of that payment touches the actual principal. An installment on the same amount costs 2,400 pesos of interest in total and finishes.",
          "That is the entire difference between revolving debt and amortising debt, in one table. Nothing about the borrower's discipline changes it; only the structure does.",
          "The minimum is set that way by design. It is calculated to keep the account in good standing, not to clear the balance. BPI computes its minimum as 3.57 percent of the balance with an 850 peso floor, Metrobank uses 3.5 percent of the outstanding balance or 1,000 pesos whichever is higher, PNB uses 3 percent or 500 pesos, and Bank of Commerce uses 5 percent or 500 pesos. Against a monthly finance charge of 2.5 to 3 percent, that leaves a sliver of every payment for the principal. The banks print the warning themselves, in the polite phrasing of the BPI rates page: paying less than the total amount due will increase the amount of interest and other charges you pay and the time it takes to repay your balance."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Structure",
            "What you pay each month",
            "Interest billed in the first 12 months",
            "Balance left after 12 months"
          ],
          "rows": [
            [
              "Minimum payments only, standard card at 3 percent a month",
              "850 in month one, rising to about 1,230",
              "5,242.24",
              "10,650"
            ],
            [
              "Minimum payments only, lower-rate card at 2.5 percent a month",
              "850 in month one, rising to about 1,166",
              "4,355",
              "10,650"
            ],
            [
              "12 month installment at a 1 percent monthly add-on",
              "A flat 1,866.67",
              "2,400",
              "Zero"
            ]
          ]
        }
      },
      {
        "heading": "Your debt follows you into a registry",
        "paragraphs": [
          "There is one more fact about debt in the Philippines that most borrowers learn late. Under Republic Act 9510, the Credit Information System Act, the Credit Information Corporation operates a central registry. Lenders are required to submit their borrowers' credit data to it, and the data is updated within 30 days of being made available to the lender, per Rule 4.2 of the law's implementing rules. A credit report drawn from that registry carries your loan contracts with lending institutions, utility subscriptions, and other obligations the CIC is authorised to collect.",
          "Three practical points come out of that.",
          "The report can only be accessed with your express written consent, which is why every loan application asks you to sign a waiver. It is how a lender sees your other obligations before pricing your application.",
          "Negative information does not live there forever. Rule 4.5 A caps it at three years from the date the problem is rectified, whether through payment, settlement, or a compromise agreement. Paying and settling is what starts that clock; waiting does not.",
          "If you want to see your own record, the registry works with accredited bureaus, and the CIC lists CIBI Information, CRIF Philippines, and TransUnion Philippines. A clean report is worth money: lenders price against it."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The six ways a debt actually ends",
        "paragraphs": [
          "The Civil Code lists the ways obligations are extinguished in Article 1231. All six translate into things borrowers do every day.",
          "Payment is the obvious one. Condonation, or remission, is what a bank does when it accepts a compromise amount and writes off the rest. Novation is refinancing or consolidation: replacing the old obligation with a new one. Compensation is offsetting, where two parties owe each other and cancel the overlapping amount. Confusion or merger is rare in consumer lending, since it requires the creditor and debtor to become the same person. Loss of the thing due covers obligations to deliver a specific item, which a cash loan is not.",
          "Outside that list, the Code also allows prescription, and this one gets misused constantly. Article 1144 gives ten years to enforce an action on a written contract, on an obligation created by law, or on a judgment. Article 1145 gives six years for an oral contract or a quasi contract. Prescription is a defence you raise when a lender sues after the period has lapsed, not a plan you execute. It does not delete the debt from the registry, it does not stop collection attempts, and it can be interrupted by an acknowledgment or a part payment. Anyone selling you a service to make an old debt legally vanish is selling a defence you may not have."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The payoff order that actually works",
        "paragraphs": [
          "With several debts in front of you, the sequence below is the one that finishes fastest for the least interest.",
          "The alternative order, smallest balance first, is worth naming: it front loads quick wins, and for plenty of people those wins are what keeps them going. The honest trade is that it usually costs more interest than the highest rate first order. The first guide on the hub runs both side by side on the same numbers, which is the cleanest way to see what each one costs you."
        ],
        "bullets": null,
        "numbered": [
          "List every debt with its balance, its rate, the minimum payment, and the due date. Nothing else in this process works without that list.",
          "Convert every rate to the same unit. Add-on quotes become effective monthly rates, monthly rates become yearly, yearly rates become monthly. One unit, every debt.",
          "Pay every minimum, every month, on time. Late fees are the most expensive money in the whole picture and avoidable.",
          "Direct every spare peso at the debt with the highest effective rate. On a Filipino debt mix that is usually the card or the app loan, not the government loan.",
          "Protects the cheapest legs: leave SSS and Pag-IBIG loans on their own schedules, since no bank product on today's published tables beats 8 percent a year.",
          "Keep a fixed number, not a feeling, for the monthly attack amount. The plan only finishes if the payment above the minimums stays roughly the same each month.",
          "Recompute the debt free date monthly and watch it move. A date that moves closer is the only feedback that matters."
        ],
        "subheadings": null
      },
      {
        "heading": "What does not get you out of debt",
        "paragraphs": [
          "Five patterns show up over and over in this market, and none of them shortens a payoff.",
          "Paying minimums and calling it a plan. The bank's own table above shows what that costs.",
          "Borrowing to pay debt without doing the rate arithmetic. A new loan that prices above your blended rate is not consolidation, it is a fee with extra steps.",
          "Folding cheap government money into expensive private money because one payment is tidier. This is a pay rise for the lender.",
          "Ignoring the registry. Unpaid obligations sit there, and a lender reading yours prices the next application accordingly.",
          "Waiting for a windfall. Extra income helps most when it lands on the highest rate first; parked in a savings account at under 1 percent while a card charges 3 percent a month, it loses money every day it waits."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Your debt free date is a calculation, not a feeling",
        "paragraphs": [
          "Everything above reduces to arithmetic you can run in five minutes: the list, the rates in one unit, the minimums, and one number for the extra payment. Do that and you get an order and a date. Skip it and you are managing a feeling.",
          "Goodbye Debt's free plan runs the full version of it on up to two debts: your balances in, the avalanche order out, the interest saved against a minimum payment plan, and the exact month the last balance clears. Manual entry or a CSV, no bank linking, no card required to see the numbers.",
          "Pair it with the companion guides as you go. This one covers the definition and the arithmetic. The consolidation guide covers refinancing and its traps. The multi loan installment guide covers the app loan stack. The card statement guide covers reading the document your balance arrives on."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "Is debt illegal in the Philippines?",
        "a": "No. Debt is a normal civil obligation created by contract, and Article 1156 of the Civil Code defines it as a juridical necessity rather than a crime. The law protects the lender's right to collect and the borrower's right not to be imprisoned for the debt itself."
      },
      {
        "q": "Can I be jailed for not paying a loan?",
        "a": "Not for the debt. Article III, Section 20 of the Constitution says no person shall be imprisoned for debt. Criminal liability arises from separate acts, such as issuing a cheque that bounces under the Bouncing Checks Law or committing estafa, which is why the charges in these cases always cite an act rather than simply the unpaid amount."
      },
      {
        "q": "Does an old debt expire?",
        "a": "The right to sue does, eventually: ten years for a written contract, an obligation created by law, or a judgment under Article 1144, and six years for an oral contract or a quasi contract under Article 1145. That is a defence, not a deletion. The obligation can survive in practice, part payment or a written acknowledgment can restart the count, and negative credit information stays in the registry for up to three years after the debt is rectified."
      },
      {
        "q": "Why is my minimum payment not reducing my balance?",
        "a": "Because it is calculated to keep the account current, not to retire the principal. BPI sets its minimum at 3.57 percent of the balance, Metrobank at 3.5 percent or 1,000 pesos, and PNB at 3 percent or 500 pesos, while the finance charge runs 2.5 to 3 percent a month. On BPI's own published sample, 12 months of minimum payments on a 20,000 peso balance cost 5,242.24 pesos in interest and leave 10,650 pesos owed."
      },
      {
        "q": "Is a bank loan cheaper than carrying a credit card balance?",
        "a": "On today's published rates, usually yes. The BSP caps credit card finance charges at 3 percent a month, or 36 percent a year, while BPI quotes a maximum annual contractual rate of 28.67 percent on the Salary Loan and up to 31.76 percent on the Regular Personal Loan. Convert both to the same unit before deciding, and remember that folding an SSS loan at 8 percent a year into either one raises your cost."
      },
      {
        "q": "Which debt should I pay off first?",
        "a": "The one with the highest effective monthly rate, after every rate is converted to the same unit. For most Filipino mixes that means the app loan or the card, ahead of a bank loan, and well ahead of an SSS or Pag-IBIG loan. Pay every minimum on time regardless of the order, and direct the extra money at the top of the list."
      }
    ],
    "ctaLead": "Turn this into your own debt free date, free",
    "ctaSub": "Add your real balances and rates and see the payoff order, the interest a minimum payment plan costs you, and the exact month the last balance clears. Free on up to two debts, manual entry or a CSV, no bank linking, nothing to pay before you see the numbers."
  },
  {
    "slug": "save-money-while-paying-off-debt",
    "title": "How to Save Money in the Philippines When You Also Have Debt",
    "description": "The order that works when you owe money: the one month buffer, the extra payment math at the real card cap, where the pesos come from, and the savings challenge that fits a payoff plan.",
    "kicker": "Saving while paying off debt",
    "tldr": "The savings and the payoff are not rivals, but they are not equals either. Card debt costs up to 36 percent a year while savings earn a fraction of that, so the order is: one month of expenses as a buffer, every peso after that against the highest rate debt, then the real fund.",
    "sections": [
      {
        "heading": "Why the debt comes first, and by how much",
        "paragraphs": [
          "Picture the two piles of money every household with debt is really running. One pile is parked. The other is owed. The parked pile earns whatever a savings account, a time deposit, or a digital bank pays, and in the Philippines that is a low single digit a year at typical balances. The owed pile costs whatever the contract charges, and the ceilings are set by the Bangko Sentral: on a credit card, up to 3 percent a month, or 36 percent a year, on the unpaid balance, under Circular 1165 of January 2023, verified at the BSP's own circular text in November 2026.",
          "Run the two numbers side by side and the direction stops being a matter of opinion. A 10,000 peso emergency fund earning an illustrative 4 percent a year gains about 400 pesos in a year. A 20,000 peso card balance living at the cap costs up to 7,200 pesos a year in finance charges. The same peso does opposite work depending on which pile it sits in, and the gap is not one or two points. It is the whole difference between an account that inches up and a balance that rebuilds itself every month.",
          "That is why the popular advice to save and pay debt in equal measure quietly loses money. Splitting 2,000 pesos a month evenly between a savings account and a card at the cap means roughly 900 pesos a year of earned interest sitting next to a balance still being billed hundreds of pesos a month. The buffer (more on its size below) is the only part of the savings pile that should exist while high rate debt is live.",
          "One caveat keeps this honest: not all debt is expensive debt. The SSS salary loan prices at 8 percent a year for an initial loan, and the Pag-IBIG multi purpose loan runs around 10.5 percent a year, both far below the card cap. Prepaying those in a hurry while a card or an app loan lives at 3 to 12 percent a month is paying down the cheapest money you own. The order matters more than the total, and the app loan tier, where licensed lenders publish effective monthly rates of 11 to 12 percent, is the pile that outranks everything else after the buffer."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "What one extra thousand pesos a month really does",
        "paragraphs": [
          "Take the most common expensive balance in the country: a 20,000 peso credit card debt at the 3 percent monthly cap. The card's own minimum payment rule (BPI publishes 3.57 percent of the balance with an 850 peso floor) is designed to keep the account current, not to retire the balance. On the bank's own published sample, twelve months of minimum payments on a 20,000 peso balance cost 5,242.24 pesos in interest and still leave 10,650 pesos owed.",
          "Now add one thousand pesos to every payment. Computed from the same minimum rule and the same 3 percent monthly cap (statement date mechanics move the exact pesos, not the direction):",
          "Three numbers fall out of that table. The payoff ends 28 months sooner. The interest avoided is about 10,600 pesos. And the same 1,000 pesos a month parked in savings at an illustrative 4 percent grows to only about 14,300 pesos over those same 14 months, of which roughly 300 is earned interest.",
          "That comparison is the whole argument in one row. Both households fed 1,000 pesos a month into their choice for 14 months. The payer owns no balance at the end and can bank the full 1,000 from month 15 onward. The saver owns a deposit of 14,300 and still owns the card debt, still being billed at the cap every month it survives. Paying the expensive balance first is not the disciplined choice or the boring choice. It is the one that ends with more money.",
          "The practical version of this insight costs nothing: every month, find the finance charge line on your statement and pay at least that amount above the minimum, every time, before any peso goes to optional saving. On a 20,000 balance the charge is about 600 pesos. Below that, the balance never falls and the date never gets closer."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Path on a 20,000 peso card balance",
            "Time to clear",
            "Total interest paid"
          ],
          "rows": [
            [
              "Minimum payment only",
              "about 42 months",
              "about 15,200 pesos"
            ],
            [
              "Minimum plus 1,000 pesos every month",
              "about 14 months",
              "about 4,500 pesos"
            ]
          ]
        }
      },
      {
        "heading": "The buffer that keeps you from borrowing again",
        "paragraphs": [
          "The order has one exception, and it comes first: one month of essential expenses, held in cash, before any aggressive extra payment. This is not a contradiction of the math above. It is what protects the math from restarting.",
          "The reason is the emergency loop. A household with no buffer that gets hit with a 5,000 peso repair pays for it with the card, because that is the only money available. Charged at the cap and paid back at 500 pesos a month, that single emergency runs 13 months and costs about 1,000 pesos in interest, and its monthly finance charge alone is 150 pesos while it lives. The buffer is therefore not really savings. It is prepaid interest avoidance, a wall between bad luck and the 36 percent machine.",
          "Two rules keep the buffer honest. First, size it in expenses, not pesos: one month of rent or amortization, food, transport, utilities, and minimum payments, written down as an actual figure. Second, park it somewhere reachable the same day, a regular savings account or a same-day digital transfer, and never as a registered payee of the card it exists to defend. A buffer that takes three days to reach gets bypassed by the card in the checkout line.",
          "While the buffer is being built, the payoff runs at minimums plus whatever is left. Once the buffer holds one month, every freed peso flips to the top of the payoff order. Three months of expenses is the target to grow into after the expensive debt is gone, not before."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Where the extra pesos come from",
        "paragraphs": [
          "Extra payment has to come from somewhere, and pretending it comes from willpower is why most plans die in week three. The reliable sources are structural, and most households have at least three of them.",
          "The first source is the statement audit. Read the card statement the way the card statement guide on this hub teaches: every recurring charge named, every annual fee and add-on service questioned. Subscriptions that autoplay but never get watched, insurance riders folded into card benefits, the premium load or data plan sized for a usage pattern two phones ago. Canceling what is idle does not feel like sacrifice because it was never consumption. It was leakage.",
          "The second source is the food system. The palengke run costs less than the supermarket basket for the same list, and cooking in batches turns the most expensive eating habit, the last minute delivery order, into the exception instead of the Tuesday routine. No fixed peso claim is needed here because every household's basket differs; the mechanism is what matters, buying raw and batch cooking converts the delivery margin into payment money two or three times a week.",
          "The third source is the windfall rule, decided once and applied without a meeting: 13th month pay, tax refunds, cash gifts, and sold items get split by a standing rule, half to the buffer until it holds one month, the rest straight to the highest rate debt. Deciding the rule in advance is what separates households that absorb a bonus into December from households that cut a balance with it.",
          "The fourth source is small, automatic, and covered next, because it is also the most Filipino savings habit on the list."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The ipon challenge, with debt in the room",
        "paragraphs": [
          "The classic 52 week ipon ladder, saving 1 peso in week one, 2 pesos in week two, up to 52 pesos in the final week, totals 1,378 pesos a year. As a savings achievement it is modest. As debt ammunition it still moves the date, because its value is not the amount, it is the automation.",
          "Redirected onto the 20,000 peso example above, the ladder adds roughly 115 pesos a month on top of the minimums, and the computed payoff moves from about 42 months to about 33, with total interest falling from about 15,200 to about 11,700 pesos. A 1,378 peso challenge just cut roughly 3,500 pesos of future interest. No version of a savings account does that with the same pesos.",
          "The full comparison of challenge variants, where each one fails, and which fits a household that also carries utang, is the job of the ipon challenge guide on this hub, which pairs the ladder with a printable tracker. The rule to take from it into this guide: pick the variant you can run for a full year, and give its payout a job in the payoff plan before week one starts. Challenge money without a named destination becomes a December shopping budget."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Make the decision once: automation",
        "paragraphs": [
          "Every peso path above collapses into one design decision: move money the day the salary lands, by standing instruction, so the decision is made once instead of negotiated with yourself twelve times a month.",
          "The sequence that works: minimums leave by auto debit or same day transfer on payday, never after; the extra payment follows immediately, before the balance has a chance to become groceries; the buffer sits in a separate account that is not saved as a payee anywhere. The envelope method, digital version, works for the bills: named wallets or sub accounts per obligation, funded on payday, emptied by their due dates.",
          "The familiar 50/30/20 split (needs, wants, savings, from Senator Elizabeth Warren's book All Your Worth) is a reasonable starting shape for households without expensive debt. With a card living at the cap or an app loan compounding monthly, the wants share is where the extra payment comes from, and the savings share starts as the one month buffer. Once the expensive debt is gone, the same automation that attacked it redirects, unchanged, into the three month fund and then into actual investing. The plumbing never changes. Only the destination does."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "A plan with a date on it",
        "paragraphs": [
          "None of this requires a spreadsheet habit. Goodbye Debt's free plan runs the full engine on up to two debts: balances and rates in, the payoff order out, the interest a minimum payment plan would cost, and the exact month the last balance clears. Manual entry or a CSV import, no bank linking, and nothing to pay before the numbers are on screen. The what if simulator shows what one extra payment a month does to the date before you commit it, which is this article's table, computed on your real balances instead of a 20,000 peso example.",
          "The founding 100 members keep unlimited debt tracking free forever, and the seats strip on the homepage shows the live count.",
          "The order, restated one last time: buffer of one month, then every freed peso against the highest effective rate, minimums always paid on time, automation on payday, windfalls split by rule. The savings account gets refilled when the expensive balances stop billing. That is how a household saves money while it owes money: it saves the interest first."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "Should I save money while I still have debt?",
        "a": "Yes, exactly one thing: a one month buffer of essential expenses. Beyond that, pesos do more against high rate debt than beside it, because card interest at the BSP cap of 3 percent a month outruns any savings rate by a wide margin. After the expensive debt clears, the same payments redirect into the full emergency fund."
      },
      {
        "q": "How much emergency fund is enough when I owe money?",
        "a": "One month of essentials is the floor while debt is live, because its job is stopping new borrowing, not replacing income. Grow it to three months after the high rate balances are gone. Size it in expenses, not in a round peso figure, and keep it somewhere reachable the same day an emergency arrives."
      },
      {
        "q": "Is it better to park money in a digital savings account or pay my credit card?",
        "a": "Against a card at the cap, pay the card. A balance of 20,000 pesos costs up to 7,200 pesos a year in finance charges while a 10,000 peso deposit at a typical rate earns a few hundred. The exception is the buffer itself, which belongs in a savings account precisely because it must be reachable the day the emergency happens."
      },
      {
        "q": "Where do I find money to save if my salary barely covers the month?",
        "a": "Start with the statement audit: idle subscriptions, oversized load and data plans, fees and riders nobody chose. Add the palengke and batch cooking mechanism, apply the standing windfall rule to the 13th month and to cash gifts, and run the 52 week ladder as the automatic layer. The guide's table shows what even small extras do to the payoff date."
      },
      {
        "q": "Does paying extra on my debt improve my credit standing?",
        "a": "It improves the picture lenders see. Under the Credit Information System Act, lenders submit borrower data to the Credit Information Corporation's registry, and falling balances with on-time payments are exactly what the next lender reads there, after your written consent, before pricing a loan. The registry records the history; it does not run your strategy. The payoff order does that."
      }
    ],
    "ctaLead": "See the date your plan ends, free",
    "ctaSub": "Add your real balances and rates and get the payoff order, the interest you would save by paying extra, and the exact month the last debt clears. Free on up to two debts, manual entry or a CSV, no bank linking, nothing to pay before you see the plan."
  },
  {
    "slug": "budgeting-apps-philippines",
    "title": "Best Budgeting Apps in the Philippines 2026: Verified Prices",
    "description": "The 2026 list for Philippine users with verified prices: the manual trackers that work, the US apps that price in dollars, why GCash and Maya are not budgeting apps, and the debt job none of them do.",
    "kicker": "Verified prices, PH reality",
    "tldr": "For 2026 the working list is: Money Lover, Monefy, Wallet by BudgetBakers, Money Manager, Goodbudget, and Fudget, all with free tiers that run in the Philippines, plus YNAB and EveryDollar, which price in dollars and lock their best features to US users. Every one of them tracks spending. None of them tells you which debt to kill first.",
    "sections": [
      {
        "heading": "What a budgeting app actually does",
        "paragraphs": [
          "A budgeting app has one job: show where the money went. It takes what you earn and what you spend, sorts both into categories, and draws the picture. Some add a plan for next month, some add envelopes, some nag you when a category runs hot. All of that is genuinely useful, and for a household whose only problem is disorganized spending, any of the free tiers below will fix it.",
          "But a budgeting app cannot answer the question this hub exists for. It can show you that 4,000 pesos went to something last month. It cannot tell you whether that 4,000 pesos should go to the card, the salary loan, or the app loan this month, and it cannot tell you the month your last balance clears. Tracking and payoff are different jobs, and the tools that do one well almost never do the other at all.",
          "One more thing to know before the list: much of what currently ranks for this search was written for 2023, and it leads readers toward apps and prices that have since moved. This guide reads each maker's own pricing page and each app's Philippine store listing instead, in November 2026, and only repeats a price if a primary source published it. Where a price could not be verified at the source, the table says so rather than guessing."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The verified list: free tiers and paid tiers",
        "paragraphs": [
          "Here is the whole market that matters to a Philippine user, at prices as published by the makers themselves:",
          "Three readings of that table matter more than the rest. First, the two strongest method driven apps, YNAB and EveryDollar, are priced for the United States, and EveryDollar's own help center says its mobile app and Premium tier are available only there. Second, almost nothing on this list connects to Philippine banks, which is why the manual trackers dominate the usable rows. Third, the two biggest names in Philippine finance, GCash and Maya, are not on the list as budgeting tools at all, and the next sections take each of these in turn."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "App",
            "Free tier",
            "Paid tier, as published",
            "The catch for Philippine users"
          ],
          "rows": [
            [
              "Money Lover",
              "Yes, with ads",
              "Premium via in-app purchase",
              "The price shows inside the app, not on the store listing"
            ],
            [
              "Monefy",
              "Yes, a lite version with ads",
              "Pro via in-app purchase",
              "Very simple manual tracker by design"
            ],
            [
              "Wallet by BudgetBakers",
              "Yes",
              "Premium via in-app purchase or a web trial",
              "Multicurrency is the draw; bank sync coverage is limited outside big markets"
            ],
            [
              "Money Manager (Realbyte)",
              "Yes, and it is included with Google Play Pass",
              "No separate paid tier on the Philippine listing",
              "Manual double entry style bookkeeping"
            ],
            [
              "Goodbudget",
              "Yes, permanent",
              "A paid Plus upgrade exists",
              "Envelope method, manual by design; the maker's own pricing page was offline at publish time, so no price is quoted here"
            ],
            [
              "Fudget",
              "Yes, Fudget Basic",
              "Fudget Plus at 19.99 USD a year, or 14.99 USD per six months",
              "Manual only, no bank connections"
            ],
            [
              "YNAB",
              "No, a 34 day trial, card not required",
              "14.99 USD a month, or 109 USD a year",
              "Priced in USD only, no peso plan"
            ],
            [
              "EveryDollar",
              "Yes, a basic version",
              "Premium at 17.99 USD a month, or 79.99 USD a year",
              "The mobile app and Premium are for US users only"
            ],
            [
              "PocketGuard",
              "7 day trial only, no permanent free tier",
              "6.25 USD a month, billed 74.99 USD a year",
              "Bank connectivity is US and Canada only"
            ],
            [
              "GCash",
              "Yes",
              "Not applicable",
              "A wallet and a lender, not a budget tracker"
            ],
            [
              "Maya",
              "Yes",
              "Not applicable",
              "A digital bank and a lender, not a budget tracker"
            ]
          ]
        }
      },
      {
        "heading": "The US apps that price in dollars",
        "paragraphs": [
          "YNAB is the method app of the group. Its system, called zero based budgeting, assigns every unit of income to a category until nothing is unassigned, which forces the conversation most budgets avoid. It offers a 34 day trial and does not ask for a card to start it. After the trial it costs 14.99 USD a month or 109 USD a year, which its own pricing page works out to 9.08 USD a month on the annual plan. There is no peso pricing anywhere on the page, so a Philippine subscriber pays whatever their card charges for a dollar transaction on top. Bank import is built around US institutions, so here it runs as a manual entry app. Paying 109 USD a year, roughly 6,000 pesos before fees at typical exchange rates, for a manual entry tool is a real commitment, and the trial exists precisely so you can decide with your own numbers before the first charge.",
          "EveryDollar is the other zero based method app, from the Ramsey camp. Its basic version is free and permanent, and international users can run that basic web budget. The catch is the top of the product: the mobile app and the Premium tier, at 17.99 USD a month or 79.99 USD a year, are officially for US users only. A Philippine user gets the free web version, not the app, and not the premium features. That makes EveryDollar the easiest app on this list to try and the hardest to pay for from here.",
          "PocketGuard is the paid tracker with a debt hook: its premium tier includes a debt payoff plan feature. But its free tier has shrunk to a 7 day trial, the subscription runs 6.25 USD a month billed as 74.99 USD a year, and its bank connectivity covers the US and Canada only. From the Philippines it is a manual entry app behind a paywall, which is a hard sell against the free manual trackers below."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Manual trackers that run fine in the Philippines",
        "paragraphs": [
          "Six apps on the list work here without any US dependency, and all of them start free.",
          "Goodbudget is the envelope method in an app: you split income into named envelopes and spend from them, permanently, on the free tier. It is manual by design, which its makers treat as a feature, the idea being that the act of recording each expense is the awareness mechanism. A paid Plus tier unlocks more envelopes and accounts. Its own pricing page was offline when this was written, so this guide leaves the Plus price unquoted rather than repeating a review figure that cannot be confirmed at the source.",
          "Money Lover is the most complete free tracker on the list: wallets, budgets, and reports, supported by ads, with a Premium in-app purchase for the bigger features like multiple wallets, advanced budgets, export, and removing the ads. The price of that upgrade is set inside the app by region, which is why no number appears here.",
          "Monefy is the opposite bet: almost no features, extremely fast manual entry, free with ads, with a Pro in-app purchase. For a household that abandoned three complicated apps already, the tracker that takes five seconds per entry is the one that survives.",
          "Wallet by BudgetBakers is a polished tracker with strong multicurrency support, useful if money moves between pesos and other currencies. The free download covers the basics, and Premium sits behind an in-app purchase or a web trial. Its automatic bank sync is aimed at other markets, so here it runs manual.",
          "Money Manager from Realbyte is a manual, double entry style tracker, free on the Philippine store, and also available inside Google Play Pass if a household already pays for that. Fudget rounds out the set with a one screen, no frills ledger: Fudget Basic free forever, and a Fudget Plus subscription at 19.99 USD a year or 14.99 USD per six months for the extra features. Both prices come straight from its own pricing page.",
          "None of these connect to a BPI, BDO, GCash, or Maya account automatically. Every one of them expects you to type what you spent. That is not a defect for a Philippine user; it is simply the state of the market, and the next section explains why it matters less than it sounds."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "GCash and Maya: where money moves, and where debt starts",
        "paragraphs": [
          "No budgeting list for the Philippines is complete without GCash and Maya, and no honest list pretends they are budgeting apps. They are not. GCash is the country's super app: payments, GSave for savings, and a lending shelf of GLoan, GCredit, and GGives. Maya is a digital bank with savings paying up to 15 percent a year credited daily, and its own credit products: Maya Easy Credit of up to 30,000 pesos, and personal loans up to 250,000 pesos at 0.77 to 2.57 percent monthly add-on, as listed on its store page.",
          "The reason they belong in this guide is the second half of that paragraph. GCash and Maya are where Philippine debt increasingly starts. The balances live next to the wallet, a tap away, with approval in minutes, and the interest is easy to underestimate because the monthly add-on rates look small. The comparison guide to Tala and GCredit on this hub works a 10,000 peso example through exactly that math, and the full lender comparison converts every major product, these included, into one number you can rank.",
          "So the practical rule: use GCash or Maya as the wallet, yes, and then treat whatever you owe them as real debts with rates attached, not as wallet noise. They go into the payoff plan with the card and the salary loan. A budgeting app will happily file a GGives payment under shopping and lose the interest entirely, which is one more reason tracking and payoff need separate tools."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Why manual entry is normal here",
        "paragraphs": [
          "The dream sold by app store screenshots is the automatic one: connect the bank, every transaction files itself. In the Philippines in 2026 that dream mostly does not exist for consumers. YNAB's import focuses on US banks, PocketGuard connects US and Canadian banks only, EveryDollar's app is US only, and the local trackers are manual by design. The honest setup here is a manual tracker, reconciled against the statement, however often you can stand it.",
          "Two habits make manual entry survivable. The first is frequency: one minute at the end of the day beats an hour of reconstruction on Sunday. The second is the statement itself, which is the ground truth the app is only imitating. The credit card statement guide on this hub walks through the finance charge line and the minimum payment mechanics, and reading it once teaches you what the tracker cannot see: the interest accruing between purchases, the fees that never appear as transactions, the difference between the statement balance and the running balance.",
          "This is also where the payoff tool earns its keep as a complement rather than a duplicate. Goodbye Debt's free plan runs its engine on up to two debts with manual entry or a CSV import, and the paid tier adds bulk CSV import, so a household that does its spending tracking in Money Lover and its debt arithmetic in Goodbye Debt never needs a bank connection at all. The two tools pass each other one number a month, the balance owed, and neither pretends otherwise."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The job none of them do: the attack order",
        "paragraphs": [
          "Here is the sentence this whole article builds toward: every app on the list above tracks spending, and none of them computes which debt to attack first, in what order, with what extra payment, ending when. Not YNAB with its method, not PocketGuard with its payoff feature, not any of the manual trackers. The moment a household owes more than one balance, the questions that decide how much interest it pays are ordering questions, and tracking apps do not answer them.",
          "The ordering logic has two classic forms, and the which debt to pay off first guide on this hub works both through with real Philippine rates. Avalanche orders the debts by interest rate, most expensive first, and pays the minimum on everything else. Snowball orders by balance size, smallest first, and banks the early wins. The right choice between them depends on the debts you actually hold, because a 3 percent monthly card cap and a 7 percent salary loan rank differently than American advice assumes, and an 11 to 12 percent effective monthly app loan outranks nearly everything.",
          "Goodbye Debt was built for exactly that job, and it says so plainly: it is not a budgeting app. You enter every balance and its rate, manual or CSV, and it returns the payoff order, the amount to pay where each cycle, the interest a minimum payment plan would have cost, and the exact month the last balance clears, before asking for anything. The free plan runs the full engine on up to two debts, with avalanche built in. The paid unlock adds the other strategies, unlimited debts, the what-if simulator, and export. The first 100 founding members keep unlimited debt tracking free forever, and the seats strip on the homepage counts what is left. The sequence that works for most households is one tracker from the free rows above, plus this engine for the part the tracker will never do."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "How to choose in five minutes",
        "paragraphs": [
          "If the problem is visibility, pick the free manual tracker that matches your patience. Money Lover if you want reports and structure, Monefy if you want speed above all, Money Manager if you think in bookkeeping terms, Goodbudget if the envelope system clicks, Fudget if you want one screen and a cheap upgrade path.",
          "If the problem is method, and you accept paying in dollars for a US made system, YNAB's 34 day trial is the serious option, taken with full knowledge that it converts to 14.99 USD a month and runs manual here. EveryDollar's free web version is worth a look for the same method at zero cost, with the understanding that the app and the premium tier stop at the US border.",
          "If the problem is debt, none of the above is the answer, because the tool that answers it is the one on this hub. Track the spending with any free app you like, and run the payoff order here. A tracker plus a plan beats a tracker alone by every measure that matters, and it is the only combination on this page that ends with a date."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "What is the best budgeting app in the Philippines in 2026?",
        "a": "For tracking, Money Lover or Monefy, both free and both fully usable here, or Goodbudget for the envelope method. YNAB is the premium method app but prices in USD and runs manual locally. If the real problem is debt rather than spending, the better tool is a payoff engine, and the free plan on this site computes the attack order, the monthly amounts, and the debt-free date from your real balances."
      },
      {
        "q": "Is YNAB worth it in the Philippines?",
        "a": "It is the strongest budgeting method available, and the 34 day trial lets you test it without a card. The costs to weigh are real though: 14.99 USD a month or 109 USD a year, no peso pricing, bank import built for US institutions, so everything is manual here. Try the trial on your actual numbers first, and only subscribe if the method itself, not the automation, is what you were missing."
      },
      {
        "q": "Is GCash a budgeting app?",
        "a": "No. GCash is a wallet and payment platform, with savings through GSave and borrowing through GLoan, GCredit, and GGives. It files spending, but it does not budget it, and it definitely does not tell you which of your debts to pay first. Keep it as the wallet, and put any GCash borrowing on the payoff list like any other debt, at its real rate."
      },
      {
        "q": "Do budgeting apps work without linking a bank account?",
        "a": "Yes, and in the Philippines they mostly have to. Nearly every app on this list is manual entry here, either because bank connectivity covers other countries or because the app is manual by design. Manual entry against a statement once a day is slower by a minute and more accurate by a little, since you reconcile against the ground truth instead of trusting a feed."
      },
      {
        "q": "Do I need a budgeting app if I use Goodbye Debt?",
        "a": "They do different jobs, so the honest answer is that many households want both. Goodbye Debt tells you which debt to attack, in what order, and the month you finish; it does not track groceries or load. A free tracker handles the daily spending. The only number that needs to travel between them is the balance on each debt, updated as it falls."
      }
    ],
    "ctaLead": "Compute your payoff order, free",
    "ctaSub": "Budgeting apps track spending; none of them tells you which debt to attack first. Add your real balances and rates and see the payoff order, the interest a minimum payment plan costs, and the exact month the last debt clears. Free on up to two debts, manual entry or a CSV, no bank linking, nothing to pay before you see the plan."
  },
  {
    "slug": "pagibig-multi-purpose-loan-calculator",
    "title": "Pag-IBIG Multi-Purpose Loan Calculator: Your Monthly Payment",
    "description": "Every MPL payment at the form's real rate: 1.4583 percent a month on a diminishing balance over 12, 24, or 36 months, what the marketed 10.5 percent hides, and where the payment sits next to your card and app debts.",
    "kicker": "The real MPL payment math",
    "tldr": "A Pag-IBIG Multi-Purpose Loan amortizes at 1.4583 percent a month on a diminishing balance over 12, 24, or 36 months. On 100,000 borrowed that is 9,144, 4,968, or 3,590 a month. The marketed 10.5 percent a year is not the figure the payment formula uses. The full tables are below.",
    "sections": [
      {
        "heading": "What the MPL actually charges",
        "paragraphs": [
          "The official Multi-Purpose Loan Application Form, revision HQP-SLF-065, states the interest as 1.4583 percent per month, based on a diminishing balance method, with interest applying during the grace period, amortized over the chosen term. That single sentence is the whole calculator. Multiply 1.4583 by 12 and you get 17.5 percent, which is the \"equivalent rate of 17.5 percent based on diminishing principal balance\" that earlier revisions of the same form printed in parentheses after the headline rate.",
          "So there are two numbers attached to this loan, and they are not in conflict once you see how each one is built:",
          "The gap between 10.5 and 17.5 is the difference between quoting a rate against the original principal and charging interest every month on what you have not yet paid back. On a diminishing balance loan the second method is the real cost, because in month one you owe the full amount and the full 1.4583 percent applies to all of it.",
          "Circular 469, the guidelines revision that took effect in 2025, reshaped the rest of the product: loan terms are now one, two, or three years, the entitlement moved to 90 percent of your Total Accumulated Value, and the minimum contribution history dropped to 12 monthly membership savings. If you do not choose a term at application, the default is two years."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "The number",
            "Where it comes from",
            "What it means for your payment"
          ],
          "rows": [
            [
              "10.5 percent a year",
              "The Fund's marketing framing for the MPL",
              "The number that makes the loan look cheap in a brochure"
            ],
            [
              "1.4583 percent a month",
              "The payment clause on the application form",
              "The number your amortization is actually computed with"
            ],
            [
              "17.5 percent a year",
              "The form's own diminishing balance equivalence",
              "What you effectively pay annually on the money you still owe"
            ]
          ]
        }
      },
      {
        "heading": "The payment formula, in plain numbers",
        "paragraphs": [
          "The form requires equal monthly payments that fully cover principal and interest over the loan period. That is the standard amortized loan formula: take the monthly rate, take the number of months, and solve for the fixed payment that leaves a zero balance on the last month. No lender tricks hide inside it, but the marketed annual rate does not appear anywhere in it.",
          "Watch what the formula does with 100,000 pesos over 24 months at 1.4583 percent a month:",
          "The payment is 4,968.27 every month. Total outflow is 119,238.37, so the true cost of the loan is 19,238.37 in interest, not the 21,000 that a flat 10.5 percent of principal for two years would suggest, and not the 10,500 that reading \"10.5 percent a year\" against the principal alone would promise. The early months are almost one third interest, and the share falls every month as the balance shrinks."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Month",
            "Interest that month",
            "Principal that month",
            "Balance left after"
          ],
          "rows": [
            [
              "1",
              "1,458.30",
              "3,509.97",
              "96,490.03"
            ],
            [
              "2",
              "1,407.11",
              "3,561.15",
              "92,928.88"
            ],
            [
              "3",
              "1,355.18",
              "3,613.08",
              "89,315.80"
            ],
            [
              "12",
              "852.35",
              "4,115.91",
              "54,332.42"
            ],
            [
              "23",
              "141.80",
              "4,826.47",
              "4,896.85"
            ],
            [
              "24",
              "71.41",
              "4,896.85",
              "0"
            ]
          ]
        }
      },
      {
        "heading": "Monthly payments at a glance",
        "paragraphs": [
          "Every figure below is the standard amortization at 1.4583 percent a month, rounded to the nearest peso. The payment column is what you would owe each month; the number in parentheses is the total interest across the whole term.",
          "Read the trade-off off any row: the three year term cuts the monthly payment nearly in half against the one year term, and in exchange adds roughly half again to the total interest. On 100,000, choosing 36 months over 12 months lowers the payment from 9,144 to 3,590 and raises the interest from 9,730 to 29,247. Whether that trade is worth it depends entirely on what else is competing for the same monthly budget, which is the question the rest of this page is really about."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Amount borrowed",
            "12 month term",
            "24 month term",
            "36 month term"
          ],
          "rows": [
            [
              "20,000",
              "1,829 (1,946)",
              "994 (3,848)",
              "718 (5,849)"
            ],
            [
              "50,000",
              "4,572 (4,865)",
              "2,484 (9,619)",
              "1,795 (14,623)"
            ],
            [
              "100,000",
              "9,144 (9,730)",
              "4,968 (19,238)",
              "3,590 (29,247)"
            ],
            [
              "200,000",
              "18,288 (19,461)",
              "9,937 (38,477)",
              "7,180 (58,493)"
            ],
            [
              "300,000",
              "27,433 (29,191)",
              "14,905 (57,715)",
              "10,771 (87,740)"
            ]
          ]
        }
      },
      {
        "heading": "What the table leaves out",
        "paragraphs": [
          "Four things sit between the clean table above and the payment you will actually see, and all four come from the form itself:",
          "None of these change the rate; they change how much you borrow and how much a late month costs. The calculator answer is the payment, and the fine print answer is that the payment only holds if nothing goes late."
        ],
        "bullets": [
          "The two month grace period. The loan carries a grace period of two months before amortization starts, and the form charges interest during it. Your first payment lands about two months after release, and the interest that accrued on the untouched principal in those months is part of what the schedule has to recover, so the real lifetime cost runs slightly above the plain table.",
          "Capacity to pay. The approved amount is capped so your Net Take Home Pay never falls below the floor set by the General Appropriations Act or your company policy. A salary earner who qualifies for 300,000 on paper may be approved for far less.",
          "The 90 percent TAV ceiling, net of existing loans. Your entitlement is 90 percent of your Total Accumulated Value, minus the outstanding balance of any existing MPL, Calamity Loan, or HELPs. The table row you want may not be the row you are offered.",
          "The penalty clock. A delayed payment costs 1/20 of 1 percent of the unpaid amount per day, about 1.5 percent a month, which is steeper than the loan's own interest. Payments are applied to penalties first, then interest, then principal, and your employer is supposed to remit what it deducted by the 15th of each month."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "What the payment means next to your other debts",
        "paragraphs": [
          "Here is the same loan in context. The column that matters is not the rate, it is what each source of debt charges you per month on the same balance:",
          "The payoff order that saves the most interest is almost always the reverse of this table: attack the bottom rows first. A Tala balance costs about seven to eight times what the same MPL balance costs per month, and a GCredit or BillEase balance costs more than double. The MPL sits in the cheap third of the table, above only the two government loans that are capped or seasonal.",
          "That is the whole strategy in one screen: an MPL payment is rarely the debt to prepay, because every extra peso thrown at it saves 1.46 percent a month, while the same peso thrown at the card or the app loan saves 3 to 12 percent a month. Pay the minimums that keep the MPL clean, and send everything spare up the table. The payoff sandbox in the guide on which debt to pay first runs exactly this comparison on your own balances, and the Tagalog combos for SSS plus credit card plus kamag anak and Home Credit plus SSS plus credit card apply the same ordering to those specific stacks."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Debt source",
            "Monthly rate",
            "Interest on a 20,000 balance, one month"
          ],
          "rows": [
            [
              "Pag-IBIG Calamity Loan",
              "0.50 percent a month",
              "99"
            ],
            [
              "SSS salary loan",
              "0.67 percent a month",
              "133"
            ],
            [
              "Pag-IBIG Multi-Purpose Loan",
              "1.46 percent a month",
              "292"
            ],
            [
              "Credit card at the BSP cap",
              "3 percent a month",
              "600"
            ],
            [
              "BillEase standard",
              "3.49 percent a month",
              "698"
            ],
            [
              "GCredit",
              "4.15 percent a month",
              "830"
            ],
            [
              "Tala",
              "11 to 12 percent a month effective",
              "2,200 to 2,400"
            ]
          ]
        }
      },
      {
        "heading": "When the MPL is still the right move",
        "paragraphs": [
          "The exception to \"never prepay the cheap loan\" is when the MPL replaces a debt instead of joining it. The three condition test from the personal loan versus credit card guide applies unchanged:",
          "One more door worth checking first: if a calamity window is open where you live and you qualify, the Calamity Loan charges 5.95 percent a year, less than half the MPL's effective cost, with up to 90 percent of TAV available under Circular 470. The MPL is the everyday option precisely because it does not need a disaster; when the cheaper sibling is open, use it."
        ],
        "bullets": [
          "The rate is clearly below what you are replacing. At 1.4583 percent a month against a card at the 3 percent cap, GCredit at 4.15, BillEase at 3.49, or Tala in double digits, the gap is wide. Against a bank personal loan at 14 to 18 percent a year it narrows or flips, and the full comparison in the Pag-IBIG plus BillEase plus bank loan guide does that math line by line.",
          "You actually qualify at the size you need. The 90 percent TAV ceiling, net of existing Pag-IBIG loans, and the take home pay floor decide this, not your desired amount.",
          "The replaced balance stays closed. A card that gets consolidated and then refills leaves you paying both. The MPL does not fix a spending pattern; it only moves a balance to a cheaper rate."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "How to apply and who qualifies",
        "paragraphs": [
          "The application form's requirements list is short: at least 12 monthly membership savings, active membership at application, no existing MPL, Calamity Loan, or HELPs in default, and sufficient proof of income. Members who withdrew their savings can requalify by re-accumulating the equivalent of 12 months of contributions. File at a branch or through the official channels with one accomplished copy of the form plus the required documents, choose your term at application, and pick a release mode: your Pag-IBIG Loyalty Card Plus, credit to a bank account through LANDBANK's payroll validation system, or a check. Processing starts only when the submission is complete, and renewal of an existing loan waits until the current one is current."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "See your own payment inside a full plan",
        "paragraphs": [
          "The tables above use round numbers because that is what a calculator page can do. Your situation has specific balances, specific rates, and a specific monthly budget, and the order that saves the most interest depends on all three at once. The free plan in the Goodbye Debt app takes your actual debts, including an MPL alongside anything else you carry, and reports the payoff order, the projected debt free date, and the interest each ordering costs, before anything is paid or signed up for."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "Is the Pag-IBIG MPL really only 10.5 percent a year?",
        "a": "No, not in the sense that matters. The 10.5 percent figure is the Fund's marketing framing; the application form computes every payment at 1.4583 percent a month on a diminishing balance, which is 17.5 percent a year on the money you still owe. On 100,000 over 24 months you pay 119,238 in total, which is 19,238 in interest. It is still cheap relative to cards and app loans, it is just not a 10.5 percent loan in the way a bank quote would use the term."
      },
      {
        "q": "How much can I borrow with the MPL?",
        "a": "The lowest of three limits: your desired amount, 90 percent of your Total Accumulated Value minus the outstanding balance of any existing MPL, Calamity Loan, or HELPs, and the capacity to pay cap that keeps your Net Take Home Pay above the required floor. A member with a large savings history and no other Pag-IBIG loans can reach the top rows of the payment table; a member with an existing calamity loan balances against its remaining balance first."
      },
      {
        "q": "MPL or SSS salary loan, which is cheaper?",
        "a": "The SSS salary loan wins on price and loses on size. It charges 8 percent a year on a diminishing balance, about 133 pesos a month in interest on a 20,000 balance against the MPL's 292, but it is capped at one month's salary amount to a maximum of 20,000, or two months to a maximum of 40,000. If your debt problem fits inside 40,000, the SSS loan is the cheaper tool. If you need more, the MPL is the bigger government-priced option, and nothing stops you using both for different slices."
      },
      {
        "q": "Does the two month grace period make the loan cheaper?",
        "a": "No. The form charges interest during the grace period, so those two months add cost rather than remove it. What the grace period buys is time: your first payment lands about two months after release, which can be the difference between affording the loan and missing month one. Treat it as a cash flow tool, not a discount, and remember the penalty clock starts if a payment after the grace period slips."
      },
      {
        "q": "Should I use an MPL to pay off my credit card or BillEase?",
        "a": "Usually yes on rates, with the three conditions attached. Paying 1.4583 percent a month instead of 3 percent or more roughly halves the monthly bleed, and the worked example in the personal loan versus credit card guide shows how big that gap becomes over a full payoff. The traps are qualification and discipline: the MPL amount is capped by your savings and take home pay, and the replaced card has to stay at zero or the loan just added a second payment."
      }
    ],
    "ctaLead": "See your MPL inside your payoff plan, free",
    "ctaSub": "A payment table uses round numbers. Your plan uses your real MPL balance next to your card, Tala, GCredit, and BillEase debts, and reports the order that saves the most interest, the debt free date, and the cost of each ordering. Free on up to two debts, manual entry or a CSV, no bank linking."
  },
  {
    "slug": "sss-salary-loan-calculator",
    "title": "SSS Salary Loan Calculator: Your Monthly Payment",
    "description": "Every SSS salary loan payment at the real 8 percent diminishing balance rate over 24 months, what the advance deductions take from your proceeds, and where the payment sits next to your card and app debts.",
    "kicker": "The real SSS payment math",
    "tldr": "An SSS salary loan is paid in 24 equal monthly amortizations at 8 percent a year on a diminishing balance. On 20,000 borrowed that is 904.55 a month and 1,709.10 in total interest, and the 200 service fee plus about 202 of advance interest come off your proceeds before you see them. The full tables are below.",
    "sections": [
      {
        "heading": "What the salary loan actually charges",
        "paragraphs": [
          "The current rules live in Circular 2025-004, the Guidelines of the SSS Salary Loan Program, published on the SSS Salary Loan page. The interest clause reads: eight percent per annum based on diminishing principal balance, for an initial loan or any renewal where you did not avail of penalty condonation in the past five years. If you renewed after availing of condonation within the past five years, the renewal prices at ten percent. That single rate, divided by 12, is the whole calculator.",
          "Three more numbers sit next to it, and each one changes what actually reaches you:",
          "SSS itself adds a warning worth keeping: the Annual Effective Interest Rate may vary slightly per borrower, depending on loan amount, release date, amortization start date, and charges, and your specific EIR appears in the Disclosure Statement during application. So the 8 percent is the pricing basis, not the final cost. The sections below quantify the gap."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "The number",
            "Where it comes from",
            "What it means for you"
          ],
          "rows": [
            [
              "8 percent a year",
              "The rate clause under Circular 2025-004",
              "The basis of every payment on this page"
            ],
            [
              "24 equal monthly amortizations",
              "The repayment term",
              "The only term; there is no 12 or 36 month option"
            ],
            [
              "1 percent service fee",
              "Charged and deducted from proceeds",
              "On 20,000, 200 never reaches your account"
            ],
            [
              "Pro-rated interest in advance",
              "From loan granting date to the end of the month before the first amortization month",
              "The circular's own sample deducts 201.64 on a 20,000 loan"
            ]
          ]
        }
      },
      {
        "heading": "The payment formula, in plain numbers",
        "paragraphs": [
          "Twenty four equal payments that fully retire principal and interest at 8 percent a year is the standard amortized loan. Divide 8 by 12 and you get 0.6667 percent a month; solve for the fixed payment that leaves a zero balance on month 24. Watch what it does with 20,000 pesos:",
          "The payment is 904.55 every month. Total outflow is 21,709.10, so the true interest cost of the loan is 1,709.10. The first month is 15 percent interest, and the interest share falls every month as the balance shrinks. By the final month you are paying 5.99 of interest on a balance under 900. No hidden charges live inside the schedule; everything else the loan costs you lives in the deductions before release, which the next tables leave out on purpose and a later section prices in."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Month",
            "Interest that month",
            "Principal that month",
            "Balance left after"
          ],
          "rows": [
            [
              "1",
              "133.33",
              "771.21",
              "19,228.79"
            ],
            [
              "2",
              "128.19",
              "776.35",
              "18,452.43"
            ],
            [
              "3",
              "123.02",
              "781.53",
              "17,670.90"
            ],
            [
              "12",
              "74.85",
              "829.69",
              "10,398.46"
            ],
            [
              "23",
              "11.94",
              "892.60",
              "898.56"
            ],
            [
              "24",
              "5.99",
              "898.56",
              "0"
            ]
          ]
        }
      },
      {
        "heading": "Monthly payments at a glance",
        "paragraphs": [
          "Every figure below is the standard amortization at 8 percent a year over 24 months, rounded to the nearest peso. The payment column is the monthly amortization; the number in parentheses is total interest across the term.",
          "Read the top and bottom rows together: doubling the loan from 20,000 to 40,000 doubles the payment exactly, because the term never changes. The rows above 20,000 are two-month loans, and they carry a contribution price: a 40,000 loan needs an average Monthly Salary Credit near the 20,000 maximum, which most members never reach. The realistic middle of this table for most borrowers is 10,000 to 20,000."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Amount borrowed",
            "Monthly payment (24 months)",
            "Total interest"
          ],
          "rows": [
            [
              "5,000",
              "226 (427)",
              "427"
            ],
            [
              "10,000",
              "452 (855)",
              "855"
            ],
            [
              "15,000",
              "678 (1,282)",
              "1,282"
            ],
            [
              "20,000",
              "905 (1,709)",
              "1,709"
            ],
            [
              "25,000",
              "1,131 (2,136)",
              "2,136"
            ],
            [
              "30,000",
              "1,357 (2,564)",
              "2,564"
            ],
            [
              "40,000",
              "1,809 (3,418)",
              "3,418"
            ]
          ]
        }
      },
      {
        "heading": "The ceiling is not your salary",
        "paragraphs": [
          "This is the part that surprises people at the counter. The loan is not one or two months of your salary; it is one or two months of your average Monthly Salary Credit:",
          "On top of the ceiling, the contribution gates decide who can file at all: 36 posted monthly contributions, six of them within the last 12 months before the month of filing, for a one-month loan; 72 posted monthly contributions, six within the last 12 months, for a two-month loan. Self-employed, voluntary, non-working spouse, and land-based OFW members additionally need six posted contributions under their current coverage type. Employed members need an employer current on contributions and loan remittances, and every applicant needs no past due salary loan or similar SSS member loan, no fraud disqualification, age under 65, and an active disbursement account enrolled in DAEM.",
          "So the calculator answer for most members is smaller than the table suggests. The average of your last 12 MSCs, not your payslip, sets the row you qualify for."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Rule",
            "What it says",
            "Ceiling"
          ],
          "rows": [
            [
              "One-month loan",
              "The average of your 12 latest posted MSCs under the Regular SS Program, rounded to the next higher MSC, or the amount applied for, whichever is lower",
              "20,000"
            ],
            [
              "Two-month loan",
              "Twice that average MSC, rounded to the next higher MSC, or the amount applied for, whichever is lower",
              "40,000"
            ],
            [
              "Why the cap exists",
              "MSC under the Regular SS Program tops out at 20,000; contributions above 20,000 up to 35,000 go to the MySSS Pension Booster, which the salary loan does not count",
              "A member earning 60,000 gross still tops out at 40,000"
            ]
          ]
        }
      },
      {
        "heading": "What the table leaves out",
        "paragraphs": [
          "Five things sit between the clean table above and the money you actually hold and owe. All five come from the circular itself:",
          "None of these change the 8 percent; they change what you receive, what a late month costs, and what a condoned past costs you on the next renewal. The calculator answer is the payment; the fine print answer is that the payment only holds if every month lands on time."
        ],
        "bullets": [
          "The start gap. Amortization starts on the second month following the month of approval, and each month's payment deadline is the last day of the following month. The circular's sample: a loan dated 15 April 2025 has its first amortization month in June 2025, due 31 July 2025. Interest accrues on the untouched principal during that gap, and the slice from the granting date to the end of the month before the first amortization month is deducted in advance.",
          "Net proceeds. On the circular's own sample computation, 20,000 at 8 percent for 46 days deducts 201.64 of advance interest, and the 1 percent service fee takes another 200. Cash received: 19,598.36. Total repaid over the term: 21,709.38. The real cost is 2,111.02, about 10.8 percent of the money that actually landed in your account. SSS prints your exact EIR in the Disclosure Statement at application.",
          "The 10 percent renewal. Avail of a penalty condonation and any renewal within the next five years prices at 10 percent a year, not 8. On 20,000 over 24 months that is roughly 426 more interest than the clean table. Good standing is worth real money on this loan.",
          "The penalty ladder. An amortization remitted after its due date bears a 1 percent per month penalty computed and charged for every day of delay. A loan still unpaid after its term carries 10 percent annual interest plus the 1 percent monthly penalty until fully paid. The loan defaults when total unpaid principal, interest, and penalties exceed six monthly amortizations, and the full balance becomes due and demandable. SSS is authorized to deduct an unpaid balance from whatever benefit comes due, including final claims.",
          "The payment order. Any payment, including overpayments, applies to penalty first, then interest, then principal. Late months dig a hole that the next payment does not refill."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "What 20,000 costs next to your other options",
        "paragraphs": [
          "Here is the same loan in context. One row per source of borrowed money, each paying off 20,000 in 24 equal payments at its verified monthly rate:",
          "The card and GCredit rows are a hypothetical by construction, since both are revolving lines rather than 24 month products; the table asks what the same balance would cost if it were paid off in equal payments at their published rates, which is the comparison a payoff plan actually faces. Tala, at 11 to 12 percent a month effective, is not a 24 month product at any price and lands past the bottom row by any method. The SSS row is the floor of the entire Philippine borrowing table: nothing else on it charges a third of what the card cap allows.",
          "That fixes the payoff order. An SSS salary loan is never the debt to prepay while a card, GCredit, or app loan balance breathes, because every spare peso thrown at the SSS loan saves 0.67 percent a month while the same peso on the card saves 3 percent or more. Pay the amortization on time to protect the 8 percent pricing and the renewal window, and send everything spare up the table. The payoff sandbox in the guide on which debt to pay first runs exactly this comparison on your own balances, the full lender comparison ranks the private lenders in the same unit, and the Tagalog combo for SSS plus credit card plus kamag anak applies the ordering to that specific stack.",
          "The one move worth pricing: renewing the SSS loan at 8 percent to retire an expensive balance. The three condition test from the personal loan versus credit card guide applies unchanged. The rate gap is the widest in the market, the amount is capped at what your MSC supports, and the replaced balance has to stay closed or the renewal just added a second payment."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Borrow 20,000 from",
            "Monthly rate used",
            "Monthly payment",
            "Total interest over 24 months"
          ],
          "rows": [
            [
              "SSS salary loan",
              "0.67 percent a month",
              "905",
              "1,709"
            ],
            [
              "Pag-IBIG Multi-Purpose Loan",
              "1.4583 percent a month",
              "994",
              "3,848"
            ],
            [
              "Credit card at the BSP cap",
              "3 percent a month",
              "1,181",
              "8,343"
            ],
            [
              "BillEase standard installment",
              "3.49 percent a month",
              "1,244",
              "9,860"
            ],
            [
              "GCredit carried as a payoff",
              "4.15 percent a month",
              "1,332",
              "11,967"
            ]
          ]
        }
      },
      {
        "heading": "Renewal, early settlement, and restructuring",
        "paragraphs": [
          "The renewal rules are specific, and they reward punctuality:",
          "One more rule belongs in every renewal plan: these renewal policies apply to loans granted before Circular 2025-004 too, and a past due salary loan blocks everything until it is settled, restructured, or condoned. The condonation path has its own price, the five year 10 percent renewal window from the section above."
        ],
        "bullets": [
          "Renewal after six months. You may renew at least six months after the existing loan's approval, provided it is not past due and your last three monthly amortizations were paid within their due dates. The old balance comes off the new proceeds.",
          "Renewing a paid loan. A fully paid loan renews immediately if the last three amortizations were on time. If any of the last three were late, renewal waits three months after full payment.",
          "The minimum renewal. New proceeds, after charges and the old balance, must be at least 2,000 (100 for kasambahay), or there is no loan.",
          "No cancellation. The loan cannot be cancelled. Terminating early means paying the outstanding penalty, if any, plus interest and principal in full as of the settlement date."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "How to apply and who qualifies",
        "paragraphs": [
          "Application is online only, through your My.SSS account on the SSS website or the MySSS mobile application. The sequence: update your contact information, enroll an active disbursement account in the Disbursement Account Enrollment Module (a UMID ATM card or a PESONet bank account in your name), file the salary loan application, and read the Disclosure Statement before confirming. Employed members then wait for the employer to certify the application electronically in the employer's My.SSS account, attesting that you are presently employed, that your net take home pay covers the amortization, and authorizing payroll deduction and remittance. Self-employed, voluntary, non-working spouse, and land-based OFW members pay by Payment Reference Number at SSS branches or accredited collecting agents. Proceeds land in the enrolled account, net of the service fee, the advance interest, and any outstanding short-term member loan balance."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "See your own payment inside a full plan",
        "paragraphs": [
          "The tables above use round numbers because that is what a calculator page can do. Your situation has a specific MSC average, specific balances, and a specific monthly budget, and the order that saves the most interest depends on all three at once. The free plan in the Goodbye Debt app takes your actual debts, including an SSS salary loan alongside a credit card, a Tala installment, or anything else you carry, and reports the payoff order, the projected debt free date, and the interest each ordering costs, before anything is paid or signed up for."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "Is the SSS salary loan really only 8 percent a year?",
        "a": "Yes, on the basis that matters: 8 percent a year computed on the diminishing principal balance, the clause Circular 2025-004 sets for initial loans and clean renewals. The effective cost is higher than 8 because of the deductions and the start gap. On the circular's own sample, a 20,000 loan releases 19,598.36 after the service fee and advance interest, and repaying it costs 21,709.38, a real cost of about 10.8 percent of the cash received. Your exact Annual Effective Interest Rate is printed in the Disclosure Statement during application, and it varies slightly with your release and amortization dates."
      },
      {
        "q": "How much can I actually borrow from SSS?",
        "a": "The lower of the amount you apply for and your entitlement: the average of your 12 latest posted Regular SS Monthly Salary Credits rounded to the next higher MSC, once for a one-month loan and twice for a two-month loan, capped at 20,000 and 40,000. Then deductions come off: the 1 percent service fee, pro-rated advance interest, and any outstanding short-term member loan balance. A member with a 20,000 MSC average qualifies for up to 20,000 or 40,000 before deductions; a member with a 10,000 average qualifies for 10,000 or 20,000."
      },
      {
        "q": "SSS salary loan or Pag-IBIG MPL, which is cheaper?",
        "a": "The SSS loan wins on price and loses on size. On 20,000 over 24 months the SSS payment is 905 against the MPL's 994, with 1,709 in total interest against 3,848. But the SSS ceiling is 40,000 while the MPL reaches six figures for members with enough Total Accumulated Value, and the MPL offers one, two, or three year terms against the SSS's fixed 24 months. If your need fits inside 40,000, the SSS loan is the cheaper tool, and the Pag-IBIG Multi-Purpose Loan calculator guide does the same math for the bigger loan."
      },
      {
        "q": "When is my first payment due?",
        "a": "The amortization starts on the second month following the month of approval, and the deadline for each month's amortization is the last day of the following month. The circular's sample: a loan dated 15 April 2025 starts amortizing in June 2025, with that month's payment due 31 July 2025. In practice the first payment lands about two months after release, which is the cash flow breathing room the pro-rated advance interest is charging you for."
      },
      {
        "q": "What happens if I miss payments?",
        "a": "Four escalations, in order. A late amortization bears a 1 percent per month penalty computed for every day of delay, and payments apply to penalty before interest and principal. After the loan term, unpaid balances carry 10 percent annual interest plus the 1 percent monthly penalty until fully paid. Once unpaid principal, interest, and penalties exceed six monthly amortizations the loan is in default and the full balance becomes due and demandable. And SSS can deduct the outstanding balance, including interest and penalties, from any benefit due to you or your beneficiaries, including final claims. Renewal stays blocked the whole time."
      },
      {
        "q": "Can I pay my SSS loan off early, or renew it early?",
        "a": "Early full settlement is allowed any time: the loan cannot be cancelled, but the outstanding penalty, interest, and principal can be paid in full as of the settlement date. Early renewal is narrower: six months after approval at the soonest, the existing loan not past due, and the last three amortizations paid within their due dates. A fully paid loan renews immediately on the same punctuality condition. If any of the last three payments were late, renewal waits three months after full payment."
      }
    ],
    "ctaLead": "See your SSS loan inside your payoff plan, free",
    "ctaSub": "A payment table uses round numbers. Your plan uses your real SSS balance next to your card, Tala, GCredit, and BillEase debts, and reports the order that saves the most interest, the debt free date, and the cost of each ordering. Free on up to two debts, manual entry or a CSV, no bank linking."
  },
  {
    "slug": "pagibig-calamity-loan-calculator",
    "title": "Pag-IBIG Calamity Loan Calculator: Your Monthly Payment",
    "description": "Every Pag-IBIG calamity loan payment at the real 5.95 percent a year diminishing balance rate over 12, 24, or 36 months, the 90 percent ceiling, and where the payment sits next to your card and app debts.",
    "kicker": "The real calamity loan payment math",
    "tldr": "A Pag-IBIG Calamity Loan amortizes at 5.95 percent a year on a diminishing balance over 12, 24, or 36 months. On 90,000, the ceiling on a 100,000 peso TAV, that is 2,736 a month over three years. Tables for every amount are below.",
    "sections": [
      {
        "heading": "What the Pag-IBIG calamity loan actually charges",
        "paragraphs": [
          "The official Calamity Loan Application Form, revision HQP-SLF-066, states the interest as 5.95 percent per annum, with interest during the grace period, amortized equally over the term of the loan. That is a diminishing balance rate of about half a percent a month, and it is the lowest rate in the Fund's short term lineup by a wide margin: the Multi-Purpose Loan computes at 1.4583 percent a month, nearly three times as much, as the MPL calculator guide already ran line by line.",
          "Two parameters changed recently, and most older pages on this loan still print the stale ones. The ceiling moved from 80 percent of your Total Accumulated Value to 90 percent, and the contribution requirement dropped from 24 monthly savings to 12. The 2024 windows, including the Typhoon Carina window that drove most of that year's search interest, ran at the old 80 percent ceiling and the old 24 savings rule. The Fund's current calamity loan page reads 90 percent of your savings, 12 monthly savings, and a choice of 12, 24, or 36 monthly installments, with a three month grace period before the first payment.",
          "On the term, choose it deliberately at application. Earlier form revisions carried a two year and a three year checkbox and defaulted a blank choice to three years, the longest and most interest heavy schedule on the menu. The current lineup offers one, two, or three years. Either way the lesson is the same: if you do not pick, the paperwork picks for you, and it does not pick the cheapest option."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The payment formula, in plain numbers",
        "paragraphs": [
          "The form requires equal monthly payments that fully cover principal and interest over the loan period. That is the standard amortized loan formula: take the monthly rate of 0.4958 percent, take the number of months, and solve for the fixed payment that leaves a zero balance on the last month. Nothing hides inside it, but the number you will see quoted in press releases, 5.95 percent a year, is not the number the formula runs on.",
          "Watch what it does with the loan most members actually get. A member with a Total Accumulated Value of 100,000 pesos has a ceiling of 90,000, and the 36 month term is the common choice after a disaster when income is disrupted:",
          "The payment is 2,735.94 every month. Total outflow is 98,493.69, so the true cost of the loan is 8,493.69 in interest. Put the same 90,000 on the MPL at 1.4583 percent a month over the same 36 months and the payment jumps to 3,231.17 with 26,322.05 of total interest. The calamity loan is not just a little cheaper, it is more than four times cheaper in total interest over the three year term, which is why it is worth applying for inside the window instead of defaulting to the MPL afterward."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Month",
            "Interest that month",
            "Principal that month",
            "Balance left after"
          ],
          "rows": [
            [
              "1",
              "446.25",
              "2,289.69",
              "87,710.31"
            ],
            [
              "3",
              "423.49",
              "2,312.45",
              "83,096.83"
            ],
            [
              "12",
              "318.22",
              "2,417.71",
              "61,761.95"
            ],
            [
              "24",
              "170.38",
              "2,565.55",
              "31,797.14"
            ],
            [
              "36",
              "13.50",
              "2,722.44",
              "0"
            ]
          ]
        }
      },
      {
        "heading": "Monthly payments at a glance",
        "paragraphs": [
          "Every figure below is the standard amortization at 0.4958 percent a month, rounded to the nearest peso. The payment is what you owe each month; the number in parentheses is the total interest across the whole term.",
          "Your ceiling comes from your own savings, not from this table. The entitlement is 90 percent of your Total Accumulated Value, which is your monthly savings plus your employer's share plus the dividends credited to them:",
          "Read the trade off off any row of the payment table. On 90,000, stretching from 12 months to 36 months cuts the payment from 7,744 to 2,736 and raises the total interest from 2,927 to 8,494. After a typhoon that trade is often the right one, because the alternative to a manageable payment is not a cheaper loan, it is a missed payment. But make it a decision: the three year term on a small loan adds only a few thousand pesos, while the one year term on a large one can eat most of a month's income."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Your Total Accumulated Value",
            "Maximum calamity loan"
          ],
          "rows": [
            [
              "25,000",
              "22,500"
            ],
            [
              "50,000",
              "45,000"
            ],
            [
              "100,000",
              "90,000"
            ],
            [
              "250,000",
              "225,000"
            ],
            [
              "500,000",
              "450,000"
            ]
          ]
        }
      },
      {
        "heading": "What the table leaves out",
        "paragraphs": [
          "Five things sit between the clean table and the payment you will actually see, and all of them come from the form or the program rules:",
          "None of these change the rate. They change how much you borrow, when the money lands, and what a late month costs."
        ],
        "bullets": [
          "The three month grace period is not free. The form charges interest during the grace months, and your first payment lands on the fourth month. On the 90,000 example, three untouched months add about 1,339 pesos of interest before you have paid anything. If the Fund folds that accrued interest into the balance before amortizing, the payment becomes about 2,777 instead of 2,736 and the total interest about 9,966. Treat the plain table as the floor, not the exact invoice.",
          "Capacity to pay. The approved amount is capped so your Net Take Home Pay never falls below the floor the General Appropriations Act or your company policy sets. The application agreement on the form itself authorizes Pag-IBIG to compute a lower loanable amount when the amortization would cut too deep. A member whose savings support 90,000 may be approved for far less.",
          "Existing loans come off the top. The entitlement is 90 percent of TAV minus the outstanding balance of any existing Multi-Purpose Loan, Calamity Loan, or HELPs, and in no case can the combined short term loan total go above the ceiling. If you owe 30,000 on an MPL, a 90,000 ceiling pays out 60,000.",
          "The penalty clock. A delayed payment costs 1/20 of 1 percent of the unpaid amount per day, about 1.5 percent a month, which is steeper than the loan's own interest. Payments are applied to penalties first, then interest, then principal, and your employer is supposed to remit what it deducted by the 15th of each month.",
          "The window closes. You must apply within 90 days of the calamity declaration covering your area, and eligibility follows the declared LGU list, not the damage you personally suffered. Miss the window and the same money still exists, but only as the MPL at nearly triple the effective rate."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Who qualifies and the requirements",
        "paragraphs": [
          "The eligibility list is short, and every item is verifiable before you apply:",
          "That last item decides more applications than any other. Proof of income is what the capacity to pay cap runs on, so a member with the savings history but no documentable income may see the approved amount cut to fit the take home pay floor."
        ],
        "bullets": [
          "At least 12 monthly membership savings under the current rules, or total savings equivalent to 12 monthly savings at your rate. Members who withdrew their savings at maturity or through optional withdrawal can qualify again after re-accumulating the equivalent from the withdrawal date.",
          "At least one monthly saving within the last six months before the application, so lapsed members need to pay in at least one month and wait for it to post.",
          "Residence in an area declared under a state of calamity. Members whose workplace, not residence, sits in the declared area can apply subject to Management approval.",
          "No existing Pag-IBIG Housing Loan, MPL, or Calamity Loan in default as of the application date. Existing loans in good standing do not block you, they only reduce the payout.",
          "Sufficient proof of income."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "How to apply online and track the application",
        "paragraphs": [
          "The Fund lists the calamity loan as a live service in the Virtual Pag-IBIG: you can register, apply, and later view the loan status online. The Virtual Pag-IBIG portal is open around the clock, which matters during a calamity window when branch queues are longest. The branch path still works: secure the Calamity Loan Application Form, the CLAF, from any branch or the Fund's website, accomplish one copy, and submit it with the required documents. Processing starts only when the submission is complete, and the Fund does not publish a fixed number of processing days, so the honest answer to how long it takes is: complete documents first, then track the status in Virtual Pag-IBIG.",
          "Loan proceeds arrive through your Pag-IBIG Loyalty Card Plus, direct credit to a bank account through LANDBANK's payroll validation system, or a check. On the check path there is a trap worth knowing: a check unclaimed for 30 calendar days from the disbursement date is cancelled and the loan is reversed, so update your address and watch for the release notice."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Calamity loan, MPL, or the SSS salary loan",
        "paragraphs": [
          "Here is the same decision in one table. The column that matters for your payoff order is the monthly cost of each balance:",
          "The payoff order that saves the most interest is almost always the reverse of this table: attack the bottom rows first and never prepay the top one. A calamity loan payment is the cheapest peso month you will ever carry from this lineup, which means every extra peso thrown at it saves about half a percent, while the same peso thrown at the card or the app loan saves 3 to 12 percent. Pay the calamity loan minimums, keep them clean, and send everything spare up the table. The guide on which debt to pay first runs this ordering on your actual balances, and the full lender comparison extends it to more creditors.",
          "The one situation where the calamity loan itself is the aggressive move is when it replaces a debt instead of joining it. The three condition test from the personal loan versus credit card guide applies unchanged: the rate is clearly below what you are replacing, you actually qualify at the size you need, and the replaced balance stays closed. Using a 5.95 percent a year loan to retire a Tala balance at over 130 percent a year effective is a 20 to 1 improvement on every peso, if and only if the app loan gets closed and stays closed."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Loan",
            "Rate",
            "Interest on a 20,000 balance, one month",
            "Ceiling",
            "Terms",
            "When you can get it"
          ],
          "rows": [
            [
              "Pag-IBIG Calamity Loan",
              "5.95 percent a year",
              "99",
              "90 percent of TAV",
              "12, 24, or 36 months",
              "Only inside a declared calamity window"
            ],
            [
              "SSS salary loan",
              "8 percent a year",
              "133",
              "20,000 to 40,000",
              "24 months",
              "Any time"
            ],
            [
              "Pag-IBIG Multi-Purpose Loan",
              "1.4583 percent a month",
              "292",
              "90 percent of TAV",
              "12, 24, or 36 months",
              "Any time"
            ],
            [
              "Credit card at the BSP cap",
              "3 percent a month",
              "600",
              "Credit limit",
              "Revolving",
              "Any time"
            ],
            [
              "BillEase standard",
              "3.49 percent a month",
              "698",
              "Credit limit",
              "Installments",
              "Any time"
            ],
            [
              "Tala",
              "11 to 12 percent a month effective",
              "2,200 to 2,400",
              "Per appraisal",
              "Short installments",
              "Any time"
            ]
          ]
        }
      },
      {
        "heading": "When the window is open, is it the right move?",
        "paragraphs": [
          "Typhoon Carina in July 2024 is the worked example, because it is the window most people searched for. The declaration opened the program for members in the declared LGUs, applications ran for 90 days, and the ceiling was the old 80 percent of TAV. The mechanics repeated for every declaration since, including the 2025 typhoon season windows, where the published ceiling read 90 percent. What did not change is the sequencing: declaration first, LGU list second, 90 day clock third.",
          "One more rule matters if a second calamity hits while the first loan is still open. The program allows renewal when another calamity is declared in the same area: the outstanding balance of the existing loan, plus accrued interest and penalties, is deducted from the new loan's proceeds. That is not free money stacking on free money, it is a refinance of whatever you have not paid yet, and the payment table that applies is the one for the new net amount."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "See your own payment inside a full plan",
        "paragraphs": [
          "The tables above use round numbers because that is what a calculator page can do. Your situation has specific balances, a specific window deadline, and a specific monthly budget, and the order that saves the most interest depends on all of them at once. The free plan in the Goodbye Debt app takes your actual debts, including a calamity loan alongside anything else you carry, and reports the payoff order, the projected debt free date, and the interest each ordering costs, before anything is paid or signed up for."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "How much can I borrow with the Pag-IBIG calamity loan?",
        "a": "The lowest of three numbers: the amount you ask for, 90 percent of your Total Accumulated Value minus the outstanding balance of any existing short term Pag-IBIG loans, and the capacity to pay cap that keeps your net take home pay above the required floor. A member with 100,000 in TAV and no other Pag-IBIG loans can reach 90,000 on paper, and the take home pay rule decides whether the approval matches."
      },
      {
        "q": "Is the Pag-IBIG calamity loan still available?",
        "a": "The program is standing, but it is not always open. A window exists only while your area sits under a state of calamity declaration, and you have 90 days from that declaration to file. Check the Fund's announcements page for the eligible LGU list of the current window; if your city or municipality is not named, the calamity loan is not available to you right now, regardless of the damage, and the Multi-Purpose Loan is the fallback."
      },
      {
        "q": "Can I apply for the Pag-IBIG calamity loan online?",
        "a": "Yes. The Virtual Pag-IBIG lists calamity loan application and loan status viewing among its online services, gated on your residence being in a declared area. The branch path remains: one accomplished copy of the CLAF plus the required documents, with processing starting only on complete submission."
      },
      {
        "q": "Calamity loan or MPL, which is cheaper?",
        "a": "The calamity loan, and it is not close. Same 90 percent ceiling, but 5.95 percent a year against the MPL's effective 17.5 percent a year, and a three month grace period against the MPL's two. On the same 90,000 over 36 months the calamity loan costs 8,494 in interest against the MPL's 26,322. The MPL's only real advantages are that it needs no declaration and no window. Inside an open window, the calamity loan wins every column."
      },
      {
        "q": "Does the three month grace period make the loan cheaper?",
        "a": "No. The form charges interest during the grace period, so the three unpaid months add cost, roughly 1,339 pesos on the 90,000 example. What the grace period buys is time, and after a disaster time is often worth more than the interest it costs. Treat it as a cash flow tool, not a discount."
      },
      {
        "q": "What happens if I miss a calamity loan payment?",
        "a": "The penalty is 1/20 of 1 percent of the unpaid amount per day, about 1.5 percent a month, which is nearly four times the loan's own monthly interest. Payments apply to penalties first. Three consecutive missed amortizations put you in default, at which point the outstanding balance becomes due and can be deducted from your Total Accumulated Value. If your employer deducted but failed to remit, the penalties shift to the employer, so keep your own records of the deductions."
      }
    ],
    "ctaLead": "See your calamity loan inside your payoff plan, free",
    "ctaSub": "A payment table uses round numbers. Your plan uses your real calamity loan balance next to your card, Tala, GCredit, and BillEase debts, and reports the order that saves the most interest, the debt free date, and the cost of each ordering. Free on up to two debts, manual entry or a CSV, no bank linking."
  },
  {
    "slug": "metrobank-personal-loan-calculator",
    "title": "Metrobank Personal Loan Calculator: Monthly Payment and Real Cost",
    "description": "Every Metrobank personal loan payment at the published add on rates, the real diminishing balance cost the add on method hides, and where the payment sits next to your card and app debts.",
    "kicker": "The real Metrobank payment math",
    "tldr": "A Metrobank personal loan prices its interest with a monthly add on rate: 1.75 percent for 12 and 18 month terms, 1.50 percent for 24 and 36 months, and as low as 1.25 percent at the bank's best offer. On 100,000 over 36 months that is 4,278 a month. The tables below compute every tenor.",
    "sections": [
      {
        "heading": "What the Metrobank personal loan actually charges",
        "paragraphs": [
          "Metrobank states its personal loan terms on its own loan page, and the numbers that govern your payment are these. The loan ranges from 20,000 to 2,000,000 pesos, subject to credit evaluation. The repayment period runs from a minimum of 12 months to a maximum of 36. The published rate table pairs each tenor with a monthly add on rate and an Annual Contractual Rate:",
          "Above the table, the same page markets rates as low as 1.25 percent monthly add on, and the bank's own worked example uses exactly that: a 300,000 peso loan at 1.25 percent add on over 36 months. The table and the example describe different offers, and the bank states plainly that rates and applicable fees depend on your loan amount and tenor, with the final number set by credit evaluation. Treat 1.25 percent as the floor that a strong application can reach, and the table rates as the standard published schedule.",
          "One detail in the published table deserves a flag before you rely on it. For the 12, 18, and 24 month rows, the Annual Contractual Rate reproduces exactly from the add on rate, as the math section below shows. For the 36 month row, the published ACR of 25.976 percent is the ACR of the 1.25 percent example, while the 1.50 percent add on rate in that same row computes to about 30.59 percent. The bank publishes both numbers; they just sit in the same row of one table. Before signing a 36 month contract, ask which add on rate your approved offer carries and what ACR it produces, because the two published figures differ by almost five points a year."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Tenor",
            "Monthly add on rate",
            "Annual Contractual Rate as published"
          ],
          "rows": [
            [
              "12 months",
              "1.75 percent",
              "36.742 percent"
            ],
            [
              "18 months",
              "1.75 percent",
              "36.676 percent"
            ],
            [
              "24 months",
              "1.50 percent",
              "31.459 percent"
            ],
            [
              "36 months",
              "1.50 percent",
              "25.976 percent"
            ]
          ]
        }
      },
      {
        "heading": "The payment formula, in plain numbers",
        "paragraphs": [
          "Metrobank prices this loan with the add on method. The interest is computed once, on the full original principal, for the whole term, and then the principal and that interest are split into equal monthly payments. Nothing about the formula is hidden:",
          "Reproduce the bank's own example and the method checks out to the centavo. On 300,000 pesos at 1.25 percent add on for 36 months, the total interest is 300,000 times 0.0125 times 36, which is 135,000. The total to repay is 435,000, and one thirty sixth of that is 12,083.33 every month, exactly the figure the bank's page prints. Notice what the method does inside that payment: the interest component is 3,750 pesos in month one and 3,750 pesos in month thirty six. The bank charges the same interest pesos on a fully owed loan as on a nearly paid one.",
          "The Annual Contractual Rate is the bridge between that flat pricing and the way every other loan in your life is measured. Solve the same 12,083.33 payment as a standard diminishing balance loan over 36 months and the implied monthly rate is 2.1647 percent; twelve times that is 25.976 percent, the published ACR to three decimals. The same reproduction works on the 12, 18, and 24 month rows: the add on rates produce the published ACRs of 36.742, 36.676, and 31.459 percent exactly. The ACR is not a separate fee or a marketing number, it is the same loan re expressed on the diminishing balance your balance sheet actually lives on.",
          "The bank's example also prints an APR of 30.516 percent, which it labels the effective interest rate. That number is the ACR plus the cost of the fees, computed on the money you actually receive: the example deducts 3,750 pesos of fees from a 300,000 loan, so 12,083.33 a month is paid against 296,250 of net proceeds, and solving the same payment against that smaller amount gives an effective annual rate of 30.516 percent, the published figure to three decimals. The bank adds that the minimum APR is 30.516 percent and the maximum is 33.317 percent. Both published rates reproduce from the published inputs, which is why the tables in this guide can be trusted to the peso."
        ],
        "bullets": [
          "Total interest equals the loan amount, times the monthly add on rate, times the number of months.",
          "Monthly payment equals the loan amount plus total interest, divided by the number of months."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Monthly payments at a glance",
        "paragraphs": [
          "Every payment below is computed with the add on method at the published schedule rates, 1.75 percent for the 12 and 18 month columns and 1.50 percent for the 24 and 36 month columns. The payment is what you owe each month; the number in parentheses is the total interest across the whole term. Fees are covered in their own section below, and the 1.25 percent best offer row follows the table.",
          "At the 1.25 percent floor, the 36 month row moves: 100,000 costs 4,028 a month with 45,000 of total interest, and 500,000 costs 20,139 a month with 225,000 of total interest. The gap between the standard schedule and the floor is the price of a mediocre credit evaluation: on 100,000 over three years it is 9,000 pesos of extra interest.",
          "Read the trade off off any row. On 100,000, stretching from 12 months to 36 months cuts the payment from 10,083 to 4,278 and raises the total interest from 21,000 to 54,000. The long term is not automatically the expensive choice, though, because the short term has its own costs: a 10,083 monthly payment on a 100,000 loan only fits a budget that clears six figures after rent and food, and a payment you cannot sustain costs more in penalties than the interest it saves. Pick the tenor your actual budget can carry every single month, then prepay when good months arrive, and the term stops being a trap."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Amount borrowed",
            "12 month term",
            "18 month term",
            "24 month term",
            "36 month term"
          ],
          "rows": [
            [
              "20,000",
              "2,017 (4,200)",
              "1,461 (6,300)",
              "1,133 (7,200)",
              "856 (10,800)"
            ],
            [
              "50,000",
              "5,042 (10,500)",
              "3,653 (15,750)",
              "2,833 (18,000)",
              "2,139 (27,000)"
            ],
            [
              "100,000",
              "10,083 (21,000)",
              "7,306 (31,500)",
              "5,667 (36,000)",
              "4,278 (54,000)"
            ],
            [
              "300,000",
              "30,250 (63,000)",
              "21,917 (94,500)",
              "17,000 (108,000)",
              "12,833 (162,000)"
            ],
            [
              "500,000",
              "50,417 (105,000)",
              "36,528 (157,500)",
              "28,333 (180,000)",
              "21,389 (270,000)"
            ]
          ]
        }
      },
      {
        "heading": "What the add on rate hides",
        "paragraphs": [
          "Here is the same published schedule translated into the unit the rest of your debts use. The third column re measures each loan as a diminishing balance rate, the way credit cards, app loans, and government loans all accrue. The fourth column is the effective annual cost once the 1,500 peso disbursement fee is counted, computed on a 100,000 loan whose proceeds arrive 1,500 lighter:",
          "At the 1.25 percent best offer on 36 months, the real rate is 2.16 percent a month and the effective annual cost lands near 30.8 percent on 100,000.",
          "Now compare those effective annuals with the credit card the bank loan often claims to replace. A card at the BSP ceiling of 3 percent a month carries a nominal annual rate of 36 percent and an effective annual rate of 42.58 percent once compounding is counted. The 12 month Metrobank loan at the standard schedule costs 47.9 percent effective, more than the card it consolidates. The 36 month term at the standard schedule costs 36.8 percent, slightly below the card. Only the floor rate is clearly cheaper. The pattern has a simple cause: flat interest on a falling balance hits hardest on the shortest terms, and the 1,500 peso fee matters most when it is spread over the fewest payments.",
          "None of this makes the loan a bad product. It makes the marketed 1.5 percent a number you must translate before you compare it with anything. The multiple installment guide runs the same conversion on loan app statements, and the full lender comparison ranks the whole market in this one unit, because a rate comparison done in mixed units is not a comparison, it is a guess."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Tenor",
            "Rate as marketed",
            "Real rate on the diminishing balance",
            "Effective annual with fees"
          ],
          "rows": [
            [
              "12 months",
              "1.75 percent add on",
              "3.06 percent a month",
              "47.9 percent"
            ],
            [
              "18 months",
              "1.75 percent add on",
              "3.06 percent a month",
              "46.5 percent"
            ],
            [
              "24 months",
              "1.50 percent add on",
              "2.62 percent a month",
              "38.6 percent"
            ],
            [
              "36 months",
              "1.50 percent add on",
              "2.55 percent a month",
              "36.8 percent"
            ]
          ]
        }
      },
      {
        "heading": "The fees, and why the proceeds come in light",
        "paragraphs": [
          "The bank publishes four fees, and the first one changes the math before the loan even lands:",
          "Put together on the bank's own example, borrowing 300,000 means signing up to repay 435,000 in payments while receiving 296,250 in cash. The gap between those two numbers is the honest size of the loan, and it is the number the effective annual column above is built on. When you size a consolidation loan, size it on net proceeds: if you need 300,000 to retire your actual balances, you must borrow about 304,000 so the fees do not leave you 3,750 short, and borrowing more to cover fees on fees has its own limit.",
          "The late fee deserves one paragraph because it compounds with the loan structure. 850 per incidence sounds mild next to the loan's interest, but the fee lands on top of the same payment that is already 10 to 12 percent of a typical borrower's monthly income, and a missed month on an auto-debit arrangement can cascade into two fees when the debit retries. If the budget math says the payment barely fits, the answer is a longer tenor at application, not optimism about never missing one."
        ],
        "bullets": [
          "Disbursement fee, 1,500 pesos, deducted from the proceeds. The bank's own example says so: a 300,000 loan pays out after 1,500 and the documentary stamp tax come off the top.",
          "Documentary stamp tax, 0.75 percent of the loan amount for loans above 250,000. On 300,000 that is 2,250; on 500,000 it is 3,750; on the 2,000,000 ceiling it is 15,000. Loans at or below 250,000 pay none.",
          "Late payment fee, 850 pesos per incidence of late or missed payment.",
          "Pre-termination fee, 5 percent of the outstanding balance or 550 pesos, whichever is higher. On a 100,000 loan prepaid early with 60,000 still outstanding, that is 3,000, not 550."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Who qualifies and the requirements",
        "paragraphs": [
          "The published eligibility list is short, and one item on it decides more applications than the rest:",
          "The credit card requirement is the one people do not expect from a bank loan. Metrobank uses your existing card history as the credit signal, which means applicants with no card at all may be declined regardless of income. The income floor also rules out the thin-margin applicant: 250,000 gross a year is the published minimum, and the approved amount can land anywhere below the 2,000,000 ceiling once the evaluation is done. Ask for a specific amount, expect a specific counteroffer, and check the payment table against the approved figure, not the figure you requested."
        ],
        "bullets": [
          "Filipino citizen, at least 21 years old at application and no older than 65 at loan maturity.",
          "Gross annual income of at least 250,000 pesos, which is about 20,833 a month.",
          "An existing credit card.",
          "If employed, regular status with the current employer for at least one year.",
          "If self-employed, at least two years operating the current business.",
          "Every application is subject to credit evaluation."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "How to apply online",
        "paragraphs": [
          "The application is fully online and the bank publishes the sequence:",
          "No income documents are required under the published flow, because the evaluation leans on your existing credit card record. Processing runs in as fast as 7 banking days. Repayment is by auto-debit arrangement from a Metrobank deposit account, and if you do not have one, opening it is part of the approval, so budget for the minimum balance the account type needs. For questions the bank lists its hotline, (02) 88-700-700. Before you submit, decide the tenor deliberately: the calculator on the bank's page will compute any term you enter, and the difference between the 24 and 36 month columns above is real money either way you choose."
        ],
        "bullets": null,
        "numbered": [
          "Fill out the online personal loan application form.",
          "Upload a scanned copy or photo of one valid ID.",
          "Submit and wait for the SMS update."
        ],
        "subheadings": null
      },
      {
        "heading": "Metrobank personal loan against the other debts you carry",
        "paragraphs": [
          "A payment number only means something next to the other payments you already make. Here is the same comparison unit this guide has used throughout: what one month costs on a 100,000 balance, measured as a diminishing balance rate, the way every lender below actually accrues. For the Metrobank rows, the flat add on pesos are re measured on the balance still owed, which is the only fair way to line them up against the others:",
          "Read the Metrobank rows as a band, not a single number: from 2,165 a month at the best offer down the table to 3,062 at the standard 12 month rate, against a credit card's 3,000 and app loan rates that start near 3,500 and climb past 11,000. The comparison anchors come from the guides that verified each one at source: the calamity loan and MPL rows from the Pag-IBIG calculator guides, the SSS row from the SSS salary loan guide, the card cap from the credit card statement guide, and the BillEase, Home Credit, and Tala rows from the full lender comparison."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Lender",
            "Rate as marketed",
            "One month on a 100,000 balance"
          ],
          "rows": [
            [
              "Pag-IBIG Calamity Loan",
              "5.95 percent a year",
              "496"
            ],
            [
              "SSS salary loan",
              "8 percent a year",
              "667"
            ],
            [
              "Pag-IBIG Multi-Purpose Loan",
              "1.4583 percent a month",
              "1,458"
            ],
            [
              "Metrobank personal loan, 1.25 percent best offer, 36 months",
              "2.16 percent a month effective",
              "2,165"
            ],
            [
              "Metrobank personal loan, standard schedule, 36 months",
              "2.55 percent a month effective",
              "2,550"
            ],
            [
              "Metrobank personal loan, standard schedule, 24 months",
              "2.62 percent a month effective",
              "2,622"
            ],
            [
              "Credit card at the BSP cap",
              "3 percent a month",
              "3,000"
            ],
            [
              "Metrobank personal loan, standard schedule, 12 months",
              "3.06 percent a month effective",
              "3,062"
            ],
            [
              "BillEase standard",
              "3.49 percent a month",
              "3,490"
            ],
            [
              "Home Credit, average published",
              "3.89 percent a month",
              "3,890"
            ],
            [
              "Tala",
              "11 to 12 percent a month effective",
              "11,000 to 12,000"
            ]
          ]
        }
      },
      {
        "heading": "When a bank loan belongs in a payoff plan",
        "paragraphs": [
          "The three condition test from the personal loan versus credit card guide applies unchanged here, and the Metrobank numbers sharpen it:",
          "One more sequencing point from the debt consolidation guide applies: a bank loan at 30 to 47 percent effective is still an expensive debt. It is a consolidation tool, not a cheap one. The cheapest pesos in your plan stay the government loans at the top of the comparison table, and the payoff order that saves the most interest still comes from running every balance, the new bank loan included, through one avalanche plan rather than from the loan that funded the others."
        ],
        "bullets": null,
        "numbered": [
          "The new rate is clearly below the debt it replaces. Against a Tala or CashaLoan balance, any Metrobank offer in the table above is a clear win, often three to five times cheaper measured in effective annual terms. Against a credit card at the cap, the 12 month standard schedule loses, the 36 month standard schedule edges it, and the floor rate wins; the card only stays ahead if you were going to carry it revolving for years, which is exactly the behavior a consolidation loan exists to end.",
          "You qualify at the size you need. The credit card requirement, the 250,000 income floor, and credit evaluation make the approval less certain than an app loan's, and the net proceeds rule trims the usable amount by 1,500 plus any stamp tax. Compute your need on net proceeds, not principal.",
          "The replaced balances actually close. This is the condition that decides everything. Retiring a 42.58 percent effective card balance with a 30.8 percent floor rate loan saves real money only if the card stops being used; refilling it leaves you paying both. A payoff plan does the closing for you in writing before the loan is signed."
        ],
        "subheadings": null
      },
      {
        "heading": "See your own payment inside a full plan",
        "paragraphs": [
          "The tables above use round amounts because that is what a calculator page can do. Your situation has a specific approved offer, a specific set of balances it would replace, and a specific monthly budget, and whether the loan helps depends on all three at once. The free plan in the Goodbye Debt app takes your real debts, a Metrobank personal loan alongside the card, the app loans, and anything else you carry, and reports the payoff order, the projected debt free date, and the interest each ordering costs, before anything is paid or signed."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "How much is the monthly payment on a Metrobank personal loan?",
        "a": "It follows the add on formula: loan amount plus interest, divided by months, where interest is the amount times the monthly add on rate times the term. On 100,000 over 36 months at the standard 1.50 percent add on, that is 4,278 a month with 54,000 of total interest; over 12 months at 1.75 percent it is 10,083 a month with 21,000 of interest. The full table above covers 20,000 to 500,000 across every published tenor, and the bank's own calculator computes single combinations on its loan page."
      },
      {
        "q": "What interest rate does the Metrobank personal loan charge?",
        "a": "The published schedule is 1.75 percent monthly add on for 12 and 18 month terms and 1.50 percent for 24 and 36 months, with rates as low as 1.25 percent monthly add on for approved offers. Measured the standard way, on the diminishing balance, those translate to 2.16 to 3.06 percent a month effective, annual effective costs of 30.8 to 47.9 percent once fees are counted, and the bank publishes the ACR for each tenor on its rate table. The final rate depends on credit evaluation."
      },
      {
        "q": "Why are my Metrobank loan proceeds smaller than the amount I borrowed?",
        "a": "The disbursement fee of 1,500 pesos is deducted from the proceeds, and loans above 250,000 also carry a documentary stamp tax of 0.75 percent of the loan amount. On the bank's own 300,000 example, 3,750 in fees come off the top, so 300,000 borrowed means 296,250 received while the full 300,000 is repaid with interest. Size the loan on net proceeds: borrow slightly more than the balances you need to retire, or the fees come out of the amount available to pay them."
      },
      {
        "q": "Can I pay off a Metrobank personal loan early?",
        "a": "Yes, and the published pre-termination fee is 5 percent of the outstanding balance or 550 pesos, whichever is higher. Prepaying early in the term costs more than late, because the 5 percent applies to a larger outstanding balance: on 100,000 with 60,000 left, that is 3,000. Run the arithmetic before you prepay, because the fee can eat a meaningful share of the interest you would save by ending the loan months ahead of schedule."
      },
      {
        "q": "Is a Metrobank personal loan good for debt consolidation?",
        "a": "It can be, and the rate decides where. Against app loan balances at 11 to 12 percent a month effective, any Metrobank offer is three to five times cheaper and the consolidation is clearly worth it if the app loans close and stay closed. Against a credit card at the 3 percent BSP cap, the 12 month standard schedule is slightly more expensive in effective annual terms, the 36 month term is slightly cheaper, and the 1.25 percent floor is clearly cheaper. The loan also requires an existing credit card, a 250,000 gross annual income, and credit evaluation, so approval is not guaranteed at the size you need."
      },
      {
        "q": "What happens if I miss a Metrobank personal loan payment?",
        "a": "The published late payment fee is 850 pesos per incidence of late or non-payment, charged on top of the missed amortization, and repayment runs by auto-debit from your Metrobank deposit account, so a thin account balance is the usual cause. Two missed cycles of fees and interest can approach the cost of the payment itself. If the computed payment barely fits your budget, choose a longer tenor at application instead of betting on never missing one, because the 36 month payment on any amount above is roughly 40 percent lighter than the 12 month one."
      }
    ],
    "ctaLead": "See your bank loan inside your payoff plan, free",
    "ctaSub": "A payment table uses round numbers. Your plan uses your real bank loan balance next to your card, Tala, GCredit, and BillEase debts, and reports the order that saves the most interest, the debt free date, and the cost of each ordering. Free on up to two debts, manual entry or a CSV, no bank linking."
  },
  {
    "slug": "home-credit-loan-calculator",
    "title": "Home Credit Loan Calculator: Monthly Payment and Real Cost",
    "description": "Every Home Credit cash loan payment at the published terms, the real rate hiding inside the sample computation, and where the payment sits next to your card and app debts.",
    "kicker": "The real Home Credit payment math",
    "tldr": "Home Credit prices its cash loan with a nominal monthly rate on a diminishing balance: 1.49 to 8.99 percent depending on your offer, with the published starting point at 2.32 percent. On the company's own 30,000 peso sample that is 1,584.34 a month for 24 months, and the real cost lands near 29 percent a year once the fee is counted.",
    "sections": [
      {
        "heading": "What the Home Credit loan calculator actually computes",
        "paragraphs": [
          "Home Credit runs its own calculator on the cash loan page of its website, and it is worth understanding exactly what the tool does before you trust the number it shows. You pick an amount between 3,000 and 150,000 pesos and a term from the published list: 6, 9, 12, 18, 24, 30, 36, 45, 48, or 60 months. The tool then prints a four line breakdown: the loan amount, the processing fee deducted from it, the amount actually disbursed to you, and the estimated monthly installment.",
          "The page loads with a default sample that doubles as the company's own worked example: 30,000 pesos over 24 months. On that sample the processing fee is 500 pesos, the amount to be disbursed is 29,500, and the estimated monthly installment reads 1,584.34 per month. Under the breakdown the page carries one honest sentence: this is a sample computation, and actual amounts and rates may vary based on the submitted application and information. That sentence matters more than it looks, because the rate inside your approved offer is set per customer, and the gap between the sample and your offer is where the real cost of this loan hides.",
          "The same page states who can apply: Filipino residents aged 18 to 68 with primary and secondary IDs. Existing customers apply through the Home Credit app, a partner store, or the hotline number in an offer message, and approval runs in as fast as 1 minute. The money arrives by bank transfer or cash pick up at partner stores, and an unclaimed contract cancels after 7 days."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The published sample, reproduced to the centavo",
        "paragraphs": [
          "Reproduce the sample with the standard annuity formula for a diminishing balance loan and the structure checks out. The monthly payment of 1,584.34 over 24 months totals 38,024.16, which means the loan carries 8,024.16 of interest on a 30,000 principal across two years.",
          "Two details in the sample deserve attention before you use the tool's number. First, the payment is computed on the full 30,000 even though you receive 29,500: the 500 peso processing fee reduces what lands in your account but not what the payment is computed on. Second, the payment is an estimate built on a rate the page does not print. The printed figures are the amount, the term, the fee, and the payment, and the rate has to be solved backward from them. The next section does exactly that."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "What rate is hiding inside that payment",
        "paragraphs": [
          "Solve the published payment as a diminishing balance loan and the sample's 1,584.34 implies a nominal rate of about 1.99 percent per month on the full 30,000, which is 23.88 percent nominal per year. Count the fee the way a balance sheet counts it, on the 29,500 you actually receive, and the true monthly cost of the money rises to about 2.14 percent: 25.67 percent nominal per year, and 28.91 percent effective once compounding is counted.",
          "Those implied numbers sit inside Home Credit's published ranges, which come from two places. The Table of Fees and Charges on the company's disclosures page lists a nominal interest rate of 1.49 to 8.99 percent per month for the cash loan, alongside an average monthly effective interest rate of 3.89 percent. The cash loan page's own FAQ adds that the monthly interest rate starts at 2.32 percent, and that the actual rate varies based on preferred amount, term, and the customer.",
          "One published inconsistency is worth naming before you anchor on the sample. The sample's implied 1.99 percent per month sits below the FAQ's own starting point of 2.32 percent. At 2.32 percent, the same 30,000 peso loan over 24 months would cost 1,644.21 per month, about 60 pesos more than the sample shows. The company's note that actual amounts and rates vary is doing real work here: treat the sample as the shape of the loan, and your Loan Disclosure Statement, which the fee table footnote says carries the actual monthly effective rate, as the only number to sign against."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Every published term, priced at the starting rate",
        "paragraphs": [
          "The table below prices all ten published terms on a 30,000 peso loan at the FAQ's starting rate of 2.32 percent per month on a diminishing balance, with the 500 peso fee deducted from the proceeds. The monthly payment column is what you would owe each month, and the effective annual column re measures each term on the net proceeds the way the sections above do, because that is the unit every other debt in your life is priced in.",
          "Read the two curves against each other. Total interest climbs with the term, from 2,482.54 at 6 months to 25,870.86 at 60, and that is the number most people watch. Effective annual falls with the term, from 39.67 percent to 32.81 percent, because the 500 peso fee spreads across more payments as the term stretches. Neither curve makes this a cheap loan: at the published starting rate, every row costs at least a third of the loan amount per year in effective terms, and the average published offer at 3.89 percent monthly EIR prices above every row on this table.",
          "The term decision is therefore a budget decision, not a rate optimization. The 6 month row demands 5,413.76 every month; the 60 month row asks 931.18. A payment you cannot sustain triggers the late ladder covered below, which costs more than any interest the short term saves. Pick the term whose payment your actual budget carries on its worst month, not its best one, and prepay in good months instead."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Term",
            "Monthly payment",
            "Total interest",
            "Effective annual with the fee"
          ],
          "rows": [
            [
              "6 months",
              "5,413.76",
              "2,482.54",
              "39.67 percent"
            ],
            [
              "9 months",
              "3,731.82",
              "3,586.34",
              "37.29 percent"
            ],
            [
              "12 months",
              "2,892.83",
              "4,713.98",
              "36.03 percent"
            ],
            [
              "18 months",
              "2,057.80",
              "7,040.44",
              "34.71 percent"
            ],
            [
              "24 months",
              "1,644.21",
              "9,461.04",
              "34.04 percent"
            ],
            [
              "30 months",
              "1,399.15",
              "11,974.53",
              "33.63 percent"
            ],
            [
              "36 months",
              "1,238.32",
              "14,579.37",
              "33.35 percent"
            ],
            [
              "45 months",
              "1,081.19",
              "18,653.74",
              "33.08 percent"
            ],
            [
              "48 months",
              "1,042.82",
              "20,055.34",
              "33.01 percent"
            ],
            [
              "60 months",
              "931.18",
              "25,870.86",
              "32.81 percent"
            ]
          ]
        }
      },
      {
        "heading": "The fees that change the real cost",
        "paragraphs": [
          "The published Table of Fees and Charges prices every fee on the cash loan, and three of them move your math on day one. The processing fee runs up to 500 pesos and comes off the proceeds before the money reaches you. The cash pick up fee adds 300 pesos if you claim the loan in cash at a partner store, a cost the bank transfer route avoids. And the two optional riders, Loan Extra Care at up to 99 pesos per month and Borrower Protection at up to 500 pesos per month, hook directly onto the monthly payment.",
          "The riders deserve one worked number because they are easy to accept at the store and hard to see later. On the 24 month sample, the 99 peso rider adds 2,376 over the term and lifts the 1,584.34 payment to 1,683.34. The 500 peso rider adds 12,000 over the same term, which is 40 percent of the principal riding on top of the loan, and lifts the payment to 2,084.34. Check either box only if you would buy that product standalone at the same price.",
          "The late payment ladder is the harshest published part of this product, and unlike a credit card it has no minimum payment escape hatch. Non-payment for 5 days costs up to 300 pesos, for 30 days up to 700, and for 60 days up to 1,000. At 90 days the contract terminates with a fee of 40 percent of the outstanding principal, and every 120 days of continued non-payment up to 270 days adds another 2 percent of that principal, with a 5,000 peso attorney's fee at the end. On a mid term outstanding balance of roughly 17,000, the 40 percent termination fee alone is about 6,800 pesos, stacked on top of the payment you already missed.",
          "Two smaller published fees matter to planners rather than strugglers. A full or partial early repayment costs 300 pesos per request, and a change of due date costs 300. The early repayment fee is flat, unlike the percentage based pre-termination fees banks charge, which makes the early payoff math unusually clean on this loan. The section below runs it."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Installment shopping is a different calculator",
        "paragraphs": [
          "Home Credit's other product, installment shopping, is what most people mean when they finance a phone or an appliance, and it computes differently from the cash loan. You shop at more than 18,000 partner stores for items up to 80,000 pesos, approval runs in as fast as 1 minute with at least one ID, and the estimated installment is quoted per product in the app. There is no published rate band for it the way the cash loan has, because the pricing is set per product and term.",
          "The same real cost method applies to both products, and the same document settles it. The fee table footnote points every borrower to the Loan Disclosure Statement for the actual monthly effective rate, and that statement is where an installment quote's rate lives too. Whatever the product, the check is identical: total payments against cash value received, converted to one monthly effective figure, then compared with the rest of your debts in that same unit."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "How the payment compares with your other options",
        "paragraphs": [
          "A Home Credit payment only means something next to the other payments you already make, so here is the same comparison unit the lender guides on this site use: what one month costs on a 100,000 balance, measured as the rate each lender actually accrues. The Home Credit rows use the published floor and the published average. Every other anchor comes from the guides that verified it at source: the Metrobank personal loan calculator guide, the SSS salary loan calculator guide, the Pag-IBIG calamity loan calculator guide, the credit card statement guide, and the full lender comparison.",
          "The band is the point. At its published floor, a Home Credit cash loan beats the capped credit card by 680 pesos per month on a 100,000 balance, and it also beats the standard bank schedule at every term. At the average published offer it loses to the card by 890 pesos. Your offer screen decides which side of 3 percent your actual rate lands on, which is why the disclosure statement check in the section above is not optional. Against the government loans at the top of the table, no Home Credit offer competes. Against app loans at 11 to 12 percent a month, any Home Credit offer wins by a factor of three, which is why a cash loan used to retire an app loan stack can still be the cheapest move in the room."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Lender",
            "Rate as published",
            "One month on a 100,000 balance"
          ],
          "rows": [
            [
              "Pag-IBIG Calamity Loan",
              "5.95 percent a year",
              "496"
            ],
            [
              "SSS salary loan",
              "8 percent a year",
              "667"
            ],
            [
              "Metrobank personal loan, best offer, 36 months",
              "2.16 percent a month effective",
              "2,165"
            ],
            [
              "Home Credit cash loan, published floor",
              "2.32 percent a month",
              "2,320"
            ],
            [
              "Credit card at the BSP cap",
              "3 percent a month",
              "3,000"
            ],
            [
              "Metrobank personal loan, standard schedule, 12 months",
              "3.06 percent a month effective",
              "3,062"
            ],
            [
              "Home Credit cash loan, average published EIR",
              "3.89 percent a month",
              "3,890"
            ],
            [
              "Tala",
              "11 to 12 percent a month effective",
              "11,000 to 12,000"
            ]
          ]
        }
      },
      {
        "heading": "Reading your own offer before you sign",
        "paragraphs": [
          "The offer screen or the disclosure statement in the app prints the numbers that matter. Run this sequence on any Home Credit offer, cash loan or installment, before you sign it.",
          "That last number is the quiet advantage of this product's fee structure. A flat 300 peso early repayment fee, against a bank's 5 percent of the outstanding balance or a card's locked installments, makes this one of the cheapest loans to close ahead of schedule. The interest saved by ending the sample loan a year early outweighs the fee by more than six to one."
        ],
        "bullets": null,
        "numbered": [
          "Take the monthly nominal rate and the monthly effective rate off the disclosure statement, and note the term and the exact monthly payment.",
          "Compute the total you will repay, the monthly payment times the term, and compare it with the cash you will actually receive after the processing fee, the pick up fee if you claim in cash, and any riders you accepted.",
          "Convert to one unit: solve the payment against the net proceeds as a diminishing balance rate, then annualize it. The sections above show the full arithmetic on the published sample.",
          "Compare that single figure with every debt you carry, converted the same way. The multiple installments guide walks the conversion on loan app statements.",
          "Decide the term on the payment your worst month can carry, then plan the exit. At the flat 300 peso fee, clearing the sample loan after 12 of 24 payments costs 16,765.21 of outstanding balance plus the fee, against 19,012.08 of payments you would otherwise make, saving about 1,946.87."
        ],
        "subheadings": null
      },
      {
        "heading": "If a Home Credit installment already sits in your payoff plan",
        "paragraphs": [
          "A fixed installment feels like the comfortable debt: the same payment every month, an end date, nothing revolving. Comfort is not cheapness, and the Home Credit, SSS, and credit card plano guide runs the full Tagalog walkthrough of ranking a Home Credit balance against a credit card and an SSS loan in one unit. The rule it lands on holds in English too: convert first, rank second, and never rank by the size of the monthly payment.",
          "Two features of this loan can push it up the queue despite the fixed shape. An offer at or above the 3.89 percent average effective rate costs more per month of delay than a capped card does. And the no pause structure cuts the other way: a card under pressure can drop to its minimum payment for one cycle, while a Home Credit installment that slips even five days starts climbing the late ladder on top of the same fixed payment. When the budget is tight, the loan you cannot flex deserves the extra peso."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "See your own payment inside a full plan",
        "paragraphs": [
          "The tables above use round amounts because that is what a calculator page can do. Your situation has a specific approved rate, a specific set of balances the loan would sit next to, and a specific monthly budget, and whether the loan helps depends on all three at once. The free plan in the Goodbye Debt app takes your real debts, a Home Credit installment alongside the card, the app loans, and everything else, and reports the payoff order, the projected debt free date, and the interest each ordering costs, before anything is signed or paid."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "How much is the monthly payment on a Home Credit cash loan?",
        "a": "It follows the standard annuity formula on your offer's monthly rate: the payment solves the loan amount as a diminishing balance over your term. On the company's published sample, 30,000 pesos over 24 months, that is 1,584.34 per month with 8,024.16 of total interest. At the published starting rate of 2.32 percent per month the same loan costs 1,644.21, and the full table above runs every published term, from 5,413.76 at 6 months down to 931.18 at 60."
      },
      {
        "q": "What interest rate does Home Credit charge on a cash loan?",
        "a": "The published range is 1.49 to 8.99 percent nominal per month, the FAQ on the loan page says the rate starts at 2.32 percent per month, and the disclosures table lists an average monthly effective rate of 3.89 percent. The final rate is set per customer by amount, term, and credit evaluation, so the number on your own disclosure statement, not the sample calculator, is the one to price."
      },
      {
        "q": "Why is my Home Credit disbursement smaller than the loan amount?",
        "a": "The processing fee of up to 500 pesos is deducted from the proceeds before payout, and claiming the loan as cash at a partner store adds a 300 peso pick up fee. On the published sample, a 30,000 loan pays out 29,500. Any riders you accepted, Loan Extra Care at up to 99 pesos monthly or Borrower Protection at up to 500 pesos monthly, then ride on top of the monthly payment itself."
      },
      {
        "q": "Can I pay off a Home Credit loan early?",
        "a": "Yes, in full or partially, at a flat 300 pesos per request. On the published sample, clearing the loan after 12 of 24 payments costs 16,765.21 of outstanding balance plus the fee, against 19,012.08 of remaining payments, so the early payoff saves about 1,946.87 net. Because the fee is flat rather than a percentage of the balance, the arithmetic stays favorable at almost any point in the term."
      },
      {
        "q": "What happens if I miss a Home Credit payment?",
        "a": "The published ladder charges up to 300 pesos at 5 days of non-payment, up to 700 at 30 days, and up to 1,000 at 60 days. At 90 days the contract terminates with a fee of 40 percent of the outstanding principal, and every further 120 days up to 270 adds 2 percent more, with a 5,000 peso attorney's fee at the end. There is no minimum payment option and no pause: the full fixed installment stays due every month."
      },
      {
        "q": "Is a Home Credit cash loan cheaper than a credit card?",
        "a": "At the published floor of 2.32 percent per month, yes: the capped card at 3 percent costs 680 pesos more per month on a 100,000 balance. At the average published effective rate of 3.89 percent, no: the card wins by 890 pesos. The answer is decided entirely by the rate on your own offer, which is why the conversion steps above, or the worked example in the plano guide, come before any consolidation decision."
      }
    ],
    "ctaLead": "See your Home Credit loan inside your payoff plan, free",
    "ctaSub": "A payment table uses round numbers. Your plan uses your real Home Credit balance next to your card, Tala, GCredit, and BillEase debts, and reports the order that saves the most interest, the debt free date, and the cost of each ordering. Free on up to two debts, manual entry or a CSV, no bank linking."
  },
  {
    "slug": "atome-cash-loan-interest",
    "title": "Atome Cash Loan Interest: The Real Cost of the Fee Stack",
    "description": "Every Atome Cash payment at the published fee bands, the real cost hiding behind the advertised 1.75 percent, and where the payment sits next to your card and app debts.",
    "kicker": "The real Atome Cash payment math",
    "tldr": "Atome Cash publishes interest of 0 to 6 percent a month plus a facilitation fee of 0 to 10 percent, and the fee stack decides the price. The company's own samples imply anywhere from 0.50 to 9.56 percent effective a month, so the rate line alone tells you almost nothing.",
    "sections": [
      {
        "heading": "What the Atome cash loan actually is",
        "paragraphs": [
          "Atome Cash is the cash loan inside the Atome PH app, the same app most people know for the Atome Card, the buy now, pay later product that gives 0 percent interest for up to 40 days on purchases. The two products compute nothing alike, and confusing them is the first mistake to avoid. The Card defers a purchase you already made. Cash loans you money you receive upfront, and it charges for that money every month you hold it.",
          "The product page on atome.ph publishes the shape of the loan: amounts up to 55,000 pesos, flexible repayment plans up to 12 months, and competitive interest rates starting from 1 percent. Approval is one tap for existing users, and the money can arrive through Atome Savings, the Atome Card, a bank transfer, over the counter partners, or e-wallets. One line on the same page matters more than any rate: applications are currently on an invite only basis, so a large share of readers searching for this product cannot apply yet, and the people who can are existing Atome users with transaction history, at least 18 years old with a valid Philippine ID, and holding a bank account.",
          "That invite only gate has a consequence for this guide. Because almost nobody sees an actual offer without applying inside the app, the published samples and ranges are the only public math that exists. This article works only with what Atome itself has published, reproduces the company's own worked examples to the centavo, and solves what each one really costs once the fees are counted the way your other debts are counted."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The published rates, straight from the source",
        "paragraphs": [
          "Atome's own help center carries the fee structure, and it is wider than the headline numbers suggest. The repayment article lists three charges: interest of 0 to 6 percent per month based on the loan amount, a loan origination fee or loan facilitation fee described as a monthly fee calculated on the principal, and a late fee of 5 percent per month on the overdue principal. The same article says the full requested amount is disbursed, and that either an origination fee or a facilitation fee applies depending on the loan structure, never both.",
          "The fees article for the Swak variant, the short term cash product inside the same app, puts numbers on the facilitation charge: 0 to 10 percent, charged flat per month alongside interest of 0 to 6 percent per month based on loan amount, with the same 5 percent per month late fee on overdue principal. It also carries one sentence that pulls the other direction on disbursement: fees may be deducted from the disbursed amount. Both sentences are published on the same help center on the same day, and the honest reading is that the disbursement you get and the fees you pay are set per offer, which is why the app's own Repayment Plan and Loan Agreement are described as the place the exact fees, disbursed amount, and repayment schedule are always shown before you confirm.",
          "Three headline numbers then compete for attention: the product page says rates starting from 1 percent, the app store listings say monthly rates as low as 1.75 percent with an annual percentage rate not more than 36 percent and no service charges, and the help center says 0 to 6 percent interest before any facilitation or origination fee. None of these three lines is a lie, and none of them is a price. The price is the sum of the interest line and the fee line on your specific offer, and the sections below show how far apart those can land."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The company's own samples, reproduced to the centavo",
        "paragraphs": [
          "Atome publishes two worked examples in its help center, and both reproduce exactly, which is the first good sign. The repayment article walks a 1,000 peso loan over 6 months. The payment formula printed there is the principal plus every monthly charge on the principal, divided across the term: 1,000 plus 1,000 times 2 percent times 6, plus 1,000 times 3 percent times 6, plus 1,000 times 1 percent times 6, all over 6, which computes 226.67 per month exactly as published. The Swak fees article walks a 1,000 peso loan over 28 days at a flat 3 percent facilitation and 2 percent interest per month, and prints 1,050 as the single repayment, which also computes exactly.",
          "Now look closely at that first example, because it contains the most useful published inconsistency in this whole product. The bullets above the formula name two charges: interest of 2 percent per month and a loan origination fee of 1 percent per month. The formula below them charges three things: 2 percent, 3 percent, and 1 percent, for a total of 6 percent of the principal every month. The parenthetical beside the formula even says it excludes the origination fee for illustration, while the formula itself includes a 1 percent term. One reading prices the sample at 3 percent of principal per month, 180 pesos of total cost. The printed formula prices it at 6 percent, 360 pesos. The company's own page cannot say which structure a given borrower gets, and that is precisely the gap between the rate line and the price.",
          "The store listings add a second example with its own tension. Their sample loan is 3,000 pesos over 6 months at a monthly interest rate of 1.75 percent, which they price as 52.50 and a total payment of 3,052.50, or 508.75 per month. Check the arithmetic and the 52.50 is exactly one month of the labeled rate, charged once across a 6 month term. If 1.75 percent were charged monthly on the principal the way the help center formulas charge, the total cost would be 315 pesos and the payment 552.50. Both readings are printed by the same company in different places, and neither page resolves the other. The only number that settles your own loan is the Repayment Plan the app shows before you confirm."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "What each sample really costs",
        "paragraphs": [
          "The way to make one number out of any of these structures is the unit every other guide on this site uses: solve the payments against the cash you actually receive as a diminishing balance rate, then annualize it. On the store sample, 508.75 per month for 6 months against 3,000 received implies about 0.50 percent effective per month, which compounds to about 6.14 percent a year. On the Swak sample, 1,050 due once after 28 days against 1,000 received is 5 percent per 28 days, which scales to about 5.44 percent effective per month and compounds to about 89 percent a year. On the help center's 6 month sample at the printed formula, 226.67 per month against 1,000 received implies about 9.56 percent effective per month, 199 percent compounded a year.",
          "The last row is not an Atome sample, and it is labeled as computed: it takes the store's interest floor of 1.75 percent a month and pairs it with the middle of the published facilitation band at 3 percent a month flat, on a 20,000 peso loan over 6 months, the term the app store listings themselves advertise. The payment is 4,283.33, the total cost 5,699.98, and the implied effective rate 7.67 percent a month, 143 percent compounded a year. That is the arithmetic of the fee stack: an advertised 1.75 percent loan whose real price is more than four times the label once the published facilitation charge rides on top.",
          "Read the table as a warning about anchoring on any single published number. The same product, priced only from its own company's published examples, spans half a percent to nine and a half percent effective a month. The interest line you see in the app store is the smallest component of the price. The facilitation or origination line, which never makes it into an advertisement, is the largest."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Offer, as published",
            "Cash received",
            "Payment",
            "Total cost",
            "Implied effective monthly"
          ],
          "rows": [
            [
              "Store sample: 3,000 over 6 months, 1.75 percent labeled monthly",
              "3,000",
              "508.75 times 6",
              "52.50",
              "0.50 percent"
            ],
            [
              "Swak sample: 1,000 over 28 days at 3 plus 2 percent flat",
              "1,000",
              "1,050 once",
              "50",
              "5.44 percent"
            ],
            [
              "Help center sample: 1,000 over 6 months at 6 percent flat",
              "1,000",
              "226.67 times 6",
              "360.02",
              "9.56 percent"
            ],
            [
              "Computed: 20,000 over 6 months at 1.75 plus 3 percent flat",
              "20,000",
              "4,283.33 times 6",
              "5,699.98",
              "7.67 percent"
            ]
          ]
        }
      },
      {
        "heading": "The late fee, and why the term matters more here",
        "paragraphs": [
          "The published late fee is 5 percent per month on the overdue principal, and the help center adds that late payments can affect your credit score and your ability to apply for and use future loan services. On a 5,000 peso overdue balance that is 250 pesos in the first month alone, stacked on top of the payment you already missed, and it repeats every month the balance stays overdue. There is no published late ladder of fixed peso steps the way Home Credit's fee table publishes, and no published minimum payment option: the full scheduled payment stays due.",
          "The term decision carries more weight here than on a bank loan, because the published charges are flat percentages of the principal per month, not diminishing balance interest. A flat charge on the principal costs the same in month six as in month one, while your outstanding balance falls, so the effective rate of the loan rises the longer the fee keeps being computed on money you have partly repaid. Stretching a fee loaded loan to the maximum 12 months does not dilute the fee the way it dilutes a bank's processing fee. It extends the number of months the fee charges. The payment relief is real, the price relief is not, and the computed 20,000 peso scenario above shows the compounded result."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "How the payment compares with your other options",
        "paragraphs": [
          "A payment only means something next to the payments you already make, so here is the same comparison unit the lender guides on this site use: what one month costs on a 100,000 balance, measured as the rate each lender actually accrues. The Atome rows use the implied effective rates solved in the sections above. Every other anchor comes from the guides that verified it at source: the Pag-IBIG calamity loan calculator guide, the SSS salary loan calculator guide, the Metrobank personal loan calculator guide, the Home Credit loan calculator guide, the credit card statement guide, and the Tala and GCredit comparison guide.",
          "The Atome rows span the entire table, from cheaper than the government loans to within reach of an app loan stack, and every one of them comes from Atome's own published figures. That is the finding. The store sample's implied rate would make this one of the cheapest cash loans in the country. The help center sample's implied rate prices it above a capped credit card by more than three times. Your offer screen decides which row you actually live on, and the only way to know is to read the Repayment Plan and the Loan Agreement before confirming, then run the conversion yourself.",
          "Against the fixed anchors: no fee loaded Atome offer beats the government loans at the top of the table, and any offer whose implied effective rate lands above 3 percent loses to a capped credit card. Where an Atome Cash offer can genuinely help is retiring something worse: against Tala's 11 to 12 percent a month, even the expensive rows above win by a wide margin, which is why a cheaper cash loan used deliberately to close an app loan stack can still be the best move in the room. The debt consolidation guide runs that decision in full."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Lender",
            "Rate as published or implied",
            "One month on a 100,000 balance"
          ],
          "rows": [
            [
              "Pag-IBIG Calamity Loan",
              "5.95 percent a year",
              "496"
            ],
            [
              "SSS salary loan",
              "8 percent a year",
              "667"
            ],
            [
              "Atome Cash, store sample implied",
              "0.50 percent a month effective",
              "498"
            ],
            [
              "Metrobank personal loan, best offer, 36 months",
              "2.16 percent a month effective",
              "2,165"
            ],
            [
              "Home Credit cash loan, published floor",
              "2.32 percent a month",
              "2,320"
            ],
            [
              "Credit card at the BSP cap",
              "3 percent a month",
              "3,000"
            ],
            [
              "Metrobank personal loan, standard schedule, 12 months",
              "3.06 percent a month effective",
              "3,062"
            ],
            [
              "Home Credit cash loan, average published EIR",
              "3.89 percent a month",
              "3,890"
            ],
            [
              "Atome Cash Swak, 28 day sample implied",
              "5.44 percent a month effective",
              "5,443"
            ],
            [
              "Atome Cash, computed mid scenario",
              "7.67 percent a month effective",
              "7,672"
            ],
            [
              "Atome Cash, help center sample implied",
              "9.56 percent a month effective",
              "9,562"
            ],
            [
              "Tala",
              "11 to 12 percent a month effective",
              "11,000 to 12,000"
            ]
          ]
        }
      },
      {
        "heading": "Reading your own offer before you confirm",
        "paragraphs": [
          "The app shows every number that matters before you confirm: the exact fees, the disbursed amount, and the repayment schedule, in the Repayment Plan and the Loan Agreement. Run this sequence on any Atome Cash offer before you tap confirm.",
          "One more check belongs in this sequence because Atome is two products wearing one logo. If the balance you are pricing is on the Atome Card, the 0 percent up to 40 days purchase product, none of this article's math applies to purchases cleared inside the window, and the Card's installment plans, 3 or 6 months at monthly rates as low as 2 percent by the store listings, price by their own rules. Price the Card installments separately from the Cash loan, because they can sit in your plan at completely different effective rates."
        ],
        "bullets": null,
        "numbered": [
          "Write down the monthly payment, the term, the exact amount that will land in your account, and every fee line the plan shows, interest and facilitation or origination separately.",
          "Compute the total you will repay, the monthly payment times the number of payments, and subtract the cash you will actually receive. That difference is the real price of the money, whatever the rate line says.",
          "Convert to one unit: solve the payment stream against the amount received as a diminishing balance rate, then annualize it. The sections above show the full arithmetic on all three published samples.",
          "Compare that single figure with every debt you carry, converted the same way. The multiple loan app installments guide walks the conversion on loan app statements, and the same method prices a credit card or a Home Credit installment.",
          "Decide the term on the payment your worst month can carry, not the one that looks smallest, and remember the flat fee structure: stretching the term extends the months the fee charges, it does not dilute it."
        ],
        "subheadings": null
      },
      {
        "heading": "If an Atome Cash balance already sits in your payoff plan",
        "paragraphs": [
          "A fixed installment with an end date feels like the comfortable debt, and comfort is not cheapness. The Home Credit, SSS, and credit card plano guide runs the full Tagalog walkthrough of ranking a fixed installment against a card and a government loan in one unit, and the rule it lands on holds here: convert first, rank second, never rank by the size of the monthly payment. An Atome Cash payment of 4,283.33 looks smaller than a 5,000 peso card minimum, and at the computed mid scenario it costs more per month of delay than the card does.",
          "Two features shape where this loan ranks. The fee loaded structures convert to effective rates in app loan territory, 5 to 10 percent a month, which puts them near the top of almost any payoff queue next to a capped card or a government loan. And the late structure gives no pause: a card under pressure can drop to its minimum for one cycle, while a missed Atome payment starts a 5 percent per month penalty on the overdue principal on top of the full scheduled payment. When the budget is tight, the loan that cannot flex deserves the extra peso.",
          "The BillEase interest rate guide and the Tala and GCredit comparison guide cover the other BNPL and app loan side of this comparison, and the full lender comparison ranks the whole set in one table. If the Atome balance is one of four or five app loans, the ranking exercise in the multiple loan app installments guide is the fastest way to see which of them is actually hurting you most."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "See your own payment inside a full plan",
        "paragraphs": [
          "The tables above use round amounts because that is what a published sample can do. Your situation has a specific approved fee structure, a specific set of balances the loan sits next to, and a specific monthly budget, and whether the loan helps depends on all three at once. The free plan in the Goodbye Debt app takes your real debts, an Atome Cash installment alongside the card, the app loans, and everything else, and reports the payoff order, the projected debt free date, and the interest each ordering costs, before anything is signed or paid."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "What interest rate does Atome Cash charge?",
        "a": "The published bands are wide: interest of 0 to 6 percent per month based on the loan amount, plus either a loan facilitation fee of 0 to 10 percent or a loan origination fee, one of the two per loan structure, charged monthly on the principal. The product page says rates start from 1 percent and the app store listings say as low as 1.75 percent a month with an APR not more than 36 percent. The price is the sum of the two lines on your own offer, not either headline number."
      },
      {
        "q": "How much is the monthly payment on an Atome Cash loan?",
        "a": "It is the principal plus every monthly charge on the principal, divided across the term, on the company's own published formula. On the help center's 1,000 peso sample that is 226.67 per month for 6 months at the printed 6 percent total; on the store's 3,000 peso sample it is 508.75 for 6 months. Your own Repayment Plan in the app shows the exact payment before you confirm, and the total cost check above takes under a minute."
      },
      {
        "q": "Why is my Atome Cash offer more expensive than the advertised 1.75 percent?",
        "a": "Because the advertisement quotes the interest line alone. The published facilitation fee of up to 10 percent of principal per month rides on top, and the help center's own 6 month sample charges 6 percent of principal per month in total against bullets naming only 3. On a 20,000 peso loan at 1.75 percent interest plus 3 percent facilitation, the implied effective cost is about 7.67 percent a month, more than four times the label. Price the total payments against the cash received, never the rate line."
      },
      {
        "q": "What happens if I miss an Atome Cash payment?",
        "a": "The published late fee is 5 percent per month on the overdue principal, which on a 5,000 peso overdue balance is 250 pesos in the first month, repeating every month the balance stays overdue. The help center adds that late payments can affect your credit score and your ability to use future loan services. There is no published minimum payment option: the full scheduled payment stays due."
      },
      {
        "q": "Is Atome Cash cheaper than a credit card?",
        "a": "The published samples span both answers. The store sample implies about 0.50 percent effective a month, which beats the BSP card cap of 3 percent; the help center's 6 month sample implies about 9.56 percent, which loses to the card by more than three times. Your offer's fee structure decides which side it lands on, so run the conversion in the sections above before any consolidation move."
      },
      {
        "q": "Is Atome Cash the same as the Atome Card?",
        "a": "No, and the difference changes the math completely. The Atome Card is the buy now, pay later product: 0 percent interest for up to 40 days on purchases, with optional 3 or 6 month installments priced separately. Atome Cash lends you actual money upfront and charges monthly interest plus a facilitation or origination fee. A purchase deferred on the Card inside the 40 day window costs nothing; the same amount taken as Cash starts charging from day one."
      }
    ],
    "ctaLead": "See your Atome Cash offer inside your payoff plan, free",
    "ctaSub": "A payment table uses round numbers. Your plan uses your real Atome Cash balance next to your card, Tala, GCredit, and BillEase debts, and reports the order that saves the most interest, the debt free date, and the cost of each ordering. Free on up to two debts, manual entry or a CSV, no bank linking."
  },
  {
    "slug": "gcash-loan-cost",
    "title": "What a GCash Loan Really Costs: GLoan, GGives, and GCredit",
    "description": "GLoan, GGives, GCredit, and Sakto priced in one table, the published sample that shows the monthly rate is charged flat, and what a 20,000 peso GLoan really costs on the money you receive.",
    "kicker": "The real GCash loan math",
    "tldr": "GCash publishes GLoan at 1.59 to 6.99 percent a month plus a 3 to 5 percent processing fee, GGives at 0 to 5.49 percent, and GCredit at 5 to 7 percent. The published sample implies a flat monthly charge, so a 20,000 peso GLoan at the ceiling computes to 11.53 percent a month on the money you actually receive.",
    "sections": [
      {
        "heading": "Three ways to borrow inside GCash",
        "paragraphs": [
          "The Borrow tab in the GCash app holds four products, and they are not interchangeable. GLoan puts cash in your wallet, from 500 up to 300,000 pesos per the help center, repayable in 1 to 24 months. GGives pays partner merchants for you while you pay GCash back in installments, from 1,000 to 125,000 pesos over 2 to 24 months. GCredit is a revolving line of up to 50,000 pesos that covers QR payments, bills, and online checkout when your wallet runs dry. GLoan Sakto is the micro version of GLoan, 100 to 300 pesos due in about three weeks. Two different companies stand behind these offers: Fuse Financing backs GLoan and GGives, and CIMB Bank powers GCredit.",
          "Every one of them prices the same way: a monthly rate that sounds small, a fee or a fee-like charge that arrives before or beside the rate, and a late fee schedule that compounds daily once you slip. The sticker rate is where the confusion starts, because a monthly rate is not an annual rate, and a flat monthly rate is not even the monthly rate you think you are paying. This guide converts all four products into the same units, using only figures GCash or its lender partners publish, plus clearly labeled computations where GCash publishes no worked example.",
          "One caution before the numbers. Every offer inside the app is personalized and not guaranteed. GCash reviews eligibility weekly, and the help center repeats on every product page that a high GScore or long usage history does not lock in an approval. The published rates are the boundaries of what GCash can charge you, not a quote."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "",
            "GLoan",
            "GLoan Sakto",
            "GGives",
            "GCredit"
          ],
          "rows": [
            [
              "What you get",
              "Cash in your wallet",
              "Cash, 100 to 300 pesos",
              "GCash pays the merchant, you pay in installments",
              "A revolving line for QR, bills, and online checkout"
            ],
            [
              "Amount",
              "500 to 300,000 pesos",
              "100 to 300 pesos",
              "1,000 to 125,000 pesos",
              "Up to 50,000 pesos"
            ],
            [
              "Term",
              "1 to 24 months",
              "About 21 days",
              "2 to 24 months",
              "Billed monthly, interest by the day"
            ],
            [
              "Published monthly rate",
              "1.59 to 6.99 percent",
              "0 percent",
              "0 to 5.49 percent",
              "5 to 7 percent per the help center, 3 to 7 percent per the CIMB sheet"
            ],
            [
              "Fee on top",
              "3 to 5 percent processing, deducted from proceeds",
              "3 to 15 percent, added at repayment",
              "None published",
              "None published"
            ],
            [
              "If you pay late",
              "1 percent per missed due date, plus 0.15 percent a day on terms over 3 months",
              "1 percent per missed due date",
              "1 percent per missed due date, plus 0.15 percent a day",
              "Ladder: 200 to 1,500 pesos cumulative"
            ]
          ]
        }
      },
      {
        "heading": "GLoan: the published rate card, line by line",
        "paragraphs": [
          "The GLoan fees page in the GCash help center publishes the whole structure in one table, and it is worth reading line by line because the interesting numbers are not the interest.",
          "The interest rate is 1.59 to 6.99 percent per month, set by your eligibility and the payment term you choose. The processing fee is 3 to 5 percent of the loan amount, and it is deducted from the amount you receive, which means a 20,000 peso loan at the 3 percent fee disburses 19,400 pesos while the interest bills against the full 20,000. The late payment fee is 1 percent of your loan amount every time you miss a due date. On top of that sits a daily late fee of 0.15 percent per day, which the help center says applies strictly to loan terms longer than 3 months. The limits page adds the term range, 1 to 24 months, and notes that some users see a small 100 to 500 peso offer due 21 days after disbursement, which is the Sakto structure appearing inside the main product.",
          "Three details deserve a flag. First, the amount ceiling: the help center table says 500 to 300,000 pesos, while GCash's own marketing page for GLoan still carries an up to 150,000 headline and an up to 125,000 line in its body text. The help center table is the current published figure, the marketing page has not caught up, and the offer screen in your app is the binding number either way. Second, disbursement is fast: the application page says the loan lands in your wallet within 24 hours after you complete the steps, which is the product's real selling point. Third, the fee comes off the top, so every effective rate you compute on GLoan has to use the money you received, not the money you borrowed. We will do exactly that below."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The published sample that proves the rate is flat",
        "paragraphs": [
          "GCash does not publish a worked GLoan example, but it publishes one for GGives, its installment sibling, and the sample is the most revealing number in the whole product family. The fees page shows a purchase of 10,000 pesos on June 10, a 6 month term, and a monthly payment of 2,015.67 pesos.",
          "Run the arithmetic and the structure falls out. Six payments of 2,015.67 total 12,094.02, so the interest is 2,094.02 pesos. Divide that by the original 10,000 and by 6 months and you get 3.49 percent per month, charged on the original purchase amount for every month of the term, not on the shrinking balance. The sample reconciles to the centavo, which is the tell of a published formula rather than a coincidence.",
          "Why does flat versus declining matter that much? On a declining balance loan, each payment retires principal, so interest is charged on less money every month. On a flat rate, you keep paying the full rate on the full principal even after you have paid half of it back. The same 3.49 percent flat works out to an effective 5.72 percent per month on the declining balance, and 94.9 percent compounded annually (computed from the published sample). That is the real price of money in the GCash installment engine, and it is why comparing GCash's sticker to a credit card's 3 percent monthly ceiling on a declining balance is an apples to oranges exercise until you convert both.",
          "The same flat logic is what makes long terms deceptive. The same 10,000 peso purchase at the same 3.49 percent flat over 12 months costs 4,188 pesos in interest instead of 2,094, exactly double, while the monthly payment drops from 2,015.67 to about 1,182. The monthly bill looks lighter and the total cost doubles. Your GGives dashboard shows the exact installment before you confirm, so the number is always available, it just is not annualized for you."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "What a 20,000 peso GLoan costs, computed at both ends",
        "paragraphs": [
          "GLoan publishes rate boundaries but no worked sample, so this section computes one, with the assumption stated. The scenario: 20,000 pesos, 12 monthly payments, the 3 percent processing fee (600 pesos, leaving 19,400 pesos in your wallet), and interest charged flat on the full principal every month, the structure the GGives sample proves for the installment engine and the structure consistent with GLoan's interest cashback, which refunds only future unused months.",
          "At the published floor of 1.59 percent per month, interest totals 3,816 pesos, the monthly payment is 1,984.67, and the total repaid is 23,816. On the 19,400 you actually received, that is an effective 3.31 percent per month, 47.7 percent compounded annually (computed). At the published ceiling of 6.99 percent per month, interest totals 16,776 pesos, the monthly payment is 3,064.67, and the total repaid is 36,776. On the same 19,400 of proceeds, that is an effective 11.53 percent per month, 270.6 percent compounded annually (computed).",
          "Two things to take from the spread. The fee does real damage at short maturities and mild damage here, lifting the effective rate about 0.4 points above the sticker at the floor. The ceiling is the shock: 6.99 percent flat per month is not a little more than a card, it is an effective monthly cost near the territory of the app based lenders, 11.53 percent on real proceeds, before any late fee. And because the structure is flat, neither scenario ever gets cheaper as you pay down the balance; the only lever is paying the whole thing off early, which GLoan rewards with its interest cashback rather than an interest recalculation.",
          "If your offer screen shows a rate between the two ends, the same method converts it: interest equals amount times monthly rate times months, monthly payment equals the total divided by the months, and the effective rate is what you get when you solve against the disbursed amount. Or skip the algebra and put the real numbers into a payoff plan that does it for you."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "GGives: installments with the same late fee teeth",
        "paragraphs": [
          "GGives is the buy now, pay later product: GCash pays the partner merchant, you pay GCash in 2 to 24 monthly installments, up to 5 active GGives loans at once if you are eligible, with 1,000 to 125,000 pesos of buying power. Interest runs 0 to 5.49 percent per month depending on your eligibility and term, and the zero end is real, merchants and GCash run 0 percent installment promotions regularly.",
          "The late fee is where GGives gets expensive, and GCash publishes the exact formula. Miss a due date and you owe 1 percent of your loan amount for each missed due date, plus 0.15 percent of your outstanding balance per day until you pay. The help center's own sample: a 10,000 peso purchase from June 10 on a 6 month term, monthly due every 10th, 2,015.67 a month. Miss the August 10 payment and pay on August 15, and the fee is 1 percent of 10,000, which is 100, plus 0.15 percent of the 8,333.33 outstanding balance times 5 days, which is 62.50. Total 162.50 pesos for five days late, and it reproduces exactly.",
          "Read that formula again, because it stacks. The 1 percent is per missed due date, so a payment two months behind can carry two 1 percent hits, and the 0.15 percent daily rider runs on the outstanding balance the whole time you are late. At 0.15 percent a day, five weeks of delinquency adds about 5 percent of the balance before you count the per-due-date charges. The zero interest installment is only zero while every due date is met.",
          "Payment mechanics matter here too. The GGives terms say payments made through banks or over the counter channels should be completed at least 3 days before the due date, because your GCash wallet is the fallback and it gets auto deducted if the external payment does not post in time. Payments apply to fees and penalties first, then interest, then principal, so a late fee never quietly evaporates when you pay."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "GCredit: the line that charges by the day",
        "paragraphs": [
          "GCredit works differently from the other three, and its help center pricing changed recently enough that older articles, including our own Tala comparison, carry a stale figure. The current published range is 5 to 7 percent per month, set by how active you are on GCash, with the help center noting that more usage can push your rate down. CIMB's product disclosure sheet, the document behind the product, states the band as 3 to 7 percent monthly, prorated to the number of days you hold the balance. Both figures are published, the help center is current as of today, and the disclosure sheet is dated earlier, so quote them as a range with sources rather than one number.",
          "Interest starts the day after you use the line, and it is prorated daily: the daily rate is the monthly rate divided by 30. The help center's sample reproduces exactly: borrow 1,000 pesos on October 1 at the 5 percent rate, pay on October 10, nine days of borrowing, 1,000 times 5 percent divided by 30 times 9 equals 15 pesos, total due 1,015. The same day you pay, the same day you borrowed, nothing accrues, and the page says so explicitly: pay your GCredit dues on the transaction day and no interest is charged.",
          "The credit line runs up to 50,000 pesos, and the product carries no fees as published, which makes its late structure the only cost trap. The disclosure sheet sets a minimum amount due of 10 percent of unpaid charges plus interest and penalty fees, and a late fee ladder that steps with how many days you are past due: 200 pesos for 1 to 30 days late, 300 more at 31 to 60, 400 more at 61 to 90, and 600 more beyond 90, for cumulative totals of 200, 500, 900, and 1,500 pesos. Their worked example: 10,000 pesos at 3 percent for a full 30 days is 300 pesos of interest, amount due 10,300, minimum due 1,300. That reproduces exactly too.",
          "The practical read: GCredit is the cheapest money in the app for a balance you clear inside a billing cycle, and it has no origination fee at all. Held for months, it is 5 to 7 percent a month compounding by the day, which is expensive money by any annualized standard."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "GLoan Sakto: the micro loan that trades interest for a fee",
        "paragraphs": [
          "GLoan Sakto sits at the bottom of the range and inverts the structure: 100 to 300 pesos, zero interest, due 21 days after disbursement. The cost is a processing fee of 3 to 15 percent, shown as a fixed peso amount, and unlike the main GLoan fee it is not deducted from what you receive, it is added to your total amount due at repayment. Miss a due date and the late fee is 1 percent of the loan amount each time. There is no daily late fee rider on Sakto.",
          "Do the math on the worst published case: 300 pesos with a 15 percent fee costs 45 pesos to borrow for three weeks. Annualized that is dramatic, but on absolute pesos it is the price of a soft drink, and for an emergency jeepney fare week it may be the cheapest formal credit in the country at that ticket size. The honest framing: Sakto's fee structure is expensive per peso per year and trivial per event, which is exactly the trade you want at 300 pesos and exactly the trade you do not want scaled up to 20,000."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "How to qualify and apply for a GCash loan",
        "paragraphs": [
          "All three products share one gate: you either see an offer in the app or you do not, and GCash says plainly that offers are not guaranteed. The published eligibility for GLoan and GGives: a Filipino citizen, 21 to 65 years old, a fully verified GCash account, a valid government ID, a verified GCash email, and active use of the app. GCredit tops out at age 64. Everything runs on Philippine mobile numbers only, and GCash reviews eligibility weekly, so unlocking products means using Pay Bills, Buy Load, Cash In, Send Money, GInsure, and GInvest while staying clean on every existing GCash loan account.",
          "Applying for GLoan takes a few screens: tap Borrow, select GLoan, check your offer, enter an amount in 500 peso increments, choose the term, pick a loan purpose, review the disclosure statement, and confirm with the code sent to your number. The money lands in your wallet within 24 hours per the help center, and a face scan may be required. GGives activates similarly from the Borrow tab, and GCredit activates from Borrow as well. One rule worth internalizing before you apply for anything: any overdue balance on GLoan, GGives, GCredit, or Borrow Load blocks a new GLoan application, so the four accounts share one reputation inside GCash."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "How to pay, and how paying early pays you back",
        "paragraphs": [
          "GLoan dues can be paid three ways. The dashboard is the fast one: tap Pay Now, review the dues breakdown, pay, and it reflects instantly. Pay Bills works too, under the Fuse Financing, Inc. biller with your Loan Account ID, posting within 3 business days. Offline partners cover you without the app: BPI and Metrobank take the Loan Account ID, BDO and Bayad Center take your GCash registered mobile number, and those post within 3 business days. Your Loan Account ID comes from the Welcome to GLoan email's payment schedule file. The terms apply payments to fees and penalties first, then interest, then principal, the same order GGives uses.",
          "The early payment rule is the best consumer feature in the whole family, and the details decide whether you get it. Pay your entire GLoan balance at least 1 month before your due date and GCash returns the interest for the future months you are skipping, as an interest cashback that appears in Transactions within 24 hours, no SMS, check the App Inbox. The published examples show exactly how the boundary works on a 5 month loan availed June 8: pay in full on July 7, one day before the July 8 due date, and four future months, August through November, come back to you. Pay on July 10 instead and the August cycle has partially started, so only three months come back. Pay on November 5, in the same month as the final due date, and there are no full unused months, so nothing comes back. Past months' interest is never refunded, so the cashback rewards decisiveness, not partial early payments. Fully paying early may also reset your loan limit for the next borrow, though GCash marks that as a review outcome, not a promise.",
          "On GGives there is no equivalent cashback publish, and the terms point the other way: external payments need to land 3 days before the due date, and excess payments roll to the next installment. GCredit rewards early payment structurally, since interest is prorated by the day, so clearing the balance early simply stops the daily accrual."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Where a GCash loan belongs in a payoff plan",
        "paragraphs": [
          "Every GCash product prices in a monthly rate, and two of them charge that rate flat on the original amount, which means the number on the offer screen understates the annual cost by a wide margin. That is not a reason to avoid the app, it is a reason to rank it correctly against your other debts. A GGives balance at an implied 3.49 percent flat is an effective 5.72 percent monthly; a GCredit balance accrues 5 to 7 percent monthly by the day; a ceiling priced GLoan runs 11.53 percent effective on proceeds (all computed above from published figures). Next to a credit card at the 3 percent monthly cap, or a bank personal loan in the low twenties annualized, most GCash balances belong behind the card in avalanche order but ahead of nothing.",
          "The comparison set is already built across this series: the Tala versus GCredit piece converts the app lenders to one unit, the multiple loan app installments guide shows how to tell which installment is actually hurting you most, the BillEase and Cashalo cost pieces do the same published sample reproduction for their lenders, and the full lender comparison lines the whole market up side by side. If GCash debt is one of several you carry, put the real balances and real rates into the free plan and let the order come from the arithmetic. The flat structures are exactly the kind of debt that looks tame in a list and costs the most interest per month in reality."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "What is the GLoan interest rate?",
        "a": "GCash publishes 1.59 to 6.99 percent per month, set by your eligibility and the term you choose, with a processing fee of 3 to 5 percent deducted from your proceeds and a 1 percent late fee per missed due date. There is no published worked sample, so the only rate that matters is the one on your offer screen, and the app shows the exact monthly due before you confirm."
      },
      {
        "q": "What is GCredit's interest rate?",
        "a": "The GCash help center currently publishes 5 to 7 percent per month based on your GCash activity, prorated daily at the monthly rate divided by 30. CIMB's product disclosure sheet states 3 to 7 percent monthly. Both are published figures; the help center range is the current one as of this writing, and paying on the same day as the transaction accrues nothing."
      },
      {
        "q": "Is GGives really zero interest?",
        "a": "Zero percent is the floor of a 0 to 5.49 percent monthly range, offered case by case and often tied to merchant promotions. The published 10,000 peso sample implies a 3.49 percent flat monthly charge for a mid range offer. Even a true 0 percent installment is only zero while you pay on time: the late fee of 1 percent per missed due date plus 0.15 percent of the outstanding balance per day applies regardless of your interest rate."
      },
      {
        "q": "How much GCredit can you get with a 400 GScore?",
        "a": "GCash publishes no mapping from GScore to credit line, so no honest table exists. What is published: the line runs up to 50,000 pesos, offers are reviewed weekly, and a fully verified, active account is the published eligibility floor. The limit on your screen under Borrow, then GCredit, is the only binding number, and it can move in either direction as your usage changes."
      },
      {
        "q": "How do you pay a GLoan or a GGives loan?",
        "a": "For GLoan: pay instantly in the Borrow tab's dashboard, through Pay Bills under the Fuse Financing, Inc. biller, or at offline partners like BPI, Metrobank, BDO, and Bayad Center using your Loan Account ID or GCash registered mobile number. Biller and partner payments post within 3 business days. For GGives, pay inside the app from your GGives dashboard, and if you pay through a bank or an over the counter channel, complete it at least 3 days before the due date so your wallet is not auto deducted."
      },
      {
        "q": "What happens if you miss a GCash loan payment?",
        "a": "GLoan charges 1 percent of the loan amount per missed due date plus 0.15 percent per day on terms longer than 3 months; GGives charges the same 1 percent plus the same daily rider with no term limit; GCredit steps through a ladder that reaches 1,500 pesos in cumulative late fees past 90 days. Overdue balances also block new offers across all your GCash loan accounts, and GCash's collections partners may contact you by call, SMS, or email about the unpaid balance."
      }
    ],
    "ctaLead": "Rank your GCash loan against every debt you owe, free",
    "ctaSub": "A rate table uses stickers. Your plan uses your real GLoan, GGives, or GCredit balance next to your card, Tala, and BillEase debts, converted to the same unit, and reports the order that saves the most interest, the debt free date, and the cost of each ordering. Free on up to two debts, manual entry or a CSV, no bank linking."
  },
  {
    "slug": "juanhand-review",
    "title": "JuanHand Review: Interest Rates, Fees, and How It Compares",
    "description": "The published JuanHand example priced to the centavo, the three places the company disagrees with itself about the 10 percent service fee, and what the loan costs next to your card, GLoan, and Tala.",
    "kicker": "The real JuanHand loan math",
    "tldr": "JuanHand's own listings price a 10,000 peso, 91 day loan at 12 percent a year interest plus a 10 percent service fee, 11,299.17 all in. Solved against the money you receive, that example costs about 6.37 percent effective a month. The fee line is the price, and the fee line is also where the company's own pages disagree.",
    "sections": [
      {
        "heading": "What JuanHand is and who runs it",
        "paragraphs": [
          "JuanHand is a cash loan app in the Philippines, operated by Wefund Lending Corp. The company publishes its SEC Registration No. CS201825672 and Certificate of Authority No. 2844 in the header of every page on its website and in both app store listings, which is the first check any lender review should run and this one passes. The site also states that the company is compliant with the SEC, the National Privacy Commission, and the AMLC, and points borrowers to the Disclosure Statement before any transaction. Those are the company's own claims, and the registration numbers are the verifiable part of them.",
          "The scale claims are large: 116 billion pesos in disbursed capital, 20.1 million active users, 63 million total transactions, over 33 million users served. Treat those as the company's own marketing figures. The independently countable numbers are the store listings: 10 million plus downloads on Google Play with a 4.7 rating from about 277,000 reviews, and a 4.6 rating from about 80,000 ratings on the App Store, with the Play listing updated October 29, 2026.",
          "The product itself is short term cash lending. The store listings publish a loan amount of 2,000 to 50,000 pesos and a loan term of 91 to 180 days. The website's own borrowing page shows a slider from 1 to 12 months with the headline up to 50,000 pesos, and both pages say the final amount and repayment details appear in the app. The two terms do not match, and the honest reading is that the store disclosures are the regulated documents while the website slider is marketing; the section below walks every published number, including the ones that disagree."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The published numbers, straight from the sources",
        "paragraphs": [
          "JuanHand publishes its pricing in three places, and they line up on the structure but not on every line item.",
          "From the Google Play listing, fetched November 16, 2026:",
          "From the App Store listing, fetched the same day:",
          "From the website, juanhand.com:",
          "Three of those lines cannot all be true at once, and the next two sections price each of them."
        ],
        "bullets": [
          "Borrow up to 50,000 pesos",
          "Interest rate as low as 0.025 percent, with no period published next to the figure",
          "A first loan promotion: apply now for a chance to enjoy your first installment interest free",
          "Zero processing fees on all loans, stated in the FAQ section, and the fraud page says JuanHand will never ask for processing fees or service charges",
          "A borrowing page slider offering terms from 1 to 12 months"
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The company's own example, reproduced to the centavo",
        "paragraphs": [
          "The Play listing's example is the most complete published picture of the product, so start by checking its arithmetic. Interest: 10,000 times 12 percent is 1,200 pesos for a full year; 91 days of it is 1,200 times 91 over 365, which computes to 299.18 pesos. The listing prints 299.17, a one centavo truncation, which is as close to exact as a published example usually gets. The service fee: 10 percent of 10,000 is 1,000 pesos, exact. Total repayment: 10,000 plus 299.17 plus 1,000 is 11,299.17, exact as printed. Monthly repayment: 11,299.17 over 3 is 3,766.39, exact as printed. The example computes.",
          "Notice what the structure is. The interest is simple interest on the original principal for the days held, the same structure Tala's disclosure uses and the same structure the GCash GLoan math uses, not a diminishing balance rate like a bank loan or a Pag-IBIG amortization. And the service fee is a flat one time charge added to the repayment, not a monthly fee like Atome's facilitation charge. One fee, charged once, equal to a tenth of the principal.",
          "Now check the App Store's version of the same example. Same loan, same rate, total payment 10,299.17 pesos: the service fee is gone. Nothing on the App Store listing mentions a fee at all. One company, two stores, one product, and the two published prices differ by exactly the 1,000 peso service fee. The Play listing is the priced document, and anyone comparing JuanHand on the App Store alone would price the product at a third of its Play listed cost."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The three published pictures of the fee",
        "paragraphs": [
          "Put the fee lines side by side, because this is the single most important thing a JuanHand review can tell you:",
          "The same company publishes three different prices for the same loan on the same day. The website's own scam warning says JuanHand will never ask for processing fees, which is a statement about scammers, not a pricing schedule, but the FAQ line beside it reads like one. The Play listing is the only place where the example actually includes a fee, and a fee of 10 percent of principal charged once is not a rounding error: on this example it is 77 percent of the total cost of the loan.",
          "The practical rule is the one every guide on this site repeats: the app's own offer screen, the Disclosure Statement the company itself points to, is the price. Whatever the website says, expect the service fee line to exist, because the company's most detailed published example includes it."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Where published",
            "The fee line, as published",
            "What it does to the 10,000 peso example"
          ],
          "rows": [
            [
              "Website FAQ",
              "Zero processing fees on all loans",
              "Total cost 299.17"
            ],
            [
              "App Store listing",
              "No fee line published",
              "Total payment 10,299.17"
            ],
            [
              "Google Play listing",
              "Service fee 10 percent, one time",
              "Total repayment 11,299.17"
            ]
          ]
        }
      },
      {
        "heading": "What a JuanHand loan really costs",
        "paragraphs": [
          "The way to make one number out of this is the unit every lender guide on this site uses: solve the payment stream against the cash you actually receive as a diminishing balance rate, then annualize it.",
          "On the Play example, you receive 10,000 pesos and repay 3,766.39 pesos a month for 3 months. Solving that stream gives an effective cost of about 6.37 percent a month, which compounds to about 110 percent a year. On the App Store version with no fee, the same loan solves to about 1.49 percent a month, about 19 percent a year. The fee moves the price of the same loan by more than four times.",
          "At the published maximum, a 30 percent APR on the same 91 day loan produces interest of 747.95 pesos, and with the 10 percent service fee the repayment becomes 11,747.95 pesos over 3 payments, which solves to about 8.51 percent effective a month, about 166 percent compounded a year. That is the worst published case, and it is worth knowing before an emergency makes the decision for you.",
          "A flat framing makes the same point without annuity math: the Play example costs 1,299.17 pesos on 10,000 for 3 months, which is 4.33 percent of the principal per month charged flat, plus the note that you repay in installments while the interest accrues on the full principal the whole 91 days.",
          "For context, the small loan caps the SEC published in Memorandum Circular No. 14, Series of 2025, reported when they were issued in December 2025 and effective April 1, 2026 on new, renewed, or restructured loans of 10,000 pesos or less over terms of up to four months: a nominal interest cap of 6 percent a month, an effective interest rate cap of 12 percent a month that includes fees, a penalty cap of 5 percent a month, and a total cost cap of 100 percent of the amount borrowed regardless of how long the loan stays outstanding. The published JuanHand example, 10,000 pesos over 3 months, sits inside that scope, and its computed 6.37 percent effective monthly cost sits inside the 12 percent ceiling with room to spare. The caps are context, not a promise about any specific offer."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Who can apply, and what you need",
        "paragraphs": [
          "The two store listings publish the eligibility lines with one small difference:",
          "The website's FAQ lists the acceptable IDs: SSS, TIN, UMID, driver's license, passport, postal ID, PRC, voter's, GSIS, PhilHealth, and the national ID. One ID is the whole document requirement, which is the appeal and the risk of this product class: the bar to borrow is a phone number, an ID, and a claimed income, and nothing in the published material describes income verification.",
          "The application steps as published: download the app, register with your mobile number, fill in your information, upload one valid ID, complete the process, and tap Apply Now. The site says approval comes as fast as 5 minutes, and the FAQ says you can check your real time application status in the app or through the customer service hotline."
        ],
        "bullets": [
          "18 years old and up, per Google Play; 18 to 60 years old, per the App Store",
          "Filipino citizen",
          "One government issued ID",
          "A stable income"
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Getting the money, and paying it back",
        "paragraphs": [
          "Disbursement runs through e-wallets and banks. The published e-wallet list is GCash, Maya, and GrabPay, and the bank list runs from BDO, BPI, Metrobank, Landbank, PNB, UnionBank, and Security Bank through CIMB, EastWest, RCBC, Robinsons Bank, and dozens of smaller institutions. The FAQ also says loan cash can be withdrawn through over the counter outlets nationwide. One Play listing line adds Coins PH to the receive list. You do not choose a payday visit; the money lands where your account points it.",
          "Repayment is the more important half for this guide. The published channels are 7-Eleven, GCash, RD Pawnshop, and M. Lhuillier, and the FAQ is specific about the mechanics: present your unique JuanHand repayment code and a valid Philippine government ID at the counter. The app also carries a Bill tab with the due amount, and the site's own repayment walkthrough ends with keep your proof of payment, which is advice worth taking with any lender whose posts you pay at a convenience store counter.",
          "One feature matters for planning: the limit path. The FAQ says your total available credit limit is automatically reviewed and likely increased after you fully repay, and the app carries an Increase Limit button where you can upload extra supporting documents. In other words, the product is designed to grow with repayment history. That is standard lending economics, and it cuts both ways: a clean repayment record raises your ceiling at exactly the moment your budget has proven it can carry the payment."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "What happens if you pay late",
        "paragraphs": [
          "Here the published record goes quiet. JuanHand publishes no penalty rate, no late fee ladder, and no grace period anywhere on its website or in either store listing. The SEC caps reported above apply a ceiling, not a schedule: for a covered loan, penalties cannot exceed 5 percent a month of the outstanding scheduled amount, and everything combined cannot exceed 100 percent of what you borrowed. Within those ceilings your actual late terms live in your loan agreement.",
          "The website does publish the collection posture, and it is worth quoting the claims as claims: the debt collection team follows standard ethical processes, will never visit you or your family in person for loan collection, and does not send private SMS or personal emails. App loan collection practices are the number one complaint theme in Philippine lending app reviews, so take the claim seriously, keep every message, and know that the published promise gives you something concrete to hold the company to."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "JuanHand next to your other debts",
        "paragraphs": [
          "The same comparison unit the other lender guides use: one month's cost on a 100,000 peso balance at the rate each lender actually accrues. The JuanHand rows solve from its own published examples. The anchors come from the guides that verified them at source, with the verification dates noted.",
          "Read the spread, not the rows: JuanHand's own published examples price it anywhere from cheaper than a capped credit card to within reach of an app loan stack, and the difference is almost entirely the 10 percent service fee plus the rate your profile gets. The GLoan, Atome, Tala, and Home Credit rows carry the same lesson in their own fee structures, which is why the full lender comparison guide exists."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Lender",
            "Rate as published or implied",
            "One month on a 100,000 balance"
          ],
          "rows": [
            [
              "JuanHand, App Store example implied",
              "1.49 percent a month effective",
              "1,490"
            ],
            [
              "Home Credit cash loan, published floor",
              "2.32 percent a month",
              "2,320"
            ],
            [
              "Credit card at the BSP cap",
              "3 percent a month",
              "3,000"
            ],
            [
              "Home Credit cash loan, average published EIR",
              "3.89 percent a month",
              "3,890"
            ],
            [
              "GCash GLoan, computed best case on proceeds",
              "3.31 percent a month effective",
              "3,310"
            ],
            [
              "Atome Cash Swak, 28 day sample implied",
              "5.44 percent a month effective",
              "5,443"
            ],
            [
              "JuanHand, Play example as published",
              "6.37 percent a month effective",
              "6,370"
            ],
            [
              "GCash GLoan, computed worst case on proceeds",
              "11.53 percent a month effective",
              "11,530"
            ],
            [
              "Tala",
              "11 to 12 percent a month effective",
              "11,000 to 12,000"
            ],
            [
              "JuanHand, computed at 30 percent APR plus the 10 percent fee",
              "8.51 percent a month effective",
              "8,510"
            ]
          ]
        }
      },
      {
        "heading": "When a JuanHand loan makes sense",
        "paragraphs": [
          "The published shape of the product suggests three honest use cases. First, bridging a genuine one time gap smaller than your next sure inflow, where the 91 day minimum term ends quickly and the total peso cost, fee included, stays known and bounded. Second, retiring something worse: against Tala at 11 to 12 percent a month effective, even the expensive computed JuanHand row wins by a wide margin, and the debt consolidation guide runs that decision in full. Third, building a repayment record toward a bigger limit at a lender whose published example is cheaper than the alternatives you have.",
          "It makes less sense as recurring top up money. The term floor is 91 days, so there is no 30 day single cycle option the way shorter app loans offer; every borrow carries at least three months of scheduled payments. The service fee charges fully on day one whether you hold the money 91 days or 180, so extending the term dilutes nothing. And the limit growth mechanic is engineered to make the next loan feel earned, which is precisely the moment to run the conversion yourself instead of tapping apply."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "How to pay a JuanHand loan off faster",
        "paragraphs": [
          "The math of this loan gives you one clean lever: the interest is simple interest on the original principal for the days held, so every day earlier you clear it is a day of interest that never accrues. The service fee is fixed at disbursement and neither grows nor refunds by term, so the fee is a sunk cost the day you accept the loan; the interest is the part you still control.",
          "Three moves that fit this structure:",
          "Then do the same total cost check the sections above ran, on your own offer: payment times payments, minus cash received. Under a minute, and it catches every fee the rate line hides."
        ],
        "bullets": null,
        "numbered": [
          "Round every payment up and mark the extra against principal, then confirm the reduced balance in the app before the next due date, because simple interest on a smaller principal accrues less every remaining day.",
          "Clear it before the 180 day mark rather than letting a renewal stack, since the App Store listing describes the 180 day maximum as including renewal time, and a renewed fee is a second 10 percent event on the same borrowed money.",
          "If you are juggling JuanHand next to a card, a GLoan, and an app loan stack, rank them in one unit before you prepay anything: the multiple loan app installments guide walks the conversion, and the payoff order that saves the most interest is usually not the smallest payment."
        ],
        "subheadings": null
      },
      {
        "heading": "The scam warnings JuanHand itself publishes",
        "paragraphs": [
          "The site's fraud section is unusually specific, and it doubles as a checklist for any lender app: JuanHand will never ask for your OTP verification code, will never request private bank account details or payment outside the official in app channels, will never visit you or your family in person for collection, and does not send private SMS or personal emails. Official customer service numbers are published on the site, hours are Monday to Sunday, 9 in the morning to 6 in the evening, and the site asks you to cross check every message against those official channels.",
          "The context for those warnings is real: lending app impersonation scams are common enough in the Philippines that the company spends its homepage warning about them. The same discipline protects you on the pricing side. Anyone who calls you offering to process your JuanHand loan for a fee is exactly the middleman the site says does not exist, and the published fee that does exist, the 10 percent service fee, belongs to the company, not to anyone who texts you about it."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "See your own loans in one plan",
        "paragraphs": [
          "Published examples use round numbers. Your situation has your actual approved rate, your actual fee, and the other debts the payment competes with every month. The free plan in the Goodbye Debt app takes your real JuanHand installment alongside your card, your GLoan, your Tala, and everything else, converts them to the same unit, and reports the payoff order that saves the most interest, the projected debt free date, and what each ordering costs. Free on up to two debts, manual entry or a CSV, no bank linking."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "Is JuanHand legit and SEC registered?",
        "a": "The operator is Wefund Lending Corp., publishing SEC Registration No. CS201825672 and Certificate of Authority No. 2844 on its website and both app store listings, and the site claims compliance with the SEC, the NPC, and the AMLC. Registration is the floor, not the review: read the Disclosure Statement the company itself points to before any transaction, and price the total repayment against the cash received."
      },
      {
        "q": "How much is JuanHand's interest rate per month?",
        "a": "The website advertises rates as low as 0.025 percent with no period published beside the figure. The store listings publish a maximum APR of 30 percent and a worked example at 12 percent a year, which is about 1 percent of the principal per month charged flat on the days held. With the 10 percent service fee included, the published example's all in cost solves to about 6.37 percent effective a month. Your profile decides your actual rate, and the offer screen decides your actual price."
      },
      {
        "q": "Does JuanHand charge a processing fee?",
        "a": "The company's own pages disagree. The website FAQ says JuanHand charges zero processing fees on all loans. The Google Play listing's worked example adds a 10 percent service fee of 1,000 pesos on a 10,000 peso loan. The App Store example includes no fee. The most detailed published document, the Play listing, is the one that prices the fee, so plan for it to exist and verify the line on your own offer before confirming."
      },
      {
        "q": "How fast does JuanHand approve and release a loan?",
        "a": "The site says approval comes as fast as 5 minutes after the one ID application. Disbursement goes to GCash, Maya, GrabPay, or a long list of banks, with over the counter cash withdrawal available nationwide. Actual arrival time depends on the disbursement channel, and the app shows the real time application status."
      },
      {
        "q": "What happens if I miss a JuanHand payment?",
        "a": "No penalty rate, late fee ladder, or grace period is published anywhere in the company's own materials. For small loans the SEC's reported caps apply: penalties capped at 5 percent a month of the outstanding scheduled amount, and total cost capped at 100 percent of the amount borrowed, from April 1, 2026 on new, renewed, or restructured loans. The site states that collection follows standard ethical processes with no personal visits and no private messaging, and asks you to verify every message against its official channels."
      },
      {
        "q": "Can I increase my JuanHand loan limit?",
        "a": "Yes, by two published routes: the limit is automatically reviewed and likely increased after you fully repay, and the app's Increase Limit button lets you upload extra supporting documents to raise the ceiling manually. The limit growth is why the payoff order matters before you borrow again: a clean close on the cheapest debt you owe does more for your budget than a bigger ceiling on the most expensive one."
      }
    ],
    "ctaLead": "Rank your JuanHand loan against every debt you owe, free",
    "ctaSub": "A review uses published samples. Your plan uses your real JuanHand installment next to your card, GLoan, Tala, and Atome debts, converted to the same unit, and reports the order that saves the most interest, the debt free date, and the cost of each ordering. Free on up to two debts, manual entry or a CSV, no bank linking."
  },
  {
    "slug": "pagibig-mp2-interest-rate",
    "title": "Pag-IBIG MP2 Interest Rate: 2011 to 2025 and vs Paying Debt First",
    "description": "The MP2 dividend for 2025 is 7.12 percent tax free. Every declared rate since 2011, the payout rules that shape what it is worth, and the math that says which debts to clear before you save.",
    "kicker": "Every MP2 rate since 2011",
    "tldr": "The MP2 rate for 2025 is 7.12 percent a year, tax free, declared on February 27, 2026. The 2026 rate is not out yet. MP2 has paid between 4.63 and 8.11 percent a year since 2011. If you owe a credit card, a GLoan, or a bank personal loan, pay that first: those debts cost 19 to 43 percent a year.",
    "sections": [
      {
        "heading": "What the MP2 rate actually is",
        "paragraphs": [
          "MP2, the Modified Pag-IBIG 2 Savings Program, is a voluntary savings facility run by the Home Development Mutual Fund, the government agency everyone calls Pag-IBIG Fund. It sits on top of your regular Pag-IBIG membership savings, which are mandatory. MP2 is optional, separate, and pays a higher declared return.",
          "The word \"interest\" is a slight misnomer that every search engine has adopted, including this page's title. MP2 does not pay fixed interest. It pays a dividend: your share of Pag-IBIG Fund's annual net income. Philippine law requires the Fund to return at least 70 percent of its annual net income to members as dividends, and the board declares the exact rate once a year, usually in late February, for the year that just closed.",
          "Three consequences follow from that structure, and they matter more than the headline number:",
          "For 2025, the Fund declared 64.34 billion pesos in total dividends, a record, equal to a 98.6 percent payout ratio against 65.28 billion pesos in net income, far above the 70 percent floor. Regular Pag-IBIG savings earned 6.62 percent for 2025, up from 6.60 percent in 2024, and MP2 earned 7.12 percent, up from 7.10 percent."
        ],
        "bullets": null,
        "numbered": [
          "The rate is declared after the fact. The 7.12 percent for 2025 was announced on February 27, 2026, at the Fund's Chairman's Report. When you save during 2026, nobody knows what your 2026 dividend will be yet. It will be declared around February 2027.",
          "The rate is not guaranteed. MP2 paid 8.11 percent in 2017 and 5.79 to 6.00 percent in 2021, depending on the source you read. Any plan that assumes 7.12 percent every year is a plan built on a number Pag-IBIG has never promised.",
          "The dividends are tax free. MP2 earnings are exempt from the 20 percent withholding tax that applies to ordinary bank deposit interest. A 7.12 percent MP2 dividend is worth more after tax than a 7.12 percent taxable deposit."
        ],
        "subheadings": null
      },
      {
        "heading": "MP2 dividend rates year by year",
        "paragraphs": [
          "The table below is the complete declared history since the program's first full year. Rates are dividends declared for each calendar year, announced the following February or March.",
          "Three patterns are worth reading out of that table:",
          "One caution on reading history: the table shows what MP2 paid, not what it will pay. The 2026 rate will be declared around February 2027."
        ],
        "bullets": [
          "The floor keeps rising. The weakest years of the last decade, 2020 and 2021, still paid more than 6 percent. The early years of the program, 2011 to 2014, paid in the 4.6 percent range and have never been seen again.",
          "Averages you can plan around. Over the last 15 years the average declared rate is 6.30 percent a year. Over the last 10 years it is 7.06 percent. Over the last 5 years, 2021 to 2025, it is 6.86 percent, which is exactly the number Pag-IBIG's own Japan service desk uses in its published MP2 sample computations.",
          "Fourteen straight years above 4.58 percent, fifteen straight years above regular bank savings. Major Philippine banks' regular savings accounts published rates in the 0.0125 to 0.50 percent range in the comparison table that has been live on Moneymax's MP2 guide since the 2022 to 2024 era. Even against that stale table, the gap is not close."
        ],
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Year",
            "Declared MP2 dividend rate"
          ],
          "rows": [
            [
              "2011",
              "4.63 percent"
            ],
            [
              "2012",
              "4.67 percent"
            ],
            [
              "2013",
              "4.58 percent"
            ],
            [
              "2014",
              "4.69 percent"
            ],
            [
              "2015",
              "5.34 percent"
            ],
            [
              "2016",
              "7.43 percent"
            ],
            [
              "2017",
              "8.11 percent, the all time high"
            ],
            [
              "2018",
              "7.41 percent"
            ],
            [
              "2019",
              "7.23 percent"
            ],
            [
              "2020",
              "6.12 percent"
            ],
            [
              "2021",
              "6.00 percent"
            ],
            [
              "2022",
              "7.03 percent"
            ],
            [
              "2023",
              "7.05 percent"
            ],
            [
              "2024",
              "7.10 percent"
            ],
            [
              "2025",
              "7.12 percent"
            ]
          ]
        }
      },
      {
        "heading": "The rules that shape what 7 percent is worth",
        "paragraphs": [
          "The rate is only half the product. These are the published program rules, as carried by the official Pag-IBIG Japan service desk page, and they change what the dividend is actually worth to you:",
          "That last bullet is the one most rate-first guides skip. MP2 is not a parking spot for money you might need. It is a five year commitment with a real exit penalty. Every peso you put in MP2 instead of a credit card payment is a peso locked away from your debt plan, at a return lower than the debt's cost."
        ],
        "bullets": [
          "Minimum 500 pesos per transaction. You can save in small, regular amounts; there is no large minimum to open.",
          "Five year maturity. Each MP2 account matures five years after opening. This is the single most important rule in the program.",
          "Two payout options. Choose annual dividend payout, where each year's dividend is credited out to your registered bank account, or compounded, where dividends stay in and earn more dividends. The payout option is fixed per account.",
          "Multiple accounts allowed. You can hold several MP2 accounts at once, each separately registered and funded, each with its own payout option and its own five year clock.",
          "A 20 million peso cap. Total remitted savings per member, across all MP2 accounts, is capped at 20 million pesos.",
          "A one time rollover. At enrollment, or before maturity, you can opt in to roll the entire matured amount, principal plus returns, into one additional five year cycle under the same payout option.",
          "Pre-termination is restricted and penalized. Early withdrawal is allowed for a defined list of grounds: total disability or insanity, separation from service by reason of health, death of the member or an immediate family member, retirement, permanent departure from the country, layoff or company closure, critical illness of the member or an immediate family member as certified by a physician, repatriation of an OFW member, or other grounds the board approves. Outside that list, early withdrawal costs 50 percent of all returns already earned. Under the compounded option the fee comes out of the returns; under the annual payout option 50 percent of the returns earned is deducted from your principal, and the current year's returns also carry the 50 percent fee."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The 2025 numbers, worked",
        "paragraphs": [
          "The 2025 declaration is the largest in the Fund's 45 year history. The published figures, all from the announcement coverage of February 27 to 28, 2026:",
          "The gap between MP2 and regular savings narrowed to half a percentage point: 7.12 versus 6.62. On 100,000 pesos that difference is 500 pesos a year. MP2's extra return is real but it is not dramatic in peso terms; the five year lock is what you are actually selling for it.",
          "The official Japan service desk publishes a sample computation at 6.86 percent, the 2021 to 2025 average: save 500 pesos a month for five years, 30,000 pesos of principal, and the published table shows 5,230.75 pesos in dividends for a total of 35,230.75 pesos. We restate that sample as published. Our own reproductions under two stated methods, annual crediting on the average running balance and monthly compounding at one twelfth the annual rate, both compute higher, 5,588.38 and 5,667.04 pesos respectively, so the official sample appears to use a more conservative crediting method than either. We flag the difference rather than silently adopt a number."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Figure",
            "2025 value"
          ],
          "rows": [
            [
              "Total dividends declared",
              "64.34 billion pesos"
            ],
            [
              "Payout ratio",
              "98.6 percent of net income"
            ],
            [
              "Net income",
              "65.28 billion pesos"
            ],
            [
              "Regular savings dividend rate",
              "6.62 percent"
            ],
            [
              "MP2 dividend rate",
              "7.12 percent"
            ],
            [
              "Membership savings collections",
              "160.41 billion pesos, a record"
            ],
            [
              "Voluntary savings within that total",
              "93.6 billion pesos"
            ],
            [
              "Housing loans released",
              "140.54 billion pesos to 90,727 families"
            ]
          ]
        }
      },
      {
        "heading": "MP2 or utang first? The math that decides",
        "paragraphs": [
          "Here is the comparison that matters for the reader with debt. Take one spare 1,000 pesos and ask where it does more work over the next year.",
          "Computed equivalents used above, from published figures: GLoan's published 1.59 to 6.99 percent a month compounds to 20.84 to 124.97 percent a year effective; the MPL form's 1.4583 percent a month on a diminishing balance compounds to 18.97 percent a year effective, against its published 10.5 percent a year framing; the 3 percent monthly finance charge most Philippine cards publish compounds to 42.58 percent a year effective, while the BSP ceiling framing is 36 percent a year.",
          "Read the table and the rule writes itself: every debt costing more than 7 percent a year beats MP2, and in the Philippine credit market that is nearly all of them. Credit cards, online loans, bank personal loans, BNPL plans, and even the government's own MPL all cost more per year than MP2 has ever declared. Paying them first is a guaranteed return at the debt's rate; MP2 is an unguaranteed return at a lower rate, delayed five years.",
          "The only close call in the table is the SSS salary loan at 8 percent a year. Its margin over MP2 is 0.88 points, and the case for keeping the loan and saving in MP2 instead rests on MP2 paying above 8 percent, which has happened once in 15 years (2017's 8.11 percent). But that trade buys you a 5 year lock and a 50 percent pre-termination fee on returns if your plans change, against a loan you could simply clear. Certainty is worth the 0.88 points here, and the forums agree: the recurring \"borrow from SSS and put it in MP2\" leverage idea surfaces on r/phinvest every year and gets talked down on rate uncertainty every time. The same logic applies on top of existing utang, only more strongly.",
          "So the working order for a person with debt:"
        ],
        "bullets": null,
        "numbered": [
          "Any debt above roughly 8 percent a year gets the spare pesos first. Cards, online loans, personal loans, MPL, Home Credit, BNPL: all of them.",
          "The one month buffer for emergencies comes before MP2, because MP2 money cannot come back without penalties before year five.",
          "MP2 starts when the expensive debt is gone. Against a clean slate, 7.12 percent tax free with a government fund behind it is a genuinely good place for medium term savings, and better than the savings accounts banks publish.",
          "Never borrow to save in MP2. The spread between an 8 percent loan and an unguaranteed 7.12 percent dividend is not a strategy; it is a coin flip wearing a calculator."
        ],
        "subheadings": null,
        "table": {
          "headers": [
            "Where the 1,000 pesos goes",
            "Annual effect",
            "Guaranteed?"
          ],
          "rows": [
            [
              "Into MP2 at the 2025 rate",
              "Earns 71.20 pesos, tax free",
              "No, the rate is declared yearly"
            ],
            [
              "Into regular Pag-IBIG savings",
              "Earns 66.20 pesos, tax free",
              "No, declared yearly"
            ],
            [
              "Onto a credit card at the BSP ceiling",
              "Saves 360 pesos of finance charges",
              "Yes, and it compounds in your favor"
            ],
            [
              "Onto a GCash GLoan balance at the published band",
              "Saves 208 to 1,250 pesos at the effective annual equivalents",
              "The band is published per user"
            ],
            [
              "Onto a Pag-IBIG Multi-Purpose Loan",
              "Saves about 190 pesos at the effective annual equivalent",
              "The monthly rate is fixed by the form"
            ],
            [
              "Onto a bank personal loan",
              "Saves about 287 to 295 pesos at published ACR or APR levels",
              "Yes, contractual"
            ],
            [
              "Onto an SSS salary loan",
              "Saves 80 pesos",
              "Yes, fixed rate"
            ]
          ]
        }
      },
      {
        "heading": "How to open an MP2 account",
        "paragraphs": [
          "Opening takes minutes and the requirements are light, which is why the program's popularity keeps climbing:"
        ],
        "bullets": [
          "Where: through Virtual Pag-IBIG, the Fund's online portal, or over the counter at any Pag-IBIG branch. The Fund's own officers pushed members toward Virtual Pag-IBIG accounts during the February 2026 dividend announcement, since dividends and balances show there first.",
          "Who can open: active Pag-IBIG Fund members; former members who are pensioners or retirees with another source of monthly income, regardless of age, provided they saved at least 24 monthly contributions before retiring; and natural born Filipinos who reacquired citizenship under RA 9225, with at least 24 monthly savings before permanently migrating.",
          "How much: 500 pesos minimum per transaction, with no published monthly ceiling below the 20 million peso lifetime cap across accounts.",
          "Choose the payout option when you enroll: annual payout or compounded. Pick compounded if you do not need the cash flow; picking annual and reinvesting manually adds friction the program was designed to remove."
        ],
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "What is the MP2 interest rate for 2026?",
        "a": "Not declared yet as of November 17, 2026. Pag-IBIG declares each year's rate in late February of the following year: the 2025 rate of 7.12 percent was announced on February 27, 2026, and the 2023 rate was announced on February 27, 2024. Expect the 2026 rate around February 2027. Until then, 7.12 percent is the most recent declared figure and the 6.86 percent five year average is the more honest planning number."
      },
      {
        "q": "Is MP2 interest taxable?",
        "a": "No. MP2 earnings are exempt from the 20 percent withholding tax that applies to regular bank deposit interest, per the program rules carried by the official Pag-IBIG Japan service desk. The 7.12 percent you see is the 7.12 percent you keep."
      },
      {
        "q": "Can I withdraw my MP2 savings before 5 years?",
        "a": "Only for the allowed grounds: total disability or insanity, health related separation from service, death of the member or an immediate family member, retirement, permanent departure from the country, layoff or company closure, certified critical illness of the member or an immediate family member, OFW repatriation, or other board approved grounds. Outside that list, early redemption costs 50 percent of all returns already earned, and the current year's returns carry the same fee. This is why MP2 money should never double as your emergency fund."
      },
      {
        "q": "Is MP2 better than paying off debt?",
        "a": "For every debt costing more than about 8 percent a year, no. A credit card at the BSP's 36 percent ceiling, a GLoan anywhere in its published 1.59 to 6.99 percent monthly band, a bank personal loan at a 28.67 percent ACR, or a Pag-IBIG MPL at its fixed monthly rate all cost more per year than MP2's best declared rate, and paying them is guaranteed while MP2's dividend is not. The one marginal case is the SSS salary loan at 8 percent, and even there the certainty of clearing the debt beats a 0.88 point spread that depends on next year's declaration."
      },
      {
        "q": "What happens when MP2 matures after 5 years?",
        "a": "You redeem the full principal plus accumulated returns, or, if you opted in before maturity, the entire amount rolls over once into a new five year cycle under the same payout option. If you do nothing, the amount sits in the matured account until you claim it, so most savers either redeem or set the rollover at enrollment."
      },
      {
        "q": "Is the MP2 dividend guaranteed by the government?",
        "a": "The Fund is a government instrumentality and Philippine law requires it to return at least 70 percent of annual net income to members, which is why MP2 has never paid a negative or near zero year. But the specific rate is set annually from actual performance and is not guaranteed in advance. Treat the 7.12 percent as last year's result, not a promise."
      }
    ],
    "ctaLead": "See which debt to clear before you save, free",
    "ctaSub": "MP2 locks money for five years. Before you commit, add your real balances and rates and see the payoff order, the interest you would save by paying extra, and the exact month the last debt clears. Free on up to two debts, manual entry or a CSV, no bank linking, nothing to pay before you see the plan."
  },
  {
    "slug": "bdo-time-deposit-interest-rate",
    "title": "BDO Time Deposit Interest Rate 2026: Every Published Rate, and vs Paying Your Debt First",
    "description": "BDO's main bank pays 0.125 to 0.50 percent gross on a time deposit, Network Bank 0.75 to 2.25 percent, before the 20 percent tax. Every published rate, and the math against a card charging 3 percent a month.",
    "kicker": "Every published BDO rate, net of tax",
    "tldr": "BDO's main bank pays 0.125 to 0.50 percent a year gross on a peso time deposit, before the 20 percent withholding tax, and BDO Network Bank pays 0.75 to 2.25 percent. Both publish rates as indicative, subject to change without notice. A BDO credit card charges 3 percent a month. Pay the card first; use the time deposit only for your emergency buffer.",
    "sections": [
      {
        "heading": "What BDO actually pays on a time deposit right now",
        "paragraphs": [
          "BDO publishes two separate time deposit rate tables under two separate banks, and mixing them up is the single most common error in the guides that rank for this cluster. BDO Unibank is the universal bank. BDO Network Bank is its savings bank subsidiary, and it is a different bank with its own rates, its own branch network, and its own deposit insurance coverage.",
          "The main bank's product is the Peso Time Deposit, and its published rates as of November 18, 2026:",
          "The table is stated exactly as BDO publishes it, which includes a gap: the main bank lists rates for the 30 to 90 day band and the 180 to 360 day band on the 100,000 peso and larger brackets, and publishes no rate line for 90 to 180 days on those brackets. BDO also states the rates are indicative and subject to change without notice, and to confirm with the branch upon making placements. Terms of placement are 30, 60, 90, 180, and 360 days, the minimum initial placement is 1,000 pesos, and ownership is evidenced by a Certificate of Peso Time Deposit.",
          "BDO Network Bank's Regular Time Deposit, same minimum, same terms, different table:",
          "Two structural points before the debt comparison, because they change what these small numbers are worth:"
        ],
        "bullets": [
          "The rates are gross and taxed. Both banks withhold 20 percent final tax on interest earned. A 0.25 percent gross rate is 0.20 percent net. The net column is the only one that matters.",
          "The best published rates are locked behind seven figure deposits. On the main bank, everything below 1 million pesos pays 0.125 percent for short terms and at most 0.250 percent for the longest term. The 0.500 percent top rate requires 5 million pesos. A first time saver with 50,000 pesos is shopping in the 0.125 percent row, and no guide should pretend otherwise."
        ],
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Deposit size",
            "30 to under 60 days",
            "60 to under 90",
            "90 to under 180",
            "180 to under 360",
            "360 days"
          ],
          "rows": [
            [
              "1,000 to 9,999",
              "0.750 percent",
              "0.750 percent",
              "0.750 percent",
              "0.875 percent",
              "1.000 percent"
            ],
            [
              "10,000 to 49,999",
              "1.000 percent",
              "1.000 percent",
              "1.000 percent",
              "1.125 percent",
              "1.250 percent"
            ],
            [
              "50,000 to 99,999",
              "1.000 percent",
              "1.000 percent",
              "1.000 percent",
              "1.250 percent",
              "1.250 percent"
            ],
            [
              "100,000 to 199,999",
              "1.250 percent",
              "1.250 percent",
              "1.250 percent",
              "1.375 percent",
              "1.375 percent"
            ],
            [
              "200,000 to 499,999",
              "1.250 percent",
              "1.250 percent",
              "1.250 percent",
              "1.375 percent",
              "1.375 percent"
            ],
            [
              "500,000 to 999,999",
              "1.250 percent",
              "1.250 percent",
              "1.250 percent",
              "1.375 percent",
              "1.375 percent"
            ],
            [
              "1,000,000 to 2,999,999",
              "1.500 percent",
              "1.500 percent",
              "1.500 percent",
              "1.750 percent",
              "1.750 percent"
            ],
            [
              "3,000,000 to 4,999,999",
              "1.500 percent",
              "1.500 percent",
              "1.500 percent",
              "1.750 percent",
              "1.750 percent"
            ],
            [
              "5,000,000 to 9,999,999",
              "1.500 percent",
              "1.500 percent",
              "1.500 percent",
              "1.750 percent",
              "1.750 percent"
            ],
            [
              "10,000,000 to 19,999,999",
              "1.625 percent",
              "1.625 percent",
              "1.625 percent",
              "2.000 percent",
              "2.250 percent"
            ],
            [
              "20 million and above",
              "1.625 percent",
              "1.625 percent",
              "2.000 percent",
              "2.250 percent",
              "2.250 percent"
            ]
          ]
        }
      },
      {
        "heading": "The withholding tax and the pretermination penalty",
        "paragraphs": [
          "The 20 percent withholding tax on deposit interest is standard across Philippine banks, so the net return is the gross rate times 0.8. On the main bank's most common brackets, the net rates are small enough to write in pesos:",
          "The pretermination penalty is the other published term that reshapes the math. Both product pages state the placement is subject to a pretermination penalty without publishing the exact formula on the rate page, so the honest statement is: if you break the term early, a penalty applies and its size is confirmed at the branch before you place. The practical consequence does not need the formula. A time deposit is money you promise not to touch, which means it must never be the home for money you might need for a due date, a medical bill, or a layoff. Metrobank's own time deposit explainer, published September 22, 2026, makes the same point on the record: build the emergency fund first, and keep the emergency fund and the time deposit as separate allocations.",
          "One protection worth knowing: deposits at both banks are insured by the Philippine Deposit Insurance Corporation up to 1,000,000 pesos per depositor, per bank. The Network Bank page states it directly. This is why the time deposit, for all its tiny rates, is still the right *shape* of product for a committed emergency buffer: the principal cannot move, and the institution cannot take it. It is the price of the parking spot that is out of line with the debt side, not the safety."
        ],
        "bullets": [
          "50,000 pesos, 360 days, main bank: 0.125 percent gross is 62.50 pesos of interest, 50.00 pesos net after the 20 percent withholding. Computed from the published rate.",
          "100,000 pesos, 360 days, main bank: 0.250 percent gross is 250 pesos of interest, 200 pesos net. Computed.",
          "100,000 pesos, 360 days, Network Bank: 1.375 percent gross is 1,375 pesos of interest, 1,100 pesos net. Computed."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The other side of the ledger: what BDO charges on a credit card",
        "paragraphs": [
          "The comparison that decides this question is not time deposit versus other savings products. It is time deposit versus the debt you already owe. BDO publishes its credit card economics in its own current table of fees and charges, revised May 2026 and posted live on its site:",
          "Hold those two columns side by side for a second, because this is the whole article in one breath: the bank pays you 0.125 to 0.50 percent a year for lending it money through a time deposit and charges you 3 percent a month for lending you money through a credit card. The spread between what a bank pays on deposits and what it charges on revolving debt is not a BDO quirk; it is the business model of every bank on earth. The question is only which side of the spread your pesos sit on."
        ],
        "bullets": [
          "Monthly interest rate: 3.00 percent on retail and cash advance transactions, inclusive of the cash advance fee for cash advances.",
          "Interest accrues per day at 3 percent divided by 30 days on the daily balance. The bank's own sample computation charges 10,200 pesos for 31 days at 316.20 pesos. Computed on the same method, a 100,000 peso balance carried for a full year accrues about 36,500 pesos of interest.",
          "The 3.00 percent monthly rate compounds to an effective 42.58 percent a year (1.03 to the 12th power minus 1, computed). That sits under the BSP's 36 percent annual finance charge ceiling for credit cards in its published monthly framing and above it in effective annual terms, which is exactly the conversion most cardholders never see.",
          "The minimum amount due is 5 percent of the total remaining balance or 500 pesos, whichever is higher, and the late payment charge is 850 pesos or the unpaid minimum amount due, whichever is lower."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Time deposit or pay the utang first: the math",
        "paragraphs": [
          "Worked at the peso level, for the deposit sizes actual humans hold. Assumptions stated in each row: published gross rates less the 20 percent withholding for deposits, the published 3.00 percent monthly at the bank's own per day method for the card."
        ],
        "bullets": [
          "Time deposit for one year, main bank: 250 gross, 200 net. Network Bank: 1,375 gross, 1,100 net. Computed.",
          "The card, carried: 3,000 pesos in month one, about 36,500 over a year. Computed.",
          "Break even check, computed: to *earn* 36,500 pesos net in a year at the main bank's 0.20 percent net rate, you would need about 18.25 million pesos in a time deposit. Even at Network Bank's 1.10 percent net on the 100,000 bracket, you would need about 3.32 million pesos. Anyone holding millions in a time deposit while carrying card debt is paying the bank to hold their money while the card eats them alive at 42.58 percent effective.",
          "Verdict: pay the card. The deposit's entire annual net return is erased by nine days of card interest."
        ],
        "numbered": [
          "Keep a starter cash buffer you can reach, one month of essentials, before any extra payments, so the next flat tire does not go back on the card at 3 percent a month.",
          "Everything above that buffer goes to the highest rate debt, avalanche order, until the expensive debts are gone.",
          "The time deposit starts after the expensive debt is dead, holding the grown emergency fund: three to six months of essentials, PDIC insured, in 30, 90, and 360 day laddered terms so part of it always matures soon.",
          "Never place emergency money in a time deposit while expensive debt lives. The pretermination penalty punishes exactly the withdrawal an emergency requires, and the card's 3 percent monthly makes re-borrowing the worst possible fallback."
        ],
        "subheadings": [
          {
            "text": "Scenario 1: 50,000 pesos in hand, 50,000 pesos on a BDO credit card.:",
            "paragraphs": []
          },
          {
            "text": "Scenario 2: 100,000 pesos in hand, 100,000 pesos on a BDO credit card.:",
            "paragraphs": [
              "The table's fourth row is there because the MP2 comparison is the closest thing to a fair fight, and it still loses to the card. MP2's 7.12 percent is the best guaranteed structure a Filipino saver with government backing can reach today, and guide 31 covers exactly why it still comes after expensive debt. A time deposit paying a fifth of that is not in the race.",
              "The one exception, and it matters: if the 100,000 pesos is your emergency fund and the card balance is large, the answer is not to dump every peso of the buffer into the card either. The working order, consistent with the save money while paying debt guide:"
            ]
          }
        ],
        "table": {
          "headers": [
            "Where 100,000 pesos works harder for a year",
            "Rate published",
            "Net effect over one year",
            "What happens to the card"
          ],
          "rows": [
            [
              "Pay the credit card balance",
              "3.00 percent a month, published",
              "About 36,500 pesos of interest avoided, computed, tax free",
              "Balance gone, cost stops"
            ],
            [
              "BDO Peso Time Deposit, 360 days",
              "0.250 percent gross",
              "200 pesos net, computed",
              "Untouched, still charging 3,000 a month"
            ],
            [
              "BDO Network Bank Time Deposit, 360 days",
              "1.375 percent gross",
              "1,100 pesos net, computed",
              "Untouched, still charging 3,000 a month"
            ],
            [
              "MP2, for reference",
              "7.12 percent declared for 2025, tax free",
              "7,120 pesos",
              "Untouched, and money locked five years"
            ]
          ]
        }
      },
      {
        "heading": "What the ranking guides get wrong",
        "paragraphs": [
          "The current search results for this cluster illustrate why the rates need to come from the bank's own pages:",
          "None of this requires cynicism; rates pages change and aggregators lag. It just means the only safe comparison is the one made from the bank's own published table on the day you decide."
        ],
        "bullets": [
          "The top ranking generic guide, live on a major finance site, was last updated June 28, 2023, and its worked example assumes a 3 percent annual rate on a 50,000 peso deposit. No BDO product page publishes anything close to 3 percent a year on a time deposit today; the main bank's published band starts at 0.125 percent. That example overstates the realistic BDO return by roughly 24 times.",
          "Bank explainers, including Metrobank's September 2026 piece, cover mechanics well and never mention debt, which is the decision the reader is actually making.",
          "The BDO Network Bank table gets quoted as BDO's table, tripling the reader's expectation: 0.75 percent looks like the floor when the main bank's floor is 0.125 percent, and neither bank's rate sheet is marked clearly in most aggregations."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "How to open one and what to confirm at the branch",
        "paragraphs": [
          "The mechanics, per the published product pages:"
        ],
        "bullets": [
          "Minimum initial placement: 1,000 pesos at both banks, which makes the product accessible to almost everyone. The honest note: at the main bank's 0.125 percent, a 1,000 peso placement earns 1 peso before tax over a full year. The minimum is a door, not a strategy.",
          "Terms: 30, 60, 90, 180, or 360 days at both banks. Longer pays more on the main bank only from the 100,000 peso bracket up; below that bracket the rate is flat across all terms, so term length buys you nothing but illiquidity.",
          "Ownership: a time deposit certificate at both banks. Keep it; redemption at maturity runs through it.",
          "Opening is at the branch for both banks, with a valid ID from the standard list (passport, driver's license, UMID, PhilSys, and the rest of the 26 accepted IDs the main bank publishes).",
          "Confirm three things before placing: the current rate for your exact bracket and term (the published rates are indicative and change without notice), the exact pretermination penalty schedule in writing, and whether the placement auto rolls over at maturity, which defaults you into a new locked term if you do nothing."
        ],
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "What is the BDO time deposit interest rate for 2026?",
        "a": "BDO does not publish a single annual rate. As of November 18, 2026, the main bank's Peso Time Deposit pays 0.125 to 0.50 percent a year gross depending on deposit size and term, with everything below 1 million pesos paying 0.125 percent for short terms and at most 0.250 percent for the longest terms, and BDO Network Bank's Regular Time Deposit pays 0.75 to 2.25 percent gross on its own table. Both banks state the rates are indicative and subject to change without notice, so confirm the live rate at the branch before placing."
      },
      {
        "q": "Is the BDO time deposit rate compounded or simple interest?",
        "a": "The published rates are per annum rates on the placement, paid at maturity for a single term. The 360 day rate applied to the principal for one year is the full published interest for the term; there is no intra year compounding on a single placement. Rolling over at maturity starts a new term on the new balance, which is where compounding would occur, one term at a time."
      },
      {
        "q": "How much does a 100,000 BDO time deposit earn in a year?",
        "a": "At the published 360 day rate for the 100,000 to below 200,000 bracket, 0.250 percent gross: 250 pesos of interest, 200 pesos net after the 20 percent withholding tax, computed. At BDO Network Bank's 1.375 percent for the same bracket and term: 1,375 gross, 1,100 net, computed. Rates are indicative and change without notice."
      },
      {
        "q": "Should I put money in a time deposit if I have credit card debt?",
        "a": "No, with one exception for the starter emergency buffer. A BDO credit card charges 3.00 percent a month per the bank's own published fees table, about 42.58 percent effective a year, computed, while the main bank's time deposit pays 0.125 to 0.50 percent a year gross. Every peso above a one month cash buffer works about 180 times harder clearing the card than sitting in the deposit, computed. Keep one month of essentials liquid, put the rest on the card, and open the time deposit after the expensive debt is gone."
      },
      {
        "q": "What is the difference between BDO and BDO Network Bank time deposits?",
        "a": "They are two banks. BDO Unibank is the universal bank and its Peso Time Deposit pays 0.125 to 0.50 percent gross. BDO Network Bank is BDO's savings bank subsidiary, regulated by the BSP, with its own branches and its own Regular Time Deposit table paying 0.75 to 2.25 percent gross, plus its own PDIC coverage up to 1,000,000 pesos per depositor. Guides that quote one table under the other bank's name overstate or understate your actual rate by a wide margin."
      },
      {
        "q": "Can I withdraw my BDO time deposit early?",
        "a": "Yes, but the placement is subject to a pretermination penalty. Neither bank publishes the exact penalty formula on its rate page, so confirm it in writing at the branch before placing. The practical rule stands regardless of the formula: money that might need to come out early for a due date, a medical bill, or a layoff does not belong in a time deposit, and while expensive debt is alive, a premature withdrawal plus a 3 percent monthly card charge is the most expensive possible sequence."
      }
    ],
    "ctaLead": "See what your debt costs per month, free",
    "ctaSub": "A time deposit earns in a year what the card charges in days. Add your real balances and rates and see the payoff order, the interest each payment kills, and the exact month the last debt clears. Free on up to two debts, manual entry or a CSV, no bank linking, nothing to pay before you see the plan."
  },
  {
    "slug": "security-bank-time-deposit-interest-rate",
    "title": "Security Bank Time Deposit Interest Rate 2026: Every Published Rate, and vs Paying Your Debt First",
    "description": "Security Bank's peso time deposit pays 0.57 to 4.96 percent a year gross on its board table, 2.17 percent for one year at the 100,000 peso minimum, before the 20 percent tax. Every published rate, and the math against a card charging 3 percent a month.",
    "kicker": "Every published Security Bank rate, net of tax",
    "tldr": "Security Bank's peso time deposit pays 0.57 to 4.96 percent a year gross on its published board table, 2.17 percent for one year at the 100,000 peso entry bracket, before the 20 percent withholding tax. Its credit cards charge 3 percent a month. Even at the best rates in the series, the card still wins by about 21 times. Pay the card first.",
    "sections": [
      {
        "heading": "What Security Bank actually pays on a time deposit right now",
        "paragraphs": [
          "Security Bank publishes one peso time deposit board table on its own rates page, read live on November 20, 2026. The structure is different from the other banks in this series: the tenors run from overnight out to seven years, the brackets start at 100,000 pesos, and the rates climb with both size and term. The full published table:",
          "Four published details change how that table reads:",
          "The dollar side exists too: the same rates page publishes a USD time deposit table from 1.68 percent at twelve months on the 1,000 to 4,999 dollar bracket up to 3.64 percent at seven years on the 100,000 dollar and up bracket, plus Chinese yuan, euro, and yen tables for those holding those currencies. Filipino savers pricing a peso emergency fund are shopping in the peso table, so that is the table the rest of this page works."
        ],
        "bullets": [
          "The short columns exist and pay zero at the entry brackets. The bank's table also carries overnight, one week, two week, and three week columns, and on the 100,000 to 299,999 and 300,000 to 999,999 brackets every one of them is 0.00 percent. Only the 1 million and up brackets pay anything below one month, and it is 0.05 to 0.25 percent. A Security Bank time deposit shorter than a month, at the sizes actual humans hold, earns nothing.",
          "The rates apply to individual clients only and are stated as indicative, subject to change without notice. Corporate placements price separately.",
          "Placements of one year and up carry a payout choice: monthly, quarterly, semi-annually, annually, or upon maturity. For the two to seven year tenors the bank asks you to coordinate the final maturity date with your branch of account.",
          "The bank also publishes a separate longer product, Secure Goals Plus, on the same rates page, paying 4.30 to 5.55 percent a year for one to four year commitments, with the five to ten year tenors marked currently unavailable due to ongoing system enhancements. That is a different product with a different structure, not the board table above, and this page prices the regular time deposit."
        ],
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Peso Range",
            "1 Mo (27 to 44 days)",
            "2 Mos (45 to 79)",
            "3 Mos (80 to 130)",
            "6 Mos (131 to 270)",
            "12 Mos (271 to 364)",
            "2 Yrs",
            "3 Yrs",
            "4 Yrs",
            "5 Yrs",
            "7 Yrs"
          ],
          "rows": [
            [
              "100,000 to 299,999",
              "0.57 percent",
              "0.61 percent",
              "0.97 percent",
              "1.79 percent",
              "2.17 percent",
              "3.05 percent",
              "3.43 percent",
              "3.57 percent",
              "3.75 percent",
              "3.96 percent"
            ],
            [
              "300,000 to 999,999",
              "0.82 percent",
              "0.86 percent",
              "1.22 percent",
              "2.04 percent",
              "2.42 percent",
              "3.30 percent",
              "3.68 percent",
              "3.82 percent",
              "4.00 percent",
              "4.21 percent"
            ],
            [
              "1,000,000 to 2,999,999",
              "1.07 percent",
              "1.11 percent",
              "1.47 percent",
              "2.29 percent",
              "2.66 percent",
              "3.55 percent",
              "3.93 percent",
              "4.07 percent",
              "4.25 percent",
              "4.46 percent"
            ],
            [
              "3,000,000 to 4,999,999",
              "1.32 percent",
              "1.36 percent",
              "1.72 percent",
              "2.54 percent",
              "2.91 percent",
              "3.80 percent",
              "4.18 percent",
              "4.32 percent",
              "4.50 percent",
              "4.71 percent"
            ],
            [
              "5,000,000 and up",
              "1.57 percent",
              "1.61 percent",
              "1.97 percent",
              "2.79 percent",
              "3.16 percent",
              "4.05 percent",
              "4.43 percent",
              "4.57 percent",
              "4.75 percent",
              "4.96 percent"
            ]
          ]
        }
      },
      {
        "heading": "The withholding tax, the day count, and how the money actually lands",
        "paragraphs": [
          "The 20 percent final withholding tax on deposit interest applies here exactly as at every bank in this series, so the net rate is the gross rate times 0.8. On the entry bracket, the numbers in pesos:",
          "Two structural notes the raw table hides. First, the one year band is 271 to 364 days, not 365, so a placement that runs a full calendar year sits at the top of that band, and the bank's published rates are per annum figures applied to the days the money is actually placed. Second, on placements of one year and up you choose the payout schedule, and that choice matters for the debt comparison: if you are still carrying revolving debt, interest that pays out quarterly to your CASA account is at least reachable, while interest that compounds until maturity is money the debt keeps paying for. Security Bank's foreign currency time deposit fine print states the mechanics as principal times the gross rate times one minus the tax rate times actual days over 360, published on its own product pages.",
          "The published pages do not state a pretermination penalty schedule for the peso time deposit, so the honest statement is the same one this series keeps making: if you break the term early, the treatment is confirmed at the branch before you place, in writing. The practical consequence does not need the formula. A time deposit is money you promise not to touch, which means it must never be the home for money you might need for a due date, a medical bill, or a layoff. Deposits are PDIC insured up to 1,000,000 pesos per depositor, per the bank's own product page, so the principal cannot walk away. It is the price of the parking spot that is out of line with the debt side, not the safety."
        ],
        "bullets": [
          "100,000 pesos, one year band (271 to 364 days), 2.17 percent gross: 2,170 pesos of interest, 1,736 pesos net after withholding. Computed from the published rate.",
          "100,000 pesos, about half a year in the six month band (131 to 270 days) at 1.79 percent per annum: about 883 pesos gross for a 180 day placement, about 706 net. Computed.",
          "100,000 pesos, three years at 3.43 percent per annum: 10,290 pesos gross over the full term, 8,232 net. Computed."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "What the special rate promo tells you",
        "paragraphs": [
          "Security Bank ran a published Time Deposit Special Rate Promo with a promo period of April 15 to June 30, 2026, per DTI Fair Trade Permit No. FTEB-252426, Series of 2026, on its own site: 3.00 percent per annum for a six month peso placement and 3.25 percent for a twelve month placement, minimum 100,000 pesos, funded with fresh money or an existing CASA balance, open to notified new and existing individual clients. The promo window has closed, and the promo's own mechanics state the consequence that matters: any other tenor follows the existing board rates, and a placement that rolls over at maturity goes back to the board rate too.",
          "Read together with the board table, the promo teaches the two things about Philippine time deposit pricing that generic guides never say out loud:",
          "On a 100,000 peso placement, the expired promo's twelve month rate would have netted 2,600 pesos for the year after withholding, computed, against 1,736 at the board rate. Keep both numbers in your head when you price a placement, and ask the branch what is running before you sign anything."
        ],
        "bullets": null,
        "numbered": [
          "The board rate is the floor, not the ceiling. During the promo window, the twelve month promo rate of 3.25 percent beat the 100,000 peso board rate of 2.17 percent by half again. A saver who walked in off the street and never mentioned the promo would have placed at the board rate. The published board table tells you the worst rate you should accept, and the branch desk and the bank's own promo pages tell you the rest.",
          "Promo pricing is how the banks compete for fresh money, and it is always shorter or more conditional than the board. The promo demanded fresh funds, a fixed tenor, and a notification, and it expired on a date. Board rates persist; promos are fishing."
        ],
        "subheadings": null
      },
      {
        "heading": "The other side of the ledger: what Security Bank charges on a credit card",
        "paragraphs": [
          "The comparison that decides this question is not time deposit versus other savings products. It is time deposit versus the debt you already owe. Security Bank publishes its credit card economics in its own fees and charges table on its credit cards page, read live on November 20, 2026:",
          "Hold the two columns side by side, because this is the whole article in one breath: the bank pays you 2.17 percent a year, at best on the entry bracket, for lending it money through a time deposit, and charges you 3 percent a month for lending you money through a credit card. The spread between what a bank pays on deposits and what it charges on revolving debt is the business model of every bank on earth. Security Bank's version of the spread is simply the narrowest this series has measured, which makes it the cleanest place to see the principle."
        ],
        "bullets": [
          "Interest: 3 percent per month, published across the card lineup in the bank's fee table. The bank's newer posted version of the same page carries the same 3 percent for the open cards and adds a 2.5 percent carve out for the Wave card on cards issued until August 28, 2025; Wave is marked currently unavailable on the live page. The 3 percent monthly rate compounds to an effective 42.58 percent a year (1.03 to the 12th power minus 1, computed), the same figure this series computed for BDO, and it sits under the BSP's 36 percent annual ceiling in the regulator's published monthly framing while sitting above it in effective annual terms.",
          "Interest is charged on the average daily balance for the billing cycle, per the bank's own FAQ, whenever you pay below the total amount due. A static 100,000 peso balance accrues 3,000 pesos in the first month and about 36,000 pesos over a year. Computed.",
          "The interest free window is real but conditional: the bank states interest or finance charges will not be applied on new purchases within the current statement cycle. Pay the statement in full and the card is free float; pay less and the 3 percent starts.",
          "The minimum amount due is 3 percent of the total amount due or 500 pesos, whichever is higher, plus overlimit and overdue amounts. The late payment fee is 1,000 pesos or the unpaid minimum amount due, whichever is lower, and the cash advance fee is 200 pesos per transaction, all per the published fee table."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Time deposit or pay the utang first: the math",
        "paragraphs": [
          "Worked at the peso level, for the deposit sizes actual humans hold. Assumptions stated in each row: published gross board rates less the 20 percent withholding for the deposit, the published 3 percent monthly at the average daily balance method for the card."
        ],
        "bullets": [
          "Time deposit for one year at the 1 million bracket board rate, 2.66 percent: 26,600 gross, 21,280 net. Computed.",
          "The card still costs 36,000 a year while it lives. Computed.",
          "Break even check, computed: to net 36,000 pesos in a year at the entry bracket's 1.736 percent net rate, you would need about 2.07 million pesos placed. At the 5 million bracket's twelve month rate, about 1.42 million. Even at the single best published rate anywhere in the board table, 4.96 percent at seven years on 5 million and up, you would need about 907,000 pesos parked for seven years to offset one year of card interest. Anyone holding seven figures in a time deposit while carrying card debt is paying the bank to hold their money while the card eats them alive at 42.58 percent effective."
        ],
        "numbered": [
          "Keep a starter cash buffer you can reach, one month of essentials, before any extra payments, so the next flat tire does not go back on the card at 3 percent a month.",
          "Everything above that buffer goes to the highest rate debt, avalanche order, until the expensive debts are gone.",
          "The time deposit starts after the expensive debt is dead, holding the grown emergency fund: three to six months of essentials, PDIC insured, laddered across the bank's own published bands so part of it always matures soon.",
          "Never place emergency money in a time deposit while expensive debt lives. An early break of the term plus a 3 percent monthly card charge is the most expensive possible sequence, and the bank's 100,000 peso minimum makes the lockup even harder to justify at small balances."
        ],
        "subheadings": [
          {
            "text": "Scenario 1: 100,000 pesos in hand, 100,000 pesos on a Security Bank credit card.:",
            "paragraphs": []
          },
          {
            "text": "Scenario 2: you have more than the minimum, say 1,000,000 pesos, and the same 100,000 card balance.:",
            "paragraphs": [
              "The table's last two rows are there to keep the whole series honest. Security Bank's entry bracket pays 8.7 times what BDO's main bank pays on the same 100,000 pesos over the same year, computed, and it is still less than a quarter of what MP2 pays tax free. Security Bank is the best published parking spot this series has priced, and it is still not in the race against a 3 percent monthly card.",
              "The one exception, and it matters: if the 100,000 pesos is your emergency fund and the card balance is large, the answer is not to dump every peso of the buffer into the card either. The working order, consistent with the save money while paying debt guide:"
            ]
          }
        ],
        "table": {
          "headers": [
            "Where 100,000 pesos works harder for a year",
            "Rate published",
            "Net effect over one year",
            "What happens to the card"
          ],
          "rows": [
            [
              "Pay the credit card balance",
              "3 percent a month, published",
              "About 36,000 pesos of interest avoided, computed, tax free",
              "Balance gone, cost stops"
            ],
            [
              "Security Bank peso TD, 12 month band, entry bracket",
              "2.17 percent gross",
              "1,736 pesos net, computed",
              "Untouched, still charging 3,000 a month"
            ],
            [
              "The expired promo rate, 12 months",
              "3.25 percent gross",
              "2,600 pesos net, computed",
              "Untouched, and the promo is over"
            ],
            [
              "BDO main bank, 360 days, same bracket",
              "0.250 percent gross",
              "200 pesos net, computed",
              "Untouched, and 8.7 times worse than Security Bank"
            ],
            [
              "MP2, for reference",
              "7.12 percent declared for 2025, tax free",
              "7,120 pesos",
              "Untouched, and money locked five years"
            ]
          ]
        }
      },
      {
        "heading": "What the ranking pages get wrong",
        "paragraphs": [
          "The current search results for this cluster illustrate why the rates need to come from the bank's own table:",
          "None of this requires cynicism; rates pages change and aggregators lag. It just means the only safe comparison is the one made from the bank's own published table on the day you decide."
        ],
        "bullets": [
          "The bank's own rates page holds the top results, which is correct, but the aggregator summaries that rank behind it flatten the table into a single range. One deposit comparison site quotes Security Bank time deposits at 1.22 to 3.95 percent, a range that skips both the 0.57 percent entry rate and the 4.96 percent top rate, and maps no rate to any bracket or tenor. A reader with 100,000 pesos cannot price a placement from that range.",
          "The generic time deposit guides that rank for the wider cluster mention Security Bank mostly as a pointer, one of them sending readers to the bank's own calculator without quoting a single published rate from the table.",
          "Nobody in the checked results answers the actual decision, time deposit versus paying debt, with the bank's real published rates on both sides. The 100,000 peso minimum, the zero percent sub month rates at the entry brackets, and the promo versus board gap are all published facts that never make it into the ranking pages."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "How to open one and what to confirm at the branch",
        "paragraphs": [
          "The mechanics, per the bank's own pages:"
        ],
        "bullets": [
          "You need a Security Bank account number first, and the bank states you need an active regular savings account to make a time deposit. The online flow asks whether you already bank with them, then walks four steps: open the account opening form, fill the required fields, wait for the confirmation text, bring the required item to the indicated branch.",
          "The minimum placement is 100,000 pesos for the peso time deposit, published on both the product page and the rates page. At the entry bracket's 2.17 percent, a minimum placement earns 2,170 pesos gross for a year, 1,736 net. The minimum is a real door here, not a token one.",
          "Terms run from 30 days to 7 years on the published table, with the sub month columns paying zero at the entry brackets, the payout option on one year and up, and branch coordination on the two to seven year maturity dates.",
          "Confirm four things before placing: the current board rate for your exact bracket and term (the rates are indicative and change without notice), any active promo rate you qualify for and its conditions, the early withdrawal treatment in writing, and whether the placement auto rolls over at maturity, which defaults you back to the board rate into a new locked term if you do nothing."
        ],
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "What is the Security Bank time deposit interest rate for 2026?",
        "a": "Security Bank does not publish a single annual rate. As of November 20, 2026, its peso time deposit board table pays 0.57 to 4.96 percent a year gross depending on deposit size and term, with the 100,000 peso entry bracket paying 0.57 percent for a month, 2.17 percent for the one year band, and 3.96 percent at seven years, and the 5 million and up bracket reaching 4.96 percent. Rates apply to individual clients and are stated as indicative, subject to change without notice, so confirm the live rate at the branch before placing."
      },
      {
        "q": "How much does a 100,000 Security Bank time deposit earn in a year?",
        "a": "At the published one year band rate for the 100,000 to 299,999 bracket, 2.17 percent gross: 2,170 pesos of interest, 1,736 pesos net after the 20 percent withholding tax, computed. Under the bank's expired 2026 promo the same placement at 3.25 percent would have netted 2,600, computed. Rates are indicative and change without notice."
      },
      {
        "q": "Is the Security Bank time deposit compounded or simple interest?",
        "a": "The published board rates are per annum rates applied to the days the money is placed, and on a single placement the interest is paid at the schedule you choose: on placements of one year and up you can take it monthly, quarterly, semi-annually, annually, or upon maturity. Taking the payout each period and not reinvesting it is simple interest by behavior; letting it ride to maturity and rolling over starts a new term on the new balance, which is where compounding happens, one term at a time."
      },
      {
        "q": "Should I put money in a time deposit if I have credit card debt?",
        "a": "No, with one exception for the starter emergency buffer. A Security Bank credit card charges 3 percent a month per the bank's published fee table, about 42.58 percent effective a year, computed, while the best published one year board rate on the entry bracket nets 1.736 percent after tax. Every peso above a one month cash buffer works about 21 times harder clearing the card than sitting in the deposit, computed. Keep one month of essentials liquid, put the rest on the card, and open the time deposit after the expensive debt is gone."
      },
      {
        "q": "What is the minimum for a Security Bank time deposit?",
        "a": "100,000 pesos for the peso time deposit, published on the bank's own product and rates pages, and you need a Security Bank savings account number first. That is one hundred times the 1,000 peso minimum at BDO, which makes Security Bank's table a product for money you already have, not a starter account. Deposits are PDIC insured up to 1,000,000 pesos per depositor."
      },
      {
        "q": "Can I withdraw my Security Bank time deposit early?",
        "a": "The bank's published time deposit pages do not state a pretermination penalty schedule for the peso time deposit, so the exact treatment is confirmed at the branch before you place, in writing. The practical rule stands regardless: money that might need to come out early for a due date, a medical bill, or a layoff does not belong in a time deposit, and while expensive debt is alive, an early break plus a 3 percent monthly card charge is the most expensive possible sequence. The bank does publish a 5 percent pretermination fee on its ChargeLight installment plan, which is a different product, and its absence from the time deposit pages is a gap to close at the desk, not a promise of a free exit."
      }
    ],
    "ctaLead": "See what your debt costs per month, free",
    "ctaSub": "A time deposit earns in a year what the card charges in weeks. Add your real balances and rates and see the payoff order, the interest each payment kills, and the exact month the last debt clears. Free on up to two debts, manual entry or a CSV, no bank linking, nothing to pay before you see the plan."
  },
  {
    "slug": "landbank-time-deposit-interest-rate",
    "title": "LANDBANK Time Deposit Interest Rate 2026: The Only Published Rates, and vs Paying Your Debt First",
    "description": "LANDBANK does not publish a rate board for its regular peso time deposit; the branch quotes it. The published GreenGrowth tiers run 2.00 to 4.00 percent a year before tax, and a card charging 3 percent monthly beats them by 11 to 22 times.",
    "kicker": "The published rates, and the board at the branch",
    "tldr": "LANDBANK does not publish a rate board for its regular peso time deposit; the branch quotes it. The only published peso time deposit rates are the GreenGrowth tiers, 2.00 to 4.00 percent a year, before the 20 percent tax. A card charging 3 percent monthly beats them by 11 to 22 times. Pay the card first.",
    "sections": [
      {
        "heading": "LANDBANK publishes the product, not the rate",
        "paragraphs": [
          "The bank's own Peso Time Deposit page, read live on November 21, 2026, publishes the structure of the product and stops before the pricing:",
          "The bank's public rate document, the Deposit Account Information poster dated as of August 1, 2026, prices the regular peso time deposit the same way: same minimum, same 30 day floor, same \"based on LANDBANK's posted rates, terms and amount\" in the rate column. The poster is the document Philippine banks use to meet their disclosure obligations, and LANDBANK's poster fills in numbers for the products it tiers publicly and leaves the regular time deposit row pointing at the branch.",
          "The unpublished board is not a secret; it is an input. The same poster shows the branch quoted time deposit rates feeding other products:",
          "So the rate sheet exists, it is quoted at the bank's 607 branches and branch lite units (the bank's own count from its GreenGrowth announcement), and it is not on the internet. Any page quoting a specific LANDBANK regular time deposit rate is quoting a stale aggregator, a branch visit, or nothing. This page sticks to what the bank actually publishes."
        ],
        "bullets": [
          "EASY Savings Plus, the bank's tiered savings account, pays 0.05 percent up to 20,000 pesos and then tiered rates that are, in the poster's own words, \"based on LANDBANK's Regular Peso TD posted rates.\"",
          "The High Yield Savings Account, at a 1,000,000 peso minimum and a 30 day term, is priced with the same based on posted rates language.",
          "The regular US dollar time deposit, at a 1,000 dollar minimum, carries no published rate in the poster either."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The published table LANDBANK does have: GreenGrowth Deposit",
        "paragraphs": [
          "The LANDBANK GreenGrowth Deposit is a one year time deposit that funds environmental and social projects, and it is the one peso time deposit in the bank's poster with printed rates. The full published table, as of August 1, 2026:",
          "The gross figures are the bank's published cells. The net rates and peso figures are computed from them at the standard 20 percent final withholding tax on deposit interest, using the bank's own published formula: interest equals face value times the rate times the term over 360, paid at maturity for a one year placement.",
          "The mechanics around that table come from the poster and the bank's own terms and conditions for individual customers, and four of them change how the table reads in a debt comparison:",
          "The funds side of the story is real: the bank commits the proceeds to projects with environmental or social impact, renewable energy and sustainable agriculture among them. A time deposit that plants trees is a fine thing. It does not change the arithmetic below."
        ],
        "bullets": [
          "The rate is fixed per placement. The account earns fixed interest based on the indicated rate in the Certificate of Time Deposit, per the bank's published terms. Partial withdrawal is not allowed.",
          "Pre-termination is double expensive by design. Break the term and the rate reverts to the prevailing regular peso savings deposit rate, which the poster publishes at 0.05 percent, and the documentary stamp tax computed upon placement is deducted from your net proceeds. On a normal run the bank absorbs that DST; on a break, you pay it out of the remains.",
          "Renewal is automatic unless you instruct otherwise. Without a signed maturity instruction, the account renews by itself, at whatever rate the bank is posting when it does.",
          "The product can disappear at any time. The bank reserves the right to discontinue offering or renewing GreenGrowth upon reaching its target volume. Deposits are PDIC insured up to 1,000,000 pesos per depositor, per the poster."
        ],
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Placement size",
            "Published rate, per annum",
            "Net of 20 percent withholding",
            "Net interest on the tier minimum, one year"
          ],
          "rows": [
            [
              "50,000 to below 500,000 pesos",
              "2.00 percent",
              "1.60 percent",
              "800.00 pesos on 50,000"
            ],
            [
              "500,000 to below 5,000,000 pesos",
              "3.00 percent",
              "2.40 percent",
              "12,000.00 pesos on 500,000"
            ],
            [
              "5,000,000 pesos and above",
              "4.00 percent",
              "3.20 percent",
              "160,000.00 pesos on 5,000,000"
            ]
          ]
        }
      },
      {
        "heading": "LANDBANK's own worked example, reproduced to the peso",
        "paragraphs": [
          "The poster carries a sample computation for the regular peso time deposit, and it is the only peso number the bank publishes for that product anywhere. The bank's illustration: a principal of 30,000 pesos placed for 90 days at a nominal 0.20 percent per annum, which the poster's own assumption line describes as based on market rates, term and amount. The bank's arithmetic: gross interest 15.00 pesos, withholding tax 3.00 pesos, net proceeds 12.00 pesos, an effective 0.04 percent net of tax for the 90 days.",
          "This series reproduces every bank's worked example before trusting its own formulas, and this one reproduces exactly: 30,000 times 0.20 percent times 90 over 360 is 15.00, the 20 percent tax takes 3.00, and 12.00 remains. The method checks out.",
          "What to make of the number is the more careful question. The 0.20 percent is an illustration, not a quoted rate; the poster says so itself in the assumption line. But banks choose their illustration rates from the world they operate in, and the bank chose a rate that earns 12 pesos net on a 90 day placement of 30,000. For scale: that is below every published cell on Security Bank's board, below every cell of BDO Network Bank's board, and in the same dead zone as BDO's main bank board, whose published cells run 0.125 to 0.50 percent. The state bank's own example of a normal small placement sits at the bottom of the industry's published range. Ask the branch for the current posted rates before you place, and ask in writing, because the branch desk is the only place those numbers exist."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The dollar side and the rest of the published board",
        "paragraphs": [
          "The poster's dollar row follows the same pattern as the peso row: the regular US dollar time deposit at a 1,000 dollar minimum carries no printed rate. The exception is the High Yield US Dollar Time Deposit, which publishes two cells: 0.40 percent per annum for a two year placement of 2,000 to 9,999.99 dollars, and 0.50 percent for a three year placement of 10,000 dollars and up, compounded annually on a 365 day count. The bank's dollar savings rate is 0.025 percent, and the poster's cooling off rules let you cancel a new high yield placement without penalty within two banking days, forfeiting the interest.",
          "The peso savings backdrop, all from the same poster: the regular passbook savings account and the savings account with ATM pay 0.05 percent per annum, on a 10,000 and 500 peso minimum respectively. The PISO microsavings account earns the prevailing regular savings rate. The OptiSaver Plus account publishes a tiered band above its 50,000 minimum: 0.05 percent up to 500,000 pesos, and tiered rates from 1.00 to 4.00 percent at 500,000 and above. The High Yield Savings Account needs 1,000,000 pesos and quotes branch rates like the regular time deposit.",
          "Two of those numbers matter for the debt comparison. First, 0.05 percent is where pre-terminated GreenGrowth money lands, which means breaking a placement to pay a bill converts your earnings to almost nothing and deducts the placement DST from what is left. Second, the savings accounts' 0.05 percent shows what the bank pays when it does publish a small peso rate: the smallest number in this series so far, one eighth of BDO's main bank entry cell."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "What the launch announcement tells you",
        "paragraphs": [
          "The bank's own announcement page for GreenGrowth, read live in a real browser on November 21, 2026 (the site's news pages sit behind a bot wall for plain fetchers; a real browser gets through), frames the product at launch: tiered rates as high as 4.25 percent per annum, a fixed one year term, a minimum placement of 50,000 pesos offering 2.25 percent, up to 4.25 percent for deposits of 5,000,000 pesos and above, opened online through the bank's digital onboarding system and completed at any of 607 branches.",
          "Set the announcement beside the current poster and you get the series' recurring lesson, stated as published and never corrected: the launch table paid 2.25 to 4.25 percent; the operative poster as of August 1, 2026 pays 2.00 to 4.00 percent. A quarter point has come off both ends. The announcement page carries no date, the product's own brochure file dates to early 2024, and the poster is the current document. Launch framing decays; the rate sheet in force is what a placement actually earns. The same pattern showed up at Security Bank, where the promo's 3.25 percent beat the board's 2.17 percent for one window and then expired back to the board.",
          "One more detail from the announcement confirms the operational reality of this bank: you can start the account online, and the branch network finishes it. For a product whose pricing lives at the branch, that is not a formality. The branch visit is where you ask for the regular time deposit's posted rates, compare them against the published GreenGrowth table, and decide which of the two products your money takes."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The other side of the ledger: the debt you would keep paying",
        "paragraphs": [
          "The comparison that decides this question is not time deposit against other savings products. It is time deposit against the debt you already owe, and that is where this page has to be more careful than usual, because LANDBANK does not publish its card pricing online either. The bank's credit cards page publishes features, not rates: no maintenance fee, no overlimit fee, no installment conversion fee, a cash advance limit capped at 30 percent of the total credit limit, and a definition of the minimum amount due. The bank's fees and charges documents for peso and dollar transactions, both dated August 4, 2026, carry no card interest line either.",
          "So the debt side is priced the way this series prices it when a bank hides its card economics: at the BSP's published ceiling framing of 3 percent per month on credit card revolving balances, the figure this series verified against BSP materials for the MP2 and BDO pieces in November 2026 and reuses here. Compounded, 3 percent monthly is an effective 42.58 percent a year. LANDBANK's own cards may charge less; nothing published says they do, and the ceiling is the honest worst case for the comparison. On that framing:"
        ],
        "bullets": [
          "50,000 pesos of card debt accrues 1,500 pesos in the first month and 18,000 pesos over a static year. The same 50,000 parked in GreenGrowth's entry tier nets 800.00 pesos for the whole year. The card costs 22.5 times what the deposit earns.",
          "At the middle tier, 500,000 parked nets 12,000.00 for the year while 500,000 of card debt accrues 180,000: 15 times.",
          "At the top tier, 5,000,000 parked nets 160,000.00 while the same balance on a card accrues 1,800,000: 11.2 times. That is the smallest gap in the series and it is still an order of magnitude.",
          "The deposit's entire year is erased by 16 days of card interest at the entry tier, 24 days at the middle tier, and 32 days at the top tier.",
          "The bank's own sample makes the point brutally. A 30,000 peso placement for 90 days nets 12.00 pesos. The same 30,000 on a card at the cap accrues 2,700 pesos over the same 90 days: 225 times what the deposit pays.",
          "The break even deposits are large. To match 18,000 pesos of annual card interest on 50,000 of debt, you would need 1,125,000 pesos deposited at the entry tier's net rate, 750,000 at the middle tier, or 562,500 at the top tier. The top tier requires 5,000,000 placed, and a household holding 5,000,000 in cash is not the household carrying revolving card debt.",
          "Pre-termination pairs worst with debt. The person most likely to break a one year term early is the person whose finances are tight, and the product's published break terms convert the placement to a 0.05 percent savings rate and deduct the DST from the proceeds. Parking money you might need for a due date in a product that punishes early exit is the exact wrong shape for money with a job."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The comparison table: LANDBANK's published rates against the series",
        "paragraphs": [
          "The BDO and Security Bank cells are the published boards verified live for their own guides on November 18 and 20, 2026; the net column is computed. Read the table three ways. Against BDO's main bank, LANDBANK's published entry tier wins outright: 2.00 percent beats every published BDO main bank cell by four times or more. Against Security Bank, LANDBANK's entry tier beats Security Bank's short bands at the 100,000 bracket, and loses the long game: Security Bank's board climbs past 3 percent at two years and reaches 4.96 at seven, where LANDBANK publishes nothing longer than one year. Against the card, nothing changes: the gap is 11 to 22 times on LANDBANK's own published numbers, and the card always wins.",
          "One caveat belongs in the table's margin. The regular LANDBANK time deposit may price better than GreenGrowth at the branch, particularly for large placements, because posted branch rates are negotiated products and the GreenGrowth table is a fixed published menu. No public document confirms that, and this page does not guess. The published record is what it is: GreenGrowth's tiers are the only peso time deposit rates LANDBANK shows the public, and they are the rates this comparison runs on."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Bank and product",
            "Published rate",
            "Term",
            "Minimum placement",
            "Net of 20 percent tax"
          ],
          "rows": [
            [
              "LANDBANK GreenGrowth Deposit",
              "2.00 to 4.00 percent",
              "1 year",
              "50,000 pesos",
              "1.60 to 3.20 percent"
            ],
            [
              "BDO main bank peso time deposit",
              "0.125 to 0.50 percent",
              "30 to 360 days",
              "1,000 pesos",
              "0.10 to 0.40 percent"
            ],
            [
              "BDO Network Bank peso time deposit",
              "0.75 to 2.25 percent",
              "30 to 360 days",
              "1,000 pesos",
              "0.60 to 1.80 percent"
            ],
            [
              "Security Bank peso time deposit",
              "0.57 to 4.96 percent",
              "27 days to 7 years",
              "100,000 pesos",
              "0.46 to 3.97 percent"
            ],
            [
              "Credit card revolving balance, BSP ceiling framing",
              "3.00 percent per month",
              "monthly",
              "none",
              "42.58 percent effective a year"
            ]
          ]
        }
      },
      {
        "heading": "So: LANDBANK time deposit or pay your debt first?",
        "paragraphs": [
          "The answer at LANDBANK is the same as at every bank in this series, and here the published numbers make it unusually clean. If the money has a job, if it is the buffer between you and a due date, or the balance that rolls every month, it pays the debt. The best published year at this bank is 160,000 pesos on 5,000,000 parked at the top tier for a locked year, and the same balance carried on a card at the ceiling framing costs 1,800,000 in the same year. No branch desk in the country closes that gap, because the gap is not a rate shopping problem; it is a 3 percent a month problem.",
          "If the money is genuinely idle and you carry no revolving debt, the published record gives GreenGrowth a defensible spot in the lineup. The 2.00 percent entry tier needs 50,000 pesos and a one year commitment, beats every published cell of BDO's main bank board outright, beats Security Bank's short bands, funds environmental and social projects with the money while it sits, and is PDIC insured to 1,000,000 pesos. It is the first published table in this series where the state bank's entry rate clears the private banks' published entry rates cleanly, and it is still a rounding error against the debt side.",
          "The decision rule this series keeps returning to holds at the state bank too. The emergency fund stays liquid, because a one year locked deposit with a DST penalty on exit is not an emergency fund. The debt gets paid first, because 3 percent a month beats 2 to 4 percent a year by an order of magnitude at every tier the bank publishes. And the regular time deposit's rate, the one number this whole page cannot print because LANDBANK does not publish it, is a branch question: ask for the posted rates in writing, compare them against the GreenGrowth table above, and place the money only after the debt that charges 3 percent a month is gone."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "What is the interest rate on a LANDBANK time deposit?",
        "a": "For the regular peso time deposit, LANDBANK publishes no rate: the bank's product page and its Deposit Account Information poster both state the rate is based on the bank's posted rates, terms and amount, and the branch quotes it. The published rates the bank does show are the GreenGrowth Deposit tiers, 2.00 percent for placements of 50,000 to below 500,000 pesos, 3.00 percent for 500,000 to below 5,000,000, and 4.00 percent for 5,000,000 and above, all for a one year term, before the 20 percent withholding tax. The bank's own sample computation prices a 90 day placement of 30,000 pesos at 0.20 percent per annum."
      },
      {
        "q": "What is the minimum for a LANDBANK time deposit?",
        "a": "The regular peso time deposit opens at 1,000 pesos with a 30 day minimum term, per the bank's product page and poster. The GreenGrowth Deposit, the product with published rates, needs 50,000 pesos and locks the money for one year. The High Yield US Dollar Time Deposit starts at 2,000 dollars for two years or 10,000 dollars for three years."
      },
      {
        "q": "Why does LANDBANK not publish its regular time deposit rates online?",
        "a": "The bank prices the regular time deposit through posted rates that are quoted at branches, and its public documents say exactly that: the product page, the poster, and even the EASY Savings Plus tier structure, whose upper tiers are defined as based on LANDBANK's Regular Peso TD posted rates, all point at the branch. The practical move is to ask the branch for the posted rates for your placement size and term, in writing, before committing. Any website quoting a specific LANDBANK regular time deposit rate is not quoting a published source."
      },
      {
        "q": "Is the LANDBANK GreenGrowth Deposit safe and insured?",
        "a": "The principal is PDIC insured up to 1,000,000 pesos per depositor, per the bank's poster. The rate is fixed per placement in the Certificate of Time Deposit, the certificate is non-transferable, and partial withdrawal is not allowed. Two published conditions to know: the bank reserves the right to discontinue the offering or renewal of the product once it reaches its target volume, and without a signed maturity instruction the account renews automatically at maturity."
      },
      {
        "q": "What happens if I pre-terminate a LANDBANK time deposit?",
        "a": "On the regular peso time deposit, the bank's published treatment is that the rate reverts to the prevailing regular savings rate, which the poster publishes at 0.05 percent. On GreenGrowth, the published terms go further: the rate reverts to the prevailing regular peso savings deposit rate and the documentary stamp tax computed upon placement is deducted from your net proceeds. The practical reading: an early exit at this bank converts your placement to near zero earnings and can charge you for the privilege."
      },
      {
        "q": "Is a LANDBANK time deposit better than paying my credit card?",
        "a": "No, and the published numbers settle it. At the entry tier, 50,000 pesos parked for a year nets 800 pesos after tax; the same 50,000 on a card at the 3 percent monthly ceiling framing accrues 18,000 in the same year, 22.5 times as much. Even at the 4.00 percent top tier, which requires 5,000,000 pesos, the card's cost runs 11 times the deposit's earnings, and the deposit's whole year is erased by about a month of card interest. Pay the card first, then place what is left."
      }
    ],
    "ctaLead": "See what your debt costs per month, free",
    "ctaSub": "A time deposit earns in a year what the card charges in weeks. Add your real balances and rates and see the payoff order, the interest each payment kills, and the exact month the last debt clears. Free on up to two debts, manual entry or a CSV, no bank linking, nothing to pay before you see the plan."
  },
  {
    "slug": "bpi-time-deposit-interest-rate",
    "title": "BPI Time Deposit Interest Rate 2026: The Full Published Board, and vs Paying Your Debt First",
    "description": "BPI publishes its complete peso time deposit board: 0.25 to 0.75 percent a year across four brackets and five terms, before the 20 percent tax. Every published rate, the bank's own card samples reproduced, and the math against a card charging 3 percent a month.",
    "kicker": "The full published board, and the card math",
    "tldr": "BPI publishes its complete peso time deposit board: 0.25 to 0.75 percent a year across four brackets and five terms, before the 20 percent withholding tax. Its credit cards charge 2.5 to 3 percent monthly. The bank's own sample shows a 20,000 peso card balance costing 26 percent of principal in one year. Pay the card first.",
    "sections": [
      {
        "heading": "The full published board",
        "paragraphs": [
          "The product is the Peso Auto Renew Time Deposit, and the board below is reproduced exactly as BPI publishes it on the product page, read live on November 22, 2026. The minimum term is 35 days, the minimum initial placement is 50,000 pesos, the same 50,000 is the required balance to earn interest, and the placement automatically renews at maturity.",
          "Three structural facts the raw table hides:",
          "Interest earnings are subject to the applicable final withholding tax as prescribed by law, and BPI's own deposit updates notice, published on the bank's site, sets the final withholding tax on deposit interest at 20 percent under the Capital Markets Efficiency Promotion Act. Net of that tax, the one year columns pay:",
          "The gross figures are the bank's published cells. The net rates and peso figures are computed from them at the published 20 percent final withholding tax, on the longest published term, where a full year at the per annum rate is the term itself."
        ],
        "bullets": [
          "The middle two brackets are priced identically. The 500,000 to 999,999 bracket and the 1,000,000 to 4,999,999 bracket carry the same rate in every column, so the board effectively has three price points, not four.",
          "The biggest jump sits between the 50,000 bracket and 500,000. Moving from the entry bracket to the second one lifts the 63 day rate from 0.2500 to 0.5000 percent, doubling it, while every later bracket change moves the rates by 0.1250 percent or less.",
          "The one year rate is the best rate at every bracket level, and even then the entry bracket's one year rate, 0.5000 percent, equals what the 5,000,000 and above bracket pays at just 35 days. Money talks, but 5,000,000 pesos speaks the same language as 50,000 parked a year."
        ],
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Placement size",
            "Published one year rate",
            "Net of 20 percent withholding",
            "Net interest on the bracket minimum, one year"
          ],
          "rows": [
            [
              "50,000 to 499,999 pesos",
              "0.5000 percent",
              "0.4000 percent",
              "200.00 pesos on 50,000"
            ],
            [
              "500,000 to 4,999,999 pesos",
              "0.5000 percent",
              "0.4000 percent",
              "2,000.00 pesos on 500,000"
            ],
            [
              "5,000,000 pesos and above",
              "0.7500 percent",
              "0.6000 percent",
              "30,000.00 pesos on 5,000,000"
            ]
          ]
        }
      },
      {
        "heading": "What the published pages do not say",
        "paragraphs": [
          "Complete as the board is, BPI publishes no day count formula for peso time deposits anywhere on its public pages. The bank's terms and conditions say interest on accounts is calculated based on the account's daily balance and credited according to the bank determined rates on its pricing and rates advisories, and stop there. BDO and Security Bank show the same gap, so this page computes peso figures only on the 365 day term, where principal times the per annum rate is the whole calculation and no day count assumption is needed.",
          "The bank also publishes no worked time deposit example to reproduce, unlike the credit card side where BPI gives a full step by step computation. The pre-termination rule is published but generic: the terms and conditions state that a time deposit terminated before maturity pays out net of applicable taxes, administrative costs, service fees and other pre-termination charges and penalty, all for the depositor's account, without printing a penalty schedule the way LANDBANK's poster does for GreenGrowth.",
          "Two more products complete the published picture:",
          "So the board at the top of this page is not a teaser for better published numbers elsewhere. It is the complete published peso rate card, and the branch quoted products sit above it by design."
        ],
        "bullets": [
          "Plan Ahead Time Deposit, a five year peso time deposit at a 50,000 peso minimum, is the one BPI product whose rate is only available in the branches. The page promises a fixed rate for the entire term, higher than regular time deposits, with interest credited monthly to a settlement account or paid at the end of the five years. The tax line matters more than usual here: interest income is tax free for individual Plan Ahead accounts opened before July 1, 2025, and accounts opened from that date pay the 20 percent final withholding tax.",
          "The US dollar time deposit board publishes a flat wall of zeros below 100,000 dollars: every bracket from 1,000 to 99,999 dollars pays 0.0000 percent at every term from 35 days to 2 years, across all six currencies the bank lists, and the 100,000 dollar and above bracket pays 0.125 percent. For peso savers comparing placements, the peso board above is the only one that matters."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The debt side is published just as completely",
        "paragraphs": [
          "BPI's credit card fees page, updated as of July 2026, lists the finance charge for every card the bank issues:",
          "Around those headline rates, the same page publishes the rest of the machinery: the cash advance fee is 200 pesos per transaction, the late payment fee is 850 pesos or the unpaid minimum amount due whichever is lower, installment loans carry an add on rate of up to 1 percent monthly, and the balance transfer and credit to cash service fee is 500 pesos per availment up to 50,000 pesos and 700 pesos above that, effective September 17, 2026. The bank's own sample computations state the minimum amount due at 3.57 percent of the total outstanding balance.",
          "The bank even tells you how it computes the interest: the daily rate is the monthly rate times twelve divided by 360 days, applied to the unpaid balance for each day. That is the formula behind the worked samples in the next section."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Card group",
            "Finance charge per month",
            "Published effective rate per month"
          ],
          "rows": [
            [
              "Signature, Robinsons Cashback, Platinum Rewards, Gold Rewards, Amore Cashback, Rewards, Petron, Edge, Family, Corporate, eCredit, Omni",
              "3 percent",
              "2.73 percent"
            ],
            [
              "BPI Free+",
              "2.5 percent",
              "2.25 percent"
            ],
            [
              "Cash advance, the twelve card group above",
              "3 percent",
              "3.16 percent"
            ],
            [
              "Cash advance, BPI Free+",
              "2.5 percent",
              "2.65 percent"
            ]
          ]
        }
      },
      {
        "heading": "BPI's own sample computation, reproduced",
        "paragraphs": [
          "BPI publishes a full worked example for a retail transaction on a BPI Free+ card, and it reproduces exactly. The scenario: a 20,000 peso purchase posted the day after the statement date, the previous balance paid at 850 pesos on the due date, the finance charge rate 2.50 percent monthly.",
          "Every cell reproduces to the centavo on the bank's own published factor, so the method is sound, and it can be trusted for the debt side numbers below.",
          "The bank also publishes twelve month amortization samples for the same 20,000 peso starting balance, paying only the minimum amount due every cycle:",
          "Look at the first line again. A 20,000 peso purchase, minimum payments made on time every single month, generates 5,242.24 pesos of interest over a year, which is 26.2 percent of the original purchase. That is the bank's own arithmetic, published on its own site, and it is the number to hold in your head when the board at the top of this page starts looking attractive."
        ],
        "bullets": [
          "BPI Mastercard or BPI Visa, 3 percent monthly: total interest 5,242.24 pesos, average outstanding balance 16,009 pesos, published effective rate 2.73 percent monthly.",
          "BPI Free+, 2.5 percent monthly: total interest 4,355 pesos, same average balance, published effective rate 2.27 percent monthly.",
          "Cash advance on the 3 percent cards: total interest 5,942.27 pesos including the cash advance fee, average balance 16,184 pesos, published effective rate 3.16 percent monthly."
        ],
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Step",
            "The bank's computation",
            "Result"
          ],
          "rows": [
            [
              "Factor rate",
              "2.50 percent times 12 months, divided by 360 days",
              "0.000833"
            ],
            [
              "Days at full balance",
              "20,000 x 0.000833 x 19 days",
              "316.54 pesos"
            ],
            [
              "Days after payment",
              "(20,000 minus 850) x 0.000833 x 12 days",
              "191.42 pesos"
            ],
            [
              "Finance charge",
              "316.54 plus 191.42",
              "507.96 pesos"
            ]
          ]
        }
      },
      {
        "heading": "Time deposit versus paying the card",
        "paragraphs": [],
        "bullets": [
          "Even the bank's lowest published card rate charges 1,250 pesos in month one on 50,000, 15,000 pesos over a static year, an effective 34.49 percent annualized. Computed.",
          "The deposit's 200 peso net year is erased by 4.8 days of Free+ interest. Computed.",
          "The break even placement is 3,750,000 pesos at the entry net rate, 2,500,000 at the top bracket's net rate. Computed."
        ],
        "numbered": null,
        "subheadings": [
          {
            "text": "Scenario 1: 50,000 pesos in hand, 50,000 pesos on a BPI card at 3 percent monthly.:",
            "paragraphs": []
          },
          {
            "text": "Scenario 2: the bank's own 20,000 peso sample against the same 20,000 in the deposit.:",
            "paragraphs": []
          },
          {
            "text": "Scenario 3: the cheapest card in the bank, BPI Free+ at 2.5 percent monthly.:",
            "paragraphs": [
              "The verdict is the same as every bank in this series, and here it comes with the bank's own published samples doing the arguing: the card wins everywhere on the board, by margins from 65 to 90 times, and the published break evens sit above the brackets that would have to pay them."
            ]
          }
        ]
      },
      {
        "heading": "Where the board sits in the series",
        "paragraphs": [
          "Net annual rates on one year placements at each bank's entry bracket, all computed from published rates at the 20 percent withholding:",
          "BPI's board is the most complete publication in the series and the lowest paying at the long end: its best published rate, 0.7500 percent, is under one sixth of Security Bank's 4.96 percent seven year rate and about one fifth of LANDBANK's 4.00 percent GreenGrowth tier. The full transparency cuts the other way too: because every cell is published, nobody can claim the branch hides a better board for ordinary depositors the way LANDBANK's setup does. What you see is the published card."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Bank and product",
            "Published one year gross, entry bracket",
            "Net of 20 percent"
          ],
          "rows": [
            [
              "BPI Peso Auto Renew, 50,000 bracket, 365 days",
              "0.5000 percent",
              "0.4000 percent"
            ],
            [
              "BDO Peso Time Deposit, 100,000 bracket, 360 days",
              "0.250 percent",
              "0.200 percent"
            ],
            [
              "BDO Network Bank, 100,000 bracket, 360 days",
              "1.375 percent",
              "1.100 percent"
            ],
            [
              "Security Bank, 100,000 bracket, 12 months",
              "2.17 percent",
              "1.736 percent"
            ],
            [
              "LANDBANK GreenGrowth, 50,000 tier, one year",
              "2.00 percent",
              "1.600 percent"
            ],
            [
              "LANDBANK GreenGrowth, 500,000 tier",
              "3.00 percent",
              "2.400 percent"
            ],
            [
              "LANDBANK GreenGrowth, 5,000,000 tier",
              "4.00 percent",
              "3.200 percent"
            ],
            [
              "Pag-IBIG MP2, for reference, tax free",
              "7.12 percent declared for 2025",
              "7.12 percent, no withholding"
            ]
          ]
        }
      },
      {
        "heading": "When a BPI time deposit makes sense",
        "paragraphs": [
          "The one paragraph summary: BPI publishes everything, and everything it publishes says the same thing. The deposit earns 0.25 to 0.75 percent before tax. The card charges 2.5 to 3 percent monthly, and the bank's own sample shows what that does to a balance over a year. If you have both, the deposit money has one job, and it is to stop the monthly bleed first."
        ],
        "bullets": [
          "After the expensive debt is dead. Holding the emergency fund in laddered terms, 35, 63, 91, 182 and 365 days, so part of it always matures soon, is exactly what the board's five columns are shaped for. The money is PDIC insured up to 1,000,000 pesos per depositor, as the bank's own pages state.",
          "Against BPI's own savings accounts, the board wins. The bank's SaveUp savings pays 0.0925 percent with a 5,000 peso daily balance needed to earn, 46.25 pesos a year gross on 50,000, and the Auto Renew entry bracket's one year rate pays 5.4 times that, 250 pesos gross on the same money. Computed from the published rates. Maxi-Saver pays 0.125 percent with a matching bonus for a month without withdrawals, at a 2,000,000 peso minimum.",
          "Plan Ahead, for the tax free grandfathered cohort. Accounts opened before July 1, 2025 keep tax free interest for a five year fixed term at a branch quoted rate. For accounts opened now, the 20 percent withholding applies, and the rate itself is only available in the branches, so the published board remains the only rate you can verify before walking in.",
          "Never while revolving debt lives. The minimum amount due in the bank's own samples, 3.57 percent of the balance, keeps the account current and costs 26 percent of the principal in a year. No published deposit rate in the country covers that."
        ],
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "What is BPI's time deposit interest rate in 2026?",
        "a": "The published Peso Auto Renew board pays 0.2500 to 0.7500 percent a year gross, by bracket and term, before the 20 percent final withholding tax. The entry bracket, 50,000 to 499,999 pesos, pays 0.2500 percent at 35 days and 0.5000 percent at 365 days. The top bracket, 5,000,000 pesos and above, reaches 0.7500 percent at 182 and 365 days."
      },
      {
        "q": "How much does a 50,000 peso BPI time deposit earn in a year?",
        "a": "At the published 365 day entry rate of 0.5000 percent: 250 pesos gross, 200 pesos net after the 20 percent withholding tax. Computed from the published rate. The same money carried on a BPI credit card at 3 percent monthly costs 1,500 pesos in the first month alone."
      },
      {
        "q": "Can you negotiate a higher BPI time deposit rate?",
        "a": "BPI's Plan Ahead five year time deposit has a fixed rate that is only available in the branches, so branch quoted rates above the published board exist for some products. Anything above the board is a quote you receive at the branch, not a published rate, and this page tracks published rates only."
      },
      {
        "q": "Does BPI pay time deposit interest monthly?",
        "a": "The Peso Auto Renew placement earns at the per annum rate for the term and automatically renews at maturity. The Plan Ahead five year product is the one that credits interest monthly to a settlement account, or pays it at the end of the five year term, per the product page."
      },
      {
        "q": "Is a BPI time deposit insured?",
        "a": "Deposits are insured by PDIC up to 1,000,000 pesos per depositor, as stated on BPI's own pages. The bank is regulated by the Bangko Sentral ng Pilipinas."
      },
      {
        "q": "Should I put money in a BPI time deposit or pay my credit card first?",
        "a": "Pay the card. On the bank's own published numbers, the best entry bracket deposit earns 200 pesos net in a year while the cheapest card in the bank charges 1,250 pesos in the first month, and the bank's own twelve month sample shows a 20,000 peso balance costing 5,242.24 pesos paying only the minimum. The deposit's year is erased by 4 days of card interest."
      }
    ],
    "ctaLead": "See what your debt costs per month, free",
    "ctaSub": "A time deposit earns in a year what the card charges in weeks. Add your real balances and rates and see the payoff order, the interest each payment kills, and the exact month the last debt clears. Free on up to two debts, manual entry or a CSV, no bank linking, nothing to pay before you see the plan."
  },
  {
    "slug": "bpi-personal-loan-interest-rate",
    "title": "BPI Personal Loan Interest Rate 2026: The Published ACR, and vs Paying Your Card First",
    "description": "BPI's Regular Personal Loan publishes an ACR cap of 31.76 percent and the Salary Loan 28.67 percent, with worked samples on the page. Every published number, the fee and tax stack, and the math against a card charging 3 percent a month.",
    "kicker": "The published ACR, and the card math",
    "tldr": "Published on BPI's own pages: the Regular Personal Loan carries an Annual Contractual Rate of up to 31.76 percent and the Salary Loan a maximum of 28.67 percent, as of November 23, 2026. The bank's 20,000 peso sample costs 23,600 over 12 months. On the bank's own numbers, every loan route beats paying a 3 percent monthly card at minimums.",
    "sections": [
      {
        "heading": "What BPI publishes on personal loan rates right now",
        "paragraphs": [
          "BPI's consumer cash lending splits into two products with two published caps, both live on bpi.com.ph as of November 23, 2026:",
          "One number moved and one held. When this series last verified BPI's pages on October 27, 2026, the personal loan page's published cap read 28.67 percent. Today the Regular Personal Loan reads up to 31.76 percent while the Salary Loan still reads 28.67 percent. That is roughly a three point rise in the published cap in under a month, and it is the kind of move you only catch by rechecking the source, which is exactly why every guide in this series re-verifies at the bank's own pages before publishing. If you are comparing quotes across weeks, quote dates matter more than most borrowers realize.",
          "The published range matters as much as the cap. The bank's FAQ states the Regular Personal Loan runs from 20,000 up to 3,000,000 pesos, capped at three times gross monthly income. A 20,000 peso loan is the floor of the product, and the floor is where the fixed 1,500 peso fee does the most damage, which the fee section below computes."
        ],
        "bullets": [
          "BPI Regular Personal Loan. The bank's page states the Annual Contractual Rate is up to 31.76 percent, with loan terms of 12, 18, 24, 30, or 36 months. The loan is collateral free, reaches up to 3,000,000 pesos, and can go as high as three times your gross monthly income. A one time processing fee of 1,500 pesos is deducted from the loan proceeds, and documentary stamp tax worth 75 percent of 1 percent of the loan amount applies to loans above 250,000 pesos.",
          "BPI Salary Loan Program. Offered through partner employers, submitted via your HR representative, with a maximum annual contractual rate of 28.67 percent on the same 12 to 36 month terms, amounts up to 1,000,000 pesos, and the same 1,500 peso fee and documentary stamp tax rules. The bank describes the add on rate as low, and exclusive to the employees of companies enrolled in the program."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The two published samples, reproduced",
        "paragraphs": [
          "BPI prints a worked example on each product page. Both use the same 20,000 peso, 12 month shape, which makes them directly comparable. Reproducing them is also how you learn the bank's method.",
          "The Regular Personal Loan sample. The page states: a loan amount of 20,000 pesos payable over 12 months will have a total repayment amount of 23,600 pesos, inclusive of interest. The estimated monthly amortization is 1,966.67 pesos. The Annual Contractual Rate on this sample: 31.72 percent.",
          "The Salary Loan sample. The page states: a loan amounting to 20,000 pesos with a term of 12 months will pay 23,240 pesos, inclusive of interest. The estimated monthly amortization is 1,936.67 pesos, with an ACR of 28.67 percent.",
          "Both samples reproduce exactly under the simple add on method. Take the regular sample: one twelfth of the principal is 1,666.67 pesos. The monthly interest is 300 pesos, which is 1.5 percent of 20,000. Add them and you get 1,966.67, the published payment to the centavo. Twelve payments of 1,966.67 total 23,600.04, matching the published total. The salary sample works the same way: 1,666.67 of principal plus 270 pesos of interest, which is 1.35 percent of 20,000, gives 1,936.67, and twelve of those total 23,240.04.",
          "The add on method is the key to the whole pricing structure. Interest is charged on the original principal every month, even though your outstanding balance falls with every payment. In month twelve of the regular sample you still pay 300 pesos of interest on a debt you are about to close. That is why the ACR, the bank's actuarial rate, sits far above the flat rate: solving the 1,966.67 payment as a diminishing balance loan gives a monthly rate of about 2.64 percent, and twelve times that is 31.72 percent, the published ACR to the second decimal. The salary sample solves to 2.39 percent monthly, twelve times 28.67 percent, again matching the published figure exactly. The FAQ's own method example teaches the same arithmetic at the salary loan's rate: on a 100,000 peso loan at 12 months, simple interest of 1.35 percent is 1,350 pesos, monthly principal is 8,333.33, and the monthly amortization is 9,683.33."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "What the ACR means, and what the loan costs after the fee",
        "paragraphs": [
          "Three different numbers describe the same loan, and knowing which one you are reading keeps you from being fooled by any lender, not just this one:",
          "Then the fee stack sits on top. The 1,500 peso processing fee is deducted from proceeds, so a 20,000 loan delivers 18,500 to your account while you repay 23,600. Measured on the money you actually received, the regular sample's monthly internal rate rises to about 3.96 percent, an effective annual cost of about 59.37 percent, computed. On smaller loans the fixed fee dominates; on larger loans it fades. This is the same fee structure Metrobank publishes, and it is why the published ACR alone never tells the whole story on a small loan.",
          "Documentary stamp tax starts above 250,000 pesos, at 75 percent of 1 percent of the loan amount. Computed examples: 2,250 pesos on a 300,000 loan, 3,750 on a 500,000 loan, and 22,500 on the 3,000,000 ceiling. The tax is on the loan amount, not the proceeds.",
          "One more published fact belongs in every cost decision: BPI does not print per term ACRs for the personal loan, only the 12 month sample and the cap. Extending the sample's implied add on to a 36 month term would cost 10,800 pesos of interest on the same 20,000, a payment of 855.56 a month, computed, with the interest alone equal to 54 percent of what you borrowed. Longer terms lower the payment and raise the total cost. Treat the longer tenors as quoted at application, and always ask for the ACR on the exact term you are offered."
        ],
        "bullets": [
          "The flat add on rate. 1.5 percent a month on the regular sample, 1.35 percent on the salary sample. This is how the payment is built. It is also the number that understates the cost, because it ignores the falling balance.",
          "The ACR. 31.72 percent on the regular sample, 28.67 on the salary sample, published on the page. This is the actuarial rate, twelve times the monthly internal rate of the payment stream. It is the honest annual number, and BPI prints it.",
          "The effective annual rate. Compounding the ACR's monthly rate for a full year gives about 36.76 percent on the regular sample and 32.75 percent on the salary sample, computed. BPI prints the ACR, not the compound; the compound is what a balance growing at that monthly rate would actually do in a year."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "BPI's four ways to carry 20,000 for a year, compared",
        "paragraphs": [
          "The bank publishes every route on its own pages, which lets the comparison run entirely on BPI's numbers. The card row comes from the bank's published sample interest computation page, which assumes a 20,000 retail purchase paid at the 3.57 percent minimum amount due. The service fee on the balance conversion row is charged per availment per the bank's Table of Fees; the bank does not print the amount on the product page, so it is listed as an adder rather than a number.",
          "Read the table as cost per route on the bank's own published assumptions. Three observations fall out of it:"
        ],
        "bullets": null,
        "numbered": [
          "The card minimum path is the only one that does not finish. A year of minimums costs 5,242.24 pesos of interest, more than the regular loan's 3,600 plus its 1,500 fee put together, and after all that you still owe 9,350 of the original 20,000. The bank's own sample is the most expensive row on its own sheet.",
          "The order of BPI's own routes is stable: balance conversion, then salary loan, then regular personal loan, then the card. The gaps are real but not huge. The regular loan costs 360 pesos more all in than the salary loan on this sample; both cost roughly a thousand pesos less than a year of card minimums, with the debt actually gone at the end.",
          "The cross bank rows bracket BPI's pricing. Metrobank's published floor rate prices a 20,000 loan below BPI's regular product, 3,000 against 3,600 of interest, while Security Bank's 1.89 percent add on prices above both, 6,804 of interest on its 30,000 minimum over a year. Neither gap decides anything by itself, because approval, term, and the fee stack move the total more than the headline add on rate."
        ],
        "subheadings": null,
        "table": {
          "headers": [
            "Route",
            "Published rate today",
            "20,000 pesos over 12 months",
            "Where the balance ends"
          ],
          "rows": [
            [
              "BPI Balance Conversion, on the card",
              "1.00 percent monthly add on, 0.99 at 36 months, effective 21.01 to 21.64 percent a year",
              "1,866.67 monthly, 2,400 total interest, plus the per availment service fee",
              "Fully repaid in 12 months"
            ],
            [
              "BPI Salary Loan",
              "Maximum ACR 28.67 percent",
              "1,936.67 monthly, 3,240 total interest, plus the 1,500 fee",
              "Fully repaid in 12 months"
            ],
            [
              "BPI Regular Personal Loan",
              "ACR up to 31.76 percent",
              "1,966.67 monthly, 3,600 total interest, plus the 1,500 fee",
              "Fully repaid in 12 months"
            ],
            [
              "BPI credit card, minimums only",
              "3 percent nominal monthly, 2.73 percent effective",
              "5,242.24 interest in the first 12 months, and 9,350 of principal still owed",
              "Not done after a year"
            ],
            [
              "Metrobank personal loan",
              "From 1.25 percent monthly add on, ACR 25.976 on the bank's own example",
              "At the floor rate: 1,916.67 monthly, 3,000 total interest, plus the 1,500 fee",
              "Fully repaid in 12 months"
            ],
            [
              "Security Bank personal loan",
              "1.89 percent monthly add on, APR from 29.48 percent",
              "On its 30,000 minimum: 3,067 monthly, 6,804 total interest",
              "Fully repaid in 12 months"
            ]
          ]
        }
      },
      {
        "heading": "When the loan beats the card, and when nothing beats paying it",
        "paragraphs": [
          "The arithmetic first. On BPI's published samples, a 20,000 balance carried for a year costs 5,242.24 pesos of interest at minimum payments, and leaves 9,350 owed. The same 20,000 taken as a regular personal loan costs 3,600 of interest plus the 1,500 fee, 5,100 all in, and ends the debt in exactly 12 months. The month one interest alone differs by half: 600 pesos on the card at 3 percent against 300 pesos of interest inside the loan's fixed payment. Every month the loan is in force, it costs about half the card's interest, and every payment actually retires principal.",
          "But the honest comparison is not loan against card. It is loan against paying the card off. Cash costs nothing. If you can clear 20,000 of card balance within a few months from your own money, doing so beats the loan's 5,100 by roughly the whole loan cost. The loan exists for the balance you know you cannot clear quickly, and for cash needs the card cannot legally or cheaply serve, tuition balance, a repair, a gap between receivables, where a 3 percent monthly card cash advance, at the bank's published 3.16 percent effective with a 200 peso fee per advance, is the worst row on the sheet.",
          "For a card balance specifically, BPI's own sheet ranks balance conversion first: 2,400 of interest on the 12 month sample, an effective 21.46 percent a year at that term, plus the service fee, using up to the card's available limit. The personal loan's edge over conversion is scope, not price. It handles non card obligations, it does not consume credit limit, and it does not depend on the card staying otherwise healthy. If you are choosing between them for a pure card balance, conversion is cheaper on the published numbers. If you are consolidating a card plus other obligations, the loan is the tool that covers the whole pile, and the guide on paying off multiple loan app installments at once walks that exact scenario.",
          "The salary loan deserves its line: at 28.67 percent maximum ACR it is the cheapest cash loan on the bank's sheet, and it prices 360 pesos under the regular product on the 20,000 sample after fees. Its gate is structural. You get it through an HR representative at a company enrolled in the program, so it is an employee benefit before it is a loan product. If your employer has it, the calculator at your HR desk is the first quote to pull.",
          "Two timing facts complete the picture. First, rates moved: the regular product's published cap rose from 28.67 to 31.76 percent between the October 27 verification and the November 23 recheck, so a quote older than a few weeks may no longer be the bank's current sheet. Second, processing takes 5 to 7 working days on complete documents and proceeds land 1 to 2 banking days after signing, so a loan is a planned move, not an emergency tool; the emergency tool at 3 percent a month is the card, which is precisely why emergencies funded on cards get expensive."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Eligibility, requirements, and release speed",
        "paragraphs": [
          "The published facts, from the bank's product and FAQ pages:",
          "One requirement deserves emphasis because it quietly prices the whole product: the auto debit arrangement. The loan expects a funded BPI account on the due date. If the account runs thin, you are dealing with missed installment penalties on top of the loan, so size the term so the payment clears with margin rather than betting on perfect months."
        ],
        "bullets": [
          "Amount and multiplier. 20,000 to 3,000,000 pesos on the regular product, up to three times gross monthly income. The salary loan runs to 1,000,000 under the same income multiplier. The Seafarer Loan, a related product, reaches 300,000 subject to approval.",
          "Terms. 12, 18, 24, 30, or 36 monthly installments on both products, collected by automatic debit arrangement from a BPI account, so the funded account needs to hold the payment every due date.",
          "Documents. One valid Philippine government issued photo bearing ID with signature, plus either the latest three months of payslips, or the latest Income Tax Return or BIR Form 2316, or a Certificate of Employment, for employed applicants. Self employed applicants submit audited financial statements for three years or the latest ITR, plus DTI or SEC business registration.",
          "Citizenship and residency. The personal loan is available to Filipino citizens residing in the Philippines. Natural born Filipinos who acquired other citizenship may apply while residing in the country, presenting an Alien Certificate Registration ID, subject to credit evaluation.",
          "Speed. Application processed within 5 to 7 working days on complete documents; proceeds credited within 1 to 2 banking days from signing; the 1,500 fee deducted from proceeds, never paid upfront.",
          "Early exit. Early loan pay off can be done through a BPI branch, the BPI app, or BPI online, with the payoff amount viewable in the Personal Loan Account screen. Paying early ends the interest you would otherwise owe in the remaining add on months, which is why prepayment is the cheapest rate cut available on any installment loan."
        ],
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "What is the interest rate of a BPI personal loan in 2026?",
        "a": "As of November 23, 2026, BPI publishes an Annual Contractual Rate of up to 31.76 percent on the Regular Personal Loan and a maximum of 28.67 percent on the Salary Loan Program, on terms of 12 to 36 months. The bank's own 20,000 peso, 12 month sample carries an ACR of 31.72 percent, which works out to a 1.5 percent monthly add on. Rates on this product moved within the last month, so verify the live page before relying on a quote."
      },
      {
        "q": "How much is the monthly payment on a 20,000 peso BPI personal loan?",
        "a": "On the bank's published samples: 1,966.67 pesos a month for 12 months on the Regular Personal Loan, totaling 23,600, and 1,936.67 a month on the Salary Loan, totaling 23,240. Both computed by the simple interest method, one twelfth of the principal plus the monthly interest on the original principal. Longer terms reduce the payment but raise total interest; BPI does not publish per term samples, so ask for the ACR on the term you are offered."
      },
      {
        "q": "Why does a BPI personal loan cost more than the rate suggests?",
        "a": "Three reasons, all published. Interest is computed on the original principal under the add on method even as your balance falls, which is why the 31.72 percent ACR on the sample sits far above the 1.5 percent monthly flat rate. The 1,500 peso processing fee comes off the proceeds, so a 20,000 loan gives you 18,500 while you repay 23,600. And loans above 250,000 pesos carry documentary stamp tax at 75 percent of 1 percent of the loan amount, 2,250 pesos on a 300,000 loan."
      },
      {
        "q": "Is a BPI personal loan cheaper than paying my BPI credit card over time?",
        "a": "On the bank's own published samples, yes. A 20,000 card balance at 3 percent monthly, paying only the 3.57 percent minimum, costs 5,242.24 pesos of interest in the first 12 months and still leaves 9,350 owed. The regular personal loan costs 3,600 of interest plus the 1,500 fee, fully repaid in 12 months. The cheapest route for a pure card balance is BPI's balance conversion at 2,400 of interest plus its service fee. Cheaper than all three is paying the balance from your own money."
      },
      {
        "q": "Can I pay off a BPI personal loan early?",
        "a": "Yes. The bank's FAQ states early loan pay off can be done through a BPI branch, via the BPI app, or BPI online, with the payoff amount available in the Personal Loan Account view or from the 24 hour contact center. Because interest is charged monthly on the original principal, every month you cut from the term removes that month's interest entirely."
      },
      {
        "q": "Who can apply, and how fast does the money arrive?",
        "a": "Filipino citizens residing in the Philippines, with natural born Filipinos holding other citizenship eligible while residing in the country subject to credit evaluation. Amounts run 20,000 to 3,000,000 pesos at up to three times gross monthly income, on one valid ID plus payslips, an ITR or BIR Form 2316, or a Certificate of Employment. Processing takes 5 to 7 working days on complete documents and proceeds are credited 1 to 2 banking days after signing, with the 1,500 fee deducted from the proceeds."
      }
    ],
    "ctaLead": "See what your debt costs per month, free",
    "ctaSub": "A loan payment is fixed; a card minimum is a treadmill. Add your real balances and rates and see the payoff order, the interest each payment kills, and the exact month the last debt clears. Free on up to two debts, manual entry or a CSV, no bank linking, nothing to pay before you see the plan."
  },
  {
    "slug": "home-credit-interest-rate",
    "title": "Home Credit Interest Rate 2026: The Published Range, the Fee Behind the Average EIR, and vs Paying Your Debt First",
    "description": "Home Credit publishes its cash loan at 1.49 to 8.99 percent a month with a 3.89 percent average effective rate, and states the exact loan behind that average. The whole rate family, the fee math reproduced, and where it sits against a card at the legal cap.",
    "kicker": "The published range, and the fee inside the average",
    "tldr": "Home Credit publishes a cash loan rate of 1.49 to 8.99 percent a month, nominal, plus an average monthly effective rate of 3.89 percent. The published pages state the exact basis of that average, and it reproduces to the rounding digit. At the average, a Home Credit cash loan costs more per month than a credit card at the legal 3 percent cap.",
    "sections": [
      {
        "heading": "The full Home Credit rate family, as published",
        "paragraphs": [
          "Home Credit sells more than one loan, and the word \"interest rate\" lands on a different product depending on where you met the brand. Here is the complete published rate card, every product, every update date, straight from the company's fee disclosure table:",
          "Three structural facts the table hides:"
        ],
        "bullets": [
          "The Home Credit Card is the only product with a single published rate. Everything else is a range or a schedule, and the card's 3 percent a month happens to sit exactly at the BSP's legal ceiling for bank credit cards, verified at the BSP circular itself.",
          "The July 28, 2026 HCQWARTA split is the newest published rate move in the family. New signers from that date get \"as low as 3.29 percent a month\" against \"up to 4 percent\" for everyone before it, and the disclosure is one of the few places in Philippine consumer lending where a rate change is published with its exact cohort cutoff date.",
          "The cheapest published product is not the cash loan. The store installment loan publishes an effective rate of 1.79 percent a month with a 1.00 percent add on, and Mobile 0 percent items carry no interest at all, only a small servicing fee. The cash loan, the product the brand is famous for, is the most expensive published product in the family."
        ],
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Product",
            "Published rate",
            "Fees that change the real cost",
            "Disclosure updated"
          ],
          "rows": [
            [
              "Cash Loan",
              "1.49 to 8.99 percent a month, nominal",
              "Processing fee up to 500 pesos, deducted from proceeds; Loan Extra Care up to 99 a month; Borrower Protection up to 500 a month",
              "October 2025"
            ],
            [
              "Consumer (POS) Loan, installment shopping",
              "0 to 5.99 percent a month, nominal; effective 1.79 percent a month; add on 1.00 percent a month",
              "3 percent upfront account servicing fee on the financed amount; 0.50 percent a month or 150 pesos, whichever is lower, on Mobile 0 percent items",
              "September 2026"
            ],
            [
              "Easy Plan Short Term Loan, 4 months non mobile",
              "2.70 percent a month, nominal; effective 3.98 percent; add on 2.54 percent",
              "Account servicing fee 0.75 percent of the financed amount a month",
              "September 2026"
            ],
            [
              "HCQWARTA, pay later QR",
              "Up to 4 percent a month for accounts signed before July 28, 2026; as low as 3.29 percent a month for accounts signed on or after that date",
              "5 percent late payment fee on the outstanding amount; interest back benefit if paid on the due date",
              "July 2026"
            ],
            [
              "HCQWARTA Installment Plan",
              "1.99 percent add on rate",
              "150 peso conversion fee; amounts 3,000 to 20,000 pesos at 3, 6, or 12 months",
              "July 2026"
            ],
            [
              "Home Credit Card",
              "3 percent a month, nominal, flat",
              "Membership fee 75 a month on cards issued before September 2021, 200 a month after, waivable at 15,000 pesos monthly spend; cash withdrawal 200 pesos",
              "May 2026"
            ]
          ]
        }
      },
      {
        "heading": "The rate you are quoted sits inside a published range",
        "paragraphs": [
          "Ask what Home Credit charges and the company's own pages give you three different numbers, each true, none of them the whole answer:",
          "The gap between the floor and the FAQ start line is the honest tell: the published range starts at 1.49 percent, but the company's own answer to \"what rate will be applied to my loan\" says it starts at 2.32 percent. Between those two numbers sits the per customer assignment, and the disclosure states where the actual number lives: the Loan Disclosure Statement you receive per loan prints your actual monthly effective interest rate.",
          "The spread matters more than any single number. On a 20,000 peso loan over 12 months, computed on the annuity Home Credit uses, the published floor to ceiling span is the difference between 3,142.65 pesos of interest and 13,499.28 pesos, a four fold difference on the same amount and term. The rate you are assigned is the single biggest cost variable in the loan, and it is set before you see the money."
        ],
        "bullets": [
          "The disclosure table floor: 1.49 percent a month, nominal, the bottom of the published range.",
          "The cash loan FAQ, live on the application page on November 27, 2026: \"The monthly interest rate for Home Credit Cash Loan starts at 2.32 percent. Actual rate may vary based on preferred amount and term, per customer.\"",
          "The average effective rate basis, stated in the disclosure footnote: 3.80 percent a month, nominal, the loan used to compute the company's published average EIR."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The average EIR, reproduced from Home Credit's own basis",
        "paragraphs": [
          "The published footnote is unusually specific: the 3.89 percent average monthly EIR is computed on a loan of 45,000 pesos, a 30 month tenor, 3.80 percent nominal interest, and the 500 peso processing fee. That is enough to reproduce the whole calculation, and it checks out exactly.",
          "Reproduced, computed on the standard diminishing balance annuity:",
          "The published figure is 3.89 percent. The recomputed figure from the company's own stated basis is 3.8911 percent. The average EIR is not a marketing round up; it is the real effective cost of the company's own sample loan, fee included.",
          "Two things follow from that. First, the fee is the whole lift: at a 30 month tenor, the 500 peso processing fee moves 3.80 percent nominal to 3.89 percent effective, roughly one eleventh of a point a month. Second, the effective annual cost of the company's own average loan is 58.08 percent a year, computed by compounding the 3.89 percent monthly rate. Nominal monthly rates read small; compounded and fee loaded, the average cash loan costs about 58 percent of its principal a year in interest."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Step",
            "The computation",
            "Result"
          ],
          "rows": [
            [
              "Monthly installment",
              "45,000 pesos at 3.80 percent a month, 30 months, annuity",
              "2,539.53 pesos"
            ],
            [
              "Total paid",
              "2,539.53 times 30",
              "76,185.95 pesos"
            ],
            [
              "Interest",
              "76,185.95 minus 45,000",
              "31,185.95 pesos"
            ],
            [
              "Effective rate solved from the net proceeds",
              "44,500 pesos received (45,000 minus the 500 fee), 2,539.53 a month for 30 months",
              "3.8911 percent a month"
            ]
          ]
        }
      },
      {
        "heading": "What 20,000 pesos over 12 months costs at each published rate point",
        "paragraphs": [
          "The same loan at the three published rate points, all computed on the annuity, with the 500 peso fee deducted from proceeds:",
          "The fee's bite shrinks as the tenor grows: on a one year loan the 500 pesos adds roughly half a point to the effective monthly rate, on the company's own 30 month basis it adds one eleventh of a point. Short loans pay the fee fast. That is worth knowing if you are choosing between a 6 month and a 24 month tenor at the same nominal rate; the longer loan dilutes the upfront fee across more months."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Rate point",
            "Monthly installment",
            "Total interest",
            "Effective monthly with the fee",
            "Effective annual"
          ],
          "rows": [
            [
              "FAQ start, 2.32 percent",
              "1,928.55 pesos",
              "3,142.65 pesos",
              "2.74 percent",
              "38.3 percent"
            ],
            [
              "Average EIR basis, 3.80 percent",
              "2,106.39 pesos",
              "5,276.65 pesos",
              "4.24 percent",
              "64.5 percent"
            ],
            [
              "Published ceiling, 8.99 percent",
              "2,791.61 pesos",
              "13,499.28 pesos",
              "9.50 percent",
              "197.0 percent"
            ]
          ]
        }
      },
      {
        "heading": "Against the card at the legal cap",
        "paragraphs": [
          "The comparison that decides whether this loan is cheap is a credit card at the BSP cap. Circular No. 1165, verified at the BSP itself, caps credit card finance charges at 3 percent a month, and 139 of the 141 Philippine cards with a published rate charge exactly that cap. So 3 percent monthly is not a scare number; it is what the ordinary card in your wallet actually charges.",
          "Set the same 20,000 pesos on both sides:",
          "The verdict the range itself draws: at the floor and at the company's own average basis, a Home Credit cash loan beats a card you are slowly paying down, on both total cost and deadline. At the ceiling it loses to even a modest card payoff plan. The published range straddles the card cap, which means the answer to \"is Home Credit cheaper than my card\" is genuinely \"it depends which rate you were assigned\", and the Loan Disclosure Statement is where you find out.",
          "One more comparison belongs here: the store installment product. At its published 1.00 percent add on plus the 3 percent upfront servicing fee, financing 20,000 pesos over 12 months costs 2,400 in interest plus 600 in fees, 3,000 total, computed. If the purchase can wait for a partner store and an installment plan, that product beats the cash loan at every published rate point the company discloses."
        ],
        "bullets": [
          "The card, attacked at 1,000 pesos a month: 31 months to clear, about 10,999 pesos of interest, computed at the 3 percent monthly cap.",
          "The cash loan at the average EIR basis, 3.80 percent nominal: a fixed 2,106.39 installment, 12 months, 5,276.65 pesos of interest plus the 500 fee, 5,776.65 total.",
          "The cash loan at the FAQ start rate, 2.32 percent: 3,142.65 pesos of interest plus the fee, 3,642.65 total, done in 12 months.",
          "The cash loan at the published ceiling, 8.99 percent: 13,499.28 pesos of interest plus the fee, 13,999.28 total, more than the card attack costs."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Where it sits in the series",
        "paragraphs": [
          "Every major Philippine lender priced in the same unit, monthly, from figures verified at primary source in this series:",
          "Home Credit's cash loan average sits just above the card cap, in the same neighborhood as Billease, and far below the app based lenders. Its store installment product is the cheapest recurring credit in the table outside a government salary loan. The range is the story: the same company sells you money at 1.79 percent effective if you buy a phone at a partner store, and at up to 8.99 percent nominal if you ask for cash."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Lender or product",
            "Published monthly cost",
            "Basis"
          ],
          "rows": [
            [
              "Home Credit Cash Loan, published floor",
              "1.49 percent",
              "Nominal, per customer assignment starts at 2.32 percent"
            ],
            [
              "Home Credit Cash Loan, average",
              "3.89 percent",
              "Effective, company's own 45,000 peso basis, reproduced"
            ],
            [
              "Home Credit store installment",
              "1.79 percent",
              "Effective, plus a 1.00 percent add on and 3 percent upfront fee"
            ],
            [
              "Billease",
              "3.49 percent",
              "Declining balance, standard cash loan and BNPL plans"
            ],
            [
              "Credit card at the BSP cap",
              "3.00 percent",
              "The legal maximum, charged by 139 of 141 cards"
            ],
            [
              "GCredit",
              "5 to 7 percent",
              "GCash help center, set by account activity"
            ],
            [
              "Tala",
              "11 to 12 percent",
              "Monthly EIR, maximum APR 141.76 percent"
            ]
          ]
        }
      },
      {
        "heading": "When a Home Credit cash loan makes sense",
        "paragraphs": [
          "The one paragraph summary: Home Credit publishes more about its rates than almost any lender, and what it publishes says the rate is personal. The disclosed range runs 1.49 to 8.99 percent a month nominal, the company's own FAQ says assignment starts at 2.32 percent, the average effective rate is 3.89 percent a month on the company's own reproducible basis, and your actual number is printed on your Loan Disclosure Statement. At the average it costs more than a maxed card; at the floor it beats one. Read your own statement, then pay the plan, not the minimum."
        ],
        "bullets": [
          "After the expensive debt is dead. If you carry a card balance or an app loan at 5 percent a month or worse, a fixed installment loan at the company's average basis is a refinancing tool, not new debt, provided you close what it replaces.",
          "When you need a hard deadline. The annuity structure amortizes to zero on a schedule. A card minimum does not. If the choice is a Home Credit plan you know ends in 12 months versus a card you have carried for two years, the deadline has value beyond the rate.",
          "For purchases at partner stores, take the installment product instead. The published 1.00 percent add on and the Mobile 0 percent option are the cheapest money in the company's whole rate card, and the disclosure says so plainly.",
          "Never stack it on revolving debt. The average cash loan EIR is 3.89 percent a month, above the card cap. A cash loan taken to keep spending while the card revolves is the most expensive possible stack, and the arithmetic above prices it.",
          "Know the termination fee before you sign, not after. Missing payments costs 300, then 700, then 1,000 pesos, and at 90 days the termination fee is 40 percent of the outstanding principal, plus 2 percent for every 120 days until 270 days, plus a 5,000 peso attorney's fee. No published card penalty in the country reaches that. This loan is priced to be repaid on schedule, and the fee table is the proof."
        ],
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "What is the Home Credit interest rate in 2026?",
        "a": "The cash loan publishes a nominal range of 1.49 to 8.99 percent a month, with an average monthly effective rate of 3.89 percent. The application FAQ states the monthly rate starts at 2.32 percent and varies by customer, amount, and term. Your actual rate is printed on the Loan Disclosure Statement you receive per loan."
      },
      {
        "q": "Why is my Home Credit rate higher than the range's floor?",
        "a": "The floor is the bottom of a per customer assignment range, not a promise. The company's own FAQ says rates start at 2.32 percent, above the 1.49 floor, and vary based on preferred amount and term. Credit assessment, loan size, and tenor all move the number."
      },
      {
        "q": "Does the 500 peso processing fee change the real rate?",
        "a": "Yes. The fee is deducted from proceeds, so you borrow 20,000 and receive 19,500 while repaying the full amount. On the company's own 45,000 peso, 30 month basis, that fee is what lifts 3.80 percent nominal to the published 3.89 percent effective. On a one year loan it adds roughly half a point a month."
      },
      {
        "q": "Is a Home Credit cash loan cheaper than a credit card?",
        "a": "At the published floor and at the company's average basis, yes, if you would otherwise carry the card: a 20,000 peso loan at the basis costs 5,776.65 pesos all in over 12 months, against about 10,999 pesos attacking the card at 1,000 a month. At the 8.99 percent ceiling, no: 13,999.28 pesos, more than the card attack. Your assigned rate decides it."
      },
      {
        "q": "What happens if I miss Home Credit payments?",
        "a": "The published ladder is up to 300 pesos at 5 days, up to 700 at 30 days, up to 1,000 at 60 days. At 90 days the termination fee is 40 percent of the outstanding principal, plus 2 percent for every 120 days of non payment until 270 days, plus a 5,000 peso attorney's fee. It is the harshest published default schedule in this series."
      },
      {
        "q": "Can I pay my Home Credit loan off early?",
        "a": "Yes. A full or partial early repayment costs a 300 peso fee, and a change of due date costs 300 pesos. An overpayment refund on a closed account costs 50 pesos. Early repayment does not escape the fee ladder, but it stops future interest, which on the average basis is worth far more than the 300 pesos."
      }
    ],
    "ctaLead": "See what your Home Credit loan costs per month, free",
    "ctaSub": "A rate range is not a rate. Add your real Home Credit installment next to your card, Tala, GCredit, and BillEase debts, converted to the same unit, and see the payoff order that saves the most interest, the debt free date, and the cost of each ordering. Free on up to two debts, manual entry or a CSV, no bank linking, nothing to pay before you see the plan."
  },
  {
    "slug": "sss-loan-condonation",
    "title": "SSS Loan Condonation 2026: The Conso Loan, What Gets Forgiven, and What It Costs",
    "description": "SSS loan condonation is the Conso Loan under Circular 2022-022: settle the past-due principal and interest, get every penalty forgiven, 10 percent down and up to 60 months at 10 percent a year. The rules, the math, and the five year price on your next salary loan.",
    "kicker": "The penalty wipe, and its five year price",
    "tldr": "SSS loan condonation is the Conso Loan under Circular 2022-022: settle the past-due principal and interest in one payment within 30 days, or put 10 percent down and pay up to 60 months at 10 percent a year, and the penalties are forgiven. Verified live December 4, 2026: no end date published.",
    "sections": [
      {
        "heading": "What the SSS Conso Loan is, and what it is not",
        "paragraphs": [
          "The program page is explicit about the shape of the deal. All outstanding principal and interest of your past-due short-term member loans are combined into one SSS Conso Loan. The unpaid penalties are consolidated separately and are subject to conditional condonation, which is the program's formal way of saying the penalties are forgiven only if you finish paying.",
          "Three boundaries matter before anything else:",
          "The program runs under SSS Circular 2022-022, which the program page cites directly. SSS re-offered it in the April 2026 relief package, and the program page was live with the full rules and the My.SSS application flow when checked on December 4, 2026. No closing date is published anywhere on the page, so treat the program as open until SSS says otherwise, and confirm the application screen is present in your own My.SSS account before you plan around it."
        ],
        "bullets": [
          "It is a consolidation loan, not a write-off. You repay every peso of principal and interest. The only money that can disappear is the penalty pile.",
          "It is not new money. Nothing lands in your account. The loan exists to close a delinquent account and restore your standing.",
          "The condonation is conditional to the end. Miss the plan and the uncondoned portion of the penalty is reimposed and becomes due and demandable."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Who qualifies for SSS loan condonation",
        "paragraphs": [
          "Eligibility turns on the state of the account at the moment you file. The program covers members with past due SSS Short-Term Member Loans, and the covered loans are the Salary Loan including the Salary Loan Early Renewal Program, the Calamity Loan, the Emergency Loan, and the Restructured Loan. SSS notes that other short-term member loans may be included at its determination.",
          "The program defines past due precisely, and the definition is wider than most members assume. Your loan is past due when the unpaid obligation of principal, interest, and penalties is equivalent to more than three monthly amortizations, or when any unpaid balance remains after the loan's maturity date. On the sample used throughout this page, a 20,000 peso salary loan at 8 percent a year carries a 904.55 monthly amortization, so the three amortization threshold computes to 2,713.64. Once the unpaid stack passes that line, the account is conso eligible by definition.",
          "Three more requirements sit on top:"
        ],
        "bullets": [
          "You have not been granted a final benefit such as retirement or permanent total disability.",
          "You have not been disqualified due to fraud committed against the SSS.",
          "You have an active My.SSS account, because the application is submitted nowhere else."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The two payment options and what each forgives",
        "paragraphs": [
          "The program has exactly two doors, and the forgiveness mathematics differ between them.",
          "One-time payment. You pay the entire SSS Conso Loan in full within 30 calendar days of receiving the notice of approval. One hundred percent of the consolidated penalty is condoned when that payment clears. The program adds a hard rule: a Conso Loan of up to 5,000 pesos must go through the one-time door; no installment option exists for it.",
          "Installment plan. You pay a down payment of at least 10 percent of the total consolidated amount within the same 30 day window, and you may elect a higher percentage. The remaining balance amortizes in equal monthly payments, with the maximum term set by a published balance table:",
          "The condonation itself is proportional in a way that surprises people. When you pay the down payment, the penalty condoned at that moment equals the down payment percentage: put 10 percent down and 10 percent of the consolidated penalty is forgiven that day. The remaining penalty is condoned only after the outstanding Conso Loan is fully paid within the approved terms. The balance must reach zero at the end of the term, otherwise the account is in default and the uncondoned portion of the penalty is reimposed and becomes due and demandable.",
          "The installment balance prices at 10 percent per annum on a diminishing principal balance, amortized over the approved term. A late monthly amortization carries a 1 percent per month penalty until paid."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Conso loan remaining balance",
            "Maximum term"
          ],
          "rows": [
            [
              "Above 5,000 to 10,000 pesos",
              "6 months"
            ],
            [
              "10,001 to 18,000 pesos",
              "12 months"
            ],
            [
              "18,001 to 36,000 pesos",
              "24 months"
            ],
            [
              "36,001 to 54,000 pesos",
              "36 months"
            ],
            [
              "54,001 to 72,000 pesos",
              "48 months"
            ],
            [
              "More than 72,000 pesos",
              "60 months"
            ]
          ]
        }
      },
      {
        "heading": "The installment plan, computed on a real balance",
        "paragraphs": [
          "Published rules become decisions only when pesos are attached, so here is the program's arithmetic worked end to end on one account.",
          "Take a member whose consolidated past-due balance comes to 24,000 pesos of principal and interest, with a consolidated penalty pile of 7,200 pesos. The Conso Loan is the 24,000. The penalties ride alongside it, waiting for their condonation conditions.",
          "Under the installment door, the down payment is 10 percent of 24,000, which is 2,400 pesos. The remaining balance is 21,600 pesos, which lands in the 18,001 to 36,000 band, so the maximum term is 24 months. At 10 percent a year on a diminishing balance over 24 months, the fixed monthly amortization computes to 996.73 pesos, and the interest across the term computes to 2,321.53 pesos. Total outlay under the installment door: 2,400 down plus 23,921.53 of amortizations, which is 26,321.53.",
          "The penalty forgiveness runs on a clock. The 10 percent down payment condones 10 percent of the 7,200 pile on the day it clears, which is 720 pesos. The remaining 6,480 pesos stay alive, reimposable, until the 24th payment lands. Finish the plan and the whole 7,200 disappears. Default and the 6,480 comes back due and demandable, on top of everything else default triggers."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "One time or installment: what the difference costs",
        "paragraphs": [
          "The same 24,000 account through the one-time door costs 24,000 pesos, paid once, within 30 days of the approval notice, and every peso of the 7,200 penalty dies at that payment. The installment door costs 26,321.53 across two years. The entire difference between the doors is the 2,321.53 of conso interest.",
          "That difference is the price of spreading the money out. It is not a fee SSS hides; it is the published 10 percent per annum doing exactly what amortized interest does. The decision rule is therefore plain: if the lump sum is reachable within 30 days without borrowing elsewhere, the one-time door is cheaper by the full interest amount and forgives everything sooner. If it is not reachable, the installment door still removes the penalty pile that would otherwise keep growing, and its 10 percent pricing is, as the next section shows, a fifth of what a credit card charges.",
          "One more published wrinkle: a shorter term than the table maximum can be selected, and the loan can be paid in full at any time during the installment period. Early full payment stops the conso interest and releases the remaining penalty condonation at that moment."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The five year price of using condonation",
        "paragraphs": [
          "This is the cost almost nobody reads, and it is the reason this program sits in a series about payoff order.",
          "The SSS salary loan prices at 8 percent a year on a diminishing balance for an initial loan or a renewal where you did not avail of penalty condonation in the past five years. Avail of condonation, and any renewal within the next five years prices at 10 percent. Both clauses live in Circular 2025-004, verified on the SSS Salary Loan page on November 6, 2026 for the salary loan calculator guide in this series.",
          "On the series' standard sample, the difference computes like this. A 20,000 peso salary loan over 24 months at 8 percent costs 904.55 a month and 1,709.10 in total interest. The same loan at 10 percent costs 922.90 a month and 2,149.56 in total interest. Using condonation therefore adds about 440 pesos of interest to the next 20,000 renewal inside the five year window, and the window applies per avail, so repeated condonations keep resetting the clock.",
          "Forty four hundredths of a percent of scale is not a reason to refuse the program; a live penalty pile plus a defaulting account costs far more than 440 pesos. It is a reason to finish the conso plan on time and stay clean for five years after, because good standing is priced into the cheapest regulated loan a Filipino employee can get."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "What happens if you do nothing",
        "paragraphs": [
          "The alternative to the program is the standard delinquency ladder, and its rates are published in Circular 2025-004. An amortization remitted after its due date bears a 1 percent per month penalty, computed and charged for every day of delay. A loan still unpaid after its term carries 10 percent annual interest plus the 1 percent monthly penalty until fully paid. Any payment applies to penalty first, then interest, then principal, so a late month digs a hole the next payment does not refill.",
          "On the 24 month sample loan, suppose the member pays the first 12 months and stops, leaving 10,398.46 of principal outstanding. Twelve amortizations then sit late. Each 904.55 amortization accrues roughly 9.05 pesos for every month of delay, so a full year of total non-payment computes to about 706 pesos of penalties on top of the unpaid principal and the 10 percent annual interest, before any reimposition or default consequences. The illustration is arithmetic, not a quote: SSS computes daily, and your exact figures appear in your account.",
          "The unpaid stack does not just grow, it locks doors. A past-due short-term member loan blocks every new SSS loan until it is settled, restructured, or condoned. The loan defaults when total unpaid principal, interest, and penalties exceed six monthly amortizations, and the full balance becomes due and demandable. SSS is authorized to deduct an unpaid balance from whatever benefit comes due, including final claims. Doing nothing is not a neutral state; it is the most expensive branch of the tree."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Defaulting on the conso loan itself",
        "paragraphs": [
          "The program forgives penalties, not discipline, and the program page lists its own default triggers in full. An SSS Conso Loan account is in default when any of these happen:",
          "Default has teeth on both sides. The full defaulted amount, including the uncondoned portion of the penalty, becomes due and demandable without need of demand or notice. The outstanding balance of unpaid principal and interest is deducted from any benefit that may now or later become due, short-term benefits like sickness, maternity, and partial disability included, and final benefits of retirement, total disability, or death. Whatever remains unpaid keeps accruing interest and penalties until settled.",
          "The renewal consequences are also published. A member who completes the Conso Loan becomes eligible for a new loan three months after full payment. A member who defaults on the Conso Loan waits two years from the date of full payment of the defaulted account. SSS does allow a defaulted member to re-apply to the program itself; the defaulted account is closed and a new Conso Loan account is set up, subject to applicable sanction on loan renewal."
        ],
        "bullets": [
          "The one-time payment or the down payment is not completed within the approved 30 day period.",
          "Unpaid obligations reach more than six accumulated monthly amortizations.",
          "The installment plan is not paid in full within the approved term.",
          "Any fraudulent act against SSS or violation of its regulations."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The conso loan against your card: the payoff order",
        "paragraphs": [
          "Everything in this series ends in the same unit, so here is the delinquent-loan decision converted the way the rest of the guides convert a lender. The credit card ceiling in the Philippines is 3 percent a month under the BSP cap, which compounds to a 42.58 percent effective annual rate. The conso installment at 10 percent a year on a diminishing balance compounds to 10.47 percent. The penalty bleed on a delinquent salary loan, 1 percent per month computed daily, is 12.68 percent effective on the accrual. The table puts the four branches side by side on the same sample account.",
          "The ordering that falls out of the numbers: the card remains the most expensive peso in the table and takes the aggressive payments. The conso installment at 10.47 percent is cheaper than the card by a factor of four and should be paid on time, every time, because the penalty reimposition on default is the single worst outcome in this entire page. The delinquent-loan branch is not really an option; its 12.68 percent accrual sits above the conso price while adding the blocked-eligibility and benefit-deduction consequences that no other debt in the table carries.",
          "The program-specific verdict: take the condonation when the account is past due, because the penalty wipe plus the standing restoration is worth more than its 10 percent price, then never let a conso amortization go late while the card still breathes."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Branch",
            "Monthly cost",
            "Effective annual",
            "What happens to the penalties"
          ],
          "rows": [
            [
              "Conso one-time: 24,000 within 30 days",
              "none after payment",
              "paid inside a month",
              "100 percent forgiven at payment"
            ],
            [
              "Conso installment: 21,600 over 24 months",
              "996.73",
              "10.47 percent",
              "10 percent condoned at down payment, the rest at full payment"
            ],
            [
              "Leave the loan delinquent",
              "zero paid, penalties accrue",
              "12.68 percent on the accrual",
              "nothing forgiven, balance deducted from benefits at claim"
            ],
            [
              "Card balance at the 3 percent cap",
              "minimums only",
              "42.58 percent",
              "not applicable"
            ]
          ]
        }
      },
      {
        "heading": "How to apply through My.SSS",
        "paragraphs": [
          "The application exists in exactly one place, the member-borrower's My.SSS account. The program page and the April 2026 government relay both confirm that submission, review, and the notice of approval all run through the account, with no branch paperwork on the standard path.",
          "The sequence, from the published rules:",
          "No end date is published for the program. The page was live and taking the standard application flow on December 4, 2026, which is the date every rule on this page was verified."
        ],
        "bullets": null,
        "numbered": [
          "Confirm the account is past due by the program's definition, more than three amortizations equivalent or a balance past maturity, and that your My.SSS account is active.",
          "File the SSS Conso Loan application inside My.SSS.",
          "On approval, watch the two clocks: the notice of approval starts a 30 calendar day window for either the full one-time payment or the down payment.",
          "Choose the door before the window closes. Up to 5,000 pesos, the choice is made for you: one-time only.",
          "On the installment door, remember the condonation schedule: the down payment percentage forgives that share of penalties immediately, and the remainder forgives only when the balance reaches zero at the end of the term.",
          "Mark the renewal rules on the calendar: new-loan eligibility returns three months after full payment, or two years if the conso account defaulted."
        ],
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "Is the SSS loan condonation program still open in 2026?",
        "a": "The program page was live with full rules and the My.SSS application flow on December 4, 2026, and SSS re-offered the Conso Loan in its April 2026 relief package with no closing date published. That combination means the program is open as far as any published source goes, but SSS reserves the right to window these programs, so confirm the application screen is present in your own My.SSS account before you build a payment plan around it."
      },
      {
        "q": "Does SSS condonation erase the whole loan?",
        "a": "No. Principal and interest are always repaid; the Conso Loan consolidates them and you amortize them at 10 percent a year on the installment door. Only the consolidated penalties are condoned, and conditionally: the share matching your down payment percentage forgives at the down payment, and the remainder forgives only when the balance reaches zero within the approved term."
      },
      {
        "q": "Is this the same as the 2021 SSS condonation program?",
        "a": "No. The current program is the SSS Consolidated Loan with Penalty Condonation under Circular 2022-022, the Conso Loan. Earlier condonation windows, including the 2021 program that many people still search for, were separate runs with their own rules and have their own closing dates. Every rule on this page describes the Conso Loan as published on the program page verified December 4, 2026."
      },
      {
        "q": "What happens if I miss a conso loan payment?",
        "a": "A late monthly amortization bears a 1 percent per month penalty computed for every day of delay. Miss more, and the account defaults at more than six accumulated unpaid amortizations, at which point the full amount including the uncondoned penalty becomes due and demandable without demand or notice, the uncondoned penalty is reimposed, and the balance can be deducted from any current or future SSS benefit. A defaulted conso account also buys a two year wait before a new loan."
      },
      {
        "q": "Can I get a new SSS loan after condonation?",
        "a": "Yes. The published renewal rule allows a new loan three months after the date of full payment of the Conso Loan. The price of having used condonation is the renewal rate: any salary loan renewal within five years of the condonation prices at 10 percent a year instead of 8, which computes to about 440 pesos more interest on a 20,000 peso, 24 month renewal. After the five year window closes with no new condonation, the 8 percent pricing returns."
      }
    ],
    "ctaLead": "See where a delinquent SSS loan sits in your payoff plan, free",
    "ctaSub": "The Conso Loan only makes sense inside a plan. Line the conso installment up next to your card, app loans, and every other debt in the same unit, and get the payoff order that saves the most interest plus your debt free date. Free on up to two debts, manual entry or a CSV, no bank linking, nothing to pay before you see the plan."
  },
  {
    "slug": "highest-interest-rate-bank-philippines",
    "title": "Highest Interest Rate Bank Philippines 2026: Published Rates Compared",
    "description": "The highest published savings rate in the Philippines right now is BanKo TODO Savings at 5 percent: a BPI subsidiary account with no conditions. Maya's 15 percent, CIMB's stale banner, and every other headline rate decoded, then the card math that beats the whole board.",
    "kicker": "The published board, and the card that beats it",
    "tldr": "The highest published savings rate among Philippine banks right now is BanKo's 5 percent per annum: a BPI subsidiary account with no missions, paying on balances from 5,000 to one million pesos. Every bigger headline, like Maya's 15 percent, is conditional and capped. And none of it comes close to paying off a credit card charging 3 percent a month.",
    "sections": [
      {
        "heading": "The published board, December 2026",
        "paragraphs": [
          "Every rate below was read from the institution's own page or disclosure sheet, with the reading date in the last column. The 2026 dated rows reuse the same day verifications published in our earlier per bank guides, so each number traces to a primary source.",
          "Read the board twice and two things jump out. The best rate you can earn with no strings attached is 5 percent, from a microfinance savings bank owned by BPI. And the traditional bank rows near the bottom are not a typo. Regular savings at a big universal bank is priced in hundredths of a percent. LANDBANK's own poster lists 0.05 percent. That is 5 centavos a year on every 100 pesos."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Institution",
            "Product",
            "Published rate",
            "Condition that matters",
            "Verified"
          ],
          "rows": [
            [
              "BanKo, a BPI subsidiary",
              "TODO Savings",
              "5.00% per annum on the 5,000 to 1,000,000 peso band; 0.0625% above 1,000,000",
              "Needs a 5,000 peso daily balance to earn; Filipino citizens only; zero initial and maintaining deposit",
              "Dec 5, 2026"
            ],
            [
              "Salmon Bank",
              "Salmon Save",
              "4% per annum",
              "None. No maintaining balance, no lock in; capped at 1,000,000 pesos per account, up to 5 accounts",
              "Dec 5, 2026"
            ],
            [
              "OwnBank",
              "Savings",
              "Up to 3.8% per annum",
              "From 1 peso, no lock in, withdraw anytime; no minimum balance",
              "Dec 5, 2026"
            ],
            [
              "GoTyme Bank",
              "GoalSave",
              "3.0% per annum",
              "No missions, no limits, up to 5 GoalSaves, withdraw anytime",
              "Dec 5, 2026"
            ],
            [
              "Maya Bank",
              "Maya Savings",
              "3% per annum base on your total balance; bonus up to 15% per annum on the portion up to 100,000 pesos",
              "The bonus needs qualifying everyday Maya activity; accounts dormant for 2 years earn nothing",
              "Dec 5, 2026"
            ],
            [
              "CIMB Bank PH",
              "GSave",
              "2.30% per annum",
              "Basic account caps cumulative deposits at 50,000 pesos and expires after 12 months unless upgraded",
              "Dec 5, 2026"
            ],
            [
              "Maya Bank",
              "Time Deposit Plus",
              "3.5% per annum guaranteed, up to 5.5% when you hit your target; 5%, 5.5% and 5.25% published for the 3, 6 and 12 month terms",
              "Target amount and target date; 5,000 peso minimum",
              "Dec 5, 2026"
            ],
            [
              "Pag-IBIG",
              "MP2 Savings",
              "7.12% per annum (2025 dividend)",
              "Tax free, but a 5 year maturity, 500 peso minimum per transaction, not a bank deposit",
              "Nov 17, 2026"
            ],
            [
              "Security Bank",
              "Peso time deposit",
              "0.57% to 4.96%",
              "The 4.96% is the 7 year bracket; 100,000 peso minimum",
              "Nov 20, 2026"
            ],
            [
              "BPI",
              "Peso time deposit",
              "0.2500% to 0.7500%",
              "35 day minimum term, 50,000 peso minimum",
              "Nov 22, 2026"
            ],
            [
              "BDO",
              "Peso time deposit",
              "0.125% to 0.50% gross",
              "30 to 360 day terms, 1,000 peso minimum",
              "Nov 18, 2026"
            ],
            [
              "LANDBANK",
              "Regular savings and GreenGrowth time deposit",
              "0.05% on regular savings; 2.00% to 4.00% GreenGrowth tiers for a 1 year term at the 50,000, 500,000 and 5,000,000 breakpoints",
              "Poster dated Aug 1, 2026",
              "Nov 21, 2026"
            ]
          ]
        }
      },
      {
        "heading": "The catch inside every headline rate",
        "paragraphs": [
          "The reason comparison pages disagree is not that the banks disagree. It is that each page decides differently which number to print. Here is what sits behind the four biggest headlines on the board.",
          "Maya's 15 percent. The base rate on Maya Savings is 3 percent per annum, credited daily, and it applies to your whole balance. The bonus rate that climbs to 15 percent applies only to the portion of your balance up to 100,000 pesos, and only when you keep doing the things that earn it: paying with the Maya card, buying load, paying bills, scanning QR codes. Stop for a month and you drop back toward the base. Their own terms also state that an account with no deposit or withdrawal for 2 years earns nothing. So the honest summary is: 3 percent on everything, up to 15 percent on your first 100,000 if you use Maya hard, every month.",
          "OwnBank's 3.8 percent. Their page says up to 3.8 percent per annum, from 1 peso, no lock in. The phrase up to is doing real work there, and their page does not print a full tier table. If 3.8 percent on every peso with no conditions is what you get, it is the second best unconditional rate on the board. If tiers apply, it is not. Treat the printed phrase as the ceiling and confirm the rate your own account earns in the app before you move serious money.",
          "CIMB GSave's basic account caps. The 2.30 percent is not even the main catch. The product disclosure sheet for the basic, non upgraded GSave account caps cumulative deposits at 50,000 pesos and gives the account a 12 month validity. Hit either limit and you can no longer deposit or transact until you upgrade through the CIMB app with biometric verification. GSave inside GCash is a gateway product; the upgrade path is the product.",
          "BanKo's 5,000 peso floor. TODO Savings pays nothing below a 5,000 peso required daily balance, and it is open to Filipino citizens. Below the floor your money sits at zero, so a 4,900 peso balance earns less than the same money in GoTyme at 3 percent. It is also a BPI Direct BanKo, Inc. product, a separate savings bank from BPI itself, with its own app and its own cash agent fee schedule: 2 pesos per 100 pesos withdrawn over the counter at their agents.",
          "One more condition hides in almost every digital bank product: the interest is computed on average daily balance over a 360 day year, not your end of month balance. Park 50,000 pesos on day 1 and withdraw it on day 15, and you earn half a month of interest, not the full month the headline suggests."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "CIMB's own marketing page and its disclosure sheet disagree",
        "paragraphs": [
          "This one is worth its own section, because it is the clearest example of why you check the disclosure sheet instead of the banner.",
          "CIMB Bank PH's GSave marketing page was still advertising a base rate of 2.6 percent per annum when we read it for this guide. Their own product disclosure sheet, the June 2026 edition published on their website, states 2.30 percent per annum. GCash's own help center closes the case: starting June 1, 2026, the CIMB base rates were updated, GSave from 2.60 percent to 2.30 percent. The marketing banner is stale; the disclosure sheet is current.",
          "The disclosure sheet's worked example, reproduced exactly: an average daily balance of 50,000 pesos over a 30 day month at 2.30 percent earns 95.83 pesos nominal, minus 19.17 pesos withholding tax, for 76.66 pesos net. Over a year of identical months that is about 920 pesos net on 50,000 pesos. Run the same 50,000 through BanKo at 5 percent and the net is 2,000 pesos. Same money, same risk class, both PDIC insured, more than double the earnings.",
          "The lesson generalizes. When a bank's page and its disclosure sheet disagree, the disclosure sheet wins, because it is the document the regulator holds them to. The marketing page is a flyer with no date on it."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Why a BPI subsidiary is the quiet top of the board",
        "paragraphs": [
          "BanKo is easy to scroll past because it is not a digital bank with an app store rating war. It is BPI's microfinance arm, and effective October 1, 2026 it absorbed BPI's other savings bank, LSB, in a merger BanKo announced on its own site. The surviving entity is BanKo, a subsidiary of BPI, BSP regulated, deposits PDIC insured up to 1 million pesos per depositor.",
          "Its TODO Savings product pays 5 percent per annum, the highest unconditional published rate we found on any PDIC insured Philippine deposit account this pass. No missions, no promo calendar, no bonus rate expiring on December 31. The trade offs are the ones a microfinance bank makes: a 5,000 peso daily balance floor before interest starts, a hard drop to 0.0625 percent above 1,000,000 pesos, Filipino citizens only, and a mobile app you must open the account through.",
          "Who it fits: a Filipino with at least 5,000 pesos of true emergency fund who wants the money earning while staying withdrawable, and who is comfortable opening the account in an app instead of a branch. Who it does not fit: anyone whose emergency fund is under 5,000 pesos, anyone above the 1,000,000 peso band, and anyone who needs branch service for deposits larger than the app's limits.",
          "Note what the 5 percent does to the rest of the board. It beats every regular bank savings account by a factor of dozens. It beats GoTyme's 3 percent and matches nothing, because nothing else unconditional reaches it. It even beats most published 1 year time deposits at the big banks, where BDO pays at most 0.50 percent gross and BPI 0.75 percent for the longest terms."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The lock in ladder: time deposits and MP2",
        "paragraphs": [
          "If you can actually lock the money, the board tilts. The rows above that pay more than 5 percent all want something in return.",
          "Maya's Time Deposit Plus pays a guaranteed 3.5 percent, climbing to 5.5 percent when you reach your target amount and date, with 5, 5.5 and 5.25 percent published for the 3, 6 and 12 month terms. That 5.5 percent is a target bonus, not a shelf rate. Security Bank's peso time deposit board tops out at 4.96 percent, but that is the 7 year bracket, and it wants a 100,000 peso minimum. Our Security Bank time deposit guide walks the full board. The BPI and BDO boards sit far lower, 0.75 and 0.50 percent at the long end, which our BPI time deposit and BDO time deposit guides cover with the same day verifications. LANDBANK's GreenGrowth tiers reach 4.00 percent for a 1 year term at a 5,000,000 peso breakpoint, per the poster our LANDBANK time deposit guide verified.",
          "And then there is MP2, the Pag-IBIG savings program that out earns everything on this board at 7.12 percent for 2025, tax free. It is not a bank deposit: no PDIC insurance, a 5 year maturity, dividends that depend on Pag-IBIG's annual income. Our Pag-IBIG MP2 interest rate guide covers the rules and the pre termination penalties. The honest framing: MP2 is the highest published rate in the country for money you will not need for 5 years. It is not an emergency fund, and treating it as one is how people end up borrowing at 3 percent a month to cover a surprise.",
          "The ladder, then, from most flexible to least: unconditional savings at 4 to 5 percent, conditional savings bonuses that require monthly activity, short time deposits at 3.5 to 5.5 percent, long bank time deposits at up to 4.96 percent, MP2 at 7.12 percent locked for 5 years."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "What a 42.58 percent card does to this whole board",
        "paragraphs": [
          "Now the other side of the ledger, because this is where the comparison pages stop and the decision starts.",
          "BPI publishes a finance charge of 3 percent per month on its credit cards, and it is one of the more transparent schedules; the BSP caps card rates at 36 percent per year, and the big banks price right up against the cap. Compounded, 3 percent a month is an effective 42.58 percent per year. A revolving card balance is the most expensive published debt most Filipinos will ever hold, and it sits on the same statement as the savings account you are optimizing.",
          "Run both sides of the same 50,000 pesos for one year:",
          "The gap between the best savings outcome and the worst debt outcome on the same 50,000 pesos is 16,000 pesos a year. No published deposit rate in the country closes that gap, not MP2, not a 7 year time deposit, not Maya's best promo month. That is why the payoff order question is not a preference. It is arithmetic. Every peso of emergency fund above what you need for actual emergencies is a peso earning 4 percent that could be killing a balance costing 42.58 percent.",
          "The order that survives the math: keep a real emergency fund, sized at 3 to 6 months of expenses, at the best no condition rate you can actually hold. Attack the card and every other high rate debt with everything above that, highest rate first. Only then extend into time deposits and MP2, where the money is allowed to be unavailable. If you want the order computed on your own balances, in one unit, with the exact date you are debt free, that is what the Goodbye Debt plan does, free on up to two debts.",
          "One nuance keeps people from over correcting: do not drain the emergency fund to zero to prepay the card. An unexpected 30,000 peso hospital bill charged to the same 42.58 percent card erases a year of the interest you saved. The fund is not lazy money; it is the thing that keeps the next emergency off the most expensive debt you have."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Where the 50,000 pesos sits",
            "What happens in a year"
          ],
          "rows": [
            [
              "Revolving card balance at 3% monthly",
              "18,000 pesos in finance charges, balance still 50,000"
            ],
            [
              "BanKo TODO Savings at 5%",
              "2,500 pesos nominal, 2,000 pesos net after the 20% final tax"
            ],
            [
              "CIMB GSave at 2.30%",
              "920 pesos net, on the bank's own worked example"
            ],
            [
              "GoTyme GoalSave at 3.0%",
              "1,500 pesos nominal, 1,200 pesos net"
            ]
          ]
        }
      },
      {
        "heading": "Where the emergency fund actually goes",
        "paragraphs": [
          "Putting the board and the verdict together, a practical placement for the typical reader:"
        ],
        "bullets": null,
        "numbered": [
          "If you carry card or app loan debt: emergency fund of 3 to 6 months' expenses in BanKo TODO Savings at 5 percent if your balance clears the 5,000 peso floor, Salmon Save at 4 percent if you want no floor and no conditions at all. Everything above the fund goes to the debt, highest rate first.",
          "If you are debt free: the same liquid tier, then a CD style ladder in short time deposits only when you genuinely will not touch the money, since GoTyme pays 3 percent with zero lock in and the big bank boards only beat that in year 7 brackets that want 100,000 pesos.",
          "MP2 last in the queue for long horizon money, never as the emergency fund.",
          "Skip the conditional bonus chase unless you already use the app daily anyway. A 15 percent headline that requires a month of QR payments is a promo, and a 3 percent base is the product."
        ],
        "subheadings": null
      },
      {
        "heading": "How to verify a bank's published rate yourself",
        "paragraphs": [
          "The five minute check, the same one this guide ran:"
        ],
        "bullets": null,
        "numbered": [
          "Find the product disclosure sheet or the terms and conditions annex, not the homepage banner. Banks publish rates in PDS PDFs and T&C annexes with effective dates. That is where Maya keeps its tier table and CIMB keeps its base rate.",
          "Check the effective date on the sheet. CIMB's own example shows why: their base rate moved on June 1, 2026 and their marketing page had not caught up.",
          "Note the compounding basis. Savings interest in the Philippines is typically computed on average daily balance over a 360 day year, so a 30 day month earns 30/360 of the annual rate.",
          "Subtract the tax. Interest on bank deposits carries a 20 percent final withholding tax. MP2 is the exception, tax free by law.",
          "Read the dormancy and validity clauses. Maya pays nothing on accounts dormant 2 years; CIMB's basic GSave expires after 12 months; BanKo pays nothing under its daily balance floor.",
          "Treat every up to and as much as as a ceiling, not a rate. The base rate is what your money earns on an ordinary month."
        ],
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "Which Philippine bank pays the highest interest rate right now?",
        "a": "For an unconditional, published, PDIC insured savings rate, BanKo's TODO Savings at 5 percent per annum on the 5,000 to 1,000,000 peso band, verified on their own page December 2026. Salmon Save pays 4 percent with no conditions and no floor. Higher published numbers exist, Maya's up to 15 percent and MP2's 7.12 percent, but the first is a capped bonus rate requiring monthly activity and the second is a 5 year lock."
      },
      {
        "q": "Is Maya's 15 percent interest real?",
        "a": "It is real and it is conditional. The base rate on Maya Savings is 3 percent per annum on your total balance. The bonus rate that reaches 15 percent applies only to the portion of your balance up to 100,000 pesos, and only in months where you complete qualifying everyday activity like card payments, load, bills and QR transactions. One quiet month drops you off the top boost. Their own site credits interest daily and reserves the right to change rates with public notice."
      },
      {
        "q": "Why do different pages show different GSave rates?",
        "a": "Because CIMB cut the rate on June 1, 2026 and not every page followed. Their product disclosure sheet, the June 2026 edition, states 2.30 percent per annum, and GCash's help center confirms the 2.60 to 2.30 update. The GSave marketing page was still showing 2.6 percent when we read it for this guide. When a banner and a disclosure sheet disagree, trust the disclosure sheet."
      },
      {
        "q": "Do I pay tax on savings interest in the Philippines?",
        "a": "Yes. Interest on bank deposits and deposit substitutes carries a 20 percent final withholding tax, which banks deduct before crediting you. CIMB's own worked example shows the mechanics: 95.83 pesos nominal interest on a 50,000 peso average daily balance for a month becomes 76.66 pesos net. Pag-IBIG MP2 dividends are the notable exception, tax free by law, which is part of why its 7.12 percent outranks nominal rates near 9 percent on a net basis."
      },
      {
        "q": "Should I save at 5 percent or pay my credit card first?",
        "a": "Pay the card first, with one exception. A card charging 3 percent a month costs 42.58 percent per year effectively; the best published savings rate in the country is 5 percent before tax, about 4 percent net. On the same 50,000 pesos, that is 18,000 pesos a year in finance charges against 2,000 pesos in net interest, a 16,000 peso gap. Keep a 3 to 6 month emergency fund at BanKo or Salmon, then direct everything else at the card, highest rate first. The exception: never cut the emergency fund to zero to prepay, because the next surprise billed to the card costs more than the interest you saved."
      },
      {
        "q": "Is BanKo's 5 percent rate safe?",
        "a": "BanKo is BPI Direct BanKo, Inc., a savings bank owned by BPI, regulated by the Bangko Sentral ng Pilipinas, with deposits insured by the PDIC up to 1 million pesos per depositor, the same coverage a digital bank carries. The risks are structural rather than solvency: the 5,000 peso daily balance floor below which nothing earns, the drop to 0.0625 percent above 1,000,000 pesos, Filipino citizens only, and a fee schedule at cash agents, 2 pesos per 100 pesos withdrawn, that matters if you deposit and withdraw in cash often."
      }
    ],
    "ctaLead": "See whether saving at 5 percent or killing your card wins, free",
    "ctaSub": "The rates only matter inside your own numbers. Line your card, app loans and savings up in the same plan, get the payoff order that saves the most interest and the exact date you are debt free. Free on up to two debts, no bank linking, nothing to pay before you see the plan."
  },
  {
    "slug": "credit-card-interest-rate-philippines",
    "title": "Credit Card Interest Rates Philippines 2026: Bank by Bank Compared",
    "description": "Every big Philippine bank charges 3 percent a month on an unpaid credit card balance, 42.58 percent a year compounded. Each bank's published rate, what the minimum payment really costs on 50,000, and when a balance transfer beats revolving.",
    "kicker": "The published rates, and what the minimum really costs",
    "tldr": "Every big Philippine bank prices unpaid credit card balances at 3 percent a month, which compounds to 42.58 percent a year, and the BSP kept that ceiling in November 2026 while raising installment and cash advance fees. Here is each bank's published rate, what the minimum payment really costs, and when a balance transfer beats revolving.",
    "sections": [
      {
        "heading": "How credit card interest actually works in the Philippines",
        "paragraphs": [
          "Philippine credit cards do not quote one annual rate. They quote a monthly finance charge, and they only start charging it when you do one of four things: pay less than the total amount due, leave a balance from a previous statement, miss the payment date, or take a cash advance. Pay the full statement balance on time and the interest on retail purchases is zero. Every bank document quoted in this guide says the same thing in its own words.",
          "The mechanics differ in ways that change your bill. BDO and PNB accrue the charge by the day: the balance times the monthly rate, divided by 30, times the number of days it stays unpaid. BPI multiplies the monthly nominal rate by the average daily balance and publishes a separate effective rate per month. Metrobank computes the finance charge on the unpaid balance from the cut-off date and keeps charging it until the balance and the interest are paid. RCBC Bankard computes on the daily outstanding balance, including any fixed monthly installment amounts, from the transaction date. The common thread: the longer a balance survives, the more of it is interest.",
          "Two more numbers matter as much as the headline rate. The minimum amount due is a fraction of the statement balance, from 3 percent at BDO to 5 percent on some RCBC cards, with peso floors like the PHP 850 at BDO or the PHP 1,000 at Metrobank. And the late payment charge, from PHP 850 at BDO to PHP 1,500 at EastWest, lands on the next statement when the minimum itself is missed."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "What every big bank publishes right now",
        "paragraphs": [
          "The table below carries each bank's own published monthly rate, read at the bank's own pages or fee documents on December 7, 2026. The last column compounds the published monthly rate for twelve months, so the rows compare on one basis.",
          "Three honest footnotes belong next to that table. BPI prices one card line at 2.5 percent monthly instead of 3, and twelve of those compound to 34.49 percent. UnionBank's own fee table says 3.00 percent while its terms and conditions text says 3.5 percent per month, 42 percent per annum; both figures are published by the same bank and the piece carries both rather than picking one. RCBC Bankard's general fees page shows a 2.00 percent monthly row while its peso card pages, including the Flex Gold Visa read here, show 3.50 percent; the card page is the one that governs a cardholder's bill, and the conflict is flagged rather than resolved.",
          "Security Bank is the one big issuer left out. Its card pages render through scripts this guide could not read on publish day, its last fee table verified here was dated August 29, 2024, and an aggregator now quotes a different annual figure for one of its cards. Rather than print a rate the bank has not published in a readable document, the row is omitted. If you bank there, read the rate printed on your own statement of account."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Bank",
            "Published monthly rate",
            "Compounded for 12 months",
            "Where the bank publishes it"
          ],
          "rows": [
            [
              "BDO",
              "3.00% retail and cash advance",
              "42.58%",
              "Credit Cards Table of Fees, CORE, revised September 2026"
            ],
            [
              "BPI",
              "3% nominal on the average daily balance (2.73% effective per month)",
              "42.58%",
              "BPI Credit Card Rates and Fees page"
            ],
            [
              "Metrobank",
              "3% Monthly Interest Rate or 36% Annually, retail and cash advance",
              "42.58%",
              "Credit card rates and fees page, update as of October 23, 2026"
            ],
            [
              "UnionBank",
              "3.00% Retail Monthly Effective Interest Rate",
              "42.58%",
              "Table of Fees, as of July 2025"
            ],
            [
              "EastWest",
              "3% per month or 36% effective rate annually",
              "42.58%",
              "Credit Card Fees and Charges page"
            ],
            [
              "RCBC Bankard",
              "3.50% monthly, 3.55% monthly effective (Flex Gold Visa)",
              "51.11%",
              "Flex Gold Visa fees and charges"
            ],
            [
              "PNB",
              "3% per month or 36% per annum finance charge rate",
              "42.58%",
              "Finance Charge Computation sheet and the June 2026 credit card terms"
            ]
          ]
        }
      },
      {
        "heading": "The BSP cap just moved around the edges",
        "paragraphs": [
          "The Bangko Sentral ng Pilipinas signed Circular No. 1242 on November 10, 2026, after Monetary Board Resolution No. 1029 dated October 28, 2026. It keeps the ceiling on credit card interest or finance charges at 36 percent a year, the same 3 percent monthly cap in force since 2023. What it changes:",
          "Banks are already posting their dates. EastWest's card pages state the PHP 300 cash advance fee is effective December 10, 2026. Metrobank's rates page posts a late payment fee change effective February 1, 2027. The interest cap itself did not move, which is why every row in the table above still reads 3 percent.",
          "The installment change has a peso price. Convert 30,000 into a 12 month installment and the add on charges rise from 3,600 at the old 1 percent to 5,400 at the new 1.5 percent, an extra 150 a month. Zero percent installment promotions still exist, but anything with an add on rate just got more expensive to carry."
        ],
        "bullets": [
          "Installment loans on a credit card may now carry a monthly add on rate of up to 1.5 percent, up from 1 percent since November 2020.",
          "The cash advance processing fee may now reach PHP 300 per transaction, up from PHP 200.",
          "The circular takes effect fifteen calendar days after publication in the Official Gazette or a newspaper of general circulation, and the new ceilings cover only new transactions from the effective date."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "What the minimum payment really costs on a 50,000 balance",
        "paragraphs": [
          "The minimum amount due is designed to keep the account current, not to retire the balance. Run the arithmetic on a 50,000 balance at 3 percent a month, paying the higher of 3.5 percent of the balance or the PHP 1,000 floor each month, with no new spending and no fees:",
          "Thirteen years and about 143,000 in interest on a 50,000 debt. The first payment alone, 1,750, sends 1,500 straight to interest and only 250 to principal. The same 50,000 paid at a fixed 2,500 a month clears in 31 months for about 27,497 in interest. The difference between those two payment plans is roughly 115,500, which is what the minimum due trap actually costs on this one balance."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Milestone",
            "Balance left",
            "Interest paid so far"
          ],
          "rows": [
            [
              "Start",
              "50,000",
              "0"
            ],
            [
              "After 1 year",
              "46,488",
              "17,413"
            ],
            [
              "After 3 years",
              "40,188",
              "48,656"
            ],
            [
              "After 5 years",
              "34,741",
              "75,664"
            ],
            [
              "After 10 years",
              "22,322",
              "127,877"
            ],
            [
              "Paid off",
              "month 158",
              "143,030"
            ]
          ]
        }
      },
      {
        "heading": "Revolving versus a balance transfer or a personal loan",
        "paragraphs": [
          "Banks sell balance transfers as the escape hatch from card interest, and their own published numbers show why. PNB's balance transfer sheet prices a 1 percent monthly add on and publishes the effective cost itself: 21.45718 percent a year on the 12 month term, with a PHP 250 processing fee and a PHP 10,000 minimum. Their worked sample moves 10,000 over 12 months at 933.33 a month, 11,200 all in, 1,200 in charges. Revolving that same 10,000 on a card at 3 percent burns 300 a month, 3,600 a year, on a balance that never shrinks if you only service the interest.",
          "The math holds across the series. BPI's regular personal loan publishes an annual contract rate up to 31.76 percent, above the balance transfer and below the card. BPI's own installment service fee moved to PHP 700 for a balance transfer effective September 17, 2026, and UnionBank charges PHP 900 for its EasyTransfer, so the transfer fee is now a real line item to weigh. The rule that falls out: a balance transfer wins when the term is short enough that you actually clear the balance inside it, and loses when the transferred balance revives into fresh spending.",
          "One caution from the same documents: a balance transfer is a loan with default clauses, not a rate cut. PNB's terms say two consecutive missed minimums make the whole outstanding balance immediately due. The cheaper rate is conditional on the payment discipline the transfer was meant to buy you."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Where a card balance sits in your payoff order",
        "paragraphs": [
          "Ranked by cost, the card's 42.58 percent effective annual rate sits in the middle of the Philippine debt ladder, not on top. Above it sit the loan app balances: Tala discloses a maximum APR of 141.76 percent, and Home Credit's cash loan range runs to 8.99 percent a month, which outruns the card by a wide margin. Below it sit the bank personal loans at 21.46 to 31.76 percent effective, and below those the zero percent installments you are already amortizing.",
          "That ordering is the avalanche method applied to real published rates: minimums on everything first, then every spare peso on the most expensive balance, which for many households is a loan app, then the card, then the personal loans. Paying the card before a 141.76 percent loan app balance feels productive and costs money. The companion guide on which debt to pay first walks the full ranking with your own numbers.",
          "The savings side of the trade matters too. The highest published savings rate in the current series, 5.00 percent at BanKo, earns about 2,500 a year on a 50,000 deposit. The card burns 1,500 a month on the same 50,000. Keeping an emergency fund while the card revolves at 42.58 percent is paying 37.58 points a year for peace of mind; once the minimums are covered, the card is the better place for the money."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The banks' own worked examples, reproduced",
        "paragraphs": [
          "Both banks that publish worked samples compute exactly under the day count formulas stated above, which is the check that the rates in this guide behave the way the banks say they do.",
          "BDO's sample starts with a 10,000 cash advance on the second day of a 31 day month: 10,200 including the fee, times 3 percent divided by 30, times 31 days, is 316.20. Month two stacks a retail 10,000 on top and the interest lines recompute to 241.87 plus 42.58 for 284.45. Four months of paying 2,000 a month cost 316.20, 284.45, 566.82 and 386.41, a total of 1,553.88 in interest on a balance that started at 10,000.",
          "PNB's sheet prices a 10,000 balance at 3 percent a month or 36 percent a year, computed as 10 pesos a day: 21 days at the full balance costs 210.00, then 9 days on the 9,500 that remains after a 500 payment costs 85.50, for a total finance charge of 295.50 on one statement. Reproduced to the centavo."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "What to do this December",
        "paragraphs": [],
        "bullets": null,
        "numbered": [
          "Pay the total amount due, not the minimum, whenever the cash exists. The interest on retail purchases is zero only when the statement is cleared.",
          "If the balance is already revolving, fix a payment that beats the interest. On a 50,000 balance the interest alone is 1,500 a month, so anything under that amount makes the debt grow again next cycle.",
          "Read the finance charge line on your own statement of account. It prints the rate your card actually carries, which is the number that outranks any guide, this one included.",
          "Before you convert anything to an installment after the BSP change, price the add on: at 1.5 percent a month the charges on a 12 month plan are half again what they were under the old ceiling.",
          "Skip the cash advance unless it is truly an emergency. The fee rises to PHP 300 at banks posting the December 10 date, and the 3 percent monthly interest starts from the day of availment, not from the statement.",
          "If the balance will take years at minimums, price a balance transfer at your own bank's published effective rate and commit to the term. The published 21.46 percent on a 12 month transfer beats 42.58 percent revolving only if the term holds."
        ],
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "Do all Philippine banks charge the same credit card interest rate?",
        "a": "Almost. The banks verified for this guide all price the standard peso card at 3 percent a month, which is the BSP ceiling, but the effective rates differ because the computation bases differ: average daily balance at BPI, daily accrual at BDO and PNB, and card specific pricing at RCBC Bankard, whose Flex Gold Visa publishes 3.50 percent. One UnionBank document says 3.5 percent. Your own statement is the controlling copy."
      },
      {
        "q": "Is 3 percent a month on a credit card legal?",
        "a": "Yes. BSP Circular No. 1165 set the ceiling at 36 percent a year, 3 percent a month, in 2023, and the November 2026 Circular No. 1242 kept it while raising the installment add on and cash advance fee ceilings. Banks cannot charge more than the cap, and most charge exactly the cap."
      },
      {
        "q": "Will I be charged interest if I pay the full statement balance?",
        "a": "On retail purchases, no, as long as the full amount due lands by the payment date and no balance survives from the previous statement. A cash advance is the exception at every bank in the table: interest starts from the day of availment even if you pay the next statement in full."
      },
      {
        "q": "Does paying the minimum amount due stop the interest?",
        "a": "No. The minimum keeps the account out of late payment territory and nothing more. On a 50,000 balance the first minimum payment of 1,750 sends 1,500 to interest and 250 to principal, and at that pace the balance needs 158 months and about 143,000 in interest to die."
      },
      {
        "q": "Is a balance transfer cheaper than revolving?",
        "a": "On the published numbers, yes, by a wide margin, when you clear the term. PNB's own sheet prices the 12 month transfer at 21.46 percent effective a year against the card's 42.58 percent, and its sample turns 10,000 into 1,200 of charges over 12 months against 3,600 revolving. The catch is behavioral: the transferred balance must actually shrink, and the transfer fees, PHP 250 to PHP 900 across the banks read, belong in the comparison."
      },
      {
        "q": "Which do I pay first, my credit card or my loan app?",
        "a": "The most expensive rate wins, and the expensive end of the loan app ladder beats the card. Tala's disclosed maximum APR of 141.76 percent and Home Credit's top monthly rate of 8.99 percent both outrank 42.58 percent a year. Minimums on everything, then the loan app balance, then the card, then the cheaper bank loans."
      }
    ],
    "ctaLead": "Put your card in a payoff order that beats the minimum due",
    "ctaSub": "The statement rate only matters inside your own numbers. Line your card up against your loan apps and loans, get the order that saves the most interest and the exact date you are debt free. Free on up to two debts, no bank linking, nothing to pay before you see the plan."
  },
  {
    "slug": "gcash-loan-application",
    "title": "GCash Loan Application 2026: Requirements and How to Apply",
    "description": "GCash loans are pre-qualified offers, not forms. The published requirements per product, the age bands that differ between GGives and GCredit, the ten step GLoan flow, and the overdue rule that blocks the next offer.",
    "kicker": "Requirements, steps, and the offer screen",
    "tldr": "GCash does not take loan applications the way a bank does. GLoan, GGives, and GCredit are pre-qualified offers, so the real application is a Fully Verified account, a verified email, and every GCash loan paid on time, then accepting the offer in the app and confirming the disclosure.",
    "sections": [
      {
        "heading": "The three GCash loans, and the one road where you can actually apply",
        "paragraphs": [
          "GCash sells the idea of borrowing inside the wallet, but its own help center splits the Borrow tab into two different worlds. GLoan, GGives, and GCredit are pre-qualified offers for select users: you cannot fill out a form and ask for them, you can only check whether the offer is on your screen. Loan Finder, a fourth entry under Borrow, is the opposite: an open application form that forwards your details to partner banks and credit card issuers, where GCash only submits and the partner bank decides. A GCash loan application therefore means one of two things, and mixing them up is the first mistake most guides make.",
          "This guide covers the three GCash loans: the published requirements, the exact application steps, and what happens after you confirm. The companion cost guide prices all three products in the same units; here we stay on the application ground."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "",
            "GLoan",
            "GGives",
            "GCredit",
            "Loan Finder"
          ],
          "rows": [
            [
              "How it starts",
              "A pre-qualified offer appears, or it does not",
              "A pre-qualified offer appears, or it does not",
              "A pre-qualified offer appears, or it does not",
              "You apply, any time"
            ],
            [
              "Published age band",
              "At least 21 years old",
              "21 to 65 years old",
              "21 to 64 years old",
              "18 to 70 years old"
            ],
            [
              "Who decides",
              "GCash's system, weekly",
              "GCash's system, weekly",
              "GCash's system, weekly",
              "The partner bank"
            ],
            [
              "What you get",
              "Cash in your wallet, 500 to 300,000 pesos, 1 to 24 months",
              "GCash pays the merchant, 1,000 to 125,000 pesos, 2 to 24 months",
              "A revolving line up to 50,000 pesos",
              "A credit card or bank loan from the partner"
            ],
            [
              "Activation steps after approval",
              "10 taps to the money",
              "3 taps to activate",
              "4 taps to activate",
              "The partner bank's own process"
            ]
          ]
        }
      },
      {
        "heading": "The requirements every GCash loan shares",
        "paragraphs": [
          "Three of the four products share one eligibility floor, published in each product's own help center page. Before any GCash loan offer can exist, your account needs:",
          "Verification is also a clock, not just a checkbox. The help center states that Bangko Sentral ng Pilipinas rules require you to verify within 12 months of creating the account. An unverified account keeps only basic services, and one left with a balance after suspension is charged a 30 peso monthly maintenance fee until the balance reaches zero or 10 years pass. An unverified wallet is not a paused wallet; it is an expiring one.",
          "One shared fact sits outside eligibility but bites at payout: the loan money lands in your GCash wallet, so the wallet limits still govern it. Per the limits page updated effective October 1, 2026, a Fully Verified adult wallet holds up to 1,000,000 pesos at any time, with monthly incoming and outgoing caps of 1,000,000 and a daily outgoing cap of 500,000. A Basic wallet holds 10,000. For a first-time GLoan of a few thousand pesos these caps never bind, but they explain why a payout can fail to process on an account in poor standing even after an offer is accepted."
        ],
        "bullets": [
          "A Fully Verified GCash account. Not the Basic tier. Full verification takes one valid government ID: you tap Profile, then Verify Now, scan the ID, take a selfie scan, and submit. GCash sends the result by SMS after about 3 days. The accepted IDs list is specific: a National ID in card, paper, or digital form, a Passport, an HDMF Pag-Ibig Loyalty Plus card, a Driver's License or BLTO license, a Postal ID, a PRC ID, a UMID, or an SSS ID. The ID must be the physical card, unexpired and undamaged; scanned or photocopied IDs are rejected, with the National ID the only exception.",
          "Filipino citizenship and a Philippine mobile number. The GLoan page adds a note that matters to overseas users: GCash Overseas accounts on international numbers cannot access GLoan, GGives, or GCredit at all. These products live on Philippine-registered numbers only.",
          "A verified GCash email address. Separate from account verification, and a step people skip because the wallet works without it.",
          "An actively used account. Every product page lists active use as an eligibility condition, and the official advice names the activities: Pay Bills, Buy Load, Cash In, Send Money, GInsure, and GInvest."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "GLoan requirements: five published gates and one offer screen",
        "paragraphs": [
          "The GLoan help page lists five basic requirements: a Fully Verified account, Filipino citizenship, one valid government ID, age at least 21, and a verified GCash email address. That list is the easy part. The hard part is the sentence above it: GLoan is a pre-qualified loan for select users only, and GCash states plainly that a high GScore, long GCash use, or a previous loan does not guarantee eligibility.",
          "The mechanics, as published:"
        ],
        "bullets": [
          "The Borrow tab is the application. Tap Borrow, then GLoan. An eligible user sees a loan offer. An ineligible user sees a Welcome to GLoan screen with instructions to keep using GCash services.",
          "Eligibility is rechecked weekly. GCash checks every week and sends an SMS when you qualify. There is no form to submit in the meantime.",
          "There is no manual unlock. The help center's own FAQ says the offers are made by the system and cannot be unlocked manually, and that support cannot speed up the eligibility process. Anyone selling a GLoan unlock is selling nothing.",
          "One active number per user. GLoan works on only one active GCash number. If you hold a loan on one number, you must pay it in full before applying on another.",
          "Overdue balances close the door. All your GCash loan accounts, GLoan, GGives, GCredit, and Borrow Load, must be paid on time. Any overdue balance on any of them prevents you from applying for another GLoan. This is the published rule most applications trip on, because Borrow Load, the smallest of the four, is the easiest to forget.",
          "A face scan can gate the application. For security, GLoan may require a face scan before you can continue. Five failed attempts lock you out for 24 hours."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "How to apply for GLoan, step by step",
        "paragraphs": [
          "Once the offer is on your screen, the application is ten taps, published as ten steps:",
          "Two of those steps deserve a slow read. Step 8 is the disclosure statement, the document that shows your actual rate, your processing fee, and your total repayment, and also the place the help center points to for answering who the lender is: GLoan partners with third party financial institutions, your loan may sit with Fuse Financing Inc. or be transferred to a partner institution, and the disclosure statement names which. The terms do not change in a transfer, but the lender on your records does. Step 9 is the amount you will receive, which is smaller than the amount you borrowed, because the 3 to 5 percent processing fee is deducted from your proceeds. The difference between those two numbers is the real price of the loan, and the cost guide works that math in full.",
          "After confirmation, the money arrives in your wallet within 24 hours, with confirmation by SMS and email. The disbursement notice email carries your payment schedule as a file, password protected, and the Loan Account ID you will need for every payment method later."
        ],
        "bullets": null,
        "numbered": [
          "Tap Get Started.",
          "Enter your loan amount, inside the range your offer specifies, in increments of 500 pesos.",
          "Select an installment plan.",
          "Select a loan purpose.",
          "Tap Get this Loan.",
          "Complete your personal information, tap Next.",
          "Review your application, tap Submit.",
          "Agree to the Disclosure Statement and the Terms and Conditions, tap Continue.",
          "Check the amount you will receive, tap Continue.",
          "Enter the 6-digit code sent to your number."
        ],
        "subheadings": null
      },
      {
        "heading": "GGives and GCredit: activation, not application",
        "paragraphs": [
          "GGives and GCredit follow the same pre-qualified pattern with their own published bands, and the bands are not the same.",
          "Put the two side by side and the published age bands differ by one year at the top: GGives runs to 65, GCredit stops at 64. That is not a typo in one of the pages; it is how the two products are published, and it is exactly the kind of detail generic listicles flatten into a single 21 to 65 band. If you are 64 and your GCredit dashboard is empty while a friend your age still sees GGives offers, the published bands, not luck, are the reason."
        ],
        "bullets": [
          "GGives: eligible if you are 21 to 65 years old, a Filipino citizen, a Fully Verified user, actively using GCash, with a valid government ID and a verified email. Activation is three steps: Borrow, then GGives, then Activate Now, review and complete your details, enter the 6-digit code. You can hold up to 5 active GGives loans at once if eligible, and fully paying one does not guarantee the next; every new loan passes another eligibility check.",
          "GCredit: eligible if you are 21 to 64 years old, with the same citizenship, verification, activity, ID, and email conditions. Activation is four steps: confirm your email, check or update your details, review, submit."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "GScore: the score behind the offer, and its published limits",
        "paragraphs": [
          "GScore is GCash's activity score: it reflects how actively you use the wallet, computed from keeping funds in the wallet, paying bills, and using GSave, GInvest, and GInsure. It is unique to your mobile number, it cannot be transferred, and the system updates it every week. You can see it under Profile, then GScore.",
          "What GScore does not do is equally published. The help center states that a high GScore does not guarantee eligibility or a higher credit limit, that no score or number assures unlocking a loan product, and that each product has its own specific policies. The official answer to the most common complaint, a high GScore with no offer, is that GLoan checks how you use GCash, your payment history, and other confidential factors together, so a high score alone is not automatic approval. The mirror complaint, an offer that disappeared, gets the same answer: eligibility changes with regular reviews of your profile and activity.",
          "The published ways to help your score are ordinary: verify your account, cash in regularly and keep a healthy balance, use GCash for payments and bills, invest or open GSave, buy insurance on GInsure, and pay every GCredit, GGives, and GLoan due on time. No step is a switch. The offer remains a weekly system decision, and the limit on your screen cannot be requested upward; the help center says plainly that credit limits cannot be manually adjusted."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "After you accept: money in, dues out",
        "paragraphs": [
          "What arrives depends on the product. GLoan pays 500 to 300,000 pesos over 1 to 24 months, with a small Sakto variant of 100 to 500 pesos due about 21 days after disbursement. GGives pays partner merchants 1,000 to 125,000 pesos over 2 to 24 months. GCredit is a revolving line up to 50,000 pesos. The rate you were shown in step 8 applies, and the monthly rate is charged on the schedule in your disclosure statement; the published ranges and the flat charge trap behind them are the cost guide's subject.",
          "Repayment has three published channels. The GLoan dashboard is instant: tap Pay Now, review the dues breakdown, enter the amount, pay. Pay Bills under the Fuse Financing, Inc. biller posts within 3 business days. Offline payment partners take the rest: BPI and Metrobank by Loan Account ID, BDO and Bayad Center by your GCash registered mobile number, all posting within 3 business days. If you pay through a slow channel, the wall between the payment and the posting is where late fees start, so the dashboard is the channel to use near a due date.",
          "Then the debt angle, which is the part no GCash page will tell you: the new monthly due does not live alone. A GLoan installment joins whatever else you are paying, card minimums, Tala, BillEase, Home Credit, and the order you pay them in changes the total interest you will burn. If the reason for the application is to clear other debt, the payoff order matters more than the rate you were offered, and it is worth running the numbers before you accept rather than after. One missed due date costs 1 percent of the loan amount immediately, the daily penalty of 0.15 percent applies on terms longer than 3 months, and any overdue balance blocks the next offer across all four loan accounts."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Why you cannot make GCash say yes faster",
        "paragraphs": [
          "Every shortcut a user might try is already answered in the published FAQs. You cannot manually unlock GLoan; the system makes the offers. You cannot speed up eligibility; support cannot either. You cannot request a higher limit; the system sets it. You cannot rely on past eligibility; offers change with regular reviews. You cannot split yourself across numbers; GLoan binds to one active number, and a loan on one must be fully paid before another number can apply. What remains is the published loop: keep the account Fully Verified, keep the email verified, use the wallet ordinarily, pay every GCash loan account on time, and wait for the weekly check. The SMS, when it comes, is the application being approved."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "Can you apply for a GLoan without an offer?",
        "a": "No. GLoan is pre-qualified for select users only, and the help center is explicit that offers are made by the system and cannot be unlocked manually. The Borrow tab is the application: if it shows an offer, you can proceed through the ten steps; if it shows the Welcome to GLoan screen, the only published path is keeping the account active, fully verified, and free of overdue balances while the weekly check runs."
      },
      {
        "q": "What are the requirements for a GCash loan?",
        "a": "The shared floor is a Fully Verified account, Filipino citizenship, one valid government ID, a verified GCash email, active GCash use, and a Philippine mobile number. The published age bands differ by product: GLoan needs at least 21 years, GGives runs 21 to 65, GCredit runs 21 to 64, and Loan Finder, the road to partner bank loans, runs 18 to 70. No payslip, bank statement, collateral, or co-maker appears in any published requirement."
      },
      {
        "q": "What GScore do you need for a GCash loan?",
        "a": "GCash publishes no threshold. The help center states that no score or number assures unlocking a loan product and that a high GScore does not guarantee eligibility or a higher limit, because the evaluation also weighs how you use GCash, your payment history, and other confidential factors. The score updates weekly and is visible under Profile, then GScore, and paying every GCash loan due on time is one of its published inputs."
      },
      {
        "q": "How long does a GCash loan application take?",
        "a": "Verification itself takes about 3 days for the SMS result after you submit your ID and selfie. Once an offer exists, the accept to cash path is fast: the ten steps end with a 6-digit code, and the money reaches your wallet within 24 hours with SMS and email confirmation. A failed face scan pauses everything for 24 hours after five attempts, and payments through Pay Bills or offline partners post within 3 business days."
      },
      {
        "q": "How do you pay a GLoan?",
        "a": "Three ways, per the help center: instantly from the GLoan dashboard, through Pay Bills under the Fuse Financing, Inc. biller within 3 business days, or at offline partners, where BPI and Metrobank take your Loan Account ID and BDO and Bayad Center take your GCash registered mobile number. Your Loan Account ID and payment schedule live in the disbursement notice email, which arrives password protected the day the loan pays out."
      },
      {
        "q": "Why did my GCash loan offer disappear?",
        "a": "Eligibility changes with regular reviews of your profile and activity, so past approval is not a standing entitlement. The published blockers are concrete: any overdue balance on GLoan, GGives, GCredit, or Borrow Load prevents a new GLoan, offers follow the weekly check, and a loan on one number must be fully paid before that number's offer stream continues normally."
      }
    ],
    "ctaLead": "Fit the new due into a payoff order that still works",
    "ctaSub": "A fresh GLoan due joins your card, Tala, and BillEase payments. Line every debt up in one plan, see which to attack first and the exact date each one dies. Free on up to two debts, no bank linking, nothing to pay before you see the plan."
  },
  {
    "slug": "home-credit-loan-application",
    "title": "How to Apply for a Home Credit Loan: Requirements and Steps",
    "description": "Who can apply (Filipino citizens 18 to 68, first timers start with installments), the primary and secondary ID lists with the address plus date of birth rule, the store and app flows, the cash loan offer gate, the 7 day claim rule, and where the new installment belongs in your payoff plan.",
    "kicker": "The ID list, the steps, and the gates",
    "tldr": "Filipino citizens 18 to 68 years old with one valid ID and a source of income can apply. First timers start with product installments, in the app or at a partner store, with approval in as fast as 1 minute and a down payment from 0 to 10 percent. Cash loans, HCQWARTA, and the card unlock for existing customers who pay on time.",
    "sections": [
      {
        "heading": "What a Home Credit loan actually is",
        "paragraphs": [
          "Home Credit Philippines, formally HC Consumer Finance Philippines, Inc., is a consumer finance company that has operated in the country since 2013. It is registered with the Securities and Exchange Commission under registration number CS201301354, holds Certificate of Authority Number 1071 issued April 7, 2017, and states on its own pages that it is regulated by both the SEC and the Bangko Sentral ng Pilipinas. The company reports more than 13 million customers.",
          "It sells four products, and the difference between them decides where you can apply:",
          "That gate is the single most misunderstood part of the Home Credit application process. Search results and listicles describe the requirements as one list. In reality the installment route has open requirements you can walk in with today, and every money product behind it is invitation only until you have paid an installment plan on time. Home Credit's own requirements page says it directly: shopping in installments and paying on time helps you qualify in the future for Cash Loan, Home Credit Card, HCQWARTA, and more."
        ],
        "bullets": null,
        "numbered": [
          "Product loan, which most people know as Home Credit installments. You buy an item such as a phone, appliance, or laptop, pay a down payment, and settle the balance monthly. It is the only Home Credit product open to first time applicants.",
          "Cash Loan, a money loan of 3,000 to 150,000 pesos paid out to your bank account or as cash pickup. It is offered to existing customers with a good payment record.",
          "HCQWARTA, a virtual credit line inside the app that pays for load, bills, and scan to pay purchases, then refills each time you settle the due date.",
          "Home Credit Card, a Visa EMV Classic credit card accepted at over 400 partner stores, offered by invitation the same way."
        ],
        "subheadings": null
      },
      {
        "heading": "The requirements, per product",
        "paragraphs": [
          "Home Credit publishes different requirements per product, and the age band is the same across all of them: Filipino citizens from 18 to 68 years old. Here is the published picture, verified on the company's own pages:",
          "For the product loan, the four published requirements are:",
          "Two details in that list get lost in most secondhand writeups. First, no credit history is needed: the company's own FAQ says you can apply without one as long as your requirements are complete, and every application remains subject to approval. Second, existing customers do not wait for an old loan to die: customers with ongoing installments are qualified to re-apply, and those with ending loans can re-apply as well.",
          "For the Cash Loan, the requirements shrink to two because the gate has already been paid: you must be an existing Home Credit customer in good standing, and you still need the same age band and one valid ID. The company's guide updated November 5, 2026 adds that availing other Home Credit products and paying on time raises your chances of getting a cash loan offer."
        ],
        "bullets": null,
        "numbered": [
          "Filipino citizenship and age. You must be a Filipino citizen from 18 to 68 years old.",
          "One primary ID. It must contain your current address, and the Help Center adds the second half: it must also show your date of birth. If the primary ID is missing either one, a second document bearing the missing information is required.",
          "A source of income. Employment, business, pension, and remittances all count. The FAQ confirms self employed applicants, students with income, and retirees qualify on the same basis.",
          "A down payment. The Help Center puts the minimum at 0 to 10 percent of the item price, depending on the item and the offer, and you may pay above the minimum for lighter monthly installments."
        ],
        "subheadings": null,
        "table": {
          "headers": [
            "Product",
            "Who can apply",
            "Amount or limit",
            "Terms",
            "Where you apply"
          ],
          "rows": [
            [
              "Product loan (installments)",
              "First timers and existing customers, 18 to 68",
              "Up to 80,000 pesos on the item price",
              "6 to 24 months",
              "18,000+ partner stores or the app"
            ],
            [
              "Cash Loan",
              "Existing customers with good standing",
              "3,000 to 150,000 pesos",
              "6 to 48 months",
              "App, partner store, or the hotline"
            ],
            [
              "HCQWARTA",
              "Existing customers",
              "A virtual credit line for load, bills, and QRPh",
              "Reusable each due date",
              "Bundled with a product loan offer or at a store"
            ],
            [
              "Home Credit Card",
              "First timers via the product loan route or existing customers",
              "Visa EMV Classic credit line",
              "Revolving",
              "Offer arrives by SMS, call, or email"
            ]
          ]
        }
      },
      {
        "heading": "The valid IDs Home Credit accepts",
        "paragraphs": [
          "Home Credit publishes two ID tiers, and picking the wrong tier is the most common reason an application stalls. The lists below come from the company's own pages, verified live:"
        ],
        "bullets": [
          "Postal ID, the old version",
          "NBI Clearance",
          "Barangay Certificate",
          "Phone bill",
          "Water bill",
          "Electricity bill",
          "Mobile, internet, or cable bill"
        ],
        "numbered": null,
        "subheadings": [
          {
            "text": "Primary IDs, one of these is required:",
            "paragraphs": []
          },
          {
            "text": "Secondary IDs, used only when needed:",
            "paragraphs": [
              "The catch sits on the PRC ID. Home Credit treats it as a primary ID, but because it carries no address, the company requires a secondary ID showing your address if the PRC ID is your primary. A passport raises the same problem in practice: it proves identity but not a Philippine address, so bring a utility bill in your name with it.",
              "The Help Center rule is the one to plan around: your primary ID must indicate both your address and your date of birth. If it shows neither or only one, a second document covering the missing field is required at presentation. Check your ID before you queue, not at the counter."
            ]
          }
        ]
      },
      {
        "heading": "How to apply for Home Credit installments, step by step",
        "paragraphs": [
          "There are two working routes, and both end at the same place: a signed contract, a down payment, and the item in your hands."
        ],
        "bullets": null,
        "numbered": [
          "Download the Home Credit app, register, and check your eligibility. If you are eligible, an offer card appears on the home screen; the company's flow starts by tapping that banner. No offer card means you are not eligible for pre-approval yet.",
          "Complete the pre-approval form in the app. The company's guide says a sales agent will contact you for the remaining steps on applications started online.",
          "Bring the same valid ID you used in the app to your chosen partner store. The associate processes the final application against your pre-approval, and approval on the store flow stays subject to the same checks."
        ],
        "subheadings": [
          {
            "text": "The store route, the standard flow:",
            "paragraphs": []
          },
          {
            "text": "The app pre-approval route:",
            "paragraphs": [
              "Whichever route you take, three money facts apply before you sign. The up front cost is the down payment, from 0 to 10 percent of the price at minimum, plus a processing fee of 3 percent of the financed amount, published by the company's own application guide. The term runs 6 to 24 months on the product loan. And the interest is not always zero: select items carry 0 percent installment offers, and the rest are priced per item, per down payment, and per term. The installment calculator on the company's site prices a sample in seconds, but the final down payment and monthly depend on your eligibility, which is exactly what the app offer shows.",
              "One more thing worth knowing before you fall in love with a flagship phone: the installment ceiling is 80,000 pesos per the product page, so items above that line are outside the published range regardless of your eligibility."
            ]
          }
        ]
      },
      {
        "heading": "How to apply for the Home Credit Cash Loan",
        "paragraphs": [
          "The Cash Loan is the money loan, and the application is gated differently: you cannot apply cold. First, the offer.",
          "Offers arrive through four channels: a call, an SMS, a push notification, or an offer card in the app. If none of them has arrived, you do not have a cash loan offer, and applying harder does not create one. The published path is to build the record first: start with a product loan, pay every installment on time, and check the app regularly.",
          "Once the offer exists, the application runs through one of three published channels:",
          "The published numbers on the cash loan page: amounts from 3,000 to 150,000 pesos, a monthly interest rate starting at 2.32 percent with the actual rate varying by amount, term, and customer, payment plans from 6 to 48 months per the company's updated November 5, 2026 guide, and approval in as fast as 1 minute with the money disbursed right after. Nine in ten applications are completed digitally per the same page.",
          "Disbursement runs two ways: a bank transfer to your enrolled account, or cash pickup at partner disbursement outlets. The claim rules matter: bring one valid ID with a valid address and your reference number, and claim within seven days, because the contract is cancelled if the cash is not claimed within that window.",
          "If your application is rejected, the company's own FAQ sets the reapply rule: you can try again only once you receive another offer. That is not a punishment, it is the same gate working in reverse, and the record you build between offers is what changes the next one."
        ],
        "bullets": null,
        "numbered": [
          "Download and log in to the Home Credit app, then follow the offer.",
          "Visit a partner store.",
          "Call the hotline printed in the SMS, email, or push notification."
        ],
        "subheadings": null
      },
      {
        "heading": "Applying online, and what the agent call does",
        "paragraphs": [
          "The online route is real, but it is a pre-approval plus assisted completion, not a fully self serve checkout. The company's own guide for online applicants lists three things that happen when you apply online: you download the My Home Credit app, you prepare two valid IDs containing your current address with at least one primary and one secondary, and a sales agent contacts you to finish the application.",
          "That two ID line is stricter than the store minimum of one. Read them together and the pattern is consistent: the store route leans on the associate checking your primary ID in person, while the online route front loads more proof because nobody is face to face. If you apply online, carry a secondary document such as a utility bill even when your primary ID looks complete.",
          "The website also runs a contact form on the product loan page where you leave your details and an agent assists you, which is the same assisted completion in another door. None of the published flows disburse money on a website form alone; the money products move only after the app or store flow confirms eligibility."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "What happens after you are approved",
        "paragraphs": [
          "Home Credit publishes four ways to pay the monthly installment, and the first one removes the due date problem entirely:",
          "Then the consequence side, which almost no secondhand guide states plainly because it comes from the terms rather than the marketing: the company's disclosure page states that if payments are overdue, your device may be temporarily locked, while keeping emergency contacts, customer support, and payment apps reachable, and payments can be made directly from the lock screen. The lock targets financed devices specifically, which is why a phone bought on installments is the riskiest item to fall behind on.",
          "Home Credit also sells HC Protect add-ons at application time: borrower protection with installment waivers during hospitalization, device protection for accidental damage, appliance protection, loan extra care with payment holidays and due date changes, and home protection at 1,188 pesos a year covering up to 50,000 pesos against typhoon, fire, earthquake, and burglary. These are optional, priced add-ons, not requirements, and each one trades a small monthly add for a specific failure mode."
        ],
        "bullets": null,
        "numbered": [
          "Auto debit arrangement. Your monthly installment is deducted from your enrolled bank account automatically.",
          "In the app. Pay the cash loan or installment bill inside the Home Credit app.",
          "On the website. Mastercard or Visa debit cards, or bank accounts with the payment partners.",
          "Over the counter. Payment partner stores nationwide, offline."
        ],
        "subheadings": null
      },
      {
        "heading": "Rejected or no offer yet: what actually moves approval",
        "paragraphs": [
          "Home Credit's own materials give three honest levers, and none of them is a trick:",
          "And if there is no offer in the app, that is information, not a dead end. The company's own flow states that no loan offer on the home screen means you are not eligible yet, and the published fix is the same in every version: complete a product loan, pay on time, and wait for the offer channels to fire."
        ],
        "bullets": null,
        "numbered": [
          "Complete the requirements exactly. The primary ID with address and date of birth, the income source, and the down payment. Applications with incomplete requirements are the controllable failure.",
          "Be accurate. The company's guide warns that fake IDs, someone else's identity, or inaccurate income details lead to automatic disapproval or permanent blocking from future loans. That permanent word is the reason to never stretch an income declaration.",
          "Build the record. The product loan is the entry door precisely because it is available without a credit history. Pay it on time and the other products open: the requirements page names the sequence, installments first, then Cash Loan, Home Credit Card, HCQWARTA, and more."
        ],
        "subheadings": null
      },
      {
        "heading": "Where the new installment belongs in your payoff plan",
        "paragraphs": [
          "A Home Credit installment looks small on a receipt and behaves like any other debt on a balance sheet: a fixed monthly payment with a rate attached. The company's published range for installments runs 1.49 to 8.99 percent a month, and the average effective rate behind their own worked example is 3.89 percent a month, which our Home Credit interest rate guide verifies against the company's disclosure. Against a credit card at 3 percent monthly, that places many Home Credit plans above the card line, which is exactly the comparison most applicants never run before signing.",
          "So run it. Add the installment you are about to take, or the one you already carry, next to your card, Tala, and every other debt, and get the payoff order that saves the most interest plus the exact month the last balance clears. The loan payment table in our Home Credit loan calculator guide shows the per term math, and the payoff planner turns the whole set into one ordered plan. Free on up to two debts, no bank linking, nothing to pay before you see the numbers."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "Can I apply for a Home Credit loan with no credit history?",
        "a": "Yes. The company's own FAQ says you can apply for installments without a credit history as long as your requirements are complete, and every application remains subject to approval. The product loan is the only product open to first time applicants."
      },
      {
        "q": "What are the Home Credit requirements for installments?",
        "a": "Filipino citizenship at 18 to 68 years old, one primary ID showing your current address and date of birth, a source of income from employment, business, pension, or remittances, and a down payment from 0 to 10 percent of the item price at minimum."
      },
      {
        "q": "Why do I have no cash loan offer in the Home Credit app?",
        "a": "The Cash Loan is offered to existing customers with a good payment record. Offers arrive by call, SMS, push notification, or in the app, and no offer means you are not eligible yet. The published path to one is a product loan paid on time."
      },
      {
        "q": "How long does Home Credit approval take?",
        "a": "The product loan banner reads approval in as fast as 1 minute, and the company's guide for online applicants says less than 5 minutes after completing the application process. The cash loan page states approval in as fast as 1 minute with disbursement right after."
      },
      {
        "q": "What happens if I miss a Home Credit payment?",
        "a": "The disclosure page states that a device financed through Home Credit may be temporarily locked when payments are overdue, with emergency contacts, support, and payment apps still reachable. Payments can be made from the lock screen, in the app, on the website, over the counter, or by auto debit."
      },
      {
        "q": "How much is the Home Credit down payment?",
        "a": "The Help Center puts the minimum at 0 to 10 percent of the item price, depending on the item and the available offer, and you may pay above the minimum for lighter monthly installments. The final down payment depends on your eligibility, which the app offer shows before you commit."
      }
    ],
    "ctaLead": "Fit the new installment into a payoff order that still works",
    "ctaSub": "A fresh Home Credit installment joins your card, Tala, and BillEase payments. Line every debt up in one plan, see which to attack first and the exact date each one dies. Free on up to two debts, no bank linking, nothing to pay before you see the plan."
  },
  {
    "slug": "pagibig-mpl-application",
    "title": "Pag-IBIG MPL Application: Fill Up Form HQP-SLF-065 Step by Step",
    "description": "The current MPL form (HQP-SLF-065, V11 10/2026) field by field: the 12 monthly savings gate, the 90 percent TAV entitlement, the 1.4583 percent monthly rate, the Certificate of Net Pay, and the Virtual Pag-IBIG upload set.",
    "kicker": "The current form, the real numbers, the two filing routes",
    "tldr": "The Pag-IBIG salary loan is officially the Multi-Purpose Loan, filed on form HQP-SLF-065 (V11, 10/2026). Fill it in capital letters, print it back to back, attach proof of income, and submit at a branch or through Virtual Pag-IBIG. The current form requires 12 monthly savings, not 24.",
    "sections": [
      {
        "heading": "The form people call the salary loan form is the MPL form",
        "paragraphs": [
          "Pag-IBIG Fund has no product called a salary loan. What employed members actually file is the Multi-Purpose Loan, or MPL, and the paper it travels on is the Multi-Purpose Loan Application Form, document code HQP-SLF-065. The version in force today carries the version line V11, 10/2026 in its corner. Members searching for the salary loan form land on the right document: the MPL is the short-term cash loan for employed, self-employed, and OFW members, and for salaried borrowers it is repaid through salary deduction, which is why the old name refuses to die.",
          "You can get the form two ways, and the form's own instructions say so: pick up the Multi-Purpose Loan Application Form at any Pag-IBIG Fund branch, or download it from the Pag-IBIG website. The downloadable file is a two page PDF meant to be printed on one sheet. Branches may hand you an older printout if their stock is stale, so it is worth pulling the file yourself and checking the version line before you fill anything in."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The three print rules the form opens with",
        "paragraphs": [
          "The instructions block at the top of the form sets three rules, and applications get bounced for ignoring them:",
          "The top of the form also carries two small checkboxes that are easy to miss: one for a name extension such as Jr. or II, and one for the maiden middle name of married women, plus a no middle name checkbox. Tick whichever applies before you write anything else."
        ],
        "bullets": null,
        "numbered": [
          "Accomplish the form in one copy only, printed back to back on a single sheet of paper. Two separate sheets is the most common printing mistake.",
          "Type or print all entries in block or capital letters.",
          "Every data field is mandatory. Where a field genuinely does not apply to you, write N/A rather than leaving it blank."
        ],
        "subheadings": null
      },
      {
        "heading": "Who can file under the current form",
        "paragraphs": [
          "The guidelines printed on the back of the current form list four gates. All four must hold at the moment you apply.",
          "First, savings: at least twelve monthly membership savings. The form adds two riders. If you withdrew your savings through membership maturity or optional withdrawal, you must have accumulated twelve new monthly savings, or the equivalent, counted from the cut-off date of that withdrawal. And if you have fewer than twelve monthly savings, you can still qualify when your total accumulated savings is at least equal to twelve months of savings at the rate that applies to you. This is the single most stale fact in the MLS search results: guides still quoting the older form versions demand twenty four monthly contributions. The current form says twelve.",
          "Second, status: you must be an active Pag-IBIG Fund member at the time of loan application. The form states it exactly that way. Independent guides that track the program read this as at least one contribution within the last six months before applying, and twelve months for OFWs, which matches how Pag-IBIG's own FAQ pages have described activity in the past. Treat the six month reading as the standard interpretation, not as text printed on the form.",
          "Third, standing: if you have an existing MPL, Calamity Loan, or HELPs, none of those accounts may be in default as of the date of application.",
          "Fourth, income: you must have sufficient proof of income. The form does not name the documents; the accepted list depends on how you earn, covered below."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "How much you can borrow and what it really costs",
        "paragraphs": [
          "The approved amount is the lowest of three numbers, and knowing all three before you write the desired amount down is what keeps expectations realistic.",
          "The first is your desired loan amount, which the form lets you set as the maximum loan amount or a specific figure.",
          "The second is your loan entitlement: ninety percent of your Total Accumulated Value, or TAV. If you carry an existing MPL, Calamity Loan, or HELPs, the loanable amount drops to the difference between that ninety percent ceiling and the outstanding balance of the existing loans. The form also caps all short-term loan programs in aggregate at ninety percent of TAV.",
          "The third is capacity to pay: the loan can never push your net take home pay below the minimum required by the General Appropriations Act or your company policy, whichever applies. For salaried employees this is enforced by the employer, who signs an agreement on the front of the form to deduct the amortization and, if the deduction would breach the take home pay floor, to authorize Pag-IBIG to compute a lower loanable amount.",
          "The interest line is the one most guides get wrong. The current form states the rate as 1.4583 percent per month, on a diminishing balance method, with interest charged during the grace period, amortized over your chosen term. Twelve of those monthly rates add up to about 17.5 percent a year on paper, but compounding makes the effective annual cost about 19 percent. The term options are one, two, or three years, with a two month grace period on every term. If you leave the term checkboxes blank, the form's own rule kicks in: the default term is two years.",
          "The monthly payments that the rate produces are fixed, and they are worth seeing before you file:",
          "The 45,000 row is what a member with a 50,000 peso TAV can borrow at the ninety percent ceiling with no existing short-term loans. Take that 45,000 over two years and the total interest is 8,657.27 pesos on top of the principal; over three years it is 13,161.02. Take 100,000 over two years and the interest is 19,238.37, over three years 29,246.72. The one year term is the cheapest of the three in total interest, and the two month grace period does not change the monthly amount, it only pushes the first payment out."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Loan amount",
            "1 year (12 months)",
            "2 years (24 months)",
            "3 years (36 months)"
          ],
          "rows": [
            [
              "10,000 pesos",
              "914.42 monthly",
              "496.83 monthly",
              "359.02 monthly"
            ],
            [
              "45,000 pesos",
              "4,114.89 monthly",
              "2,235.72 monthly",
              "1,615.58 monthly"
            ],
            [
              "100,000 pesos",
              "9,144.20 monthly",
              "4,968.27 monthly",
              "3,590.19 monthly"
            ]
          ]
        }
      },
      {
        "heading": "The front page, field by field",
        "paragraphs": [
          "The front page is one dense block, and every field on it is mandatory or gets an N/A. Work it in this order so nothing gets skipped.",
          "The identity block: last name, first name, name extension, middle name, the maiden middle name checkbox for married women, date and place of birth, your complete mother's maiden name, sex, marital status, citizenship, and email address. The application number and your Pag-IBIG MID number sit at the top; the branch fills the application number, you supply the MID number.",
          "The address block: permanent home address with unit or house number, street, subdivision, barangay, municipality or city, province, and ZIP code, plus cell phone and home telephone numbers. The present home address has a same as permanent checkbox. Then your TIN and your SSS or GSIS number.",
          "The employment block: employer or business name and address, your employee ID number, date of employment, nature of work, and business telephone number. There is a separate table for previous employment, with employer name, address, and from and to dates, and the form tells you to use another sheet if the list does not fit.",
          "The loan choices: the loan term checkboxes for one, two, or three years; the desired loan amount as maximum or a specific figure; and the loan purpose. The purpose checkboxes split into housing related, which is only minor home improvement or renovation, and non housing related: livelihood or additional capital for a small business, tuition or educational expenses, payment of utility or credit card bills, purchase of appliance and furniture or electronic gadgets, vacation or travel, special events, car repair, and health and wellness, plus an others line. Note what is on that list: paying credit card bills is an approved purpose, which makes the MPL a genuine consolidation candidate for expensive revolving debt. The source of fund checkboxes are employment or salary, business income, freelance or contract of service, or others.",
          "The signature block: you sign, and beside the signature you write your payroll account or disbursement card, with the name of the bank or branch and the account or card number. The authorization text next to it says that if the loan is approved, Pag-IBIG may credit the proceeds through that payroll account or disbursement card.",
          "The employer agreement box: your employer agrees to collect the monthly membership savings and the loan amortization from your salary and remit both to Pag-IBIG Fund before the 15th of each month for the life of the loan. This is the box that makes the MPL work like a salary loan for employed members, and it is also why your employer certifies the application."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The back page: the Certificate of Net Pay",
        "paragraphs": [
          "The reverse side carries the guidelines and the Certificate of Net Pay. The certificate is filled out by your employer, or by the authorized signatory, specifically in the absence of other proof of income for an employed member. It records the month, basic salary, allowances, deductions, and the resulting net monthly income, with an issued date and a certification under pain of perjury that the figures are true and correct.",
          "For employed members the practical alternative is the published checklist route: one accomplished MPLAF, one photocopy of a valid ID accepted by Pag-IBIG, and proof of income, where the certificate on the back of the form or a photocopy of your latest one month payslip authenticated by the company's authorized signatory does the job. Self-employed members and OFWs need the income documents that match how they earn, such as income tax returns with business registration papers for the self-employed, or an employment contract or certificate of employment for OFWs. Bring the disbursement card or payroll account photocopy as well when the proceeds are meant to land in a card account."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Where to file: branch, employer, or Virtual Pag-IBIG",
        "paragraphs": [
          "The form's own instructions describe the branch route: accomplish one copy, then submit it with the required documents to any Pag-IBIG Fund branch, personally or through your employer. Processing starts only when the requirements are complete, so a missing certificate or ID photocopy is what turns a two week file into a month long one. Ask for the acknowledgment receipt at the counter and keep it until the loan is credited.",
          "The online route runs through Virtual Pag-IBIG's short-term loan application, and its five screens are worth walking through before you start so you have everything ready.",
          "The page's own application guide is strict about the uploaded form: it must show the required information, your signature, your employer's signature if you are employed, and two witnesses. That last detail is easy to miss, and an unsigned or unwitnessed upload is the online equivalent of an incomplete file at the counter.",
          "After you submit, the page issues a reference number. Keep it: it is how you check the application status. Pag-IBIG sends an SMS update once the loan is approved and the proceeds have been credited to your card.",
          "There is a third route for employees whose employers are enrolled in Virtual Pag-IBIG for Employers: the application is completed and certified online, and the employer's certification replaces the paper chase. Pag-IBIG's FAQ page describes this channel for members holding the Loyalty Card Plus, and it is worth one question to HR before you print anything: if the company is enrolled, the whole application may stay digital."
        ],
        "bullets": null,
        "numbered": [
          "Identity verification: your Pag-IBIG MID number, last name, first name, middle name, name extension, and birthdate. The page validates the MID number against its records.",
          "Choose your loan: select Multi-Purpose Loan as the loan type, pick your loan term, and enter your Philippine mobile number and email address.",
          "One time PIN: enter the OTP sent to your registered mobile number.",
          "Card details: choose your card type, which today means a Pag-IBIG Loyalty Card Plus from Asia United Bank or UnionBank, or a LandBank cash card, and enter the card number. This is the account the proceeds will be credited to.",
          "Supporting documents: upload a photo or scan of the loan application form front side and reverse side, one valid ID with photo, and a selfie while showing the front of that valid ID. Files can be jpg, jpeg, png, bmp, or pdf, and each one has a 3 MB maximum."
        ],
        "subheadings": null
      },
      {
        "heading": "After submission: payments, penalties, default, and renewal",
        "paragraphs": [
          "The repayment rules live in the same guidelines block, and they are the terms you are agreeing to when you sign.",
          "Payments are equal monthly amounts that cover principal and interest over the term, made through salary deduction whenever feasible. Self-employed members, OFWs, and other individual payors pay over the counter or through other approved channels. Payments are due on or before the 15th of each month, starting on the third month from the disbursement voucher or check date, which is how the two month grace period shows up in practice. If the 15th falls on a non-working day, the payment moves to the first working day after it. You may pay the loan off in full before maturity, and any amount paid above the required amortization is applied to the succeeding amortizations rather than parked.",
          "The form even fixes the order of application when money is short: penalties first, then interest, then principal. If salary deduction becomes impossible, through suspension from work, a leave of absence without pay, or a take home pay that has fallen below the floor, you must pay the Fund directly.",
          "Penalties are cheap to describe and expensive to ignore: one twentieth of one percent of any unpaid amount, charged for every day of delay. On a 5,000 peso installment that is 2.50 pesos a day, 75 pesos for a month of lateness. There is a second penalty rate for employer non-remittance, one tenth of one percent per day, and the form says the borrower is charged that higher rate only when the delay was the employer's fault.",
          "Default is defined without the need for demand: willful misrepresentation in any loan document, failure to pay any three consecutive monthly amortizations, failure to pay any three consecutive monthly savings, or violation of Fund policies. The effect is that the whole outstanding balance becomes due and demandable, and Pag-IBIG can offset it against your TAV without asking.",
          "Renewal has its own clock: you may renew the MPL after paying the equivalent of four monthly amortizations, and never earlier than the sixth month after the disbursement date of the current loan, provided you still meet the eligibility gates. If you fully pay early, you can apply for a new loan anytime. Members with more than one employer get exactly one outstanding MPL and must choose which employer deducts it."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Old form advice versus the current form",
        "paragraphs": [
          "A large share of the pages still ranking for this form describe a different document. The differences are not cosmetic; they change who qualifies and how much they can borrow.",
          "The fix is mechanical. Download the form fresh from the Pag-IBIG website rather than reusing a saved PDF, look at the version line in the corner, and read the guidelines block on the back before you fill in the term and amount boxes. If the paper in your hands does not say twelve monthly savings and ninety percent of TAV, it is the wrong paper, and a branch can decline it for being outdated."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "What the form says",
            "Current form, V11 (10/2026)",
            "What stale guides still quote"
          ],
          "rows": [
            [
              "Monthly savings to qualify",
              "12 monthly savings, or total savings equal to 12 months at your rate",
              "24 monthly contributions"
            ],
            [
              "Loan entitlement",
              "90 percent of TAV, less outstanding short-term loans",
              "80 percent of TAV"
            ],
            [
              "Term options",
              "1, 2, or 3 years",
              "2 or 3 years only"
            ],
            [
              "Default term if unchecked",
              "2 years",
              "3 years"
            ],
            [
              "Interest as printed",
              "1.4583 percent a month, diminishing balance",
              "10.5 percent a year, 17.5 percent framing"
            ],
            [
              "Version line to check",
              "HQP-SLF-065 (V11, 10/2026)",
              "V06 or V08 printouts"
            ]
          ]
        }
      }
    ],
    "faq": [
      {
        "q": "Is the Pag-IBIG salary loan still available?",
        "a": "Not under that name. The product employed members used to call the salary loan is the Multi-Purpose Loan, filed on form HQP-SLF-065. The search results that say salary loan are describing this same loan: it is short-term, uncollateralized, and for salaried members it is collected through salary deduction. File the MPL and you have filed the salary loan."
      },
      {
        "q": "Can I apply for a Pag-IBIG MPL fully online?",
        "a": "Yes, through the Virtual Pag-IBIG short-term loan application, as long as you hold a Pag-IBIG Loyalty Card Plus or a partner cash card for the proceeds, and you can produce the accomplished form, one valid ID, and a selfie with that ID in digital form. If your employer is enrolled in Virtual Pag-IBIG for Employers, the application and the employer certification both happen online without printed papers."
      },
      {
        "q": "What interest rate does the Pag-IBIG MPL really charge?",
        "a": "The current form states 1.4583 percent per month on a diminishing balance, with interest during the grace period. That monthly rate sums to about 17.5 percent a year nominally, and compounds to about 19 percent effective. The older published framing of 10.5 percent a year belonged to previous form versions, and pages that still quote it are describing an outdated document."
      },
      {
        "q": "How much can I borrow if my TAV is 50,000 pesos?",
        "a": "The entitlement is ninety percent of TAV, so 45,000 pesos before deductions, reduced by any outstanding MPL, Calamity Loan, or HELPs balances, and then limited again by your capacity to pay. Borrowing the full 45,000 over two years costs 2,235.72 pesos a month and 8,657.27 pesos in total interest, over three years 1,615.58 a month and 13,161.02 in interest."
      },
      {
        "q": "What happens if I miss a Pag-IBIG MPL payment?",
        "a": "A penalty of one twentieth of one percent of the unpaid amount accrues per day of delay, about 2.50 pesos a day on a 5,000 peso installment. Three consecutive missed amortizations, or three consecutive missed monthly savings, put the loan in default without demand, and the full balance becomes due and demandable, with Pag-IBIG able to offset it against your TAV. If a month goes wrong, pay before the third miss and call the Fund about the arrears."
      }
    ],
    "ctaLead": "See what this amortization does to your payoff plan",
    "ctaSub": "A Pag-IBIG MPL installment joins your card, loan app, and BNPL payments. Line every debt up in one plan, see which to attack first and the exact date each one dies. Free on up to two debts, no bank linking, nothing to pay before you see the plan."
  },
  {
    "slug": "sss-salary-loan-application",
    "title": "SSS Salary Loan Requirements and How to Apply in 2026",
    "description": "The current SSS salary loan requirements under Circular 2025-004: 36 or 72 posted contributions, the DAEM disbursement account, online only filing in My.SSS, and the real cost at 8 and 10 percent worked out.",
    "kicker": "Requirements, the DAEM account, and the online application",
    "tldr": "An SSS salary loan requires 36 posted monthly contributions with 6 inside the last 12 months for a one-month loan, 72 for two months, plus age under 65, no past due loans, and an active My.SSS disbursement account. Filing is online only through My.SSS or the MySSS app, and an initial loan costs 8 percent a year on the diminishing balance.",
    "sections": [
      {
        "heading": "What the current rules are and where they live",
        "paragraphs": [
          "The Guidelines of the SSS Salary Loan Program were issued as Circular No. 2025-004 under Social Security Commission Resolution No. 179-s.2025 (3 April 2025) and Resolution No. 301-s.2025 (4 June 2025). The circular took effect on 16 June 2025. The full text sits on the official Salary Loan page of the SSS website, and the circular PDF itself is downloadable from the same domain.",
          "The repealing clause matters for anyone holding an old guide: Circular 2022-015 (the addendum on short term member loans), Circular 2019-014 (real time loan processing), and every salary loan circular back to 1998, including the old 6 to 8 percent tiered rates and the co-maker rule, are all repealed. If a requirements page cites Circular 2022-015 or quotes one interest rate for every borrower, it predates the current program."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The contribution requirement: 36 or 72, with 6 inside the last year",
        "paragraphs": [
          "The heart of the SSS loan eligibility checklist is the contribution count, and it doubled at both levels under the new circular:",
          "Both counts are counted for employed members, kasambahay or household employees, self-employed members, voluntary members including the non-working spouse, and land-based OFWs. Self-employed, voluntary, non-working spouse and land-based OFW members carry one extra gate: at least 6 posted monthly contributions under their current coverage or membership type before the month of application.",
          "For employed members there is a requirement nobody checks until it fails: the employer must be updated in the payment of contributions and loan remittances. The circular defines updated as all required monthly reports of contributions and loan amortizations for the last two months before the filing month submitted and paid. A behind employer can freeze an otherwise perfect application, which is why the first move before applying is confirming your posted contributions inside My.SSS, not counting years in your head."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Loan size",
            "Posted contributions needed",
            "Recent activity gate"
          ],
          "rows": [
            [
              "One-month loan",
              "36 posted monthly contributions",
              "6 of them within the last 12 months before the filing month"
            ],
            [
              "Two-month loan",
              "72 posted monthly contributions",
              "6 of them within the last 12 months before the filing month"
            ]
          ]
        }
      },
      {
        "heading": "The rest of the eligibility checklist",
        "paragraphs": [
          "Beyond contributions, a member-borrower must clear six conditions at the moment of application:",
          "One condition worth internalizing before you apply: cancellation of the salary loan is not allowed. Once granted, your exit is paying the outstanding balance, penalty and interest, in full. There is no return window, so apply for an amount your payroll can carry."
        ],
        "bullets": null,
        "numbered": [
          "Legal age and under 65 years old.",
          "No final benefit granted, such as permanent total disability or retirement, unless it was already cancelled before applying through re-employment, resumption of self-employment, or recovery from total disability.",
          "No past due Salary Loan, Salary Loan Early Renewal Program (SLERP), Educational Assistance Loan Program (EALP), or other short term or long term member loans as the SSS determines. A past due salary loan blocks everything until it is settled, restructured, or condoned.",
          "No disqualification due to fraud committed against the SSS.",
          "Updated contact information in the SSS database, changeable inside My.SSS or through a Member Data Change Request Form (SS Form E-4) at a branch.",
          "An active disbursement account enrolled through the Disbursement Account Enrollment Module (DAEM) in the My.SSS portal."
        ],
        "subheadings": null
      },
      {
        "heading": "The DAEM account: the real document requirement",
        "paragraphs": [
          "Under the current rules the loan proceeds are released through exactly two channels: an active UMID ATM card, or an active single account in a PESONet participating bank enrolled through DAEM. That enrollment is the closest thing the modern process has to a document requirement, and the 2026 SSS Citizens Charter spells out what it takes:",
          "There is no fee for enrollment, and the servicing branch evaluates the submission before the account goes active. The charter prices each portal step at one to two minutes, but branch evaluation of the account itself is a wait you cannot shortcut, so enroll the disbursement account days before you plan to file the loan.",
          "One snag is documented in Circular 2022-019: if the portal responds to your loan or claim submission with an on screen message directing you to a branch for proof of account verification, online filing stays blocked until you show up with your SS or UMID card or PhilID, or any two valid IDs, the original proof of account, and a screenshot of that message. The branch verifies the account and the submission path reopens."
        ],
        "bullets": null,
        "numbered": [
          "A proof of account as an electronic copy: passbook, ATM card, validated deposit slip, bank certificate or statement issued within the current year, transaction receipt, or a screenshot of your online or mobile banking account. The mobile app variant of the same checklist adds a foreign remittance receipt.",
          "One government issued identification card or document uploaded alongside it, from a long official list that includes the SS ID, UMID card, PhilID, passport, driver's license, postal ID, PRC professional ID, NBI clearance, voter's ID, and others.",
          "A chest level selfie of you holding the identification card and the uploaded proof of account."
        ],
        "subheadings": null
      },
      {
        "heading": "What you no longer need",
        "paragraphs": [
          "Here is the part almost every older guide gets wrong. Under the retired branch filing process, an applicant prepared the Member Loan Application Form, an SSS digitized ID or E-6 acknowledgment stub with two valid IDs, and letters of authority for representatives. That document list does not appear anywhere in the current published rules, because the published filing path is online only: the SSS Salary Loan page states that a member files through a My.SSS account on the SSS website or through the MySSS mobile application, with no branch alternative named.",
          "The paper form still exists: the downloadable Member Loan Application (edition 12-2016) sits in the SSS website's upload archive, and its own instructions already carry the current 36 contribution text. But the published path is the portal, and whether a branch would still accept a paper filing for any specific case is the branch's call, not the guide's promise. Treat the form as a worksheet for your details at most."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "What stale guides still quote",
            "What Circular 2025-004 actually says"
          ],
          "rows": [
            [
              "One interest rate: 10 percent a year",
              "8 percent a year for an initial loan and for a clean renewal; 10 percent only for a renewal after a penalty condonation within the past five years"
            ],
            [
              "Requirements: Member Loan Application Form, SS digitized ID or E-6, two valid IDs, letters of authority",
              "No document list for filing; the DAEM enrollment needs a proof of account, one government ID, and a chest level selfie"
            ],
            [
              "Filing at an SSS branch, or online if registered",
              "Online only through My.SSS or the MySSS mobile app; the published page names no branch path"
            ],
            [
              "Payment deadlines set by the last digit of your SS or employer number",
              "On or before the last day of the month following the applicable month"
            ],
            [
              "Authority: Circular 2022-015",
              "Circular 2022-015 is repealed, along with every salary loan circular back to 1998"
            ]
          ]
        }
      },
      {
        "heading": "How much you can borrow and what reaches your account",
        "paragraphs": [
          "The entitlement formula did not change: a one-month loan equals the average of your 12 latest posted Monthly Salary Credits under the Regular SS Program, rounded to the next higher MSC, or the amount you applied for, whichever is lower. A two-month loan is twice that average. Because the Regular SS MSC tops out at 20,000, the practical ceiling is 20,000 for a one-month loan and 40,000 for two months, no matter how high your salary climbs.",
          "Three deductions come off before disbursement:",
          "On the circular's own sample, a 20,000 loan at the 8 percent rate nets 19,598.36: the 200 service fee and 201.64 of advance interest never reach your account. Budget against the net figure, not the approved one."
        ],
        "bullets": null,
        "numbered": [
          "A service fee of 1 percent of the loan amount.",
          "Pro-rated interest from the date of granting up to the end of the month before the first amortization month. The circular's own sample computes 46 days on a 20,000 loan as 201.64 at 8 percent, or 252.05 at 10 percent.",
          "The outstanding balance of any previous short term member loans."
        ],
        "subheadings": null
      },
      {
        "heading": "What it costs",
        "paragraphs": [
          "The rate now depends on your renewal history:",
          "The 8 percent applies to an initial loan and to any renewal where you have not availed of a penalty condonation in the past five years. The 10 percent applies to a renewal following a condonation inside that window. Both are computed on the diminishing principal balance over 24 equal monthly amortizations, and the rate is subject to adjustment with notice, so the exact annual effective interest rate for your loan appears in the Disclosure Statement displayed during the application.",
          "Computed from the 20,000 sample: the first month's 904.55 payment splits into 133.33 interest and 771.21 principal, and the interest share falls every month after. The condonation priced into a renewal costs about 440 more in total interest on a 20,000 loan than the clean 8 percent schedule, a permanent surcharge on your record for five years, which is one more reason the condonation program in our separate guide deserves a careful read before you avail of it.",
          "Late amortizations bear a penalty of 1 percent per month, computed and charged for every day of delay. If the loan remains unpaid after its term, a 10 percent annual interest and a 1 percent monthly penalty apply until fully paid, and the SSS can deduct the outstanding balance, interest and penalties included, from any benefit due to you or your beneficiaries, including final claims."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Borrowed amount",
            "At 8 percent, monthly payment",
            "Total interest",
            "At 10 percent, monthly payment",
            "Total interest"
          ],
          "rows": [
            [
              "20,000",
              "904.55",
              "1,709.10",
              "922.90",
              "2,149.56"
            ],
            [
              "40,000",
              "1,809.09",
              "3,418.20",
              "1,845.80",
              "4,299.13"
            ]
          ]
        }
      },
      {
        "heading": "How to apply for an SSS salary loan online",
        "paragraphs": [
          "The official instruction is one sentence: file the application online through the SSS website by accessing your My.SSS account, or through the MySSS mobile application. Working backward from the published rules and the enrollment mechanics, the preparation sequence is:",
          "For employed members the application is not finished when you submit: your employer must log in to their own My.SSS account and electronically certify that you are presently employed, that your net take home pay is sufficient to cover the monthly amortization, and that they will collect through payroll deduction and remit to the SSS. The employer also undertakes to deduct the full loan balance from your final compensation if you separate. An employer without a working My.SSS account stalls the application at the certification step, so raise the loan before you file, not after.",
          "Self-employed, voluntary, non-working spouse and land-based OFW members file the same way and then pay their amortizations themselves using a Payment Reference Number at any SSS branch with tellering or any SSS accredited collecting agent. There is no published release timeline for the proceeds; what is published is the two channel disbursement rule, so the DAEM account status is the honest bottleneck to watch."
        ],
        "bullets": null,
        "numbered": [
          "Confirm your posted contributions inside My.SSS and your loan eligibility against the 36 or 72 counts above.",
          "Update your contact information if it has moved, inside My.SSS or with the E-4 form.",
          "Enroll or confirm your disbursement account in DAEM: proof of account, one government ID, the chest level selfie, then wait out the branch evaluation.",
          "Open the salary loan application service in the portal or the app, review the loanable amount displayed and your enrolled disbursement account, and submit.",
          "Review the Loan Disclosure Statement, which carries your exact effective interest rate, amortization schedule and charges, before finalizing.",
          "Keep the transaction number from the confirmation screen and the notification sent to your registered email."
        ],
        "subheadings": null
      },
      {
        "heading": "Paying it back and renewing",
        "paragraphs": [
          "The repayment mechanics are unchanged by the circular but worth stating plainly. The loan is payable in 24 equal monthly amortizations, and the first amortization falls on the second month following the month of approval. Each month's payment is due on or before the last day of the following month: an applicable month of March is due by 30 April, April by 31 May, May by 30 June. If that deadline lands on a weekend or holiday, payment moves to the next working day.",
          "Payments made through any channel are applied in a fixed order: penalty first, then interest, then principal. Overpayments are validated and either applied to the active loan in that order or refunded on request.",
          "Renewal is allowed after six months from the date of loan approval, provided the existing loan is not past due and the last three monthly amortizations were paid within their due dates before the month of renewal. A fully paid loan can be renewed immediately on the same clean payment condition; if any of the last three amortizations was late, renewal waits three months from the date of full payment. The new loan's net proceeds must come to at least 2,000 pesos, or 100 pesos for kasambahay, after the charges and the old balance are deducted. The same renewal rules apply to loans granted before the circular took effect.",
          "Default has a hard trigger: the loan is in default when total unpaid principal, interest and penalties exceed six monthly amortizations, or when a balance remains after the loan term. The full balance then becomes due and demandable without demand or notice, and the SSS deducts it from benefits. That is the structural reason a salary loan should never sit in your head as flexible debt."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Where the salary loan sits in your payoff plan",
        "paragraphs": [
          "Priced at 8 percent a year on a diminishing balance, the salary loan costs an effective 8.30 percent a year once monthly compounding is counted. A Philippine credit card at the 3 percent monthly ceiling costs an effective 42.58 percent. On borrowed money alone, the card is about 5.1 times as expensive. The gap is starker in month one on a 20,000 balance: 600 of card interest against the salary loan's 133.33.",
          "So the payoff order is not close. Every spare peso belongs on the credit card or any loan app balance first, while the salary loan runs on its fixed payroll deduction and costs almost nothing by comparison. Our guide on owing the SSS, a credit card, and relatives at the same time works the full ordering, and our salary loan cost calculator turns the 8 and 10 percent schedules into exact figures for your own amount.",
          "Two situations flip the script. If the salary loan itself is already past due, it is the blocking debt: nothing renews, and the condonation program or full settlement comes first. And if you are staring at a renewal decision, remember the condonation surcharge: a renewal priced at 10 percent is still cheaper than every loan app and most cards, but it is about 440 pesos more expensive on a 20,000 loan than a clean renewal, so protect the 8 percent rate by keeping the last three amortizations on time."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "How many contributions do I need for an SSS salary loan?",
        "a": "Thirty six posted monthly contributions for a one-month loan and seventy two for a two-month loan, with six of them inside the last twelve months before the month you file. Self-employed, voluntary, non-working spouse and land-based OFW members additionally need six posted contributions under their current membership type."
      },
      {
        "q": "Can I still file the paper SSS loan form at a branch?",
        "a": "The published filing path is online only, through My.SSS on the SSS website or the MySSS mobile app. The paper Member Loan Application still downloads from the SSS site and its instructions already carry the current contribution counts, but the branch document requirements older guides quote are not part of the published rules, and accepting a paper filing for a specific case is the branch's decision."
      },
      {
        "q": "Why is my SSS salary loan amount lower than expected?",
        "a": "Three deductions come off before disbursement: the 1 percent service fee, pro-rated interest from the release date to the end of the month before your first amortization, and the outstanding balance of any earlier short term member loans. The entitlement itself is also capped by the 20,000 Monthly Salary Credit under the Regular SS Program."
      },
      {
        "q": "What happens if I pay my SSS salary loan late?",
        "a": "A late amortization bears a penalty of 1 percent per month, charged for every day of delay. After the loan term passes, 10 percent annual interest plus the 1 percent monthly penalty apply until fully paid, the balance can be deducted from your benefits, and a default of more than six unpaid monthly amortizations makes the full balance due immediately."
      },
      {
        "q": "How soon can I renew my SSS salary loan?",
        "a": "Six months after the loan approval date, provided the loan is not past due and your last three monthly amortizations were paid on time. A fully paid loan renews immediately if those last three payments were clean; if any was late, renewal opens three months after full payment."
      }
    ],
    "ctaLead": "See where this payment sits in your payoff plan",
    "ctaSub": "A salary loan amortization lands in your payroll every month, but your card and loan app balances still set the pace. Line every debt up in one plan, see which to attack first and the exact date each one dies. Free on up to two debts, no bank linking, nothing to pay before you see the plan."
  },
  {
    "slug": "pagibig-calamity-loan-application",
    "title": "Pag-IBIG Calamity Loan Application: Form, Requirements, 90-Day Window",
    "description": "The Pag-IBIG calamity loan under Circular 470: 90 percent of savings at 5.95 percent, 12 monthly savings, the HQP-SLF-066 form field by field, both filing routes, and the live windows with their 90 day deadlines.",
    "kicker": "The current rules, the form, and the 90 day window",
    "tldr": "The Pag-IBIG Calamity Loan lends up to 90 percent of your Regular Savings at 5.95 percent a year, but it opens only after your area is declared under a state of calamity, and only for 90 days from that declaration. As of December 16, 2026, Isabela members outside Santiago City can file until February 10, 2027.",
    "sections": [
      {
        "heading": "What the calamity loan is and what opens it",
        "paragraphs": [
          "The Pag-IBIG Calamity Loan is a short term loan against your own Regular Savings, the pot built from your monthly membership savings, your employer counterpart, and the dividends credited on both. The Fund calls that pot the Total Accumulated Value, or TAV. It is not free relief money and it is not an advance on your contributions; it is a loan you repay with interest, priced like an emergency instrument precisely because it is meant to follow a disaster.",
          "Two things make it different from every other loan on this site. First, it only exists inside a window. The program is permanent, but the window is local and temporary: Circular 470, the Enhanced Guidelines on the Pag-IBIG Fund Calamity Loan Program, limits the program to member victims in areas declared under a state of calamity, and it gives you 90 days from the declaration to file. Second, the price is half of anything similar. The circular sets the rate at 5.95 percent a year, with interest during the grace period, amortized over the term you choose.",
          "The circular itself is the document that matters. The Pag-IBIG Board of Trustees approved the guidelines on March 12, 2025, the Chief Executive Officer signed the circular on April 30, 2025, and it has been in force since mid May 2025. Its repealing clause kills Circular No. 449, the older calamity guidelines that set an 80 percent ceiling and a 24 monthly savings gate. Every page that still quotes those two numbers is describing a dead rule, and there are still a lot of those pages, including some with 2026 dates on them.",
          "The declaration that opens a window comes from one of two places, in the circular's own words: the Office of the President or the Sangguniang Bayan. In practice that means a national proclamation or a provincial, city, or municipal declaration under the disaster law. The covered causes are enumerated in the circular: typhoon, storm surge, tornado, landslide, earthquake, tsunami, volcanic eruption, and the El Nino and La Nina phenomena, plus man made hazards. Anything else, say a fire or a crop infestation, opens only if the Fund runs its own assessment and the Board approves covering it. El Nino matters here: the live window in December 2026 exists because of a drought declaration, not a typhoon."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Is it still available in December 2026",
        "paragraphs": [
          "As of December 16, 2026, there is exactly one live, named window, and it covers one province. Isabela was placed under a state of calamity after El Nino driven drought damaged about P2.88 billion in crops across roughly 125,000 hectares of farmland. The provincial board approved the declaration unanimously on November 12, 2026, and set it to run for one year. Pag-IBIG's Cauayan branch opened calamity loan applications for qualified members across the whole province except Santiago City, with a filing deadline of February 10, 2027, which is the 90th day after the November 12 declaration.",
          "The branch officials who announced the opening put the current terms on the record: up to 90 percent of total accumulated savings at 5.95 percent a year, an active membership with at least a year of contributions, and a reactivation path for members whose savings stopped, who can requalify by resuming payments. The proceeds land in a Pag-IBIG Loyalty Card Plus.",
          "Everywhere else, the honest answer is that the loan is closed until your own area is declared. Pangasinan shows how these windows lapse: a province wide declaration on August 31, 2026 opened a new 90 day filing period that ran to the end of November, and it is gone now. The Mindanao earthquake window announced in June 2026 is likewise past its period.",
          "Because Pag-IBIG does not publish a single master list of open areas, checking four places is the whole skill:",
          "If nothing is open where you live, the Multi-Purpose Loan is the always-open sibling, and the difference between them is bigger than most people expect. That comparison sits near the end of this guide."
        ],
        "bullets": null,
        "numbered": [
          "Your provincial, city, or municipal hall, whose sanggunian passes the declaration and publishes the resolution with its date.",
          "Pag-IBIG's own announcements, which name the event and the areas when a window opens.",
          "The Philippine Information Agency's regional offices, which carry the branch level notices.",
          "The Virtual Pag-IBIG application itself, whose calamity loan path asks you to pick from the loan schemes that are open. If your area is not on the list, your window is not open, and the hotline at (02) 8724-4244 can confirm it."
        ],
        "subheadings": null
      },
      {
        "heading": "Who qualifies under Circular 470",
        "paragraphs": [
          "The circular states six conditions, and the 2025 rewrite changed the two that trip people most:",
          "One reading note that the fine print resolves: Virtual Pag-IBIG describes the calamity loan as available to members whose area of residence is declared, while the circular also carries the workplace condition. The circular is the governing document, and it is why the workplace variant exists even though the online service page only names residence."
        ],
        "bullets": null,
        "numbered": [
          "At least 12 monthly membership savings. This is the headline change from the repealed rules, which required 24. The circular adds two riders that keep edge cases inside the program. If you withdrew your savings at membership maturity or through optional withdrawal, you can still apply after re-accumulating 12 monthly savings from the cutoff. And if you have not reached 12 months of savings, you can still qualify when your total accumulated savings are worth at least 12 monthly savings at your rate.",
          "Active membership at the time of application. For members in the Philippines that means at least one monthly saving inside the last 6 months. For OFW members the recency window is 12 months.",
          "No default on existing short term loans. If you carry an MPL, a Calamity Loan, or a HELPs balance, none of those accounts may be in default as of the application date. Current balances are fine; defaulted ones block the new application.",
          "Residence in the declared area. The circular's first location condition is membership residence in the calamity stricken area.",
          "Or a workplace in the declared area. The circular separately allows members whose place of work is declared under a state of calamity, subject to the approval of the Management. The workplace route is discretionary in a way the residence route is not, so treat it as possible rather than promised.",
          "Sufficient proof of income. The certificate of net pay printed on the back of the application form, filled out by an employer, is the standard proof for employed members; the self employed use tax and business documents, and OFWs use contracts or certificates from the past 12 months."
        ],
        "subheadings": null
      },
      {
        "heading": "How much you can borrow",
        "paragraphs": [
          "The loanable amount is the lowest of three numbers:",
          "Worked example, with no existing balances: 100,000 pesos of savings supports a 90,000 peso entitlement. A member with the same savings and a 30,000 peso MPL outstanding can borrow 60,000. And the ceiling is shared: in no case can the aggregate of your MPL, HELPs, and Calamity Loan balances exceed 90 percent of your TAV, so a member fully drawn on the MPL side has no calamity room at all until balances come down."
        ],
        "bullets": [
          "Your desired loan amount, the figure you write on the form. The form has a Maximum Loan Amount checkbox that tells Pag-IBIG to compute the largest figure your profile supports.",
          "Your entitlement: 90 percent of your TAV, minus the outstanding balance of any MPL, Calamity Loan, or HELPs you still owe.",
          "Your capacity to pay: the amount that keeps your net take home pay above the floor set by the General Appropriations Act or your employer's policy, whichever applies. The application agreement on the form itself authorizes Pag-IBIG to compute a lower loanable amount when the amortization would breach that floor."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "What it costs: the rate, the terms, the grace period",
        "paragraphs": [
          "The circular prices the loan at 5.95 percent a year with interest during the grace period, amortized in equal monthly payments over the term. On a diminishing balance that nominal rate works out to about 6.11 percent effective per year, which is why this loan undercuts everything else in the market: the SSS salary loan charges 8 percent, the MPL's published equivalence is 10.5 percent a year, and credit cards are capped at 36 percent.",
          "The term options are one, two, or three years, with a three month grace period before the first payment. Two details inside that rule are worth flagging. If you leave the loan term blank on the form, the default is two years under the current form revision; the older form revision defaulted to three years, and some guides still describe that behavior. And the circular words the first payment as commencing on the fourth month from the date on the disbursement voucher or check, due on or before the 15th of each month, rolling to the next working day when the 15th lands on a non working day. Some Pag-IBIG pages describe the same mechanic as an initial payment due on the third month after release. The circular's wording governs, and your approved schedule prints the actual first due date, so read that line on your documents rather than counting months in your head.",
          "Here is the plain annuity math at 5.95 percent a year, which is the floor of what the loan can cost:",
          "Because the circular charges interest during the three month grace period but does not publish how that accrual is folded into the schedule, treat these figures as the no-grace-interest baseline and expect your approved amortization to come out slightly higher. The total interest over the term at this baseline runs 2,926.93 pesos on a 90,000 peso loan over 12 months, 5,683.86 over 24, and 8,493.69 over 36. The payment mechanics sit in the promissory note you sign: payments apply first to penalties, then interest, then principal, overpayments advance to succeeding amortizations, early full payment is allowed, and the penalty for late payment is 1/20 of 1 percent of any unpaid amount per day of delay. Employers who deduct but fail to remit carry their own 1/10 of 1 percent per day penalty, and salary deduction penalties reverse to the employer when the employer's fault caused the lapse."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Loan amount",
            "12 months",
            "24 months",
            "36 months"
          ],
          "rows": [
            [
              "90,000",
              "7,743.91",
              "3,986.83",
              "2,735.94"
            ],
            [
              "60,000",
              "5,162.61",
              "2,657.89",
              "1,823.96"
            ],
            [
              "45,000",
              "3,871.96",
              "1,993.41",
              "1,367.97"
            ]
          ]
        }
      },
      {
        "heading": "The application form, field by field",
        "paragraphs": [
          "The operative form is the Calamity Loan Application Form, coded HQP-SLF-066, revision V11 dated 05/2025, downloadable from the Pag-IBIG website. The instructions on its face are strict and they are the most common avoidable rejection: accomplish one copy only, print it back to back on a single sheet, use block or capital letters throughout, and fill every field or write N/A where a field genuinely does not apply.",
          "The fields that decide your application:",
          "The back of the form carries the parts people skip and regret. The employer's section is a remittance agreement: your employer agrees to deduct the amortization and your membership savings and remit both by the 15th of each month, and signs off under penalty terms if it fails. The Certificate of Net Pay sits there too, the proof of income document your employer certifies. The promissory note requires your signature over your printed name and the signatures of two witnesses, under a certification made under pain of perjury. There is also a payroll account and disbursement card block for the account that receives the proceeds, an optional authority letting your employer deduct any outstanding balance from future separation or retirement benefits, and a short survey asking how you learned about the program.",
          "One quietly useful rule from the guidelines: if only your address or contact details need updating, the application form itself serves as the update record, and you do not need to file a separate Member's Change of Information Form. Anything beyond address and contact changes still needs that separate form."
        ],
        "bullets": [
          "Name of typhoon or calamity. The form asks you to write the event that declared your area. This field ties your file to a specific declaration, which is why applying outside a window is impossible: there is no event name to write.",
          "Loan term checkboxes: one, two, or three years. Leave it blank and the two year default applies.",
          "Desired loan amount: the Maximum Loan Amount checkbox, or a specific figure.",
          "Loan purpose checkboxes, in two groups. Non housing related: home enhancement, tuition or educational expense, health and wellness, livelihood. Housing related: house repair, minor home improvement, or others.",
          "Employment block: employer or business name and address, employee ID, date of employment, plus previous employment details on an extra sheet when needed."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Applying online through Virtual Pag-IBIG",
        "paragraphs": [
          "Virtual Pag-IBIG's short term loan application runs through five screens: identity verification with your Pag-IBIG MID number, name, and birthdate; the loan application details; a one time PIN sent to your registered mobile number; your disbursement card details; and the supporting document uploads.",
          "The published preparation list for that flow has four items:",
          "Two published constraints shape who can actually file online. Pag-IBIG's Citizen's Charter entry for the online calamity loan describes it as available to formally employed members with a Virtual Pag-IBIG account and an issued Loyalty Card Plus, with a seven working day processing standard. Members outside that profile, the self employed, voluntary members, and OFWs, file at a branch, which is the route the form's own instructions describe. And the calamity loan path inside the application asks you to choose from the loan schemes currently open; that dropdown is the closest thing Pag-IBIG has to a live window list, and an empty result for your province means the window is not open for you yet."
        ],
        "bullets": null,
        "numbered": [
          "Photos of the loan application form, front and back, with your signature, your employer's signature if you are employed, and two witnesses. The upload of an application form applies only to Multi-Purpose Loan and Calamity Loan applications; the SAFE loan is the one product that does not need it.",
          "Your cash card: a Pag-IBIG Loyalty Card Plus issued through AUB or UnionBank, or a LandBank cash card. This is the account the proceeds credit to, and the Cauayan branch announcement for the live Isabela window names the Loyalty Card Plus as the proceeds channel.",
          "One valid ID, submitted as a clear photocopy or scan.",
          "A selfie of you holding that valid ID."
        ],
        "subheadings": null
      },
      {
        "heading": "Applying at a branch or through your employer",
        "paragraphs": [
          "The form's filing instructions are three steps: secure the form from any branch or download it, accomplish one copy, and submit it with the required documents to any Pag-IBIG branch. Processing starts only when the documents are complete, which is the whole reason this section exists: a missing certificate of net pay signature or an unsigned witness line parks your file at the back of the queue inside a window that is closing at 90 days regardless.",
          "Employed members can route the paperwork through their HR office, since the employer signs the remittance agreement and the certificate of net pay anyway. The branch interview for the current Isabela window put ordinary files at two to three working days once documents are complete, with the seven working day charter standard covering the online route. During disasters Pag-IBIG also deploys its Lingkod Pag-IBIG on Wheels mobile branches into affected communities, which matters when the nearest branch is itself flooded.",
          "Payment afterward runs on rails you already have: salary deduction for employees, over the counter or virtual channels for everyone else, and Virtual Pag-IBIG for advancing payments or settling early."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Calamity loan or MPL: the actual comparison",
        "paragraphs": [
          "Both loans borrow against the same savings base at 90 percent of TAV, both take 12 monthly savings with the same equivalence riders, and both run 12, 24, or 36 month terms with a two year default when the term is left blank. They are separate programs: the circular states you may hold a calamity loan alongside an MPL or a HELPs balance, subject to the aggregate 90 percent cap and the no-default rule. The differences are the price, the clock, and the renewal rule:",
          "The decision rule falls out of that table. If a window is open where you live and you clear the six conditions, the calamity loan is the cheaper money by roughly a third of the MPL's effective cost, and it exists precisely for the moment your budget is already wrecked. If no declaration covers your area, the MPL is the option that does not need a disaster, and there is no waiting for one that may not come. The field by field MPL walkthrough lives in the Pag-IBIG MPL application guide, the payment math for both sits in the Pag-IBIG calamity loan calculator guide, and the page that runs this comparison inside a full payoff plan is the MPL, BillEase, and bank loan guide."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Rule",
            "Calamity Loan (Circular 470)",
            "MPL (Circular 469)"
          ],
          "rows": [
            [
              "Interest as printed",
              "5.95 percent a year",
              "1.4583 percent a month, 10.5 percent a year framing"
            ],
            [
              "Effective cost on a diminishing balance",
              "About 6.11 percent a year",
              "About 18.97 percent a year"
            ],
            [
              "When you can file",
              "Only inside 90 days from a declaration covering your area",
              "Any time, year round"
            ],
            [
              "Renewal",
              "Any time another calamity hits the same area",
              "After 4 amortizations, not earlier than the 6th month"
            ],
            [
              "The gate",
              "An official declaration that names your area",
              "None beyond eligibility"
            ]
          ]
        }
      },
      {
        "heading": "The 80 percent pages you will still meet",
        "paragraphs": [
          "Search the topic today and the top results disagree about the two numbers that matter most. The disagreement has a clean explanation: the current rules date to May 2025, and the pages written before them were never updated. Here is the audit as of December 16, 2026:",
          "The cost of trusting the stale pages is not abstract. A member who reads 80 percent and 24 monthly savings stops reading at the qualification line, because 24 months of savings reads like a wall. Under the real rule the wall is half as high, the ceiling is a tenth higher, and the recency requirement is one payment in six months. Quoting the repealed numbers turns eligible people away from the cheapest formal credit in the country at the exact moment they need it. Moneymax's version also tells readers no payslip is needed for the application, which the current form contradicts: proof of income is an eligibility condition, and the certificate of net pay printed on the form is how employed members prove it."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Claim still circulating",
            "Where it still sits",
            "Circular 470 says"
          ],
          "rows": [
            [
              "Up to 80 percent of your savings",
              "Moneymax's calamity guide, Rappler's explainer, a municipal government checklist page",
              "90 percent of TAV"
            ],
            [
              "24 monthly savings to qualify",
              "The same three pages",
              "12 monthly savings, or the savings equivalent"
            ],
            [
              "5 savings in the last 6 months",
              "Moneymax and the municipal checklist",
              "1 monthly saving in the last 6 months, 12 for OFWs"
            ],
            [
              "Deadlines anchored to 2023 and 2024 storms",
              "Moneymax cites typhoons Egay and Falcon, Rappler works a Carina example from July 2024",
              "Each window runs 90 days from its own declaration, and every 2023 and 2024 window has lapsed; the live one in December 2026 is Isabela until February 10, 2027"
            ],
            [
              "The pre 2025 form revision",
              "Moneymax cites a 2023 form version",
              "The operative form is HQP-SLF-066 (V11, 05/2025)"
            ]
          ]
        }
      },
      {
        "heading": "Paying it back without digging the hole deeper",
        "paragraphs": [
          "A disaster loan solved one problem and created a monthly payment, and the months after a calamity are exactly when the rest of your debts are least forgiving. The 5.95 percent rate means this should be the last balance you attack, not the first: an avalanche order that puts a 24 percent credit card ahead of a 6.11 percent effective calamity loan saves real money, and a snowball order that clears small balances first buys the cash flow you need to keep the calamity loan current, because three missed amortizations put the whole balance due and let Pag-IBIG offset it against your savings.",
          "The free Goodbye Debt plan runs that ordering for you. Line the calamity loan amortization up with your card, loan app, and BNPL payments, see which debt to attack first and the exact date each one dies, and adjust the plan when a new window or a new balance lands. It is free on up to two debts, no bank linking, no card required."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "Is the Pag-IBIG calamity loan still available right now?",
        "a": "Only where a window is open. As of December 16, 2026, the live window covers Isabela province except Santiago City, open until February 10, 2027 under the El Nino declaration. The Pangasinan and Mindanao windows of 2026 have lapsed. Check your LGU's declaration, Pag-IBIG's announcements, the loan scheme list inside Virtual Pag-IBIG, or call (02) 8724-4244."
      },
      {
        "q": "Can I apply for a calamity loan if I already have an MPL?",
        "a": "Yes, if the MPL is not in default. The circular treats the Calamity Loan, MPL, and HELPs as separate programs you may hold at the same time. Your entitlement shrinks by the outstanding balances, and the combined short term loans can never exceed 90 percent of your TAV."
      },
      {
        "q": "How many monthly savings do I need for the calamity loan?",
        "a": "Twelve, not the 24 that older guides quote. Two riders widen the door: members who withdrew their savings requalify after 12 new monthly savings from the cutoff, and members short on months still qualify when their total savings equal 12 monthly savings at their rate. You also need at least one monthly saving in the last 6 months, or 12 months for OFWs."
      },
      {
        "q": "When does my first payment start?",
        "a": "The circular starts payments on the fourth month from the date on your disbursement voucher or check, due on or before the 15th of each month, after a three month grace period. Some Pag-IBIG pages describe the first payment as due in the third month after release. Your approved schedule prints the first due date, and that printed date is the one that governs."
      },
      {
        "q": "How long does processing take?",
        "a": "The Citizen's Charter's published standard for the online calamity loan route is seven working days, and branch staff put complete files at two to three working days. Processing starts only when your documents are complete, so a missing signature or certificate costs you days inside a window that expires on a fixed date."
      }
    ],
    "ctaLead": "See where this payment sits in your payoff plan",
    "ctaSub": "A calamity loan amortization lands in your payroll every month, but your card and loan app balances still set the pace. Line every debt up in one plan, see which to attack first and the exact date each one dies. Free on up to two debts, no bank linking, nothing to pay before you see the plan."
  },
  {
    "slug": "unionbank-personal-loan-interest-rate",
    "title": "UnionBank Personal Loan Interest Rate: Published ACR, Fees, and the Card Math",
    "description": "UnionBank publishes one cash loan product: the Personal Loan, average ACR 26.9 percent, sample EIR 31.98 percent including fees, a P1,750 disbursement fee, up to 2 million pesos. Every published number, the missing salary loan, and the math against a 3 percent monthly card.",
    "kicker": "The published ACR, and what the bank does not sell",
    "tldr": "UnionBank sells one cash loan product and publishes its numbers: an average Annual Contractual Rate of 26.9 percent, a sample effective rate of 31.98 percent, a 1,750 peso disbursement fee, up to 2 million pesos over 12 to 60 months. There is no UnionBank salary loan. Here is every published figure, and the math against a 3 percent monthly card.",
    "sections": [
      {
        "heading": "What UnionBank actually sells right now",
        "paragraphs": [
          "Strip away the third party guides and UnionBank's public cash lending page has three items on it as of December 19, 2026:",
          "The 2019 era articles that rank for \"UnionBank cash salary loan\" are product archaeology. One of the two most visible ones 404s outright when fetched; the other calls Quick Loans \"the salary loan offer of the UnionBank Philippines.\" Neither describes anything you can apply for on the bank's site today. The requirements, the rates, and the application steps people quote from those pages belong to a product line the bank has retired or renamed."
        ],
        "bullets": [
          "The Personal Loan. The bank's headline product: up to 2 million pesos, no collateral or guarantor, repayment terms up to 5 years, and the bank's own claim of cash in as fast as 5 minutes from approval. This is the product every UnionBank loan question resolves to.",
          "EasyCash. An installment facility for existing UnionBank credit cardholders: cash charged against the card and paid back in installments. Minimum 10,000 pesos, a 900 peso processing fee per approved transaction, plans up to 60 months, no documents required per the bank's page. This is a card feature, not a standalone loan.",
          "Nothing called a salary loan. The path unionbankph.com/salaryloans, which the bank's own site structure still references, serves a maintenance screen today: \"UnionBank website will be back soon! Our website is currently undergoing maintenance.\" A site search maps the phrase salary loan to the Personal Loan page. The beta host that old search results point to does not resolve at all."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The rate: 26.9 percent ACR average, and what that means",
        "paragraphs": [
          "The bank does not publish a monthly add on rate anywhere on the page, the portal, or the current terms and conditions. It publishes two other numbers, and the difference between them is the whole story of what the loan costs:",
          "Two details worth knowing before you compare quotes. First, the ACR basis counts every month as 30 days on a 360 day year, which is why the bank also charges a separate initial interest for the actual days between loan approval and your first statement date. Second, the bank's worked illustration for a March 24 availed loan carries an EIR of 31.22 percent, slightly below the 31.98 standard sample, because the day count of that specific example changes the initial interest. Both figures are the bank's own; the 31.98 sample is the one to quote.",
          "A stale number is still circulating in recent looking guides: a 1.29 percent monthly add on rate for the UnionBank Personal Loan, quoted by comparison pages as recently as December 5, 2026. The string add on appears nowhere in any current UnionBank Personal Loan source this guide verified. The 1.29 percent figure belongs to an older pricing structure, and to the Quick Loan product's third party descriptions, not to today's Personal Loan sheet."
        ],
        "bullets": [
          "Average Annual Contractual Rate (ACR) of 26.9 percent. The bank labels its entire installment table with this figure: \"These are estimated amortizations based on average Annual Contractual Rate (ACR) of 26.9%.\" The terms and conditions define ACR as interest computed on a 360 day year, monthly, with each month counted as 30 days. The application portal adds the range your actual rate can land in: \"UnionBank Personal Loan offers an annual loan rate of 25% to 36% for new to UnionBank customers, with repayment terms of up 1 to 5 years.\" The exact ACR arrives in your Disclosure Statement after approval.",
          "Effective Interest Rate (EIR) of 31.98 percent on the sample loan. The bank's own definition line: the EIR includes the monthly interest, the disbursement fee and the documentary stamp tax, and \"is computed at 31.98% using a sample loan amount of P200,000 at 36 months and 26.9% ACR.\" This is the number to compare across lenders, because it folds the fees into the cost of money. The gap between 26.9 and 31.98 is what the fees add."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The bank's own installment table, reproduced",
        "paragraphs": [
          "The page's calculator publishes estimated monthly installments at the 26.9 percent average ACR for ten loan sizes from 100,000 to 2,000,000 pesos. The 100,000 peso table, exactly as the bank prints it:",
          "Computed from the bank's own cells: the 12 month row costs 115,162.32 in total payments on a 100,000 peso loan, so 15,162.32 of interest; the 60 month row costs 182,853.60 in total, so 82,853.60 of interest. Same loan, same rate label, five times the interest cost, purely because of the term. The bank's 200,000 peso tab publishes the same cells doubled (60 months P6,095.12, 12 months P19,193.72), which is the doubling you would expect from a level amortization."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Loan term",
            "Monthly installment",
            "Interest rate (p.a)"
          ],
          "rows": [
            [
              "12 months",
              "P9,596.86",
              "ACR 26.9%"
            ],
            [
              "24 months",
              "P5,432.95",
              "ACR 26.9%"
            ],
            [
              "36 months",
              "P4,077.16",
              "ACR 26.9%"
            ],
            [
              "48 months",
              "P3,422.56",
              "ACR 26.9%"
            ],
            [
              "60 months",
              "P3,047.56",
              "ACR 26.9%"
            ]
          ]
        }
      },
      {
        "heading": "The fees, and the bank's own worked example",
        "paragraphs": [
          "The bank's fee table, exactly as published:",
          "The documentary stamp tax computes simply: at 1.50 pesos per 200 pesos of loan, a 200,000 peso loan carries 1,000 tax units, which is 1,500 pesos. The bank's own worked example agrees to the peso.",
          "That worked example is the most useful few sentences on the page, because it shows exactly how the first bill is built. Quoted from the bank: \"To illustrate, for a loan amount of P200,000 with an ACR of 26.9% with a corresponding EIR of 31.22% availed on March 24, with a statement cycle date of April 12, an initial interest will be charged with an amount of P2,839.44 plus fixed charges of P1,750 and documentary stamp tax of P1,500 (as necessary).\" Reproduced: 19 actual days pass between a March 24 approval and an April 12 first statement, and 200,000 pesos at the monthly ACR equivalent (26.9 divided by 12, or 2.2417 percent a month) times 19 over 30 lands on 2,839.44 exactly. So your first statement carries the 1,750 fee, the 1,500 tax, and 2,839.44 of initial interest before your first real installment even appears. On this loan structure, borrowing 200,000 costs about 4,089 pesos before the first monthly payment is due."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Fee",
            "Amount"
          ],
          "rows": [
            [
              "Disbursement Fee",
              "P1,750 for each disbursement"
            ],
            [
              "Documentary Stamp Tax",
              "P1.50 for every P200 of the amount"
            ],
            [
              "Closure Handling Fee",
              "4% of the unbilled principal you prepay"
            ],
            [
              "Monthly Late Charge",
              "P500 or 6% of the Overdue Amount, whichever is higher"
            ],
            [
              "Returned Check Fee",
              "P1,500 per returned or bounced check"
            ],
            [
              "Default interest",
              "Monthly revolving rate of 2.42% at 60 days past due, compounded monthly"
            ]
          ]
        }
      },
      {
        "heading": "Who qualifies, and what you must submit",
        "paragraphs": [
          "The eligibility list is short and one item does most of the filtering:",
          "The credit card requirement is the real gate, and it is the item most third party guides omit. You cannot walk in off the street with a payslip alone; the bank lends against an existing card relationship it can already price. The income floor of 250,000 gross annual (about 20,833 a month before tax) sits below many bank personal loan floors, but it exists on top of the card requirement, not instead of it.",
          "The document list, exactly as the bank publishes it:"
        ],
        "bullets": [
          "One valid government issued ID with photo and signature.",
          "For the employed: your latest complete 1 month payslip issued within the last 2 months (all of them, if you receive two or more payslips a month), or a Certificate of Employment with Salary issued within the last 2 months, or your latest ITR with BIR stamp.",
          "For self employed: the latest income tax return of your business (Form 1701, all pages) and the latest Audited Financial Statements with the independent auditor's report, balance sheets, and tax receipt with bank stamp, all pages.",
          "The duly accomplished application form, filled out online or downloaded.",
          "Foreign nationals: a valid passport or ACR, plus one of the listed proofs of local residency (immigrant certificate, ACR I Card with permanent or long validity visa, work permit with more than 1 year validity, or, for employees of top 2000 companies, an HR letter confirming name, position, and term)."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "How the application works, and the limits buried in the fine print",
        "paragraphs": [
          "The application runs online: you fill the form on the bank's site, upload the documents, and the bank calls you to arrange disbursement. The bank's headline claim is cash in as fast as 5 minutes from approval. Disbursement lands either as credit to a nominated bank account or as a manager's check delivered to your billing address, and repayment is set up as an auto debit arrangement against a UnionBank deposit account. The application portal itself opens with the gating question about being a principal cardholder before it quotes you anything.",
          "Two limits from the current terms and conditions (the September 2025 edition) matter if you plan to use this loan as a rolling facility: you may avail cash at installment terms of up to 96 percent of your credit limit, with a maximum of 4 outstanding loan availments at any time. So even a well qualified borrower cannot stack this product indefinitely; the fourth concurrent draw is the ceiling."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "UnionBank Personal Loan versus paying your card first",
        "paragraphs": [
          "Now the comparison this series exists for, argued from published numbers on both sides. The card side is regulated and stable: BSP rules cap credit card finance charges at 3 percent of the unpaid balance per month (36 percent a year), a ceiling kept at the October 2026 review, with card installment add on rates now capped at 1.5 percent monthly and cash advance fees at 300 pesos per transaction.",
          "Effective annual cost, computed: a card charging 3 percent a month compounds to about 42.58 percent a year on a revolving balance. The UnionBank Personal Loan's own sample EIR is 31.98 percent. On the bank's published installment cells, a 200,000 peso balance moved into a 36 month Personal Loan costs 8,154.32 a month (twice the bank's published 100,000 peso cell), totaling 293,555.52, or 93,555.52 of interest and fees baked into the amortization. The same 200,000 left on a 3 percent monthly card accrues 6,000 pesos of interest in the first month alone, 216,000 over that same 36 months if you only ever cover the interest, with the principal untouched. The loan's monthly payment is smaller than the card's monthly interest, and it ends. That is the entire argument, and it comes straight from the two lenders' published numbers.",
          "Three honest caveats before the verdict. First, this comparison only exists if you qualify: the principal cardholder requirement and the 250,000 income floor screen out exactly the borrowers the comparison would help most, and for them the app loan stack at 4 to 12 percent a month remains the more expensive reality. Second, 31.98 percent is cheaper than a card, not cheap; if you can clear the card in full this cycle, do that and skip the loan entirely. Third, the loan is a one time consolidation tool, not a buffer: the 4 percent closure fee on unbilled principal makes rapid prepayment partially self defeating, and the 96 percent credit limit and 4 availment caps cap how much you can move.",
          "The verdict, in order: if you carry a card balance you cannot clear soon and you qualify for this loan, moving the balance to the Personal Loan saves roughly a third of the effective annual rate and gives the debt an end date. If you do not qualify, the payment order still matters more than the product, and a free payoff plan that sequences your existing debts by rate will usually save more than any single refinance. And if the plan is to borrow fresh money at 26.9 to 31.98 percent effective for spending, no comparison rescues it; at that rate the loan is the most expensive thing in your budget and the first thing a payoff plan should target."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "",
            "UnionBank Personal Loan, 200,000 at 36 months",
            "Credit card balance, 200,000 at 3 percent a month"
          ],
          "rows": [
            [
              "Monthly outlay",
              "P8,154.32 (bank's published amortization)",
              "P6,000 interest alone, minimum drifts"
            ],
            [
              "Effective annual rate",
              "31.98% (bank's sample EIR)",
              "about 42.58% (computed from the 3% monthly cap)"
            ],
            [
              "End date",
              "Month 36, fixed",
              "None, unless you pay above minimum"
            ],
            [
              "Upfront cost",
              "P1,750 fee plus P1,500 DST",
              "None on an existing balance"
            ],
            [
              "Prepayment cost",
              "4% closure fee on unbilled principal",
              "None"
            ]
          ]
        }
      },
      {
        "heading": "Where the search results mislead, quickly",
        "paragraphs": [
          "Three traps in the current results, all verified this week:"
        ],
        "bullets": [
          "Wrong bank. Most \"UnionBank loan calculator\" results are calculators for Union Bank of India, Union Bank of Nigeria, or a US credit union, quoting 9 to 13 percent annual rates and rupee or dollar amounts. None of it is UnionBank of the Philippines, and none of those rates exist here.",
          "Stale rate. The 1.29 percent monthly add on figure, still quoted by a comparison page updated December 5, 2026, is a retired structure. The bank publishes ACR and EIR only.",
          "Invented minimum. A loan marketplace's partner page lists a 50,000 peso minimum loan. The bank's own calculator starts at 100,000 and its pages state no minimum amount. Quote the bank, not the marketplace."
        ],
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "Does UnionBank have a salary loan?",
        "a": "Not under that name as of December 19, 2026. The bank's salary loan path serves a maintenance page, its site search maps the phrase to the Personal Loan, and the 2019 guides describing a cash salary loan quote a retired product framing. The product behind every UnionBank salary loan question today is the Personal Loan, with the rates and fees in this guide."
      },
      {
        "q": "What do you need to qualify for a UnionBank Personal Loan?",
        "a": "Five things as published: age 21 to 65, Philippine residency (or local resident foreigner status with a Philippine billing address), a TIN, a credit card where you have been the principal cardholder for at least 3 months, and at least 250,000 pesos gross annual income. Documents: one valid government ID plus your latest payslips, certificate of employment, or ITR; self employed applicants add the 1701 and audited financial statements."
      },
      {
        "q": "What is the real interest rate on a UnionBank Personal Loan?",
        "a": "The bank publishes an average ACR of 26.9 percent, a range of 25 to 36 percent annually for new customers at the application portal, and a sample EIR of 31.98 percent including fees on a 200,000 peso loan at 36 months. Your exact ACR and EIR arrive in the Disclosure Statement after approval. There is no published monthly add on rate; figures quoting one are stale."
      },
      {
        "q": "How fast does a UnionBank Personal Loan get released?",
        "a": "The bank's own page claims cash in as fast as 5 minutes from approval, with disbursement by credit to your nominated bank account or a delivered manager's check. The practical bottleneck is the document check: incomplete payslips or an unsigned form are what slow applications down."
      },
      {
        "q": "Can you pay off a UnionBank Personal Loan early?",
        "a": "Yes, at a cost: a Closure Handling Fee of 4 percent of the unbilled principal you prepay. The terms also cap the facility at 96 percent of your credit limit and 4 outstanding availments. If early payoff is the goal, weigh the closure fee against the interest the prepayment kills; on a loan at this rate, prepaying late in the term usually costs more in fees than it saves."
      }
    ],
    "ctaLead": "See what your debt costs per month, free",
    "ctaSub": "A loan payment is fixed; a card minimum is a treadmill. Add your real balances and rates and see the payoff order, the interest each payment kills, and the exact month the last debt clears. Free on up to two debts, manual entry or a CSV, no bank linking, nothing to pay before you see the plan."
  },
  {
    "slug": "gcredit-limit-gscore",
    "title": "GCredit Limit and GScore: What GCash Publishes, and the Unlock Scores It Does Not",
    "description": "GCredit gives up to PHP 50,000 at 5 to 7 percent monthly, powered by CIMB, and GCash publishes no unlock GScore and no score to limit table. Every published number, the increase rules, the late ladder, and the math against carrying a balance.",
    "kicker": "The published limit, and the tables no official page wrote",
    "tldr": "GCredit is a CIMB powered credit line inside GCash: up to PHP 50,000, 5 to 7 percent a month by GCash's published band (CIMB's disclosure says 3 to 7 prorated), no fees, and a limit assigned per user. GCash publishes no unlock GScore, no score to limit table, and accepts no increase requests. Here is everything published, and the tables no official page wrote.",
    "sections": [
      {
        "heading": "What GCredit is, and who gets one",
        "paragraphs": [
          "GCredit is a credit line inside GCash that covers payments when your wallet balance runs out. The help center's own framing: \"With GCredit, you can get up to PHP 50,000 for payments and bills when your GCash balance is not enough. Interest changes and starts the day after your purchase.\" The same page lists what the product carries: no fees, no extra requirements unless CIMB asks, interest when you repay, and the power behind it: \"Powered by CIMB Bank.\" CIMB's Product Disclosure Sheet adds that no collateral or guarantor is needed, and GCash's own marketing page repeats the ceiling: a mobile credit line of up to PHP 50,000.",
          "Eligibility is published as a may, not a will. The application page lists the gates: \"You may be eligible if you: Are 21 to 64 years old / Are a Filipino citizen / Are a Fully Verified GCash user / Actively use GCash / Have a valid government ID / Have a verified GCash email.\" The qualification page is blunter about the rest: \"GCredit is offered only to selected users. Your eligibility is based on: Your overall GCash profile / Your GCash account activity / Your payment history for GLoan, GCredit, GGives, and Borrow Load / Other confidential criteria that we cannot share.\" The offer itself \"is reviewed regularly and is not guaranteed.\"",
          "One boundary discrepancy is worth footnoting because two official pages disagree: the GCash help center and the CIMB disclosure sheet publish the 21 to 64 age band, while CIMB's product page FAQ and one GCash revocation page write 65. If you are 64, the live product documents say you still qualify; the other pages say the account closes over 64. The stricter published pair (21 to 64) is the one that appears twice."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The GScore: what it is, and what it refuses to promise",
        "paragraphs": [
          "The GScore is GCash's activity score, and the help center defines it narrowly: \"GScore shows how active you are in using GCash. It is unique to your mobile number or SIM, and cannot be transferred.\" It is computed from wallet activity: keeping funds in the wallet, paying bills, and using GSave, GInvest, and GInsure. \"The system updates your GScore every week.\"",
          "What the GScore is not is a published number with published mechanics. The same help page refuses the two promises every search result makes: \"A high GScore DOES NOT guarantee eligibility or a higher credit limit as other factors affect eligibility,\" and, in its own bullet list, \"No score / number that assures you to unlock or be eligible for loan products.\" No official GCash or CIMB page states a numeric scale for the score, a floor, a ceiling, or a band. The only numeric GScore threshold ever printed on an official source this verification found is 525, and it comes from a CIMB interest rebate promo whose campaign period ran August 16 to October 31, 2021: \"(c) Must have a GScore of 525 and above.\" That is a promo eligibility line for a rebate, not the current unlock rule, and treating it as one is the oldest trap in this cluster.",
          "The six published levers for the score are modest and verifiable: verify your account, cash in regularly and keep a healthy balance, use GCash for payments and bills, invest or create a GSave account, buy insurance on GInsure, and pay GCredit, GGives, and GLoan dues on time while maximizing the credit line. The page prefaces all six with \"There's no sure way to increase your GScore.\""
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The limit: up to PHP 50,000, assigned per user",
        "paragraphs": [
          "Three official sources carry the same ceiling. The help center: \"up to PHP 50,000.\" GCash's marketing page: a credit line of up to PHP 50,000. CIMB's disclosure sheet: \"GCredit can give you up to PHP 50,000 Credit Line.\" The ceiling is real; what sits under it is individual.",
          "CIMB's terms are explicit about how the number under the ceiling is set. Clause 10: \"The credit limit to be assigned to the Applicant will depend on the Applicant's credit score and is subject to the Bank's credit underwriting policy.\" Clause 13 goes further: \"The Bank may at any time modify, change, increase or decrease Applicant's GCredit limit based on the Bank's further assessment of the Applicant's credit score.\" That is an individually underwritten line that can move in either direction, in writing, at any time.",
          "GCash's own help page closes the door most search results pretend is open. It states the limit is reviewed from time to time based on how you use GCash and pay your dues, that you will be notified if it changes, and: \"Even if you have a high GScore or have used GCash for a long time, a higher limit is not guaranteed. Your limit may go up or down after each review.\"",
          "The only official peso floor found anywhere is promo scoped: a GCash promotions page posted May 25, 2026 lists \"transactions ranging from PHP 1,000 up to PHP 50,000 (subject to the personal approved limit)\" for its partner merchant list. The 1,000 floor belongs to that promo, not to the product generally. Your actual limit is the one printed in your app, and nothing published lets anyone compute it from a score."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The rate: two published bands, and the number that actually binds",
        "paragraphs": [
          "Two official rate bands exist, and they differ. The GCash help center: \"GCredit interest ranges from 5% to 7%, based on how active you are on GCash. The more you use GCash, the lower your rate can be.\" CIMB's disclosure sheet: \"3% to 7% monthly which will be prorated to the number of days,\" with the product page headline \"as low as 3% monthly interest rate which is prorated.\" A GCash promo page adds a third framing: \"Rates begin at 5% monthly.\"",
          "The reconciliation is in the terms. CIMB's clause 19 binds the per user number: interest is paid \"at the fixed interest rate agreed upon with the Bank and as stated in the Application form (as can been in the GCash App) of the Applicant. The interest will be calculated on a daily balance basis and capitalized at the end of each billing cycle.\" The bands bracket what that fixed rate can look like; your application form states the one that binds you. Interest starts the day after you use GCredit, and the help center carries the rule that makes the product usable as a bridge: \"If you pay your GCredit dues on the same day as the transaction, no interest will be charged.\"",
          "The help center's worked example, reproduced: a 1,000 peso transaction on October 1 at 5 percent monthly, borrowed 9 days. Daily interest is 5 percent over 30 days, printed as 0.17 percent per day, and \"Total interest: PHP 1,000 x 0.17% x 9 days = PHP 15,\" for a total outstanding of 1,015. The printed 0.17 percent is display rounding; the exact basis gives 0.1667 percent daily and lands on PHP 15.00 exactly. Same day payment would have made it PHP 0."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "What carrying a GCredit balance costs",
        "paragraphs": [
          "Here is the math the search results skip. GCredit's monthly band of 5 to 7 percent sits far above the BSP's credit card ceiling of 3 percent a month (36 percent a year, retained at the October 2026 review). Compounded, 5 percent a month is an effective 79.59 percent a year, and 7 percent a month is 125.22 percent. A credit card at its cap costs 42.58 percent effective. The cheapest published GCredit rate still costs about 1.9 times the most expensive legal credit card rate.",
          "Carried balances, computed from the published bands: 10,000 pesos left on GCredit for 12 months accrues about 7,959 pesos of interest at 5 percent a month and about 12,522 at 7 percent. The full 50,000 line carried one month at 7 percent costs 3,500 pesos. And the minimum amount due is a treadmill: CIMB's disclosure sets the MAD at 10 percent of unpaid charges plus interest and penalty fees. Pay only that on a 10,000 balance at 6 percent a month, and after 36 months you have paid about 10,649 pesos of interest, more than the original principal, while still owing about 1,835. At 7 percent the same treadmill costs about 14,050 in interest with about 2,574 still owed. That simulation is the optimistic floor: it assumes every minimum lands on time and the late fee ladder never starts.",
          "Used as intended, as a same day or few day bridge, GCredit is close to free and there is nothing to optimize. Carried for months, it is the most expensive published credit in this series, more expensive per peso than every bank personal loan and every card at the cap. The payoff rule falls out of the published numbers: if a GCredit balance is being carried, it is the first payment a payoff plan should target, ahead of anything cheaper."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "",
            "GCredit balance carried",
            "Credit card balance at the BSP cap"
          ],
          "rows": [
            [
              "Published monthly rate",
              "5% to 7% (GCash); 3% to 7% prorated (CIMB)",
              "3% ceiling"
            ],
            [
              "Effective annual rate",
              "79.59% to 125.22% (computed)",
              "42.58% (computed)"
            ],
            [
              "10,000 carried 12 months",
              "about 7,959 to 12,522 pesos interest",
              "about 4,306 pesos interest"
            ],
            [
              "Same day payoff",
              "PHP 0",
              "Interest free if paid within the grace window"
            ],
            [
              "Fees",
              "None published",
              "Processing fees capped by BSP rules"
            ]
          ]
        }
      },
      {
        "heading": "Missing a payment: the ladder, the block, and the three month lines",
        "paragraphs": [
          "The first mechanism is automatic: \"If you miss the due date, we'll auto-deduct the payment from your GCash wallet.\" Then the published consequences stack. CIMB's disclosure sheet prints the late fee ladder exactly:",
          "The same sheet warns that failure to pay the full outstanding amount on time may result in the account being blocked until full payment is received, and that on default CIMB may cancel the credit facility, declare sums due, and offset unpaid amounts from CIMB deposit accounts. The help center adds the account level lines: GCredit may be deactivated when unpaid for more than 3 months past the due date (reactivation runs through support, with the team reaching out within 2 days), and an account with dues 3 months past due \"will be permanently revoked,\" which closes reactivation but not the debt: \"you can still pay for your GCredit dues.\" Accounts also close when the user turns over the published age band or is a foreign national.",
          "One caution about older guides: several long standing GCredit help articles describing the penalty schedule and a minimum due escalation to 15 percent have been deleted, and their figures survive only in search snippets. No live official page carries that 15 percent escalation today. The live published penalty content is the ladder above and the 10 percent minimum due; anything quoting the deleted pages is quoting cached text. Non payment also feeds back into the score system: the help center states that not paying on time makes you ineligible for future credit transactions until the total amount due is paid."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Days late",
            "Additional late fee",
            "Total late fee charges"
          ],
          "rows": [
            [
              "1 to 30",
              "PHP 200",
              "PHP 200"
            ],
            [
              "31 to 60",
              "PHP 300",
              "PHP 500"
            ],
            [
              "61 to 90",
              "PHP 400",
              "PHP 900"
            ],
            [
              "90+",
              "PHP 600",
              "PHP 1,500"
            ]
          ]
        }
      },
      {
        "heading": "Raising the limit: the door that is not there",
        "paragraphs": [
          "There is no request path. GCash's help page states it does not accept requests to increase the credit limit; the limit is reviewed from time to time based on GCash use and payment record, changes arrive as a notification, and the same page's disclaimer covers the direction: \"Your limit may go up or down after each review.\" CIMB's FAQ adds the only soft lever on the bank side: \"You can increase your credit limit by ensuring you have a good payment history and by submitting additional requirements when prompted.\"",
          "That leaves the six published GScore levers as the entire official playbook: verify the account, keep a healthy wallet, pay bills with GCash, use GSave and GInvest, buy GInsure, and pay every GCash credit line on time. None of them promises anything, in GCash's own words. Some third party guides describe an increase button or a request schedule in the app; the current official pages describe no such control, and the review based mechanics above are what the pages actually say. The practical summary: the limit moves when CIMB's review moves it, and the only published way to influence the review is the payment record."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Where the search results mislead, quickly",
        "paragraphs": [
          "Four traps in the current results, all checked against the official sources on December 20, 2026:"
        ],
        "bullets": [
          "Invented score to limit tables. One page publishes a full table from GScore 350 to 700 with tiers up to \"Up to PHP 50,000\" and claims activation \"once they cross the 380-400 mark.\" Another prints a \"0 to 1000\" GScore scale with bands to \"850+,\" hedged as \"rough ranges based on what users have reported.\" A third maps \"more than 600 points\" to a 10,000 peso limit and a \"maximum Gscore of 750\" to the cap. No official page publishes a score scale, a band, or a per score limit; CIMB's clause 10 assigns the limit by underwriting. All three tables contradict the published mechanics.",
          "Stale caps. Pages dated 2023 and January 2024 still print a 30,000 peso maximum. The live ceiling on three official sources is 50,000.",
          "Single rates. A 2024 dated guide pegs the rate \"at 5% per month\" flat. The live sources publish a band set per user (5 to 7 percent on the GCash page, 3 to 7 percent prorated on CIMB's sheet) plus the fixed rate on your own application form.",
          "Unlock scores. Thresholds of 400, 400 to 500, and 600 circulate with no official basis. The only official number ever printed, 525, is a 2021 promo criterion for an interest rebate, not an unlock score."
        ],
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "What GScore do you need to unlock GCredit?",
        "a": "None is published. GCash's help page states outright that no score or number assures unlock or eligibility, and that the offer is reviewed regularly and not guaranteed. GCredit is offered to selected users who meet the published gates (21 to 64, Filipino, fully verified, active, valid ID, verified email) plus criteria GCash says it cannot share. Your own offer, if one exists, appears in the app; no external table can predict it."
      },
      {
        "q": "How much GCredit do you get at a 400 GScore?",
        "a": "There is no published answer, because no published mapping exists. CIMB's terms assign each limit by credit score and underwriting, and GCash's pages refuse any score to limit promise. The tables in the search results that assign specific limits per score range are invented. The only published numbers are the ceiling, up to PHP 50,000, and the promo scoped 1,000 peso floor. Your actual limit is the one shown in your app."
      },
      {
        "q": "Can you increase your GCredit limit?",
        "a": "Not by request. GCash states it does not accept increase requests and reviews limits from time to time based on GCash use and payment record, with no guarantee: the limit may go up or down after each review. CIMB's FAQ names payment history and submitting additional requirements when prompted as the levers on its side. The six published GScore habits are the only official ways to influence that review."
      },
      {
        "q": "What is the interest rate on GCredit?",
        "a": "Two published bands: 5 to 7 percent a month by GCash activity level on the help center, and 3 to 7 percent monthly prorated on CIMB's disclosure sheet, with the binding number being the fixed rate stated on your own application form, computed on a daily balance and capitalized each cycle. Interest starts the day after you use GCredit, and paying the same day as the transaction charges no interest at all."
      },
      {
        "q": "What happens if you do not pay GCredit?",
        "a": "The wallet is auto deducted first. Then CIMB's late fee ladder adds 200 pesos at 1 to 30 days late, rising to 1,500 pesos cumulative at 90 plus, and the account can be blocked until full payment. GCash may deactivate the account when unpaid more than 3 months past due, and permanently revoke it at 3 months past due, which ends reactivation but not the obligation. Unpaid dues also make you ineligible for future credit transactions until the total amount due is paid."
      },
      {
        "q": "Is GCredit cheaper than a credit card?",
        "a": "Same day, yes: free beats any card. Carried, no. At the published 5 to 7 percent monthly band, a carried GCredit balance costs an effective 79.59 to 125.22 percent a year against the BSP capped card's 42.58 percent. The cheapest published GCredit rate still costs about twice the most expensive legal credit card money. As a bridge it is the best deal in this series; as a carried balance it is the first thing a payoff plan should attack."
      }
    ],
    "ctaLead": "See what your debt costs per month, free",
    "ctaSub": "A loan payment is fixed; a card minimum is a treadmill. Add your real balances and rates and see the payoff order, the interest each payment kills, and the exact month the last debt clears. Free on up to two debts, manual entry or a CSV, no bank linking, nothing to pay before you see the plan."
  },
  {
    "slug": "cashalo-loan-cost",
    "title": "Cashalo Interest Rate: What a Cash Loan Really Costs",
    "description": "Cashalo publishes a 0.2 percent daily interest plus a 0.2 percent daily service fee on its cash loan: 12 percent monthly effective, 144 percent max APR, 1,000 to 13,000 pesos over 61 to 180 days. The official sample reproduced, the effective annual math per term, the SEC cap bands, and the stale review pages named.",
    "kicker": "The published rates, and the reviews stuck on retired numbers",
    "tldr": "Cashalo's cash loan publishes 0.2 percent daily interest plus a 0.2 percent daily service fee: 12 percent monthly effective, 144 percent maximum APR including fees, on 1,000 to 13,000 pesos over 61 to 180 days, repaid in one payment. This guide reproduces the official sample, computes the effective annual cost per term, and names the stale figures still circulating in the reviews.",
    "sections": [
      {
        "heading": "What Cashalo is, and who is behind it",
        "paragraphs": [
          "Cashalo is a lending app operated by Paloo Financing, Inc., doing business under the name and style as Cashalo. The company footer on cashalo.com carries the registration block, and both store listings repeat it: SEC Registration No. CS201800209, Certificate of Authority No. 1162, regulated by the Securities and Exchange Commission with its contact email published. The Play listing adds the ownership line: Tilt Finance, formerly Empower Finance, is the ultimate parent of Paloo Financing Inc. The app is developed under the Tilt Finance name in both stores, and the site describes the operation the same way: Cashalo is operated by Paloo Financing, Inc., a company registered with and regulated by the Philippine SEC.",
          "The scale is real: the Play listing shows 10M+ downloads and a 4.7 rating on about 272,000 reviews as of December 21, 2026, and the App Store listing shows 4.6 on about 39,000 ratings. Both listings also state the plumbing that matters for a borrower's credit record: the app reports to the CIC, the Credit Information Corporation, so payment behavior lands in the national credit database, and Cashalo describes itself as NPC regulated for data privacy. The help center repeats the safety line most borrowed money should hear: Cashalo will never ask for your OTP, password, or PIN by SMS, email, phone, social media, or any agent.",
          "One structural fact matters before any rate comparison: the cash loan is app only. Applications are not taken by email, chat, or social media, and the help center states that no agent or third party can apply for you. Everything below prices that app's cash loan."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The published cost: two daily rates, one monthly figure",
        "paragraphs": [
          "The current disclosure, identical on the Play listing and the App Store listing as verified on December 21, 2026, states the price in two daily parts plus three summary figures:",
          "The site's own rate answer pins the effective figure to the SEC rulebook: starting April 1, 2026, and in line with SEC Memorandum Circular No. 14 (2025), Cashalo loans meeting three conditions carry an effective rate of 12 percent per month, which the page breaks into the 0.2 percent daily interest and the 0.2 percent daily service fee. The conditions are the loan amount at 10,000 pesos or less, the term at 4 months or shorter, and the loan usable for any legal purpose with no collateral.",
          "Two help center lines define how the bill is assembled. First, the offer is individual: \"There isn't one rate for everyone. Your rate, fees and terms come with the offer on your account and show in the app before you confirm.\" Second, the arithmetic is additive, not deductive: \"Total amount due = principal + interest + service fee,\" with interest added on top and nothing deducted from the money you receive, the policy the help center calls No Kaltas. The same article notes the principal can include a processing fee and an insurance premium if the offer carries them, which is why the app's own breakdown screen, not any external calculator, states your real number."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Cost line",
            "Published value",
            "Where it is published"
          ],
          "rows": [
            [
              "Daily interest",
              "0.2 percent a day",
              "Play and App Store sample computation"
            ],
            [
              "Daily service fee",
              "0.2 percent a day",
              "Play and App Store sample computation"
            ],
            [
              "Daily EIR (combined)",
              "0.4 percent",
              "Play and App Store"
            ],
            [
              "Monthly EIR",
              "12 percent",
              "Play and App Store"
            ],
            [
              "Maximum APR",
              "144 percent, including all fees",
              "Play and App Store"
            ],
            [
              "Loan range",
              "1,000 to 13,000 pesos",
              "cashalo.com and both store listings"
            ],
            [
              "Terms",
              "61 to 180 days",
              "Play and App Store"
            ],
            [
              "Repayment",
              "A single payment, due date shown before you confirm",
              "cashalo.com"
            ]
          ]
        }
      },
      {
        "heading": "The worked sample, reproduced exactly",
        "paragraphs": [
          "Cashalo's published example, from both store listings: a 2,000 peso loan over 90 days carries interest of 0.2 percent per day for 360 pesos and a service fee of 0.2 percent per day for another 360 pesos, for a total repayment of 2,720 pesos. Reproduced on the published basis, 2,000 times 0.002 equals 4.00 pesos per day per charge, 8.00 pesos per day combined, 90 days is 720.00 pesos of charges, and 2,000 plus 720 is 2,720.00. The sample computes exactly, which is the simplest integrity check a lender's pricing can pass.",
          "Because the price is 0.4 percent of the principal per day, every cost scales linearly in both directions. The table below is computed on that published basis, not quoted from Cashalo, for the amounts and terms the published ranges allow:",
          "Each cell is principal plus 0.4 percent of principal times the number of days. The per month framing is the one to remember: every extra 30 days costs another 12 percent of the amount borrowed. A 10,000 peso loan stretches from 90 days to 180 days adds 3,600 pesos of charges. A 13,000 peso loan taken at the 180 day maximum carries 9,360 pesos of charges on top of 13,000 borrowed."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Amount",
            "61 days",
            "90 days",
            "120 days",
            "180 days"
          ],
          "rows": [
            [
              "1,000 pesos",
              "1,244",
              "1,360",
              "1,480",
              "1,720"
            ],
            [
              "5,000 pesos",
              "6,220",
              "6,800",
              "7,400",
              "8,600"
            ],
            [
              "10,000 pesos",
              "12,440",
              "13,600",
              "14,800",
              "17,200"
            ],
            [
              "13,000 pesos",
              "16,172",
              "17,680",
              "19,240",
              "22,360"
            ]
          ]
        }
      },
      {
        "heading": "What the effective annual really is",
        "paragraphs": [
          "The 144 percent maximum APR printed in the listings describes the annualized daily cost, but a Cashalo cash loan is a single payment loan: you receive the full amount once and repay everything once, on one due date. The effective annual rate that a payoff plan should compare against other debts is therefore the term return compounded over a year, and it is computed, not published, from the published structure:",
          "The counterintuitive direction is real: the longest term has the lowest effective annual rate because the same daily price has more time to compound per peso of total cost, yet the 180 day loan still costs 72 percent of the principal in absolute charges, the most money of any term. Cheaper per year, more expensive in pesos.",
          "Against the rest of the series: the BSP caps credit card monthly interest at 3 percent, an effective 42.58 percent a year, retained at the October 2026 review. The shortest published Cashalo term computes to an effective annual about 6.3 times that card cap. GCash GLoan, the other big app lender benchmark this series has computed, lands between 47.7 and 270.6 percent effective annual depending on its published monthly band and fees. Cashalo at its published rate sits inside that GLoan band and far above any bank personal loan in this series, several of which compute under 35 percent effective.",
          "The practical reading: a Cashalo loan is a short bridge priced like one. It is not the most expensive structure a Filipino borrower can legally hold, but nothing about the 12 percent monthly figure is a rounding error, and the single payment structure means the entire bill, principal plus charges, lands on one due date rather than spreading into installments."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Term",
            "Charges as percent of principal",
            "Effective annual (computed)"
          ],
          "rows": [
            [
              "61 days",
              "24.4 percent",
              "269.3 percent"
            ],
            [
              "90 days",
              "36.0 percent",
              "248.0 percent"
            ],
            [
              "120 days",
              "48.0 percent",
              "229.5 percent"
            ],
            [
              "180 days",
              "72.0 percent",
              "200.3 percent"
            ]
          ]
        }
      },
      {
        "heading": "The SEC rate cap: which Cashalo loans it protects",
        "paragraphs": [
          "The caps table on Cashalo's own rate cap page, published for rules starting April 1, 2026:",
          "The page states the caps apply to new, renewed, or restructured loans from April 1, 2026 that meet all three conditions: 10,000 pesos or less, 4 months or shorter, no collateral, general purpose. Cashalo's own example of the last cap is explicit: borrow 1,000 and you will never pay more than 1,000 in charges on top of it.",
          "Mapping those conditions onto Cashalo's published ranges shows the cap's edges, and this is the part no search result currently spells out. Cashalo's published terms run 61 to 180 days, and the cap covers terms of 4 months or shorter, which is 120 days on the calendar convention the published 12 percent band itself uses. So:",
          "A 10,000 peso loan at 120 days pays 4,800 pesos of charges at the published rate, which is inside both the 12 percent monthly cost line and the 100 percent total line. The same amount at 180 days pays 7,200 pesos of charges, 72 percent of principal, still under the 100 percent line but outside the circular's protection window entirely. And a 13,000 peso loan, the top of the published range for good paying customers, is never cap covered because the amount alone disqualifies it. The lender's disclosure still prints 144 percent maximum APR across the range, and Cashalo's rate cap page commits to the rules in one line: yes, always.",
          "One more published anchor on the regulatory side: the help center's pricing article states Cashalo's rates and fees are aligned with SEC Memorandum Circular No. 3, Series of 2022, and BSP Circular No. 1133, Series of 2021, with the MC 14 caps layered on top for qualifying short term loans from April 1, 2026."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Loan",
            "Inside the SEC cap?"
          ],
          "rows": [
            [
              "10,000 pesos or less, 61 to 120 days",
              "Yes: all four caps apply"
            ],
            [
              "10,000 pesos or less, 121 to 180 days",
              "No: the term exceeds 4 months"
            ],
            [
              "10,001 to 13,000 pesos, any term",
              "No: the amount exceeds 10,000"
            ]
          ]
        }
      },
      {
        "heading": "Requirements, briefly",
        "paragraphs": [
          "The application itself has its own guide in this series, so this section carries only the eligibility facts that decide whether a rate quote can exist for you at all. Cashalo's help center states the gates: 18 or older, a Filipino citizen, and a regular income from employment, business, or self-employment, with working students who have part time jobs eligible and Filipinos working abroad eligible once the app is installed in the Philippines. One valid government ID from a published list: PhilSys National ID, Philippine passport, UMID, SSS ID, or Philippine driver's license. Proof of income documents are named per employment type, and the help center marks the extra documents on the Submit more info screen as optional, to be skipped when they do not apply. The disbursement account must be yours: a bank account or a fully verified GCash or Maya wallet whose number matches your Cashalo signup number. There is no fee or downpayment to apply; the help center repeats that anyone offering to apply for you, or asking for a fee to release a loan, is running a scam.",
          "Approval is subject to review, and the ceiling is capped for good paying customers at 13,000 pesos on the site's own language, so a first offer can land well below it. The cash loan site page also lists the current product siblings: the Cash Loan at up to 13,000 and the Cashalo Credit Line, covered below, which changes the comparison set entirely."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Timing: what the pages publish about speed",
        "paragraphs": [
          "Three published speed claims exist and they do not contradict, but they measure different things. The cash loan page's FAQ: approval as fast as 1 working day, with proceeds credited in 1 to 3 days. The application banner: minimum disbursement time is typically less than 24 hours, with processing time varying per user depending on cut off. The store listings: disbursement via GCash, Maya, GoTyme, BPI, BDO and other banks and e-wallets in real time. The consistent reading: the decision is same or next working day, the money moves in real time once released, and the 1 to 3 day window is the site's conservative end to end figure. None of these is a guarantee, and the help center states plainly that every application is assessed by a system that cannot promise approval in advance."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Repayment: one due date, many channels",
        "paragraphs": [
          "The repayment structure is a single payment: the due date is shown in the app before you confirm, and the help center's repayment article states the early payment rule in one line: you can pay early, in full or in part, at any time, and paying early helps you avoid late fees. The biller name is CASHALO everywhere, with your Loan ID and registered mobile number as the identifiers.",
          "The channels, from the help center's own how to pay article:",
          "Two operational lines are worth knowing before choosing a channel. Some 7-Eleven branch payments post until the next business day, up to 3 days over a weekend or holiday, so keep the receipt until the payment shows in the app. And from November 15, 2026, virtual accounts can no longer be used to pay a Cashalo loan; any older guide that describes paying through a virtual account number is describing a retired rail."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Channel",
            "Path"
          ],
          "rows": [
            [
              "GCash, Maya, ShopeePay, GoTyme, Maribank, PalawanPay, Cebuana Xpress",
              "Bills payment, biller CASHALO"
            ],
            [
              "7-Eleven",
              "Cliqq kiosk: Pay Bills, Loans, CASHALO, then the cashier"
            ],
            [
              "ECPay outlets",
              "Over the counter"
            ]
          ]
        }
      },
      {
        "heading": "Paying late: what the published rules say",
        "paragraphs": [
          "The late fee starts if the loan is not fully paid by the due date. The help center's penalty article describes the mechanics without a peso table: late penalties are charged on the amount that is past due, at the rate in your loan agreement, until you pay or the maximum set by your loan agreement and SEC rules is reached. For loans inside the SEC cap window, that maximum is 5 percent per month on the overdue amount. The same article names the one lever that always works: even a partial payment lowers your balance and the fee that builds on it.",
          "The 100 percent total charges cap makes the worst case computable for covered loans. A 2,000 peso loan can never accumulate more than 2,000 pesos in interest, fees, and penalties combined, so the maximum total repayment on that loan is 4,000 pesos, however long it drags. That ceiling is the single most borrower friendly published rule in this series' lending app set, and it is also the reason the term cap matters: a 13,000 peso loan, never cap covered, has no such published total line, only the 144 percent maximum APR and whatever its agreement states.",
          "On collections conduct, the help center states that overdue loans are followed up by the team, that loan details stay confidential and are not discussed with family, friends, or employers, and that borrowers worried about how they are being contacted should report the date, time, and number through the app."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Is Cashalo legit?",
        "paragraphs": [
          "The legitimacy checklist reads clean on every layer that can be checked publicly. Entity: Paloo Financing, Inc., SEC Registration No. CS201800209, Certificate of Authority No. 1162, printed on the lender's own site footer and repeated in both store listings. Regulator: the SEC, with the lending arm's query email published on the footer. Data: NPC regulated language and encrypted transit declarations in the Play data safety section. Credit reporting: the listings state the app continuously shares good borrower standing with the CIC. Scale: 10M+ downloads and hundreds of thousands of reviews, which proves distribution, not safety, but the store age combined with the registration block rules out the fly by night pattern this series warns about.",
          "Two legitimacy adjacent notes belong here. First, the best protection in this cluster is Cashalo's own anti scam line, repeated across its help center: never send money to a personal account or personal GCash number, never pay a fee to apply or to release a loan, and treat anyone asking for your OTP, password, or PIN as a scam. Second, a lender being legit is not a statement that its credit is cheap: this guide's effective annual table is the honest cost of that legitimacy, and 200 to 270 percent a year is expensive money by any measure."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Where the search results mislead",
        "paragraphs": [
          "The current page one results for this cluster carry a striking amount of dead data, all checked against the primary sources on December 21, 2026:",
          "The pattern across all three is the same one this series documents on GCredit and UnionBank: an app lender's pricing moved, the reviews did not. Every rate figure above should be read against the two stores' own disclosure screens, which refresh with each release, the most recent dated December 15, 2026 on Play."
        ],
        "bullets": [
          "ploan.ph's Cashalo page publishes an entire retired disclosure: a starting interest rate of 3.95 percent annual, an APR band of 3.95 to 49.68 percent, loan amounts of 1,000 to 10,000, terms from 15 to 45 days, an age gate of 21 plus, and a worked sample using a 0.3 percent daily service fee that totals 2,900 pesos on the 2,000 over 90 days example. The live store listings and site publish none of these figures: no annual rate band, terms of 61 to 180 days, amounts to 13,000, age 18 plus, a 0.2 percent daily service fee, and a 2,720 peso total on the same example. The same page's cons list calls the cost up to 5 percent monthly, which is the SEC late penalty cap, not the interest rate, and states the maximum loan is only 7,000 pesos, which no live Cashalo page states.",
          "loanappreview.com's Cashalo review states a loan range of 1,000 to 25,000 pesos, an age requirement of 21 years or above, and an overall 25,000 peso ceiling reached across repeat loans. The 25,000 figure matches an older iOS era disclosure that the current App Store listing no longer carries: read in a live browser on December 21, 2026, the App Store prints the same 13,000 ceiling, 61 to 180 day terms, and 144 percent maximum APR as the Play listing. The 21 plus age contradicts the help center's 18 or older line. The page also quotes first, second, and third loan offer ranges as borrower reported patterns; Cashalo publishes no such ladder.",
          "comparita.ph's Cashalo review states that unlike some competitors Cashalo requires income documents. The help center marks the Submit more info documents as optional and to be skipped when they do not apply; income documents beyond the profile are requestable, not a published requirement for every applicant."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The Credit Line: the 0 percent product nobody compares",
        "paragraphs": [
          "Cashalo's homepage currently lists a second product, and it changes every comparison on this page when it applies. The Cashalo Credit Line offers up to 200,000 pesos of spending limit usable at QR Ph merchants, with one monthly bill, and the published pricing line is stark: pay your monthly bill in full by the 15th for 0 percent interest, with no processing, annual, monthly, or transaction fees. The homepage marks it as available for new Cashalo customers, with the offer shown in the app.",
          "The comparison rule falls straight out of the published numbers. As a revolving charge paid in full monthly, the Credit Line is the cheapest published credit on this page, at zero. The Cash Loan, at 12 percent of principal per 30 days with a single payment due date, is the expensive side of the same app. The mistake to avoid is carrying one product's habits into the other: the Credit Line rewards paying the monthly bill in full before the 15th, and the Cash Loan rewards the shortest term your paydays can cover, because every extra 30 days costs 12 percent of principal."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The payoff math",
        "paragraphs": [
          "Where a Cashalo balance belongs in a payoff order is computable from the published structure. A 10,000 peso cash loan at the 90 day term costs 3,600 pesos of charges, 36 percent of principal, due in one payment. The same 10,000 on a credit card at the BSP cap accrues about 306 pesos in the first month, on a declining balance with installments. The Cashalo bill is roughly 12 times the card's first month bill, and it is all due at once.",
          "That produces the ranking this series uses: an unpaid Cashalo loan near its due date is not just expensive, it is lumpy, and a missed due date starts a 5 percent monthly penalty on the overdue amount on top of the accrued price. In avalanche terms the annualized rate already puts it near the top of any Filipino debt stack; in cash flow terms the single due date adds a timing risk no installment lender carries. Pay it before it becomes late, and if the choice is between paying Cashalo late or carrying a cheaper balance one more cycle, the published numbers say pay Cashalo."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "Is Cashalo legit?",
        "a": "Yes on every publicly checkable layer: Paloo Financing, Inc. is SEC registered with Registration No. CS201800209 and Certificate of Authority No. 1162, printed on cashalo.com and both store listings; the app reports borrower standing to the CIC; and the Play data safety section declares encrypted transit and no third party data sharing. Legit does not mean cheap: the published rate structure computes to 200 to 270 percent effective annual by term."
      },
      {
        "q": "What is the interest rate on Cashalo?",
        "a": "The published structure is 0.2 percent daily interest plus a 0.2 percent daily service fee, which the listings summarize as a 0.4 percent daily EIR, 12 percent monthly EIR, and a maximum APR of 144 percent including all fees. For loans of 10,000 pesos or less and 4 months or shorter, SEC Memorandum Circular No. 14 (2025) caps the total monthly cost at 12 percent and the monthly interest at 6 percent, effective April 1, 2026. Your binding number is the one shown on your own offer screen before you confirm."
      },
      {
        "q": "How much can I borrow from Cashalo?",
        "a": "The published range is 1,000 to 13,000 pesos, with the site's own language capping the top at good paying customers and loan approval subject to review. First offers are typically smaller than the ceiling and no published ladder states how a limit grows. The 25,000 and 7,000 maximums circulating in review pages match no live Cashalo page."
      },
      {
        "q": "What happens if I pay Cashalo late?",
        "a": "A late fee starts when the loan is not fully paid by the due date, charged on the amount past due at the rate in your loan agreement, capped for covered loans at 5 percent per month on the overdue amount. On loans inside the SEC cap window, all charges combined can never exceed 100 percent of what you borrowed, so a 2,000 peso loan can never cost more than 4,000 pesos total. Partial payments lower the balance the fee builds on, and Cashalo states it will not discuss your loan with family, friends, or employers."
      },
      {
        "q": "How do I pay a Cashalo loan?",
        "a": "Through bills payment in GCash, Maya, ShopeePay, GoTyme, Maribank, PalawanPay, or Cebuana Xpress with biller CASHALO, over the counter at 7-Eleven through the Cliqq kiosk and cashier, or at ECPay outlets, always with your Loan ID and registered mobile number. You can pay early, in full or in part, at any time. Virtual accounts stopped working for Cashalo payments on November 15, 2026."
      },
      {
        "q": "How fast does Cashalo release the money?",
        "a": "As published: approval as fast as 1 working day with proceeds credited in 1 to 3 days on the cash loan page, disbursement typically less than 24 hours on the application banner, and real time crediting to GCash, Maya, GoTyme, BPI, BDO and other banks and e-wallets on the store listings. Every application is still individually assessed and approval is not guaranteed."
      }
    ],
    "ctaLead": "See what your debt costs per month, free",
    "ctaSub": "A loan payment is fixed; a card minimum is a treadmill. Add your real balances and rates and see the payoff order, the interest each payment kills, and the exact month the last debt clears. Free on up to two debts, manual entry or a CSV, no bank linking, nothing to pay before you see the plan."
  },
  {
    "slug": "digido-loan-cost",
    "title": "Digido Interest Rate: What a Digido Loan Really Costs",
    "description": "Digido publishes a 0 percent first loan and a 36 percent maximum APR on repeat loans of 1,000 to 25,000 pesos over 90 to 180 days, with a 250 peso processing fee included and a 15 day interest free window. The official sample reproduced, the effective annual cost computed, the SEC cap bands mapped, and the invented review figures named.",
    "kicker": "The published rates, and the reviews that invented theirs",
    "tldr": "Digido's Google Play listing publishes a 0 percent first loan and a 36 percent maximum APR on repeat loans of 1,000 to 25,000 pesos over 90 to 180 days, with a 250 peso processing fee included in the total and a 15 day interest free window. This guide reproduces the official sample, computes the effective annual cost, and names the invented figures in the reviews.",
    "sections": [
      {
        "heading": "What Digido is, and who is behind it",
        "paragraphs": [
          "Digido is operated by Digido Finance Corp., a financing company regulated by the Securities and Exchange Commission. The entity block is consistent across every live source checked for this guide: the site footer and the info page print SEC Registration No. CS202003056 and Certificate of Authority No. 1272, and the Play listing repeats the same two numbers in its operator line. The footer also prints the support channels: support@digido.ph, (02) 8876 8484 and 0917 307 3081, contact time Monday to Friday, 8am to 5pm, plus the SEC's own contact center line and query email for verifying lenders.",
          "The Play listing, rendered live on December 22, 2026, shows 5M+ downloads and a 3.5 rating on about 64,900 reviews, with the listing last updated on October 28, 2025. The registered address on the listing is Units P107003R, P107007R and P107008R, Level 7, Cyberpark Tower 1, 60 General Aguinaldo Avenue, Cubao, Quezon City. The site's own footer links to the SEC's List of Recorded Online Lending Platforms as its registration evidence; that SEC page sits behind a bot wall that returned 403 to scripted fetches on the verification date, so membership on the list is cited from the lender's own link, and the registration numbers above remain the checkable public anchor.",
          "One store fact matters before any rate discussion: the iOS side of this app is currently dark. A search of the App Store's public API for the Philippines on December 22, 2026 returns no official Digido Finance app at all; the top hit for the name is a different product called Digido Cash published by PLPI FINANCE, INC., a name collision of exactly the kind that earns fake app advisories in this cluster. Anyone shopping for this lender on iPhone should treat any Digido named app as unverified until it resolves to Digido Finance Corp., and the Android listing as the only store disclosure verifiable today."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The published cost: three sources, three shapes",
        "paragraphs": [
          "The price of a Digido loan is published in three places, and they do not read the same way:",
          "Three published conflicts sit inside that table, and each one changes what a borrower should expect. First, the interest free window: the site's headline says 7 days, the store's representative example says 15 days, and the info FAQ states the 0 percent with no day count at all. Second, the rate ceiling: the site's own FAQ caps regular customer pricing at 1.5 percent per day, which computes to 45 percent in a 30 day month and 547.5 percent annualized on simple interest, while the store listing caps everything at 36 percent APR per annum. A 1.5 percent per day figure and a 36 percent per annum figure cannot both describe the same loan; the store disclosure is the regulated document, the site line is the looser one. Third, the term floor: the Play listing states a 90 day minimum period, while the info page's cooling-off answers describe a 3 business day cancellation window and the site homepage advertises 4 minute funding, neither of which changes the published minimum term of the loan itself.",
          "What no source publishes is a rate table. The store's floating band means your actual rate is set per offer, and the info page says the repayment amount is available in the credit calculator before you apply. The binding number is the one on your own offer screen."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Source",
            "What it publishes"
          ],
          "rows": [
            [
              "Play listing",
              "Minimum APR 0 percent, first online peso loan only; Maximum APR 36 percent; minimum period 90 days; maximum period 180 days; all applicable fees, including a processing fee of 250 pesos, already included in the total cost of loan"
            ],
            [
              "Play listing, representative example",
              "The first 15 days carry 0 percent per day; the next 165 days carry a floating rate from 0 to 36 percent per annum"
            ],
            [
              "digido.ph homepage",
              "First loan with 0 percent interest rate for 7 days; up to 25,000 pesos for up to 180 days for repeated loans"
            ],
            [
              "digido.ph info page",
              "New customers: the interest rate is 0 percent. Regular customers: the rate depends on the term and amount, but does not exceed 1.5 percent per day"
            ],
            [
              "digido.ph info page",
              "Loanable amount 1,000 to 25,000 pesos"
            ]
          ]
        }
      },
      {
        "heading": "The worked sample, reproduced exactly",
        "paragraphs": [
          "The Play listing publishes one worked example: you apply for 20,000 pesos and choose repayment over 6 months, your monthly payments will be only 5,000 pesos per month, and your total cost of the loan will be 23,850 pesos, with all applicable fees, including a processing fee of 250 pesos, already included in the total cost.",
          "The total computes exactly, but not against the monthly payment the same sentence quotes. The listing's stated formula is: amount to be returned equals loan amount plus overpayment amount, where the overpayment equals the loan amount times the loan period times the rate. On the published 36 percent maximum APR, that is 3 percent of the original principal per month, flat: 20,000 times 0.03 times 6 months equals 3,600 pesos of interest, plus the 250 peso processing fee, for an overpayment of 3,850 and a total of 23,850. The published total reconciles to the peso on the published maximum rate and the published fee.",
          "The monthly payment line does not reconcile: 23,850 over 6 months is 3,975 pesos per month, not the 5,000 the sentence quotes. A 5,000 monthly payment for 6 months returns 30,000, which would imply 10,000 pesos of overpayment, an 8.33 percent monthly flat rate, and an effective cost far above the 36 percent ceiling the same listing prints. This is the lender's own worked example contradicting itself inside one sentence, and it is worth knowing before trusting any single number in an app store listing."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The cost table at the published maximum (computed)",
        "paragraphs": [
          "Because the published formula is flat, every cost scales linearly with amount and months. The table below is computed on the published basis, the 36 percent maximum APR as 3 percent of the original principal per month plus the 250 peso processing fee, for the amounts and terms the published ranges allow. Digido publishes no such table:",
          "Each cell is principal plus 3 percent of principal per month plus the 250 peso fee. Two readings matter. The per month framing: every extra 30 days costs another 3 percent of what you borrowed, so a 25,000 peso loan stretched from 90 to 180 days adds 2,250 pesos. The small loan framing: the flat 250 peso fee is a quarter of a 1,000 peso loan, which is why the smallest loans carry the highest relative costs in this table.",
          "The representative example's 15 day interest free window trims that same 3 percent monthly rate for half a month: 150 pesos on a 10,000 peso loan, 300 pesos on the 20,000 sample. Whether the window applies to your offer is a term of your own agreement, not a published guarantee; the listing's worked example charges all 6 months."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Amount",
            "3 months (90 days)",
            "4 months (120 days)",
            "6 months (180 days)"
          ],
          "rows": [
            [
              "1,000 pesos",
              "1,340",
              "1,370",
              "1,430"
            ],
            [
              "5,000 pesos",
              "5,700",
              "5,850",
              "6,150"
            ],
            [
              "10,000 pesos",
              "11,150",
              "11,450",
              "12,050"
            ],
            [
              "25,000 pesos",
              "27,500",
              "28,250",
              "29,750"
            ]
          ]
        }
      },
      {
        "heading": "What the effective annual really is",
        "paragraphs": [
          "The 36 percent maximum APR describes a flat add on: interest accrues on the original principal every month even as your outstanding balance falls with each payment. The effective annual rate on the money you actually hold is therefore computed, not published, and it lands well above the printed figure:",
          "Each effective figure solves the installment stream that repays 20,000 style principal with equal monthly payments; on the published 20,000 over 6 months example, the payment stream of 3,975 pesos per month computes to 5.27 percent effective monthly, an 85.3 percent effective annual, and a 63.29 percent nominal APR. The pattern is the flat rate trap this series has now measured on three lenders: the printed rate understates the effective cost because you service interest on money you have already repaid. Loans of 1,000 pesos are the extreme case, where the 250 peso fee alone pushes the effective annual above 260 percent.",
          "Against the rest of the series: the BSP caps credit card monthly interest at 3 percent, an effective 42.58 percent a year, retained at the October 2026 review. GCash GLoan, the biggest app lender benchmark, computes between 47.7 and 270.6 percent effective annual across its published band. Cashalo's cash loan publishes a 144 percent maximum APR and computes to 200 to 269 percent effective by term. Digido at its published maximum sits below Cashalo's published ceiling and above the card cap by roughly a factor of two, with the first loan at 0 percent as the cheapest published money in this series' lending app set, if it is repaid on time."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Loan",
            "Months",
            "Total cost (computed)",
            "Effective monthly (computed)",
            "Effective annual (computed)"
          ],
          "rows": [
            [
              "5,000 pesos",
              "3",
              "5,700",
              "6.85 percent",
              "121.4 percent"
            ],
            [
              "5,000 pesos",
              "6",
              "6,150",
              "6.26 percent",
              "107.1 percent"
            ],
            [
              "10,000 pesos",
              "3",
              "11,150",
              "5.65 percent",
              "93.3 percent"
            ],
            [
              "10,000 pesos",
              "6",
              "12,050",
              "5.60 percent",
              "92.4 percent"
            ],
            [
              "25,000 pesos",
              "3",
              "27,500",
              "4.92 percent",
              "78.0 percent"
            ],
            [
              "25,000 pesos",
              "6",
              "29,750",
              "5.21 percent",
              "83.9 percent"
            ]
          ]
        }
      },
      {
        "heading": "The SEC rate cap: which Digido loans it protects",
        "paragraphs": [
          "The relevant rulebook is SEC Memorandum Circular No. 14 (2025), in force for new, renewed, and restructured loans from April 1, 2026, which caps covered loans at 6 percent monthly interest, 12 percent total monthly cost including fees, 5 percent monthly late penalties, and total charges that can never exceed 100 percent of what you borrowed. The caps apply to loans of 10,000 pesos or less, terms of 4 months or shorter, no collateral, general purpose.",
          "Mapping those conditions onto Digido's published ranges shows the edges. Digido's published terms run 90 to 180 days, and the cap window closes at 4 months, which is 120 days on the calendar convention the published 12 percent band uses:",
          "The published maximum structure sits comfortably inside the caps where they apply. A 10,000 peso loan at 120 days under the published maximum carries 1,450 pesos of interest and fees, 14.5 percent of principal, far under the 100 percent total line, and its computed effective monthly cost of 5.65 percent is under the 12 percent monthly cost cap. The 100 percent worst case line therefore also holds: a covered Digido loan can never accumulate more than its own principal in combined charges, however long it drags."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Loan",
            "Inside the SEC cap window?"
          ],
          "rows": [
            [
              "10,000 pesos or less, 90 to 120 days",
              "Yes: all four caps apply"
            ],
            [
              "10,000 pesos or less, 121 to 180 days",
              "No: the term exceeds 4 months"
            ],
            [
              "10,001 to 25,000 pesos, any term",
              "No: the amount exceeds 10,000"
            ]
          ]
        }
      },
      {
        "heading": "Requirements, disbursement, and the cooling off window",
        "paragraphs": [
          "The published eligibility gates are short. From the Play listing and the info page: a Filipino citizen aged 21 to 70 with a valid government ID and an active mobile number. One valid ID is the only requirement; the info page adds that supporting documents like a payslip, COE, ITR, company ID, or DTI registration for the self employed will help your approval chances, and that repeat borrowers can be approved automatically with no new documents unless validation requires them. The homepage adds that loans are available even without bank accounts, which the disbursement rail supports.",
          "Disbursement, as published: the site's how to take page offers a bank account, an e wallet, or remittance centers, and the info page states the money is sent immediately after signing the contract, with arrival depending on your bank at 1 to 2 days, and GCash transfers taking no more than 24 hours within working days. The homepage's in only 4 minutes line is a marketing claim about approval speed, not a published disbursement guarantee.",
          "The cooling off window is the most borrower friendly published term in this cluster, and almost no review page mentions it. The info page states it plainly: every loan has a cooling off period of 3 business days from the date of execution of the loan agreement, and loans under the First Loan For Free program get an extended window of up to 7 days. Cancelling inside the window requires returning the full loan amount with no interest, penalties, surcharges, or pre termination fees, only reasonable or actual processing or handling costs. Cancelling does not damage your credit if you return the full amount on time, reapplying after a cancellation can trigger a new credit check, and once the window closes the loan is fully binding with the agreed interest and fees."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Repayment: the published channels",
        "paragraphs": [
          "The Play listing's repayment list: 7-Eleven, Cebuana or Bayad center, over the counter at UnionBank, and online banking of other banks. The site's info page adds the in account rails: paying by bank card from the Active loans section of your digido.ph account, a Trustly flow, and a cash route where you print a payment order and pay at any nearby bank, with the warning that bank transfers sometimes take about 5 days and the advice to send the proof of payment to support@digido.ph to prevent delays. The homepage adds pay your loan via the link as the short version.",
          "Two operational cautions come straight from the published text. Some banks make transfers within 5 business days, so an on time payment needs an early payment or a faster rail. And if money sent to a wrong account bounces back to Digido, the info page states it returns to the service within 2 weeks, after which the loan is cancelled without interest or commission and you can reapply with corrected bank details."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Paying late: what is and is not published",
        "paragraphs": [
          "Digido's own channels publish no late fee number anywhere this guide could fetch. The Play listing's disclosure block contains no late charge line. The info page's closest statements are the cooling off terms and a general collection conduct answer stating that Digido works in accordance with SEC rules, plus the offer line that no other charges will be applied if you pay in time. For loans inside the SEC cap window, the published regulatory ceiling is 5 percent per month on the overdue amount, and the 100 percent total charges line caps the lifetime bill at twice the principal.",
          "That silence matters because review pages fill it. One page one review publishes a late payment fee of 1 percent per day of the overdue amount, which compounds to 365 percent a year and has no matching line on any Digido surface. Treat any specific late fee figure attached to this lender as unverified unless it comes from your own loan agreement, which the store listing itself directs you to study in the Disclosure Statement before proceeding."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Is Digido legit?",
        "paragraphs": [
          "The legitimacy checklist reads clean on every layer that can be checked publicly. Entity: Digido Finance Corp., SEC Registration No. CS202003056, Certificate of Authority No. 1272, printed identically on the site footer, the info page, and the Play listing's operator line. Regulator contact: the SEC contact center and query email printed on the footer, with the SEC's recorded platforms list linked as evidence. Scale: 5M+ downloads and about 64,900 reviews, which proves distribution, not safety, but rules out the fly by night pattern. Conduct signals in the store reviews: the developer replies to complaints with a support email and a landline, and the recurring complaint theme, balances that keep growing with daily interest on past due accounts, matches how the listing's own daily interest structure works rather than an undisclosed fee.",
          "Two legitimacy adjacent notes belong here. First, the iOS gap: the official app is currently absent from the Philippines App Store search, and the name is live on a different publisher's app, so iPhone users should install nothing until the publisher line reads Digido Finance Corp. Second, legit does not mean cheap: the effective annual table above is the honest price of that legitimacy, 78 to 121 percent a year on the mid range loans at the published maximum, against a 42.58 percent card cap."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Where the search results mislead",
        "paragraphs": [
          "The current page one results for this cluster carry the heaviest invention this series has measured, all checked against the primary sources on December 22, 2026:",
          "The pattern across all three is the one this series documents on Cashalo, GCredit, and UnionBank, with the invention turned up: an app lender's pricing sits in a floating 0 to 36 percent band set per offer, and the review pages have filled the vacuum with numbers from other lenders, arithmetic errors, and figures no one published. The only current authoritative disclosure is the Play listing itself, last updated October 28, 2025."
        ],
        "bullets": [
          "financing.ph's Digido page publishes an interest rate of up to 143 percent monthly and a maximum APR of 1716 percent, with a 2.5 percent processing fee, 0 day approval, and a first loan of 1,000 to 4,000 pesos at 0 percent for 7 days. A 143 percent monthly rate on a 25,000 peso loan computes to a 60,750 peso monthly payment, which is the number the page's own calculator prints, and no Digido source publishes any of these figures. The live sources publish a 36 percent maximum APR, a flat 250 peso fee, and a first loan range of 1,000 to 10,000. The 1716 percent APR is the 143 percent monthly figure multiplied by 12, not an annualized effective rate, and it is off by a factor of roughly 27 against the store listing.",
          "clearloanph.com's Digido review publishes a subsequent loan APR of up to 146 percent, a daily interest rate of 0.4 percent per day on short term loans, a late payment fee of 1 percent per day, and a loan term of 7 to 180 days. The live Play listing caps the APR at 36 percent, states a 90 day minimum period, and publishes no late fee at all. The same page's safer alternatives table carries figures this series has already verified false on their own primary sources: a Cashalo row at 119 percent APR against Cashalo's published 144 percent maximum, a Cashalo maximum of 12,000 pesos against the published 13,000, a GCash GLoan row at 42 percent APR against GLoan's published 1.59 to 6.99 percent monthly band, and a Maya GLoan row for a product that does not exist under that name.",
          "finatino.com's Digido review publishes a standard repeat rate of up to 11.9 percent per month, an age band of 18 to 70, and a 5 to 15 minute turnaround. The 11.9 percent monthly figure matches MoneyCat's published rate, not Digido's, an apparent lender contamination. The live sources publish 21 to 70 as the age gate."
        ],
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The payoff math",
        "paragraphs": [
          "Where a Digido balance belongs in a payoff order is computable from the published structure. A 10,000 peso repeat loan at the maximum rate over 6 months costs 2,050 pesos of interest and fees on an 11 percent flat total, in five and a half monthly payments if the free window applies, six if it does not. The same 10,000 on a credit card at the BSP cap accrues about 306 pesos in the first month on a declining balance. The Digido installment bill is roughly six to seven times the card's monthly accrual at the published maximum, and the first loan, at 0 percent, is the exact opposite: free money if repaid inside the window, which makes on time repayment of the first loan the single highest value move in this cluster.",
          "The trap to plan around is the flat formula itself. Because interest is charged on the original principal while your balance falls, every payment you make earns a higher effective return than the printed 36 percent suggests: repaying a 10,000 peso, 6 month loan early cuts charges at 3 percent of principal per month saved, an effective return far above any savings account in this series. And the silence on late fees cuts the other way: past due, your balance grows on a daily interest basis per the developer's own store replies, the 5 percent monthly SEC penalty cap applies on covered loans, and the 100 percent total line is the only published ceiling."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "Is Digido legit?",
        "a": "Yes on every publicly checkable layer: Digido Finance Corp. prints SEC Registration No. CS202003056 and Certificate of Authority No. 1272 on its site footer, info page, and Play listing operator line, the footer links to the SEC's recorded platforms list, and the app shows 5M+ downloads with developer replies to store complaints. Legit does not mean cheap: at the published maximum the effective annual cost computes to 78 to 121 percent on mid range loans. Note the iOS app is currently absent from the Philippine App Store search and the Digido name is live on another publisher's app."
      },
      {
        "q": "What is the interest rate on Digido?",
        "a": "The Play listing publishes a minimum APR of 0 percent, first online peso loan only, and a maximum APR of 36 percent per annum, with rates floating between per offer after the first 15 days. The site's info FAQ separately states regular customer rates do not exceed 1.5 percent per day, a figure that contradicts the store ceiling. Your binding number is the rate on your own offer screen before you confirm."
      },
      {
        "q": "How much can I borrow from Digido?",
        "a": "The published range is 1,000 to 25,000 pesos, with first loans capped at 10,000 and the full 25,000 available to loyal and repeating customers, over terms of 90 to 180 days. The installment loan is only available to repeat borrowers who have paid a first loan in full."
      },
      {
        "q": "What happens if I pay Digido late?",
        "a": "No late fee number is published on any Digido surface; the store listing directs you to the Disclosure Statement, and the site says no other charges apply if you pay on time. On loans inside the SEC cap window, late penalties are capped at 5 percent per month on the overdue amount and total charges can never exceed 100 percent of the principal, so a 10,000 peso covered loan can never cost more than 20,000 pesos in total. The 1 percent per day figure in one review page is published by nobody."
      },
      {
        "q": "How do I cancel a Digido loan?",
        "a": "Every loan has a cooling off period of 3 business days from signing, extended to 7 days under the First Loan For Free program. Return the full loan amount and you owe no interest, penalties, or surcharges, only reasonable or actual processing costs. After the window closes the loan is fully binding, and reapplying after a cancellation can trigger a new credit check."
      },
      {
        "q": "How do I pay a Digido loan?",
        "a": "Through your account on digido.ph by bank card or Trustly, over the counter at 7-Eleven, Cebuana, or Bayad center, at UnionBank counters, or by online banking from other banks. Cash payers print a payment order and pay at any bank, and since some transfers take about 5 days, send the proof of payment to support@digido.ph to avoid late processing."
      }
    ],
    "ctaLead": "See what your debt costs per month, free",
    "ctaSub": "A loan payment is fixed; a card minimum is a treadmill. Add your real balances and rates and see the payoff order, the interest each payment kills, and the exact month the last debt clears. Free on up to two debts, manual entry or a CSV, no bank linking, nothing to pay before you see the plan."
  },
  {
    "slug": "moneycat-loan-cost",
    "title": "MoneyCat Loan Cost: The 0% First Loan and the 11.9% Repeat Rate",
    "description": "MoneyCat publishes a 0 percent first loan and an 11.9 percent monthly repeat rate with a 145 percent maximum APR, while its own homepage publishes three different term ranges. The cost table computed, the SEC cap bands mapped, and the invented and retired numbers named.",
    "kicker": "The 0 percent first loan, and the price of the second",
    "tldr": "MoneyCat publishes a 0% interest, no fee first loan and a repeat rate of 11.9% per month with a maximum APR of 145%. Its own homepage disagrees with itself on the term: the hero says up to 180 days, the product cards say 3 to 6 months, and the FAQ says 7 to 30 days. The caps are mapped and the math checked.",
    "sections": [
      {
        "heading": "What MoneyCat publishes about its cost today",
        "paragraphs": [
          "MoneyCat Financing Inc. runs moneycat.ph, and every load-bearing number in this section was read live on the site on December 23, 2026. The hero banner promises up to 20,000 pesos, repayment of up to 180 days, money as fast as 5 minutes, and interest as low as 0%. The product cards directly below narrow that down: a loan term of 3 to 6 months, a loan amount of 500 to 20,000 PHP, interest rates of 11.9% per month, and a maximum APR of 145%.",
          "Those two blocks already disagree. A 3 to 6 month term is roughly 91 to 180 days, and the hero's \"up to 180 days\" only fits the far end of the cards' own window. The conflict deepens in the site's FAQ. The question \"How long are the terms available?\" is answered, in the site's own words: \"Our loan terms available are from 7 days up to 30 days. You may request your desired term but please note that your request is subject to approval based on our system evaluation and credit scoring.\"",
          "So on a single page, on the same day, MoneyCat publishes three term ranges: up to 180 days, 3 to 6 months, and 7 to 30 days. The binding number is the one in the Disclosure Statement the borrower receives before accepting the loan, as the site's own terms and conditions state. But a shopper comparing lenders from the public pages cannot know which term range applies, and the term changes the price dramatically at a flat monthly rate.",
          "The rate block is consistent everywhere it appears: 11.9% per month, maximum APR = 145%. The first-loan offer is also consistent: the FAQ answers \"What is the interest rate and charges?\" with \"we offer loans for our first-time borrowers with 0% interest and no processing fee,\" and repeat borrowers are pointed to the terms and conditions and the disclosure statement."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The term conflict on MoneyCat's own pages",
        "paragraphs": [
          "The 7 to 30 day FAQ answer and the 3 to 6 month product cards cannot both describe the standard product. The series has watched aggregator pages resolve this conflict for themselves, and each one resolved it differently, which is exactly why the raw pages matter.",
          "Fastloans.ph, in a review last updated December 14, 2026, tells its readers the site \"is inconsistent: the FAQ says 7 to 30 days, the calculator offers 10, 20 or 30 days, and other sections mention up to 180 days or 3 to 6 months,\" and concludes that the due date in the disclosure statement is the one that counts. That is the correct instinct, and it matches what the live pages show.",
          "Moneynow.ph, in a review with sources checked September 22, 2026, describes a homepage FAQ that \"gives terms of 65 to 180 days,\" a fourth range that does not appear anywhere on the live homepage on the December 23, 2026 read. Either the FAQ text moved between September and December or the reviewer read a different element. Both are possible; only the dated reads prove the drift, and the drift itself is the finding.",
          "There is also a retired layer. Moneynow's September read documents an older FAQ page, still live at that time but out of the menu, quoting terms of 7 to 28 days, first loans of 1,000 to 3,800 pesos, interest of up to 3% a day, an overdue rate of 3% a day, and an extension fee of 7% of the loan. On the December 23, 2026 check, that legacy FAQ address no longer serves the old content: it returns the new support hub shell, and the separate mobile app page address now serves the homepage shell. The old numbers are gone from the live site, and any guide still quoting 3% a day or a 7% extension fee is quoting a retired page.",
          "One page, four published answers across three months. None of them is invented by a competitor; all of them come from MoneyCat's own domain or from reviewers reading it."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Source and date",
            "Term range published"
          ],
          "rows": [
            [
              "moneycat.ph hero, December 23, 2026",
              "Up to 180 days"
            ],
            [
              "moneycat.ph product cards, December 23, 2026",
              "3 to 6 months"
            ],
            [
              "moneycat.ph FAQ, December 23, 2026",
              "7 days up to 30 days"
            ],
            [
              "moneynow.ph reading the same FAQ, September 22, 2026",
              "65 to 180 days"
            ],
            [
              "moneycat.ph legacy FAQ, as read September 22, 2026, page retired by December 23",
              "7 to 28 days"
            ]
          ]
        }
      },
      {
        "heading": "What the 0% first loan actually costs",
        "paragraphs": [
          "The first loan, if the offer applies and the borrower pays on the due date, costs the principal and nothing else: 0% interest and no processing fee, published in the FAQ. On a 1,000 peso first loan that is 1,000 pesos repaid. On 5,000 it is 5,000.",
          "Three boundaries matter. First, the offer is for first-time borrowers, and the approved amount may differ from the requested amount after the site's assessment, so the 0% window can arrive smaller than hoped. Second, the interest free price holds only on time. The terms and conditions, last updated October 13, 2025, warn in section 3.3 that failure to comply with repayment \"may result in the imposition of default interest, penalties, or other applicable charges,\" plus legal action and credit bureau reporting. A 0% loan that slips stops being 0%. Third, the cancel window closes at approval: the FAQ says a loan can be cancelled \"only if your application status is still under assessment,\" because proceeds transfer to the bank account immediately on approval.",
          "Fastloans warns its readers that \"late penalties can apply even on a 0% loan,\" which is a fair reading of the terms. What the public pages do not publish is the penalty rate itself. The 2026 site publishes no late fee percentage, no penalty schedule, and no fee table anywhere that this run could find. The binding numbers live in each borrower's disclosure statement."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "What a repeat loan costs at 11.9% a month",
        "paragraphs": [
          "The only public method for pricing a repeat loan is the flat monthly rate applied to the full principal for each month of the term. That is the method every page-one aggregator uses, and it reproduces their tables exactly: fastloans' 5,000 peso one month row prints 595 pesos of interest, and onlineloan's 1,000 peso ladder prints 119 per month. The table below is computed at the published maximum of 11.9% per month, flat on the principal, across the site's published amount range and both published term windows.",
          "The monthly payment divides each total by the months: a 1,000 peso loan over 3 months is 452.33 pesos monthly; 20,000 over 6 months is 5,713.33 monthly. If the borrower's disclosure statement prices interest on the declining balance instead, the totals fall below these figures. If it adds fees, they rise. The disclosure statement governs; this table is the ceiling the public numbers imply.",
          "Two effective-rate facts matter for comparing lenders. At one month, the flat 11.9% is the true monthly rate: 11.9% of principal, compounding at monthly rest to an effective annual of 285.4%. At longer terms the flat method quietly gets worse per peso of time: on a 6 month loan the same 11.9% flat rate implies an internal rate of about 17.97% per month on the declining balance, 626.3% effective annual, because the borrower carries the full interest charge on money already repaid. A 3 month loan implies 16.97% monthly, 555.8% effective annual. Those are computed figures from the published inputs, and they are the honest way to compare a MoneyCat repeat loan against a card or another app."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null,
        "table": {
          "headers": [
            "Amount",
            "1 month total (interest)",
            "2 months total (interest)",
            "3 months total (interest)",
            "6 months total (interest)"
          ],
          "rows": [
            [
              "500 pesos",
              "559.50 (59.50)",
              "619.00 (119.00)",
              "678.50 (178.50)",
              "857.00 (357.00)"
            ],
            [
              "1,000 pesos",
              "1,119.00 (119.00)",
              "1,238.00 (238.00)",
              "1,357.00 (357.00)",
              "1,714.00 (714.00)"
            ],
            [
              "2,000 pesos",
              "2,238.00 (238.00)",
              "2,476.00 (476.00)",
              "2,714.00 (714.00)",
              "3,428.00 (1,428.00)"
            ],
            [
              "5,000 pesos",
              "5,595.00 (595.00)",
              "6,190.00 (1,190.00)",
              "6,785.00 (1,785.00)",
              "8,570.00 (3,570.00)"
            ],
            [
              "10,000 pesos",
              "11,190.00 (1,190.00)",
              "12,380.00 (2,380.00)",
              "13,570.00 (3,570.00)",
              "17,140.00 (7,140.00)"
            ],
            [
              "20,000 pesos",
              "22,380.00 (2,380.00)",
              "24,760.00 (4,760.00)",
              "27,140.00 (7,140.00)",
              "34,280.00 (14,280.00)"
            ]
          ]
        }
      },
      {
        "heading": "The published 145% APR and what the math says",
        "paragraphs": [
          "The product card's \"maximum APR = 145%\" sits oddly beside its own 11.9% per month. Eleven point nine percent monthly sums to a simple nominal annual of 142.8%, which rounds to the published 145% only loosely, and compounds to 285.4% effective if the rate is charged monthly on the outstanding balance. Under the flat method the mismatch is worse: the site's own 3 to 6 month window implies nominal APRs of about 203.6% at 3 months and 215.6% at 6 months, far above the published 145% line.",
          "The most generous reading is that the 145% figure describes the one month case with rounding headroom. Whatever the intent, the published pair of numbers cannot both hold across the published term range, and a borrower comparing APRs across lenders should know the 145% is the floor of what the published rate structure implies, not the ceiling. The disclosure statement's computed APR is the number that counts."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "The SEC cap that brackets the repeat rate",
        "paragraphs": [
          "SEC Memorandum Circular No. 14, series of 2025, in force since April 1, 2026, caps small online loans: for loans of 10,000 pesos or less with terms up to four months, nominal interest is capped at 6% per month, effective interest including fees at 12% per month, late penalties at 5% per month, and total interest, fees, and charges at 100% of principal. The caps were verified in the series' Digido guide on December 22, 2026, and the mapping logic is reused here per the reuse rule.",
          "Against those caps, the published repeat rate of 11.9% per month is about twice the 6% nominal monthly cap. Whether an individual loan falls inside the band depends on the approved amount and term in the disclosure statement: at 10,000 pesos or less over one to four months, a repeat loan at the published rate would exceed the nominal cap if the full band applies; at 10,001 to 20,000 pesos the amount alone sits outside the band, and at 7 to 30 day terms every cap in the band is comfortably avoided. The flat interest at three months is 35.7% of principal and at four months 47.6%, both inside the 100% total cost cap, so the binding constraint inside the band is the nominal rate, not the total.",
          "This is stated as a mapping of published figures against published caps, not an accusation: the disclosure statement for each loan is the binding document, and MoneyCat's FAQ directs repeat borrowers to it for exactly this reason."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Fees beyond interest: what is and is not published",
        "paragraphs": [
          "The live site publishes a fee schedule for exactly one borrower: the first-timer, at zero. Everything else is delegated to the disclosure statement. Two fee names exist only in secondary coverage. Moneynow's September read reports that the site's calculator shows a \"premium\" and a \"grace period fee,\" describing the premium as a bundled telemedicine service priced nowhere public. Fastloans' December read publishes the grace period fee at 77 pesos. On the December 23, 2026 read of the live site, neither figure appears on any reachable page; the calculator itself sits behind the application flow. Both are recorded here as published by those reviewers, unverified at primary.",
          "Moneynow also reports, from borrower accounts on Reddit, an extension cost of around 1,500 pesos per 15 days in one case, and describes MoneyCat as offering no instalment plans. Those are attributed reports, not published rates, and they are stated here as such. The one fee-adjacent fact the live site does publish is the payment rail: repayment runs through DragonPay, with QR PH selected by default, payable from GCash, PayMaya, or another mobile banking app by scanned or saved QR code, plus e-wallet, bank transfer, and over the counter channels."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Late payment on a MoneyCat loan",
        "paragraphs": [
          "The live terms warn that late repayment \"may result in the imposition of default interest, penalties, or other applicable charges\" and credit bureau reporting, and the FAQ adds that paying on time or early \"will keep you away from additional charges, increase your credit score and give you better conditions for your next loan,\" with the exact payoff amount viewable in the account on the payment day. The penalty percentage itself is not published anywhere public on the December 23, 2026 site.",
          "The secondaries fill the picture with attributed borrower reports. Moneynow, sources checked September 22, 2026, quotes MoneyCat's payment page warning \"In case of late payment, your interest rate will increase!\" and relays Reddit accounts of a 1,000 peso balance becoming about 2,080 pesos in roughly a week, a 6,000 peso loan reaching about 18,000 after 28 days, and disbursements below face value in some cases. These are borrower claims carried by a reviewer, recorded as reported, not verified. The warning they attach to is real: at a daily rate anywhere near the retired 3% a day figure, a short loan compounds brutally, which is why the disclosed penalty terms deserve a read before signing, not after.",
          "The SEC cap book gives the outside boundary for small loans: penalties capped at 5% per month and total cost capped at 100% of principal inside the band. Outside the band, on amounts above 10,000 pesos, no published cap applies to MoneyCat's product beyond the general law."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Is MoneyCat legit?",
        "paragraphs": [
          "The registered entity checks out at primary sources. The site footer and the terms and conditions name MoneyCat Financing Inc., SEC Registration No. CS201953073, Certificate of Authority No. 1254, registered address Unit 2A, 17th Floor, Robinsons Cybergate Center 3, Pioneer Street, Mandaluyong City, doing business as MoneyCat.Ph and One Click Money.Ph. The terms state the company \"is listed among the authorized Financing and Lending Companies with Online Lending Platforms, in compliance with SEC Memorandum Circular No. 19, Series of 2019, as of November 2, 2021, and updated as of March 18, 2025.\" The footer carries a BIR registration seal and an NPC seal image, support at 0917 152 7089, 6:00 AM to 10:00 PM daily. Fastloans publishes the same contact number with hours of Monday to Friday, 9 AM to 6 PM, which contradicts the live footer's daily 6 AM to 10 PM line; the footer is the primary.",
          "There is a count conflict in the recorded platform names. Fastloans and onlineloan list two recorded platforms, MoneyCat.ph and One Click Money.ph. Moneynow, citing an SEC freedom of information response, lists four: MoneyCat.ph, One Click Money.ph, OCM, and Cash2U. The SEC's own list sits behind a bot wall to scripts on the verification date, so the conflict stands as published, with the four name version carrying the SEC FOI citation.",
          "The sharper legitimacy fact runs the other way: MoneyCat's name is heavily impersonated. A SEC public advisory posted May 13, 2026, \"On the Unauthorized Use of the Company Name of MoneyCat Financing Inc by Fake Facebook Pages and Unregistered Online Lending Platform,\" names fourteen fake Facebook pages, including pages styled \"Moneycat Financing Inc.,\" \"MoneyCat App,\" \"MoneyCat Online,\" \"MoneyCat Philippines,\" and \"MoneyCat Chat Support,\" and an unregistered online lending platform called \"Moneycat.ph - Quick Peso Loan\" that was reportedly downloadable through the Apple App Store. The advisory, verified in full from the SEC's own PDF on the verification date, states the pages and the app are not owned, operated, controlled, authorized, endorsed, or affiliated with MoneyCat Financing Inc., and gives the SEC hotline 14732 and the iMessage portal for reports. An earlier February 2026 SEC advisory, carried by the Daily Tribune on February 25, 2026 and by fastloans, listed a fake \"Moneycat Financing Inc\" Facebook page among flagged pages.",
          "For a borrower, the practical test is narrow: apply only through moneycat.ph or oneclickmoney.ph, expect disbursement only into a bank account in your own name, never pay a fee to release a loan, and treat every \"MoneyCat\" app icon and Facebook page as hostile until proven otherwise."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Where the app question stands",
        "paragraphs": [
          "The terms and conditions define an \"App\" as \"the Android or IOs based mobile application of the Lender,\" but on the December 23, 2026 read, the live site's only app call to action is a direct APK download link that redirects to the company's own download host. No Google Play listing link appears on the site's pages, and a Play Store web search for the brand surfaced no MoneyCat listing among the app results served from the Philippines view on the verification date. The iTunes Search API for the Philippines returned nine loan apps for the brand name, none published by MoneyCat Financing Inc.",
          "The secondaries agree and add history. Moneynow, in September 2026: \"the real MoneyCat currently has no app in either store. Its Play Store app is gone, its iPhone link is dead, and its site asks Android users to download an APK and turn off Play Protect.\" The same review documents a former Google Play listing, as archived in February 2025, that published a maximum APR of 36% and a 250 peso processing fee, with a worked example of 20,000 pesos over six months costing 30,000 pesos, a total its own 36% annual line cannot reconcile; archived figures are stated as archived. The one \"Moneycat\" iOS app the SEC has flagged in an advisory is the fake \"Moneycat.ph - Quick Peso Loan\" from the May 2026 advisory.",
          "The Android APK request to disable Play Protect is itself a caution sign, as moneynow notes: the step that installs the real app is the same step that disables the store's scanner. The safer route the public pages themselves support is the website flow on a browser, no install required."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "How approval, disbursement, and repayment work",
        "paragraphs": [
          "The site's four steps, verified live: sign up with an OTP confirmation by SMS or automated voice call; a call for approval with the SMS decision arriving within about 10 minutes after the call, as fast as 5 minutes overall and a maximum of 24 hours; money transferred to the borrower's bank account within 10 minutes of approval, with the timing \"from 5 mins after approval to 6 PM on the following banking day\" depending on the bank; and repayment through DragonPay. The eligibility block: from 22 years old, Filipinos currently living in the Philippines, employed individuals and selected professionals. The documentary list on the how to get page: any valid document, a phone number, and a bank account in your name, with the homepage's general list adding proof of income, proof of address, and bank statements.",
          "Two product rules from the FAQ deserve weight. Disbursement is bank only: \"we only deposit loan proceeds to a bank account under your name,\" with the site suggesting opening an account through a mobile app such as UnionBank's if needed. And rejection is a month long wait: \"You can re-apply again after 30 days.\" The loan cannot be cancelled once approved, only while still under assessment."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "Requirements and eligibility, compact",
        "paragraphs": [
          "The requirements intent, in one place: age 22 or older; Filipino residency in the Philippines; employment or a selected profession; one valid government ID plus the document set above; an active mobile number in the borrower's name; a bank account in the borrower's own name for both disbursement and, through DragonPay's rails, repayment. First loans start at 500 pesos and the approved amount may come in lower than requested. On time repayment is the published path to larger amounts and better conditions."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      },
      {
        "heading": "How MoneyCat's published numbers sit against the series' dated verifications",
        "paragraphs": [
          "At the published maximum, a MoneyCat repeat loan is the most expensive credit this series has priced from a live Philippine lender's own pages: 11.9% monthly flat, 285.4% effective annual at one month, and implied nominal APRs above 200% at the longer published terms. The comparisons, each from its own dated verification: a GCash GLoan runs 1.59% to 6.99% monthly on the declining balance plus a 3% to 5% fee deducted from proceeds, guide 29, December 2026; GCredit runs 5% to 7% monthly per GCash's help center with CIMB's disclosure sheet at 3% to 7%, guides 10 and 29; Cashalo's published structure and cap bands are in guide 48, December 2026; Digido's maximum is 3% of principal per month flat plus a 250 peso fee on a 15 day interest free first loan, guide 49, December 2026; Tala's maximum APR was verified at 141.76% on October 17, 2026 in guide 10; and a Philippine credit card at the BSP's 3% monthly ceiling computes to a 42.58% effective annual, guide 40, December 2026. The one MoneyCat product that beats them all is the one it gives away: a 0%, fee free first loan repaid on the due date is cheaper than every alternative on this list, which is precisely what makes the second loan's price worth reading before, not after."
        ],
        "bullets": null,
        "numbered": null,
        "subheadings": null
      }
    ],
    "faq": [
      {
        "q": "Is MoneyCat legit?",
        "a": "Yes, as a registered lender: MoneyCat Financing Inc., SEC Registration No. CS201953073, Certificate of Authority No. 1254, doing business as MoneyCat.ph and One Click Money.ph, self described in its terms as on the SEC's list of authorized financing and lending companies with online lending platforms as of November 2, 2021, updated March 18, 2025. The name is heavily faked, though: a SEC advisory posted May 13, 2026 names fourteen fake Facebook pages and a fake App Store lending app using the MoneyCat name, so verify you are on moneycat.ph before entering anything."
      },
      {
        "q": "What is MoneyCat's interest rate?",
        "a": "The published repeat rate is 11.9% per month with a published maximum APR of 145%, and the first loan for first-time borrowers is published at 0% interest with no processing fee. At the flat method the 11.9% computes to 142.8% simple nominal annual and 285.4% effective annual at monthly rest, and the site's own 3 to 6 month window implies nominal APRs of roughly 204% to 216%, so the disclosure statement's computed figure is the one to trust."
      },
      {
        "q": "How long is a MoneyCat loan term?",
        "a": "The live homepage disagrees with itself: the hero says up to 180 days, the product cards say 3 to 6 months, and the FAQ says 7 days up to 30 days, with reviewers recording still other ranges earlier in 2026. The binding term is the one in the disclosure statement issued before you accept the loan."
      },
      {
        "q": "How much can I borrow from MoneyCat?",
        "a": "The published range is 500 to 20,000 pesos, and the site warns that the approved amount may differ from the requested amount after its system assessment. First-time borrowers typically start near the bottom of the range; on-time repayment is the published path to larger amounts."
      },
      {
        "q": "What happens if I pay a MoneyCat loan late?",
        "a": "The live terms warn of default interest, penalties, other applicable charges, legal action, and credit bureau reporting, but the penalty rate is not published on any public page as of the December 23, 2026 read. For loans of 10,000 pesos or less and terms up to four months, SEC Memorandum Circular No. 14 caps penalties at 5% per month and total cost at 100% of principal; the exact figures for your loan are in its disclosure statement."
      },
      {
        "q": "Does the 0% first loan offer have a catch?",
        "a": "The published catch is timing: the 0% interest and no processing fee hold only if you repay on the due date, and the terms warn that late payments attract default interest and penalties even though the penalty percentage is not public. The cancel window also closes at approval, since proceeds transfer to your bank account immediately, so read the disclosure statement before you accept, not after."
      }
    ],
    "ctaLead": "See what your debt costs per month, free",
    "ctaSub": "A loan payment is fixed; a card minimum is a treadmill. Add your real balances and rates and see the payoff order, the interest each payment kills, and the exact month the last debt clears. Free on up to two debts, manual entry or a CSV, no bank linking, nothing to pay before you see the plan."
  },
];
