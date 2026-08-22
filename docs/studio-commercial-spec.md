# PlotArmour Studio — Commercial & Venture Hybrid Specification

This document details the architectural, positioning, and navigation changes implemented to transition PlotArmour Studio into a hybrid **Venture Studio** and **Commercial Execution Arm**.

---

## 1. Core Positioning & Architecture

PlotArmour Studio acts simultaneously under two commercial identities:
1. **Venture Studio**: Incubating and building PlotArmour-owned companies (Convoke, Keystone, Verity) from the ground up.
2. **Commercial Studio**: Working with selected external brands on Brand Identity, UI/UX, Product Engineering, Growth, and AI/Automation.

### System Diagram

```
                        PLOTARMOUR GROUP
                               │
             ┌─────────────────┴─────────────────┐
             │                                   │
       OWNED COMPANIES                     STUDIO
             │                                   │
      ┌──────┼──────┐                    ┌───────┼────────┐
      │      │      │                    │       │        │
   Convoke Keystone Verity              Brand   Product  Engineering
      │      │      │                    │       │        │
     ...    ...    ...                  Growth  AI       Marketing
                                             │
                                             │
                                     SELECTED CLIENT WORK
                                             │
                                     ┌───────┼───────┐
                                     │       │       │
                                   PRO1ST  VEDA   Client C
```
 

---

## 2. Structured Capabilities Model

To clearly present "What We Do" for visiting enterprises, five core capability pillars are defined and displayed immediately after the home hero section:

* **Brand**: Brand Strategy, Visual Identity, Art Direction, Brand Systems
* **Design**: UI/UX, Product Design, Web Design, Design Systems
* **Engineering**: Websites, Web Apps, SaaS, Internal Tools, E-commerce, PWAs
* **Growth**: Digital Marketing, Social Media, Content, SEO, Campaigns, Performance
* **Intelligence**: AI Agents, Automations, AI Integration, Data Systems

---

## 3. Selected Work & Case Studies (PRO1ST, VEDA)

Client work acts as proof of capability and a primary revenue bridge. 
* **Ventures** are labeled as companies PlotArmour is building (e.g. Convoke, Keystone, Verity).
* **Selected Work** are labeled as businesses PlotArmour Studio has built for (e.g. PRO1ST, VEDA).

### PRO1ST Case Study Details (`/work/pro1st`)
* **Brand & Visuals**: Typography wordmark redesign, packaging templates, and industrial art direction rules.
* **Storefront Engine**: High-performance headless e-commerce catalog using Next.js & Shopify.
* **Audio Spec Configurator**: Interactive custom configuration workspace for speccing sound setups.
* **Dealer Portal**: Automated application workflow pipeline and CRM sync.
* **Transformation Matrix**: Direct comparison mapping before and after PlotArmour Studio's design and code intervention.

### VEDA Project Details (`/work/veda`)
* **Physical Hardware**: Custom industrial design and hardware engineering.
* **Automation Workflow**: Deploying automated inventory and manufacturing pipelines.

---

## 4. Navigation & Funnel Alignment

### Primary Navigation Flow
* **Studio**: About, Process (Venture building), Team, Contact
* **Execution**: Capabilities, Work, Ventures
* **Programs**: Internship, Fellowship
* **Research**: Engineering, Design system, Experiments, Journal

### Conversion Funnel
* Desktop and Mobile header primary actions are wired with a persistent CTA: **`Start a project →`** routing to `/contact`.
* The contact form is enriched with scope categories for Brand, Design, Engineering, Growth, and AI Automation projects to track incoming leads directly in Supabase.
