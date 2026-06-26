# design.md

## Project Name

NexusFlow AI

An enterprise-grade AI automation platform that transforms fragmented business data into intelligent workflows, predictive insights, and autonomous decision pipelines.

---

# Design Philosophy

The experience should feel like a fusion of:

* Vercel precision
* Cohere enterprise AI
* Stripe information hierarchy

Avoid:

* Cyberpunk
* Excessive gradients
* Glassmorphism overload
* Crypto exchange aesthetics
* Automotive branding styles

The interface should communicate:

* Trust
* Intelligence
* Speed
* Enterprise readiness

Every visual decision should reinforce the feeling that the platform is used by serious organizations handling mission-critical data.

---

# Color System

## Primary Background

Oceanic Noir
#172B36

Used for:

* Body background
* Footer
* Deep sections

## Secondary Surface

Nocturnal Expedition
#114C5A

Used for:

* Cards
* Bento items
* Pricing containers

## Primary Accent

Forsythia
#FFC801

Used for:

* CTAs
* Active states
* Pricing highlights

## Secondary Accent

Deep Saffron
#FF9932

Used for:

* Hover states
* Metrics
* Decorative highlights

## Light Surfaces

Arctic Powder
#F1F6F4

Mystic Mint
#D9E8E2

Used for:

* Text
* Dividers
* Secondary backgrounds

---

# Typography

## Headings

JetBrains Mono

Characteristics:

* Tight
* Technical
* Precise

Weights:
700
800

## Body

Inter

Weights:
400
500
600

---

# Layout Structure

<header>
Navigation
</header>

<main>

Hero

Trusted By

Bento Features

Pricing Matrix

Workflow Showcase

Testimonials

FAQ

CTA

</main>

<footer>
Footer
</footer>

---

# Hero Section

Headline:

Automate Data.
Accelerate Decisions.

Subheadline:

Transform raw business data into autonomous workflows powered by enterprise-grade AI intelligence.

Primary CTA:
Start Free

Secondary CTA:
Book Demo

Visual:

Animated AI workflow architecture using supplied SVG assets.

No stock photos.

---

# Trusted By Section

Display:

* 5–6 fictional enterprise partner names
* Minimal monochrome presentation

Purpose:
Create trust and visual rhythm.

---

# Feature Section

Desktop:
Bento Grid

Mobile:
Accordion

Required state persistence must be maintained.

Feature Cards:

1. Intelligent Automation
2. Predictive Analytics
3. Workflow Orchestration
4. Real-Time Monitoring
5. Secure Infrastructure
6. Multi-Source Integration

Use supplied SVG assets.

---

# Pricing Section

Three plans:

Starter

Growth

Enterprise

Controls:

Currency Selector

* INR
* USD
* EUR

Billing Selector

* Monthly
* Annual

Annual Pricing:

20% discount

Pricing values must originate from a configuration matrix.

No hardcoded displayed values.

---

# Workflow Showcase

Three-step horizontal process:

Connect

Analyze

Automate

Animated connecting line using CSS.

---

# Testimonials

3 enterprise testimonials.

Cards should remain simple and credible.

Avoid fake startup buzzword overload.

---

# FAQ

Accordion implementation.

4–6 questions.

Semantic markup.

Accessible keyboard support.

---

# CTA Section

Large conversion-focused section.

Headline:

Ready to Build Smarter Systems?

Button:

Start Automating Today

---

# Motion System

Hover Duration:
150–200ms

Layout Transitions:
300–400ms

Use:

transition
transform
opacity

No Framer Motion.

No external animation libraries.

---

# SEO Requirements

Use:

title
meta description
Open Graph tags
Twitter cards

Semantic tags:

header
main
section
article
footer

Every SVG must have accessible labels.

Every image must have alt text.

---

# Responsive Strategy

Mobile:
320px+

Tablet:
768px+

Desktop:
1024px+

Large Desktop:
1440px+

No horizontal scrolling.

No clipped typography.

---

# Performance Rules

Avoid global state.

Pricing updates should only affect pricing nodes.

Feature accordion state should remain localized.

Prefer memoization where useful.

Minimize layout thrashing.

Maintain fast Lighthouse scores.

---

# Visual Keywords

Enterprise AI
Modern SaaS
Technical Trust
Automation
Precision
Performance
Infrastructure
Future Ready
