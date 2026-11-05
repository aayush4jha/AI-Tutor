# Security and Privacy Checklist

Status: ✅ implemented and tested in this repository · 🟡 implemented with a known limitation · ⏳ planned · ⚖️ needs legal or child-safety review before public launch.

Most users are minors, so this list is a launch gate, not a wish list. Every ⏳ marked **(launch)** must be closed before real students use the platform.

## Identity and sessions
| Item | Status | Notes |
|---|---|---|
| Passwords hashed with scrypt (N=2¹⁵, r=8, p=3), parameters stored with the hash | ✅ | `src/server/auth/password.ts` |
| Generic sign-in errors, plus timing equalisation for unknown emails | ✅ | Tested |
| Rate limits on sign-in (per IP and per IP+email), sign-up, consent resend and AI doubts | 🟡 | In-memory; move to Redis before running more than one instance **(launch)** |
| 256-bit session tokens stored only as SHA-256; `httpOnly`, `SameSite=Lax`; `Secure` and `__Host-` prefix in production | ✅ | |
| Server-side logout and session revocation; 30-day sliding expiry | ✅ | |
| Expired-session cleanup job | ⏳ | Expired sessions are currently deleted only when presented |
| Password reset by email | ⏳ **(launch)** | Needs an email provider (the mailer interface exists) |
| MFA for staff accounts | ⏳ **(launch)** | |

