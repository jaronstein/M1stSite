---
layout: layouts/article.njk
title: "How to Do an Ecommerce CRO Audit That Starts With the Ad (Free Checklist)"
date: 2026-12-31
author: Justin Aronstein
description: "Audit your store in the order your customers see it, starting with the Meta ad, Google search, TikTok or email they clicked. Includes a free 50-point checklist."
og_image: "https://throughlinecr.ai/img/blog-header-ecommerce-cro-audit.png"
inline_cta: discovery
---

![Four visitors arrive at one landing page from a Meta ad, a Google search, a TikTok and an email, each with a different promise](/img/blog-header-ecommerce-cro-audit.png)

An ecommerce CRO audit finds out why people visit your store and leave without buying. Start by listing where your paid and email clicks come from. Write down what each ad or email promised, then open the page it leads to on your phone and mark what's missing. After that, check the product page, cart and checkout, and fix whatever is costing you the most money.

[Download the free 50-point checklist (Excel, works in Google Sheets)](/files/Ecommerce-CRO-Audit-Checklist.xlsx). It has a sheet for the ad promises, a sheet for the checks, and a fix list that ranks itself.

Before writing this we read seven of the CRO audit guides that rank on Google, on December 30, 2026. Two of them had one line about matching the page to the ad. None of them mentioned Meta, Google or TikTok ads by name, or told you to open the email your customer clicked. They all begin on your own site, usually the homepage or your analytics.

Your customer began somewhere else. Maybe they watched a 26-second video of someone frying an egg, or searched for a 12-inch skillet, or got your email about a sale ending tonight. You can't tell whether a page did its job until you know which of those it was supposed to follow.

## Step 1: List where your clicks come from

