# Tyckli Product Flow

Tyckli is a SaaS platform for creating, selling, validating, and operating events. The product should support small private events, conferences, fairs, venues with maps, speakers, stands, complimentary tickets, and large public events.

The Tyckli brand system from the imported Tyckli web project is the visual source of truth:

- Black: `#0D0D0D`
- Dark surface: `#1A1A1A`
- Platform background: `#0A0A0F`
- Platform card: `#13131A`
- Platform border: `#1E1E2E`
- Fuchsia accent: `#FF2D8D`
- Fuchsia glow: `#FF4DA6`
- Success: `#00E57A`
- Warning: `#FFB800`
- Error: `#FF3B5C`
- Primary text: `#FFFFFF`
- Secondary text: `#A0A0B0`

## High-Level Routes

- `tyckli.com`: commercial landing page.
- `tyckli.com/brand`: brand manual, if we keep it public or semi-public.
- `app.tyckli.com` or `tyckli.com/app`: SaaS dashboard.
- `tyckli.com/command`: conversational command center for chat and voice.
- `tyckli.com/e/:eventSlug`: public event website generated from event configuration.
- `tyckli.com/t/:ticketId`: public ticket view.
- `tyckli.com/ecard/:id`: public e-card view.
- `tyckli.com/check-in/:eventId`: staff check-in experience.

## Product Flow Diagram

```mermaid
flowchart TD
  visitor["Visitor lands on tyckli.com"] --> landing["Commercial landing"]
  landing --> signup["Create account / sign in"]
  landing --> explore["Explore public events"]
  landing --> commandEntry["Chat / voice / WhatsApp command entry"]

  signup --> org["Create or join organization"]
  commandEntry --> transcript["Speech or text transcript"]
  transcript --> intent["Intent and entity extraction"]
  intent --> actionDraft["Structured action draft"]
  actionDraft --> confirm["User reviews and confirms"]
  confirm --> org

  org --> orgSettings["Organization settings"]
  orgSettings --> companyBrand["Company brand: logo, colors, legal info, contact data"]
  orgSettings --> gatewaySettings["Payment gateway settings"]
  orgSettings --> apiSettings["API and webhook settings"]
  orgSettings --> plan["Choose billing setup"]
  plan --> builder["Event builder"]
  confirm --> builder

  builder --> template{"Start from template?"}
  template -->|Yes| templates["Choose template: general, conference, fair, auditorium, free event, festival"]
  template -->|No| blank["Start from blank event"]

  templates --> setup["Guided event setup"]
  blank --> setup

  setup --> basics["Basics: name, dates, venue, capacity, timezone"]
  setup --> modules["Modules: tickets, e-card, map, speakers, sponsors, exhibitors, agenda, forms"]
  setup --> branding["Event branding: inherits company brand, can override per event"]
  setup --> payments["Event payment rules: uses organization gateway by default"]
  setup --> pricing["Ticket types, courtesy tickets, fees, packs, taxes"]

  basics --> eventDraft["Event draft"]
  modules --> eventDraft
  branding --> eventDraft
  payments --> eventDraft
  pricing --> eventDraft

  eventDraft --> design["Ticket / e-card designer"]
  design --> ticketChoice{"Output type"}
  ticketChoice -->|Ticket| ticketDesign["Ticket template with QR"]
  ticketChoice -->|E-card| ecardDesign["Visual e-card with QR"]
  ticketChoice -->|Both| bothDesign["Ticket and e-card"]

  eventDraft --> siteBuilder["Generated public event site"]
  siteBuilder --> review["Organizer review"]
  ticketDesign --> review
  ecardDesign --> review
  bothDesign --> review

  review --> publish{"Publish event?"}
  publish -->|No| setup
  publish -->|Yes| publicSite["Public event page /e/:slug"]

  publicSite --> buyer["Buyer selects ticket or registration"]
  buyer --> checkout["Checkout / registration form"]
  checkout --> payment{"Payment required?"}
  payment -->|No, courtesy/free| issueFree["Issue free ticket/e-card"]
  payment -->|Yes| gateway{"Gateway type"}
  gateway -->|Tyckli managed gateway| tyckliPay["Process with Tyckli gateway"]
  gateway -->|Organization gateway| ownPay["Process with configured organization gateway"]

  tyckliPay --> webhook["Payment webhook"]
  ownPay --> webhook
  webhook --> issuePaid["Issue paid ticket/e-card"]
  issueFree --> delivery["Email / WhatsApp delivery"]
  issuePaid --> delivery

  delivery --> attendee["Attendee receives QR ticket/e-card"]
  attendee --> checkin["Event day check-in"]
  checkin --> scanner["Staff scans QR"]
  scanner --> validation{"Valid ticket?"}
  validation -->|Yes| admit["Access granted"]
  validation -->|No| reject["Access denied / manual review"]

  admit --> analytics["Attendance and revenue analytics"]
  reject --> analytics
  analytics --> organizerDashboard["Organizer dashboard"]
  webhook --> organizerDashboard
  publicSite --> organizerDashboard
  organizerDashboard --> commandOps["Command assistant inside dashboard"]
  commandOps --> transcript
```

