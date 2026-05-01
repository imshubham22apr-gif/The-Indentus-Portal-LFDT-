# Identus Identity Portal

A frontend-first simulation of Self-Sovereign Identity workflows, focused on system behavior, failure handling, and observability.

---

## What this is

A browser-based simulation of how a Self-Sovereign Identity system actually works :- from creating a DID to issuing a credential, verifying it, handling failures, and watching the system recover. There's no real backend. The point is to make the flows visible and debuggable before any real integration exists.

---

## Why this exists

Hyperledger Identus has solid APIs. What it doesn't have is a simple way to see the full picture :- how a DID gets created, how a credential moves from issuer to holder, what a verification failure looks like in context, or how system state changes across multiple operations.

Most SSI documentation describes components in isolation. This project ties them together into something you can actually interact with, break intentionally, and observe in real time.

---

## What it does

- **Create DIDs** :- generate local or published decentralized identifiers with configurable key curves (Secp256k1, Ed25519)
- **Publish to chain** :- simulate anchoring a DID to Cardano Preprod testnet with a mock transaction hash and 30% failure rate
- **Issue credentials** :- walk through a multi-step issuance flow: schema selection, recipient binding, cryptographic signing
- **Verify credentials** :- run a staged verification pipeline (signature check, issuer resolution, ledger proof, revocation check) with realistic failure injection
- **Manage connections** :- simulate DIDComm peer connections
- **Track everything** :- every action pushes to an activity log and event timeline with timestamps, status, and failure context
- **Reset state** :- wipe the system back to a clean baseline with a single confirmed action

---

## What makes this different

Most UI demos for identity systems show the happy path. This one doesn't.

The verification engine has a 40% chance of failing at one of four different steps, each with a distinct error message. DID publishing fails 30% of the time with a network error logged to the timeline. Credential issuance can fail due to an invalid subject DID or a simulated signing authority going offline.

When failures happen, the system status indicator in the top bar changes :- from `OPERATIONAL` to `DEGRADED` or `FAILURE` depending on the error density in recent events. The event timeline shows exactly what happened and when. You can read the failure, understand it, reset the system, and run the flow again.

The system also models role-based behavior. You can switch between Holder, Issuer, and Verifier modes, and between Edge and Cloud agent simulation. Each mode changes what's available and what the UI warns you about.

This is not just a UI. It is a simulation of how an SSI system behaves under real conditions.

---

## System overview

The architecture is intentionally flat. There's no API layer :- the Redux store acts as the system state, mutations are dispatched like events, and the UI reads from that state reactively.

```
User action
  → Redux dispatch
    → State mutation (slice reducers)
      → Activity log entry (with timestamp + status)
        → Event timeline update
          → System status recalculation
            → UI reflects new state
```

Every significant action :- success or failure :- emits an activity item. The dashboard reads those items to calculate system health, populate the event timeline, and display the last known success and error. The reset button clears all of it and emits a recovery event.

---

## Key features

- **DID Management** :- create, publish, copy, and track local vs on-chain identity documents
- **Credential Wallet** :- stored credentials with format metadata (JWT-VC, SD-JWT, AnonCred) and issuer DID
- **Issuance Flow** :- four-step wizard: schema → recipient → review → sign and dispatch
- **Verification Engine** :- staged pipeline with injected failures at each step
- **DIDComm Connections** :- peer connection management with simulated handshake
- **Event Timeline** :- chronological `[HH:MM:SS]` log with failure context and status annotations
- **System Status Indicator** :- live `OPERATIONAL / DEGRADED / FAILURE` badge derived from recent error density
- **Role Switching** :- Holder, Issuer, Verifier mode switching affects available actions across the app
- **Mode Awareness** :- Edge (local simulation) vs Cloud (remote agent, requires configuration)
- **Failure Simulation** :- deliberate randomized failures with realistic error messages
- **Manual Reset** :- confirmed state wipe with toast feedback and a recovery event pushed to the timeline

---

## Example flow

```
1. Create DID (local)
     -> "primary-identity DID created" logged to timeline

2. Publish DID
     -> 30% chance: "Network failure while publishing" logged, status -> DEGRADED
     -> 70% chance: "DID published to Cardano" logged, txHash generated

3. Issue credential to recipient DID
     -> Subject DID validation, signing step
     -> On failure: "Signing authority offline" logged

4. Verify a credential
     -> Pipeline: signature -> issuer resolution -> ledger proof -> revocation
     -> On failure at step 2: "Issuer not found" logged, status -> DEGRADED

5. System shows DEGRADED with failure count in status badge

6. Click "RESET SYSTEM STATE" -> confirm -> state cleared
     -> "[10:05:12] System reset by user -> OPERATIONAL" logged
     -> Toast: "System state reset successfully"
     -> Status badge back to OPERATIONAL
```

---

## Screenshots

### System Dashboard
Realistic event timeline and high-fidelity system diagnostics.
![Dashboard Area](assets/screenshots/dashboard.png)

### Verification Pipeline
Staged verification with real-time status updates and failure simulation.
![Verification Flow](assets/screenshots/verify.png)

### Identity Management
Local vs On-Chain DID status tracking with modern card aesthetics.
![DID Management](assets/screenshots/dids.png)

---

## Tech stack

| Layer | Choice |
|---|---|
| Framework | React 18 |
| Language | TypeScript |
| State | Redux Toolkit |
| Styling | Tailwind CSS |
| Routing | React Router v6 |
| Icons | Lucide React |
| Build | Vite |

---

## Running locally

```bash
git clone https://github.com/Aaravanand00/Identus-Portal-LFDT.git
cd Indentus-Portal-LFDT
npm install
npm run dev
```

Opens at `http://localhost:5173`. No environment variables, no backend, no configuration needed.

---

## Honest limitations

- No real Identus SDK integration :- all operations are simulated in Redux
- No actual blockchain interaction :- transaction hashes are randomly generated strings
- No real DIDComm messaging :- connections are local state entries
- Verification runs against mock data, not real credential payloads
- Failure probabilities are hardcoded and not configurable from the UI

---

## What comes next

- Integrate the Hyperledger Identus TypeScript SDK for real DID operations
- Connect to a Cloud Agent endpoint with actual API calls
- Real DIDComm v2 message exchange
- Persistent state across sessions
- Configurable failure rates for testing specific scenarios

---

## A note on how this started

This project started as a UI mock to understand Identus component structure. It kept growing because each new feature exposed a gap :- you can't just show a credential without showing what happens when the issuer DID can't be resolved, or what a system looks like when three verifications fail in a row. The simulation layer exists because SSI workflows have enough moving parts that you need to see them fail to understand them.