## Authorisation
| Item | Status | Notes |
|---|---|---|
| Role → permission map enforced in services, never by UI visibility alone | ✅ | `src/server/auth/permissions.ts` |
| Student data always scoped by the session user; "not found" for others' records | ✅ | Integration and E2E tests cover attempts, doubts and analysis |
| Separate reviewer required (an author can't approve their own work, admins included) | ✅ | `REQUIRE_SEPARATE_REVIEWER`, tested |
| Answer keys and solutions never sent to the browser before an answer is submitted | ✅ | Tested on the exam payload |
| Test questions can't be discussed with the AI tutor during a running attempt | ✅ | Tested |
| Postgres row-level security as defence in depth | ⏳ | F-506 |

## Input, output and web
| Item | Status | Notes |
|---|---|---|
| Zod validation at every server action and route handler | ✅ | |
| CSRF: server-action origin check, plus proxy rejection of cross-origin non-GET `/api` requests | ✅ | |
| Open-redirect protection on `?next=` (relative paths only) | ✅ | |
| Security headers: `nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy` | ✅ | `next.config.ts` |
| Content-Security-Policy with nonces | ⏳ **(launch)** | Needs nonce plumbing for Next's inline scripts |
| Markdown: raw HTML disabled, links limited to internal and http(s) with `noopener`, no remote images, KaTeX `trust: false` | ✅ | Applies to AI output too |
| Route params validated as UUIDs before any query | ✅ | `assertUuid` |
| Errors: no stack traces to users; a reference digest is shown | ✅ | |

## Uploads
| Item | Status | Notes |
|---|---|---|
| 5 MB limit; type decided by magic bytes (PNG/JPEG/WebP/GIF), not by the browser | ✅ | Tested (an SVG payload is rejected) |
| Server-generated storage keys; path-traversal guard; files written `0600` | ✅ | |
| Owner-only serving with `nosniff`, `Content-Security-Policy: sandbox` | ✅ | |
| Object storage (S3/R2) with encryption at rest | ⏳ **(launch)** | Implement the `ObjectStorage` interface |
| Malware scanning and EXIF stripping of uploaded photos | ⏳ | Photos can carry GPS metadata |

## Lecture media and background jobs
| Item | Status | Notes |
|---|---|---|
| Lecture media served only to signed-in users; draft media only to staff | ✅ | `authorizeLectureAsset`, tested. Assets are addressed by UUID and checked against the version's publish state on every request |
| Media responses carry `nosniff` and `Cache-Control: private` | ✅ | Range requests validated (416 on bad ranges) |
| The exporter's render page needs a per-version HMAC token (`APP_SECRET`, 30-minute expiry, constant-time compare) | ✅ | Boot fails in production if `APP_SECRET` is left at the development default |
| The from-source lecture preview (`/render/lecture/source/…`) exists only in development builds | ✅ | E2E asserts 404 in production |
| TTS and ffmpeg run with argument arrays (`execFile`/`spawn`), never a shell; narration text is validated script content, not user input | ✅ | |
| Lecture progress and bookmarks are student data: owner-scoped, exported, deleted with the account | ✅ | Tested |
| Narration voice licensed for distribution | ⏳ **(launch)** | The default macOS voice is marked `development_only` and the player says so. Replace with a licensed TTS provider or recorded narration |
| Job payloads hold IDs only, never personal data | ✅ | |

## AI-specific
| Item | Status | Notes |
|---|---|---|
| Provider key only on the server; never in client bundles | ✅ | |
| Data minimisation: no names, emails or DOB sent to the provider | ✅ | `composeTurnText` |
| Student text and images treated as data, not instructions; tool surface limited to a sandboxed calculator | ✅ | mathjs with parser, import and unit-creation functions disabled |
| Per-student daily quota (failed generations don't count) and per-minute burst limit | ✅ | Tested |
| Refusals and provider errors handled without blaming the student | ✅ | Server-side refusal fallback enabled |
| Every call metered (tokens, latency, model, cost estimate) | ✅ | `ai_usage_events` |
| Report-an-answer flow to a reviewer queue without student identity | ✅ | |
| Wellbeing and helpline guidance in the tutor prompt | ⚖️ | Needs review by a child-safety advisor |
| Evaluation set and regression gate before model or prompt changes | ⏳ | See [09-ai-architecture.md §7](09-ai-architecture.md#7-evaluation) |

## Privacy and compliance (India)
| Item | Status | Notes |
|---|---|---|
| Age gate and guardian consent before a minor can use the platform | 🟡 ⚖️ | An emailed single-use link with a plain-language notice. Whether this meets the DPDP Rules' "verifiable" consent standard needs legal review. |
| No advertising, no third-party trackers, no sale of data | ✅ | |
| Restrictions on tracking or behavioural monitoring of children (DPDP Act §9) | ⚖️ | Learning analytics are first-party and educational. Applicability of the Rules' exemptions to an online coaching platform must be confirmed. |
| Right to access (JSON export) and erasure (account deletion with password) | ✅ | Tested, including lecture progress and bookmarks; uploads are removed from storage |
| Privacy notice, terms and grievance officer contact | ⏳ ⚖️ **(launch)** | |
| Retention policy (doubt images, events, logs, backups) | ⏳ **(launch)** | Proposed: doubt images 180 days, raw events 24 months, then aggregated |
| Data residency in India; processor agreements with AI and hosting providers | ⏳ ⚖️ **(launch)** | |
| Parent access limited to summaries, never private conversations | ⏳ | Designed for Phase 5 |
| Proctoring consent, minimal retention, appeals | ⏳ | Phase 4 design in [07-user-journeys.md](07-user-journeys.md) (J8) |

## Operations
| Item | Status | Notes |
|---|---|---|
| Secrets via environment variables, validated at boot | ✅ | `src/server/platform/env.ts` |
| Append-only audit log of content, curriculum, consent and account changes | 🟡 | Enforced by code. Also revoke `UPDATE`/`DELETE` on `audit_logs` for the app's database role **(launch)**. |
| Health endpoint | ✅ | `/api/health` |
| Managed Postgres with daily backups, point-in-time recovery and a tested restore | ⏳ **(launch)** | |
| TLS everywhere; HSTS at the edge | ⏳ **(launch)** | Hosting configuration |
| Error monitoring and alerting (e.g. Sentry or OpenTelemetry) | ⏳ **(launch)** | |
| Dependency audit in CI; lockfile committed | 🟡 | Lockfile ✅; CI not yet set up |
| External penetration test | ⏳ **(launch)** | |
