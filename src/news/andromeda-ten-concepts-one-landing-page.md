---
layout: layouts/article.njk
title: "Andromeda Wants Ten Different Ads. You're Sending All Ten to One Page."
date: 2026-12-03
author: Justin Aronstein
description: "Since Meta's Andromeda update, the advice is to ship genuinely different creative concepts so Meta can find a different buyer for each. Follow that logic one more step and it lands on your landing page."
og_image: https://throughlinecr.ai/img/video-andromeda-explained.jpg
# The video shows at the top of the article once youtube_id is set (the 11 characters after watch?v=).
video:
  youtube_id: "mRgE0W4XdAw"
  title: "Meta Andromeda Explained: You're Sending 10 Ads to 1 Page"
  description: "How Meta Andromeda picks which ad each person sees, what happens when ten different ads all land on one page, and which page to fix first."
  thumbnail: https://throughlinecr.ai/img/video-andromeda-explained.jpg
  uploaded: "2026-12-29"
  seconds: 294
---

Your agency has a new slide. It says Andromeda changed everything, creative is the new targeting, and you need more concepts. Really different ones. A founder video, a problem-and-fix static, a review montage, the price angle, the gift angle.

The slide is mostly right. Then every one of those concepts links to the same product page you've had since the theme went in.

## What Meta actually says Andromeda is

Andromeda is the first stage of Meta's ad delivery. Meta's [engineering team describes it](https://engineering.fb.com/2024/12/02/production-engineering/meta-andromeda-advantage-automation-next-gen-personalized-ads-retrieval-engine/) as the retrieval step: from tens of millions of eligible ads, it picks a few thousand candidates for one person, and later ranking models choose what actually shows. Meta says it built the system for exponential growth in the number of ads, and points at its own generative AI tools, which more than a million advertisers used to make over 15 million ads in a single month back in 2024. The [newer version](https://engineering.fb.com/2026/10/28/ml-applications/meta-andromeda-next-gen-ads-retrieval-gpu-co-design/), described in October 2026, calls Andromeda a personalized ads retrieval engine and says those tools have since produced hundreds of millions of new ads.

Meta is careful about what it won't say. Asked about creative, a Meta spokesperson told [Marketing Brew](https://www.marketingbrew.com/stories/meta-ad-creative-diversification-best-practices-advertiser-approach) the guidance is to "diversify your creative, test, and let the system optimize." She also declined to say how the ranking models treat any single creative.

So the strong version of the slide comes from the people who read the tea leaves. Jon Loomer's [guide to creative diversification](https://www.jonloomer.com/meta-andromeda-creative-diversification/) argues that diversified creative now does much of the work audience targeting used to do, and that small tweaks to one ad don't count. One agency buyer in the same piece says Meta has been telling advertisers that two ads with the same look or the same opening hook get treated as basically one ad. Put together: you hand Meta ten different ideas, and it goes looking for the person each idea works on.

I believe that. We wrote a version of it ourselves in [You've only made 20% of the Meta creative you need](/news/youve-only-made-20-percent-of-the-meta-creative-you-need/) and in [How to tell if your 100 Meta ads are really just one ad](/news/how-to-tell-if-your-100-meta-ads-are-really-just-one-ad/).

## Follow it one more step

If the founder video finds the person who wants a story, and the price static finds the person who wants a deal, those are two different people. Meta did real work to tell them apart. It used everything it knows about them to decide which idea to show which one.

Then both of them tap, and both land on the same page.

That page was written before any of the ten concepts existed. It speaks to whoever the brand pictured when it built the theme. The founder story is nowhere on it, and the review the montage was built around sits below three rows of product cards. Whatever made each person click, the page makes them hunt for it, or it's just gone.

On our homepage we show one skincare brand's account: 625 ads in 30 days, sending people to 22 pages, with 73% of the ad spend landing on two of them. Most of the money behind 625 different promises arrived at two pages, each built for everyone.

Meta's targeting got more precise. The page stayed exactly as precise as it was.

## A few people got here first

I'd love to call this a new idea.

Daphne Tideman's [Andromeda guide on convert.com](https://www.convert.com/blog/growth-marketing/meta-andromeda-cro-guide/), from February, says the traffic hitting your page is no longer random, because Meta has already sorted people by which creative it showed them. She tells you to treat creative and the landing page as one loop and to match each ad's destination to its intent. Her example splits one ad set: the bottom-of-funnel statics go to product pages, the videos go to a landing page. [Maker](https://www.maker.co/meta-ad-landing-page), which sells page variants, calls the single generic destination a post-click bottleneck and suggests changing the headline, proof and offer per campaign.

And our own April post, [Your ads made a promise, your landing page broke it](/news/your-ads-made-a-promise-your-landing-page-broke-it/), said nobody talks about the one-page problem. That was two months after Convert published. So, yeah. Somebody was talking about it.

## Where they stop

Both of them stop one level too high.

Tideman's fix sorts ads into a couple of buckets by intent and sends each bucket to a page you already own. Maker builds a variant per campaign. Both are improvements over everything going to the homepage. Neither matches how Andromeda is supposed to work.

The advice everyone takes from Andromeda works at the level of the ad. Your ten concepts sit in the same ad set, often in the same campaign, and Meta chooses between them person by person. A page per campaign is a page for the average of ten ideas the system just spent its compute pulling apart. A page per intent bucket is two averages.

If you take the diversification advice seriously, [the page has to know which concept someone clicked](https://throughlinecr.ai/answers/meta-andromeda-landing-page) and say what that concept said. The founder video's visitors see the founder's story near the top. The price static's visitors see the price they were promised before the first scroll. The buy box and checkout stay put. Each ad gets its own first screen.

That's where the argument ends up if you carry it past the ad account. Ten concepts means ten versions of the first thing a visitor reads. We worked through what that looks like on a real collection page in [Two ads, one landing page](/news/two-ads-one-landing-page/), where one page was right for one ad and wrong for the other, the same week.

## Why the page never keeps up

Because it's a pain to do by hand. Ten concepts per product, refreshed every few weeks because fatigue is the other half of the Andromeda advice. Every refresh means a new page variant from a site team that never sees the ads, a dev ticket, a QA pass, and a test. By the time the page ships, the ad that needed it has been turned off.

So teams ship the creative and leave the page. The creative side got a machine that sorts people by idea. The page side got whatever the last theme update did.

## Check yours

Open Ads Manager. Count the genuinely different concepts running for your best-selling product, by the reason to buy each one leads with (that's your [creative diversity](https://throughlinecr.ai/glossary/creative-diversity) count, and it's usually a lot smaller than the ad count). Then count how many different first screens those clicks land on.

If the first number is bigger than the second, Andromeda is doing its half and your page is skipping its half. If the numbers match, send it to me. I want to see it.

The fastest way to see the gap for your own account is a free [ad gap report](https://throughlinecr.ai/report): it reads your live Meta ads and lists what each one promises that its page never says. Throughline CR does the rest, rewriting the page each ad opens for the people who clicked that ad, then testing it against your original.