## Core Roles

- **Tyckli owner:** manages the platform, plans, templates, support, and system-wide analytics.
- **Organization owner:** manages billing, events, team members, and payment settings.
- **Event admin:** configures and operates one or more events.
- **Staff:** validates tickets, checks attendees in, and handles entry operations.
- **Buyer / attendee:** buys or receives a ticket/e-card and uses it to enter the event.

## Core Data Objects

- `organizations`
- `profiles`
- `memberships`
- `organization_branding`
- `organization_payment_settings`
- `organization_api_keys`
- `organization_webhooks`
- `command_sessions`
- `command_messages`
- `command_transcripts`
- `command_intents`
- `command_action_drafts`
- `command_action_runs`
- `plans`
- `subscriptions`
- `billing_accounts`
- `events`
- `event_templates`
- `event_modules`
- `event_branding`
- `event_pages`
- `ticket_types`
- `ticket_designs`
- `tickets`
- `attendees`
- `orders`
- `payments`
- `payment_gateways`
- `checkins`
- `venues`
- `venue_maps`
- `map_sections`
- `map_seats_or_spaces`
- `speakers`
- `sponsors`
- `exhibitors`
- `email_templates`
- `message_deliveries`

## Existing Code To Reuse

From the Latido y Huella project:

- Existing public event pages can become the first event template/demo.
- Existing `/admin` dashboard contains useful data-management logic.
- Existing Wompi flow and webhooks can become the first payment integration reference.
- Existing e-card and contract flows can become reusable modules.

From the Tyckli web ZIP:

- Landing page becomes the commercial Tyckli homepage.
- Brand manual defines colors, logo, typography direction, and UI language.
- Pricing section is a starting point, but pricing must be revised to match the new model.

## Conversational Command Layer

The command layer is a first-class product surface. It should not be treated as a late add-on.

Inputs:

- Web chat inside the dashboard.
- Voice command inside the dashboard.
- WhatsApp text.
- WhatsApp voice note transcribed to text.
- Future phone call transcription.

Command flow:

1. Capture text or audio.
2. Transcribe audio when needed.
3. Extract intent and entities.
4. Convert the request into a structured action draft.
5. Show a human-readable preview of what will happen.
6. Ask for confirmation for risky or money-related actions.
7. Execute the action through the same internal APIs used by the UI.
8. Store the transcript, action, result, and audit trail.

Example commands:

- "Create a conference for 300 people on August 15 in Miami."
- "Make VIP tickets cost 120 dollars and general tickets 40."
- "Add three speakers and create a draft agenda."
- "Send 20 courtesy e-cards to this list."
- "Show me sales from today."
- "Publish the event page."
- "Close sales for general admission."
- "Change the event logo."
- "Generate a payment link for a sponsor."

The UI builder and the command assistant must write to the same data model. This keeps the product consistent whether the organizer clicks, types, speaks, or uses WhatsApp.
