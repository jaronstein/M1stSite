---
layout: layouts/article.njk
title: "How to Prioritize Experiments: A Framework for E-Commerce"
date: 2026-02-12
author: Justin Aronstein
description: "Score every test idea on revenue reach, evidence and value to the shopper, then hold 30% of your slots for big swings. Free scoring template included."
podcast_episode_id: 2357405
inline_cta: experimentation
---

To prioritize experiments, score every idea on three things: how much of your revenue it touches, how strong the evidence behind it is, and how much value it adds for the shopper. Multiply the three. Park anything that touches less than 60% of revenue, run the highest scores first, and hold about 30% of your slots for big swings.

[**Download the free scoring template (Excel, works in Google Sheets)**](/files/Experiment-Prioritization-Template.xlsx). Add your ideas and it ranks the backlog for you.

| Question | How to score it |
|---|---|
| How much revenue does it touch? | The share of your revenue, from 0% to 100%. Under 60% gets parked. |
| How good is the evidence? | 1 for an opinion, up to 4 for a past winning test |
| What does it do for the shopper? | 1 for less friction, up to 3 for more value |
| Is it a big swing? | Not scored. Big swings get 30% of your slots. |

## Why most experiment backlogs fail

If you’re running a brand doing $20M or $50M, you know the drill. Your backlog isn't a strategy; it’s a graveyard of good intentions. You’ve got the CEO who saw a cool widget on a competitor’s site at 2 AM, the Lead Engineer who is obsessed with a technical spec no customer understands, and a Marketing team that thinks a new font is going to save the quarter.

Most agencies will tell you to "just test everything." They’ll sell you a retainer, run sixteen color-change tests on a button nobody clicks, and send you a pretty slide deck at the end of the month that says a whole lot of nothing.

At Mobile1st, we stopped playing that game. We realized that if we wanted to actually move the needle for brands in that $3M to $100M "growth trap," we had to stop being "yes men" and start being the bouncers of the roadmap. We prioritize experiments like we’re triaging a battlefield. If it doesn’t meet the criteria, it doesn’t get on the site. Period.

Here is exactly how we decide what lives and what dies.

## The four rules for prioritizing experiments

### Rule 1: The 60% Revenue Floor (The "Who Cares?" Filter)
I’m going to say the unsaid: Most of the stuff your team wants to change simply doesn't matter.

If an experiment only impacts a tiny corner of your site, like a "refer-a-friend" link buried in the footer or a specialized landing page that gets 2% of your traffic, we don’t care. I don’t care how "strategic" it feels.

At Mobile1st, if an experiment doesn't touch at least 60% of your total revenue flow, it goes to the bottom of the pile. We call this the "Who Cares?" filter.

Why 60%? Do the math on a $50M brand. A 5% lift on pages that touch 10% of revenue is worth $250,000 a year. The same 5% lift on pages that touch 85% of revenue is worth more than $2.1 million. Same win, same three weeks of development time, eight times the money. You need to be hunting where the money is. We look at the checkout flow, the high-traffic PDPs, and the global navigation. If it doesn't have the scale to actually change your bank account balance, we aren't touching it.

**How to score it:** use the share of revenue that comes from sessions that saw the page or element. In GA4, build a segment of sessions that viewed the page, then divide its purchase revenue by your total.

### Rule 2: The Hierarchy of Insights (Data Over Ego)
The second way we kill bad ideas is by looking at the quality of the insight behind them.

Every brand has a "Random Idea Generator." Usually, it’s the person with the highest salary in the room. They say, "I think we should move the search bar."

We don't care what you "think." We care about our Hierarchy of Insights. (If you haven't seen it, read [the Hierarchy of E-Commerce Insights](/news/the-hierarchy-of-e-commerce-insights/).)

If your "insight" is just an opinion, it’s at the bottom. If it’s a best practice from a blog post? Still at the bottom. But if you show me a heat map where users are rage-clicking a non-functional element, or a user recording where a customer literally says, "I can't find the shipping price," now we’re talking. If we have already tested a similar concept on a different part of the site, we make the experiment important. That is the best insight we could ever ask for.

When you have high-quality insights, that experiment jumps to the top of the stack. We aren't testing to see "if" something works; we're testing to solve a problem we *know* exists.

**How to score it:** give each idea the number for the best evidence you have.

| Score | Evidence |
|---|---|
| 1 | An opinion, a best practice or an AI summary |
| 2 | Analytics, click maps or session recordings |
| 3 | Customer feedback, surveys or user testing |
| 4 | A past winning test on the same insight |

<div id="inline-cta-anchor"></div>

### Rule 3: The 70/30 Split (Optimization vs. Transformation)
This is where most experimentation programs go to die: they get stuck in the "Optimization Loop."

You change a headline. You move a picture. You tweak a button color. You get a 1% lift here and a 2% lift there. It feels good, but it doesn't change the trajectory of the business.

