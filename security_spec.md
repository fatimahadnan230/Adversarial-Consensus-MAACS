# Security Specification - EquiGen

## Data Invariants
1. An analysis record must contain all three agent outputs (Proposer, Adversary, Mediator).
2. The timestamp must be a valid server time.
3. The final decision must be derived from the consensus logic.

## The "Dirty Dozen" Payloads (Denial Tests)
1. **The Spoof Proposer**: Attempt to write an analysis with a fake Proposer approval that skipped the logic.
2. **The Bias Eraser**: Attempt to delete an analysis that detected high bias.
3. **The Identity Hijack**: Attempt to change the `input.fullName` of an existing analysis.
4. **The Timestamp Faker**: Providing a client-side timestamp instead of a server one.
5. **The Junk ID**: Creating an analysis with a 2MB document ID.
6. **The Massive Payload**: Injecting 1MB of text into the `notes` field.
7. **The Status Jump**: Manually setting `mediator.consensusReached` to true without a Mediator run.
8. **The Orphan Analysis**: Creating an analysis without any input data.
9. **The Anonymous Write**: Unauthenticated users trying to write to the `/analyses` collection.
10. **The Update Trap**: Trying to modify the `adversary.severity` after creation.
11. **The Query Scraping**: Attempting to list all analyses without filters (if we had private ones).
12. **The Ghost Field**: Adding `isVerified: true` to the analysis data via a client write.

## Test Strategy
Since writes happen via the Node.js backend (using `firebase-admin` service account), the client-side rules will be strictly **read-only** for the public, or even more restricted if the user wants private audits. For this demo, we'll allow public reads of the consensus log.
