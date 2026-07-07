# Tyckli Start Plan

This plan starts the SaaS cleanly while protecting the existing event logic.

## Product Positioning

Tyckli helps organizers create, sell, validate, and operate events without paying expensive enterprise platforms. The experience should feel simple enough for a small event, but structured enough for events with thousands of attendees.

The first full product promise:

> Create an event, configure tickets or e-cards, publish a branded event page, sell or issue entries, and validate QR access from a simple dashboard.

## Commercial Model Draft

- Base platform fee: `USD 39` or `USD 49` minimum per active event or organizer account.
- Ticket/e-card issuance fee: charged per issued entry, including free/courtesy entries.
- Tyckli gateway mode: platform fee plus payment processing margin.
- Organizer gateway mode: platform fee plus ticket/e-card issuance fee.
- Credit packs: optional prepaid credits such as `USD 20`, `USD 50`, `USD 100`.

Open pricing decisions:

- Decide whether the base fee is per organization, per active event, or both.
- Decide whether the per-entry fee is `USD 0.89`, tiered by volume, or credit-based.
- Decide what is included in the first plan.

## Phase 1: Foundation

Goal: make the copied code safe, branded, and ready for SaaS work.

1. Rename project metadata from the template name to `tyckli`.
2. Move hardcoded Supabase and Wompi values to environment variables.
3. Import Tyckli brand assets into the main app.
4. Merge Tyckli color tokens into the main Tailwind config.
5. Add routes for:
   - `/` commercial landing.
   - `/brand` brand manual.
   - `/app` future SaaS dashboard entry.
   - `/command` conversational command center prototype.
   - `/e/latido-y-huella` legacy event demo.
6. Keep the existing Latido y Huella pages working while moving them under event-demo routes.
7. Define command intents and action contracts for the first assistant workflows.

## Phase 2: SaaS Data Model

Goal: define the platform database before rebuilding screens.

1. Draft Supabase schema for organizations, memberships, events, ticket types, attendees, tickets, payments, designs, and check-ins.
2. Define row-level security by organization and role.
3. Define seed data for one demo organization and one demo event.
4. Map existing Latido y Huella tables to future generic tables.
5. Add organization-level settings for brand, legal data, payment gateways, API credentials, and webhooks.

## Organization Settings

Each customer account should have a general configuration panel. Every event belongs to an organization and inherits these settings by default.

Organization-level settings:

1. Company profile:
   - organization name
   - legal name
   - tax ID
   - country
   - billing email
   - support email
   - phone
   - website
2. Brand:
   - logo
   - icon
   - primary color
   - secondary color
   - default font
   - default ticket/e-card style
3. Payment gateways:
   - Tyckli managed gateway
   - Wompi for Colombia
   - Stripe for USA and international cards
   - PayPal
   - custom API connection where supported
4. API and automation:
   - API keys
   - webhook URLs
   - transaction event callbacks
   - payment link generation settings
   - external CRM or automation integrations
5. Defaults for new events:
   - default currency
   - tax behavior
   - refund policy
   - terms and conditions
   - default delivery channel for tickets/e-cards

Event-level settings should override organization defaults only when needed:

- event logo override
- event colors
- event payment rule
- event-specific terms
- ticket/e-card design
- event page sections
- venue map
- speakers, sponsors, exhibitors, agenda

## Phase 3: Event Builder And Command Assistant

Goal: let an organizer create an event from a guided form, chat, voice, or WhatsApp-driven command flow.

1. Create event from blank or template.
2. Configure event basics.
3. Choose modules:
   - tickets
   - e-card
   - speakers
   - sponsors
   - exhibitors
   - venue map
   - agenda
   - forms
4. Configure brand basics:
   - logo
   - palette
   - fonts
   - hero image
5. Generate a public event page draft.
6. Add assistant action drafts for event creation.
7. Add confirmation steps for publish, payment, pricing, and bulk ticket actions.
8. Keep chat/voice actions and visual form actions writing to the same event model.

## Phase 4: Ticket And E-Card Designer

Goal: make ticket/e-card design easy and dynamic.

1. Start with a template gallery.
2. Allow logo, colors, background, QR position, attendee name, event name, ticket type, date, seat/zone.
3. Preview desktop/mobile ticket and downloadable e-card.
4. Store design as structured JSON, not as static image only.
5. Generate shareable ticket/e-card pages.

## Phase 5: Payments And Billing

Goal: support Tyckli monetization and organizer sales.

1. Add platform billing model.
2. Add per-ticket/e-card issuance tracking.
3. Support Tyckli gateway mode.
4. Support organizer-owned gateway mode.
5. Add credit pack ledger.
6. Add invoiceable usage records.

## Phase 6: Check-In And Staff

Goal: make event-day operations reliable.

1. Staff login or staff access code.
2. QR scanner.
3. Online validation first.
4. Offline-capable check-in later.
5. Manual attendee lookup.
6. Audit trail for scans.

## Phase 7: Advanced Conversational Automation

Goal: expand the early command assistant into a deeper automation layer.

1. Improve smart form questions and defaults.
2. Add WhatsApp text-based event operations.
3. Add WhatsApp voice note transcription.
4. Add phone call transcription that populates the builder.
5. Add command history, undo where possible, and stronger audit trails.
6. Add proactive suggestions, such as missing sections, weak ticket pricing, or incomplete payment settings.

## Command Assistant Architecture

The assistant should be designed as an action system, not just a chat box.

Core pieces:

1. `CommandInput`: receives text, audio, or WhatsApp message.
2. `Transcription`: turns audio into text.
3. `IntentParser`: identifies the action, target object, fields, and missing data.
4. `ActionDraft`: structured JSON describing the proposed change.
5. `ConfirmationUI`: shows what will happen before execution.
6. `ActionRunner`: calls internal APIs or Supabase functions.
7. `AuditLog`: stores user, transcript, action draft, result, and timestamp.

First command categories:

- create event
- update event basics
- configure ticket types
- configure ticket/e-card design
- generate payment link
- issue courtesy tickets
- publish/unpublish event
- show sales summary
- add speaker/sponsor/exhibitor
- send tickets/e-cards

Risk rules:

- Always confirm publishing, unpublishing, price changes, payment changes, deleting records, sending bulk messages, and issuing bulk tickets.
- Low-risk edits can show a quick preview and allow immediate apply.
- Every command action must be reversible where practical, or auditable where not reversible.

## First Technical Moves

Recommended immediate implementation order:

1. Commit the imported baseline.
2. Add the Tyckli brand tokens and assets to the main app.
3. Integrate the Tyckli landing at `/`.
4. Move current Latido y Huella homepage to `/e/latido-y-huella`.
5. Add placeholder `/app` dashboard shell using Tyckli colors.
6. Add placeholder `/command` command center using Tyckli colors.
7. Create `.env.example` and replace hardcoded public keys.
8. Run build and fix integration issues.

## Near-Term Questions

- Should Tyckli use `app.tyckli.com` for the SaaS dashboard, or keep everything under `tyckli.com/app` at first?
- Do we want the brand manual route public, hidden, or removed from production?
- Is the first paid plan `USD 39` or `USD 49`?
- Should event creation require payment before publishing, or allow draft creation for free?
- Should the first implementation connect Wompi first, or build the gateway abstraction and then add Wompi, Stripe, PayPal, and custom API connections?