We believe that 70% of your [experiments](https://throughlinecr.ai/glossary/ab-test) should be optimization. You have to protect the house. You have to keep refining the current experience to squeeze every cent out of your traffic.

But the other 30%? Those need to be "Business Changing Opportunities."

These are the big swings. The experiments that challenge your entire business model or how you present your value proposition. These are the tests that make people in the office nervous.

**How to use it:** don't score this one. Label each idea "optimization" or "big swing," then fill the two groups separately. With ten slots, run your seven best optimizations and your three best big swings. Otherwise the safe little tests win every time.

I once had a Lead Engineer try to kill an experiment because he thought the specs he wrote were the hero of the page. He spent months on the cooling fins of a product. I told him nobody cared about the fins; they cared if it would fit in their car. We deleted his "innovative" specs and replaced them with a "What's in the Box" list. [RPV](https://throughlinecr.ai/glossary/revenue-per-visitor) went up 23%. That wasn't just an optimization; it was a realization that the way the company talked about itself was wrong.

### Rule 4: Value Over Speed (The Anti-Friction Rule)
Here is where we really start to piss off the "CRO Gurus."

For the last decade, the industry has been obsessed with "reducing friction." Every blog post tells you to make the checkout faster, remove steps, and get them to the "Thank You" page in three seconds.

We do the opposite. If an experiment is just about reducing friction to help people get to checkout faster, we deprioritize it.

Wait, what?

Think about it: Making a bad experience faster just helps people leave your site sooner. Speed doesn't build brands. *Value* builds brands.

If an experiment improves the *perceived value* of your product or helps a customer find the *exact right product* for their specific needs, it goes straight to the top of the priority list. We want to spend our time helping the customer understand why they should pay you full price, not just making it easier for them to click "Buy" on something they aren't sure about.

Similarly, if we can personalize the experience for almost all users—not just a tiny segment—we do everything we can to test that right away. Personalization that scales is a revenue multiplier. Our [Data-Driven Experimentation](https://mobile1st.com/#products) program is built around exactly this prioritization framework.

Stop worrying about making the "Buy" button 0.2 seconds faster. Start worrying about why the customer is hovering over it and not clicking. Are they confused? Do they feel the value? Do they know this is the right version for them? Solve for value, and the conversion will follow.

**How to score it:** give a 1 if the idea only makes buying faster or changes how something looks. Give a 2 if it answers a question or removes a doubt. Give a 3 if it shows the shopper why the product is worth the price or helps them find the right one.

## How to score your experiment backlog

Multiply the three numbers:

**Score = share of revenue × evidence × value to the shopper**

The highest possible score is 12. Here is a made-up backlog for a brand that can run six tests this quarter, which means four optimizations and two big swings.

| Test idea | Revenue | Evidence | Value | Score | Decision |
|---|---|---|---|---|---|
| Roll the winning comparison table out to every product page | 85% | 4 | 3 | 10.2 | Run |
| Guided product finder in the navigation (big swing) | 70% | 3 | 3 | 6.3 | Run |
| Shipping cost and delivery date on the product page | 85% | 3 | 2 | 5.1 | Run |
| One-page checkout | 100% | 2 | 1 | 2.0 | Backlog |
| Spin-to-win popup a competitor has | 90% | 1 | 1 | 0.9 | Backlog |
| Custom landing page for one influencer | 2% | 2 | 3 | 0.1 | Park |

Look at the one-page checkout. It touches every dollar you make and it still loses, because all it does is make buying faster. The CEO's popup loses because nobody has any evidence for it. You don't have to argue with the CEO. You show them the score and ask what evidence would raise it.

Development time is not in the score. A cheap test of a bad idea is still a bad idea. Use it to break ties: when two ideas score the same, run the quicker one first.

[**Get the template**](/files/Experiment-Prioritization-Template.xlsx) with the full sample backlog, the dropdowns and the ranking already built.

## How this compares to ICE, PIE, RICE and PXL

You may already use one of these. They all beat arguing in a meeting.

| Framework | What it scores | Where it falls short for e-commerce |
|---|---|---|
| ICE | Impact, confidence, ease | You guess the impact, which is the thing the test is supposed to tell you |
| [PIE](https://www.practicalecommerce.com/Use-the-PIE-Method-to-Prioritize-Ecommerce-Tests) | Potential, importance, ease | Potential is still a judgment call |
| [RICE](https://www.productplan.com/glossary/rice-scoring-model) | Reach, impact and confidence, divided by effort | Built for product roadmaps, and dividing by effort favors small, easy work |
| [PXL](https://cxl.com/blog/better-way-prioritize-ab-tests/) | Mostly yes or no questions about evidence and visibility | More objective, but it asks about page traffic, not how much revenue the page touches |

The big difference is that nobody has to predict the lift. You look up the revenue, you name the evidence, and you say what the shopper gets out of it.

## Re-score after every test

A backlog goes stale the moment a test ends. When a test wins, every idea built on the same insight moves up to a 4. When one loses, ask whether the evidence was weaker than you thought, and lower the ideas that lean on it.

Do it once a month, and delete what has sat at the bottom for two quarters. If you want help with the sorting, here is [how to use AI to run your experimentation program](/news/how-to-use-ai-to-run-your-experimentation-program/).

## The cold truth
If you’re leading an e-commerce team right now and you’re still building your plans around "hacks" and "speed tricks," you're playing a game you've already lost. The "vending machine" era of e-commerce—where you put a dollar in Meta and get three out—is dead.

You win now by being more disciplined than your competition. You win by being the person who says "no" to the low-impact friction tweaks so you can say "yes" to the 60% revenue drivers and the big value-based swings.

If you’re tired of the "invisible grind" of running tests that don't matter and managing an agency that’s just a "yes man" for your CEO’s bad ideas, maybe it’s time for a different approach.

We aren't here to be your friends in the boardroom. We're here to be the ones who tell you when your baby is ugly so we can help you build something that actually grows.

Let’s stop "optimizing" and start winning.

**Ready to grow RPV by prioritizing the right experiments **[**Reach out**](https://www.linkedin.com/in/justinaronstein/)**.**
