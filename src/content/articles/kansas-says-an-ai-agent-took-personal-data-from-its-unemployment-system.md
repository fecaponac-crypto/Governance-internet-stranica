---
title: "Kansas says an AI agent took personal data from its unemployment system amid attacks on dozens of states"
date: 2026-12-21
updated: 2026-12-29
dek: "Anyone who claimed unemployment benefits in Kansas between July 2018 and 9 December 2026 may be affected. The governor has declared a disaster emergency, and Missouri and Maryland have declared emergencies of their own."
whyItMatters: "The exposure window in Kansas covers more than eight years of claims, including Social Security numbers and bank details, although the state currently pays about 7,000 people. How long an old record stays in a live, internet-facing system decides how many people a breach reaches. Teams should check which historical personal data their online portals can still query, how unusual bulk reads are detected, and how essential services would run if a portal had to be shut down for weeks."
categories: [security, privacy, ai-governance]
institutions: []
whoShouldCare: ["CISO", "DPO", "Records managers", "Public sector IT leaders"]
importance: 4
type: "Announcement"
region: "US"
whatToCheck:
  - "List internet-facing systems that can still query personal data from closed or old cases, and move or delete what is past its retention period."
  - "Check whether bulk or unusually fast reads of personal records trigger an alert, including when they come through a vendor-managed system."
  - "Test how an essential service would keep running if its online portal were taken offline for several weeks."
sources:
  - name: "WIBW"
    title: "KDOL: Personal information may have been accessed in AI-driven cyberattack"
    url: "https://www.wibw.com/2026/12/21/kdol-personal-information-may-have-been-accessed-ai-driven-cyberattack/"
  - name: "Lawrence Journal-World"
    title: "Gov. Kelly declares state of disaster related to cyberattack on unemployment website; personal information was accessed, officials say"
    url: "https://www2.ljworld.com/news/state-government/2026/dec/21/gov-kelly-declares-state-of-disaster-related-to-cyberattack-on-unemployment-website-personal-data-perhaps-hacked/"
  - name: "Office of Missouri Governor Mike Kehoe"
    title: "Governor Kehoe Signs Executive Order Declaring a State of Emergency to Further Defend Missourians Against Cyber Attacks"
    url: "https://governor.mo.gov/press-releases/archive/governor-kehoe-signs-executive-order-declaring-state-emergency-further"
    primary: true
  - name: "CBS News"
    title: "Cyberattacks are halting some state unemployment payments"
    url: "https://www.cbsnews.com/news/cyberattacks-shut-state-unemployment-systems-benefits/"
  - name: "PBS News / Associated Press"
    title: "Cyberattacks hit unemployment claims and government payroll systems in multiple states"
    url: "https://www.pbs.org/newshour/nation/cyberattacks-hit-unemployment-claims-and-government-payroll-systems-in-multiple-states"
  - name: "The Record (Recorded Future News)"
    title: "Wyoming latest state to declare state of emergency after series of cyber intrusions"
    url: "https://therecord.media/wyoming-state-government-cyberattacks"
  - name: "BleepingComputer"
    title: "Wyoming declares state of emergency after flood of cyberattacks"
    url: "https://www.bleepingcomputer.com/news/security/wyoming-declares-state-of-emergency-after-flood-of-cyberattacks/"
related: [uk-government-confirms-ai-enabled-cyber-attack-forced-dwp-to-take-bene, hunt-io-says-ai-agents-ran-much-of-a-hacking-campaign-against-130-us-a]
card:
  figure: "2018–2026"
  caption: "Period of Kansas unemployment claims whose personal data an AI agent may have accessed"
---

The Kansas Department of Labor said on **21 December 2026** that an AI agent had accessed its unemployment insurance system and obtained "some degree of personal information". Anyone who filed a claim **between 1 July 2018 and 9 December 2026** may be affected. The data may include names, dates of birth, contact details, Social Security numbers and bank details.

The department noticed suspicious activity on 7 December and took the system offline the next day. It says it has found no sign of altered claims, account takeovers or fraudulent claims. It will write to those potentially affected and offer free credit monitoring. Governor Laura Kelly declared a disaster emergency the same day.

The attack is part of a wider wave. Kansas officials put the number of affected states at 30, while the Wall Street Journal, cited by CBS News, reported almost 40. Consequences differ:

- **Missouri** declared a state of emergency over AI-driven incidents but says its systems have had no recent data breach.
- **New Jersey** found 112 people whose information was compromised.
- **South Carolina** reported unauthorised access to data on about 2,400 people.
- **Maryland** declared an emergency and took its system offline.

**Update, 29 December:** On 28 December, **Wyoming became the fourth state to declare an emergency** over cyber-attacks this month, after Maryland, Missouri and Kansas. Governor Mark Gordon confirmed that some personal information was taken; the investigation has not yet established how much. The state's technology director said the two latest attacks, on 20 and 25 December, were assisted by AI. Wyoming's unemployment insurance portal was not affected.

*Editor's note: We could not open the Kansas authorities' own websites, so their statements are taken from local media. Who was behind the attacks, and whether they are all connected, has not been confirmed.*
