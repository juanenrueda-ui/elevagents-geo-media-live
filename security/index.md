# Security Overview | ElevAgents

> A factual overview of how ElevAgents protects customer accounts and data: permissions, approvals, payments, secrets and how to report an issue.

Source: https://elevagents.com/security/

# Security overview

Last reviewed: 1 December 2026

## What this page is

This page describes the controls that are in place today. It is a factual overview, not a certification, and we do not claim a certification or audit on this page.

## You control access

- You decide which advertising accounts are connected and which permissions the agent has on each one.
- You can disconnect an account at any time.
- Your advertising spend stays in your own advertising platform accounts. The subscription and the media budget are separate.

## Approval or authorised autopilot

The agent can wait for your approval on each launch and change, or execute on its own within the permissions you have authorised. Every change is recorded with the reason it was made.

## Payments

Payments are handled by Stripe. Card details are entered on Stripe’s checkout and are not stored on our systems.

## Application and infrastructure

- Server-side secrets are held as environment variables and are not exposed to the browser.
- Request records such as speak-now requests are stored in a database table with row-level security enabled, and are read and written only by server code using a service role.
- Traffic to the site is served over HTTPS.
- Hosting, database and payment infrastructure is managed by the providers listed on the [Subprocessors](https://elevagents.com/subprocessors/) page.

## Analytics and consent

Durable analytics identifiers and marketing technologies are activated only after you allow the relevant category. Details are in the [Cookie Policy](https://elevagents.com/cookie-policy/).

## Report an incident or vulnerability

To report a security incident or to disclose a vulnerability responsibly, write to hello@elevatebarcelona.com. Please include enough detail for us to reproduce the issue and give us reasonable time to investigate before making it public.