In GA4, go to [Reports, Engagement, Landing page](https://support.google.com/analytics/answer/12931766) and add session source / medium as a second column. You'll see which pages people land on, which channel sent them, and what those sessions earned.

Divide revenue by sessions for each row. Say the same product page earns $3.10 a session from email and $0.60 from TikTok (I made those numbers up). Your sitewide conversion rate would never show you that.

Be careful comparing channels, though. Email clicks come from people who already know you, so email almost always looks better. It's fairer to compare one source on two different pages, or two ads that open the same page.

Take the ten rows with the most sessions and audit those.

## Step 2: Write down what each click was promised

Do this before you open a single page, or you'll start grading from memory. Make one row for each ad and email. Record the main promise, the offer and its terms, the product shown, and any wording worth repeating on the page.

| They came from | What they were promised | Where to find it |
|---|---|---|
| Meta | The image or first seconds of video, the headline, the offer | Ads Manager, sorted by spend for the last 7 days |
| Google Search | Their own search, plus your ad's headline | Search terms report, Landing pages report |
| Google Shopping | A photo, a title and a price | Your product feed |
| TikTok | What a person said and showed on camera | TikTok Ads Manager, with the sound on |
| Email | The subject line, the main image, the button they clicked | The sent email, on a phone |

### Meta ads

Start with your top six ads by spend, which usually cover most of the money. Watch each one the way a shopper would and fill in its row. [The whole pass takes about 30 minutes by hand](https://throughlinecr.ai/academy/audit-message-match-by-hand).

We scored [109 Meta ads from 23 brands](/news/landing-page-statistics/) against the pages they open. 46% of the ads promised something the page left out or barely mentioned. Pages did worst on offer terms, like the deadline or the minimum spend, where they earned 43% of the points. I'd check the terms first for that reason. A shopper who can't tell whether the deal applies to their order has to guess.

Then find out where the clicks really go. If you run product extensions, the grid of catalog products Meta adds under your ad, some shoppers never see your landing page. Across five accounts we looked at, [the grid took anywhere from 12% to more than half of link clicks](/news/half-your-meta-ad-clicks-dont-go-where-you-think/).

### Google ads

A search visitor told Google what they wanted before they saw your ad. Open the [search terms report](https://support.google.com/google-ads/answer/2472708) and put the actual search next to the page it opened. If they typed "12 inch cast iron skillet" and landed on all cookware, they have to search again on your site.

The [Landing pages report](https://support.google.com/google-ads/answer/7543502) lists every page your ads send people to, including sitelinks. Look hard at Performance Max here. A setting called Final URL expansion [is on by default](https://support.google.com/google-ads/answer/14337539), and it lets Google swap the page you chose for another page on your site. You could spend an afternoon auditing a page your ads don't use.

Shopping ads are easier to check. The shopper saw one photo with a title and a price, so the page should open on that exact variant at that price. Google [requires that anyway](https://support.google.com/merchants/answer/4752265), and it says a pop-up shouldn't cover the important details.

### TikTok ads

Most TikTok ads are a person showing you something. They crack an egg into the pan, it slides right off, and you tap. Then you get a studio photo and a spec list, and nobody's cracking an egg.

Write down the one thing the video proves and look for it near the top of the page. The easiest fix is usually to put a clip of the same video there.

Tap the ad from inside the TikTok app on your own phone, too. You'll see how the page loads there and what covers the screen. I should say that we've scored Meta ads and client emails, and we haven't scored TikTok ads yet. This is how I'd audit one, and I don't have a statistic to back it up.

### Emails

Email gets skipped because it already converts well. But when we compared our clients' emails with the pages they link to, [about 40% of what the email said was nowhere on the page](/news/email-claims-missing-from-landing-page/).

One auto parts brand sent an email about the warning signs of a failing transmission cooler. It promised a lifetime warranty and 0% APR financing. The button opened a category page that mentioned none of it.

![The email promised warning signs, 0% APR financing and a lifetime warranty. The page it linked to was a plain category header.](/img/email-promise-vs-landing-page.jpg)

While you're in there, see whether the discount applies itself or the shopper has to go back and dig out a code. And see whether your site greets them with a pop-up asking for the email address you just emailed.

## Step 3: Open the page the way they did

Use your phone and a private tab. Open the ad's real link with all its tracking tags, because typing in the address can show you a different page. Then go across the row and mark each promise:

- Yes, it's on the first screen
- Below, it's on the page but you had to scroll
- No, it isn't there

Take "below" seriously on a phone. At one apparel brand we work with, [about two thirds of phone shoppers never scrolled past the first screen](https://throughlinecr.ai/academy/phone-buy-box-checklist).

### What this looks like on a real ad

We picked Caraway, the ceramic cookware brand, because they're good at this. They score higher than most brands in our [Message Match Index](https://throughlinecr.ai/index). On December 30, 2026, [this Meta ad](https://www.facebook.com/ads/library/?id=1221339857232139) was running in the US and sending people to their homepage.

[![Play the ad on Meta. A Meta ad for Caraway. The text says last call for holiday savings, up to 25% off before the sale ends. The headline says our biggest holiday savings end soon.](/img/cro-audit-caraway-ad.jpg)](https://www.facebook.com/ads/library/?id=1221339857232139)
<p class="mm-compare__caption"><a href="https://www.facebook.com/ads/library/?id=1221339857232139">Play the 26-second ad in Meta's Ad Library</a>. It may disappear from there once Caraway stops running it.</p>

We opened the homepage at phone size as a first-time visitor.

<div style="display:flex;flex-wrap:wrap;gap:16px;margin:1.5rem 0 0.6rem;">
  <div style="flex:1 1 180px;max-width:280px;">
    <p class="mm-compare__label">1 · What came up first</p>
    <img src="/img/cro-audit-caraway-popup.jpg" width="375" height="812" loading="lazy" style="width:100%;height:auto;border:1px solid var(--mint-dark);" alt="A full-screen pop-up saying You've got $50 off and asking what you're shopping for. The small print says the offer is sent in January and valid on second purchases of $300 or more.">
  </div>
  <div style="flex:1 1 180px;max-width:280px;">
    <p class="mm-compare__label">2 · After closing it</p>
    <img src="/img/cro-audit-caraway-first-screen.jpg" width="375" height="812" loading="lazy" style="width:100%;height:auto;border:1px solid var(--mint-dark);" alt="The Caraway homepage. The headline says New Year savings, an iconic year, up to 25% off, above a stack of pots and pans.">
  </div>
  <div style="flex:1 1 180px;max-width:280px;">
    <p class="mm-compare__label">3 · One screen down</p>
    <img src="/img/cro-audit-caraway-offer-terms.jpg" width="375" height="812" loading="lazy" style="width:100%;height:auto;border:1px solid var(--mint-dark);" alt="A section headed Last chance to save big, showing 15% off orders of $85 or more, 20% off $425 or more and 25% off $525 or more.">
  </div>
</div>
<p class="mm-compare__caption">carawayhome.com at phone size, December 30, 2026. We typed the address in and didn't use the ad's tracking link, so someone tapping the ad could see something different.</p>

Here's how we marked it. We only used the ad's written text, so anything said in the video isn't counted.

| What the ad said | Mark | What we saw |
|---|---|---|
| Up to 25% off | Yes | It's the headline, once the pop-up is closed |
| Cookware and bakeware | Yes | A cookware set in the photo, both in the menu |
| What it takes to get 25% | Below | A $525 order, shown one screen down. The ad doesn't mention it |
| Last call, sale ends soon | Below | "Last Chance to Save Big" is one screen down. We didn't see an end date there |
| Nothing about $50 off | Conflict | The first thing on screen is a different offer, for a second purchase of $300 or more |

The 25% is there. The trouble is that someone who tapped an ad about 25% off has to close a $50 offer to find it. I doubt anyone reviewing the homepage would flag that, since the pop-up is perfectly ordinary until you know which ad came before it.

If this were my store, I'd turn the pop-up off for visitors from that ad and put "25% off orders of $525 or more" under the headline. Then I'd test it, because I could be wrong.

## Step 4: Check the page, the cart and the checkout

This is where the other guides start. It goes faster now, because you know what the shopper came for.

On the product page, look at the first phone screen. The product from the ad should be there with its price and offer, the size or color picker, and a buy button that works. One line near the button should answer the shopper's biggest doubt. We have a longer [buy box checklist](https://throughlinecr.ai/academy/phone-buy-box-checklist) if you want to go deeper.

In the cart, make sure the offer made the trip. If the ad said 25% off, the cart should say 25% off without anyone typing a code. Show shipping here as well. [Baymard's survey of US shoppers](https://baymard.com/blog/cart-abandonment-rate) found that extra costs were the top reason people abandoned a checkout, at 40%, once you leave out the ones who were just browsing.

Then buy something. Use your own card and your own phone, and go in through one of your ads so you're inside the app. Notice every place you slow down. If you can't remember the last time you did this, it's been too long.

Finish with tracking. Your ads and emails all need UTM tags, spelled the same way every time. TikTok [warns that they're case-sensitive](https://ads.tiktok.com/resources/help/article/utm-parameters-best-practices), so "TikTok" and "tiktok" show up as two sources. We have setup guides for [Meta](https://throughlinecr.ai/academy/meta-url-parameters) and [Klaviyo](https://throughlinecr.ai/academy/klaviyo-utm-setup).

## Step 5: Decide what to fix first

Split your list in two. Some fixes help a single ad or email, like turning off a pop-up for one campaign. Rank those by what you spend on the ad, or by how many clicks the email gets. If your biggest ad has a "No" next to it, start there.

Other fixes help everyone, like showing shipping in the cart. Score those on how much revenue they touch, how good your evidence is, and how much they help the shopper. It's [the scoring we use for experiments](/news/how-to-prioritize-experiments/), and the spreadsheet does the math.

Then test the fixes. We worked with a golf apparel brand that had [two ads opening the same collection page](/news/two-ads-one-landing-page/), and we built each ad its own version. Revenue per visitor for the video ad's traffic went from $0.52 to $1.54. The product-grid ad barely moved, because the original page already matched it. That was about 6,300 visitors over two weeks, so I wouldn't promise you the same lift.

If we'd audited that collection page without the ads, it would have looked fine.

## The ecommerce CRO audit checklist

There are 50 checks here, and [the spreadsheet](/files/Ecommerce-CRO-Audit-Checklist.xlsx) has the same list with room for notes. The first 29 are about the click. The other 21 are about the store.

### For every ad and email

| # | Where | Check |
|---|---|---|
| 1 | Every ad and email | The main promise is on the first phone screen |
| 2 | Every ad and email | The product they saw is the product they land on |
| 3 | Every ad and email | The offer is on the first screen, with the same number |
| 4 | Every ad and email | The offer's minimum, deadline and exclusions are easy to find |
| 5 | Every ad and email | The offer is still running |
| 6 | Every ad and email | Nothing covers the page with a different offer |
| 7 | Every ad and email | The page repeats the words the ad or email used |
| 8 | Every ad and email | The page speaks to the same shopper, such as a gift buyer or a beginner |
| 9 | Every ad and email | Any review, award or claim in the ad also appears on the page |

### For each channel

| # | Where | Check |
|---|---|---|
| 10 | Meta | The page backs up what the image or first seconds of video said |
| 11 | Meta | Each carousel card opens the product on that card |
| 12 | Meta | You know where product extension clicks go |
| 13 | Meta | Questions that keep coming up in the ad's comments are answered on the page |
| 14 | Google Search | The page answers the actual search, including the ones you didn't bid on |
| 15 | Google Search | A size, color or material in the search is already selected or filtered |
| 16 | Google Search | Each sitelink opens the page it names |
| 17 | Google Performance Max | You know which pages Final URL expansion is using |
| 18 | Google Performance Max | Pages that shouldn't get ad traffic are excluded, such as blog posts and policies |
| 19 | Google Shopping | The page opens on the same variant, photo and price |
| 20 | Google Shopping | That variant is in stock |
| 21 | TikTok | What the video proves is shown near the top of the page |
| 22 | TikTok | The person or a clip from the video is on the page |
| 23 | TikTok | The page loads and works when tapped from inside the app |
| 24 | TikTok | A code said out loud in the video works at checkout |
| 25 | Email | The main button opens the thing the email was about |
| 26 | Email | Every other link, images included, opens the right page |
| 27 | Email | The discount applies itself |
| 28 | Email | No pop-up asks for the email address you already have |
| 29 | Email | Abandoned cart emails reopen the cart with the items still in it |

### Once for the whole store

| # | Where | Check |
|---|---|---|
| 30 | Product page | Price, options and a working buy button are on the first phone screen |
| 31 | Product page | One line near the button answers the biggest doubt |
| 32 | Product page | The photos show the product in use and how big it is |
| 33 | Product page | Delivery time and return terms are near the button |
| 34 | Product page | Sold-out options are marked before the shopper taps them |
| 35 | Product page | The main photo and price load quickly on cell data |
| 36 | Collection page | Sale prices show in the grid, without opening each product |
| 37 | Collection page | Filters work on a phone, and going back keeps your place |
| 38 | Site search | Your best sellers come up, even with a typo |
| 39 | Cart | The offer from the ad shows in the cart |
| 40 | Cart | Shipping cost shows before checkout |
| 41 | Cart | The free shipping minimum shows, with how far away the shopper is |
| 42 | Checkout | Guest checkout is easy to find |
| 43 | Checkout | Apple Pay, Google Pay or Shop Pay works on a phone |
| 44 | Checkout | The total matches the cart, with no new fees |
| 45 | Checkout | Autofill works, and number fields open the number keypad |
| 46 | Checkout | An error message says which field is wrong and keeps what was typed |
| 47 | Checkout | You placed a real order on your own phone |
| 48 | Tracking | Every ad and email link has UTM tags, spelled one way |
| 49 | Tracking | The order count in GA4 is close to the count in your store |
| 50 | Tracking | You can see revenue per session by source and landing page |

## Common questions

### How long does an ecommerce CRO audit take?

About 30 minutes for the ad half of your top six Meta ads. I'd set aside a full day for all four channels, the store checks and the ranking.

### How often should you do one?

Run the ad and email checks every time you launch a big ad or a sale, since that's when the promise changes. The store checks can wait for once a quarter.

### Can you audit a competitor's ads?

You can see what they promise. [Meta's Ad Library](https://www.facebook.com/ads/library/) shows any brand's active ads, and [Google's Ads Transparency Center](https://support.google.com/adspolicy/answer/13733850) lets you look up an advertiser by name or website. Neither shows you whether the ad is making money for them, so I wouldn't copy one.

### Is there a faster way to do the ad part?

Our free [gap checker](https://throughlinecr.ai/gap-checker) compares one ad, from any channel, with the page it opens. If you want all your live Meta ads checked, the [free gap report](https://throughlinecr.ai/report) does that. Everything above works by hand too.
