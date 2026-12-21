# Sentinel Ecosystem

The family of AI products Graham is building and marketing under one brand, overseen by one character.

## Language

**Sentinel**:
The brand and the whole ecosystem. Every product is branded "Sentinel <Name>".
_Avoid_: using "Sentinel" alone to mean one product

**Product**:
One separate offering in the ecosystem, such as Sentinel Code. Each product does one job.
_Avoid_: tool (the waitlist mockup uses "tool"; prefer "product")

**Sentinel App**:
The single iOS app that hosts every product as a tab.
_Avoid_: using "Sentinel App" for the ecosystem or for one product

**Tab**:
A product the user has switched on inside the Sentinel App. The user picks which tabs they want.

**Sentinel Code**:
The first product: a project-management and dev harness that drives the user's own Claude Code and Codex.

**Info DB**:
Sentinel Code's notes store: markdown notes with search, backlinks and history.

**Sentinel Account**:
The one login a user has across every product.
_Avoid_: "account" for a product's social or marketing handle (call that a **Social Handle**)

**Plan**:
What a **Sentinel Account** pays for. One plan covers every product, and each plan includes the one below it. The plans are **Free**, **Sentinel Plus**, **Sentinel Pro** and **Sentinel Teams**.
_Avoid_: per-product upgrades such as "Talos Pro" or "Peppers remove ads"

**Sentinel Plus**:
The $4.99/month ($23.99/year) plan for the phone products: no ads and premium features in every one of them. Sold on iPhone through Apple in-app purchase only.
_Avoid_: "ad-free upgrade", "remove ads purchase"

**Sentinel Pro**:
The $14.99/month plan (founder $10): Sentinel Code Pro, Nyx, and everything in Sentinel Plus. Sold through Stripe.

**Sentinel Teams**:
Sentinel Pro per seat, $25/seat/month (founder $18), with shared billing.

**Social Handle**:
A product's own social or marketing account. Each product gets its own so it stays professional.

**Project Dashboard**:
The widget dashboard inside Sentinel Code for one project.

**Life Dashboard**:
A tab in the Sentinel App that shows the user's whole life across products.

**Nyx**:
The one character (she/her) who lives in every product: an animated, playful gremlin who turns serious when it matters. She oversees, reads the user's data across the ecosystem, and acts only within her Nyx Permissions. Her color is #f71c68, with mint #89e8b2 as her rare second accent.
_Avoid_: calling Nyx the brand

**Nyx Permissions**:
What Nyx may do in each product. By default Nyx is read-only: it can point out connections across products, but it changes nothing unless the user asks, and then it asks for permission first. Users can customize this.

**Data Pool**:
The private store every product writes to. Each product reads only what it needs. Nyx reads across it, which lets Nyx connect things like "shipped till 3am and skipped legs".

**Sentinel Life**:
Graham's private personal dashboard. It is not part of the ecosystem and not a product, and its character Anna is not Nyx. It will be retired once the Sentinel App is live.
_Avoid_: treating Sentinel Life, or Anna, as part of Sentinel

## Relationships

- **Sentinel** contains many **Products**
- The **Sentinel App** shows a user's chosen **Products** as **Tabs**
- Every **Product** writes to one shared **Data Pool**
- A **Sentinel Account** has one **Plan**; Teams includes Pro, Pro includes Plus, Plus includes Free
- **Nyx** is one persona across every **Product** and reads the **Data Pool**

## Flagged ambiguities

- Fonts and background: Sentinel Code ships Inter + JetBrains Mono on #0a0a0b, and the waitlist mockup uses Geist + Geist Mono on #09090b. Open.
- Data Pool event format: not designed yet.
