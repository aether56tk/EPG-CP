# Project Roadmap

This roadmap describes proposed work. Items are not complete until implemented, tested and documented in the repository.

## Now — Reliability and transparency
- [ ] Document the application architecture and data flow.
- [ ] Define and validate a versioned CSV import schema.
- [ ] Clearly label simulated, manually entered and imported data throughout the UI and exports.
- [ ] Add automated tests for parsing, validation and export behaviour.
- [ ] Add accessible keyboard interactions and form validation.
- [ ] Establish a documented release and issue-triage process.
- [ ] Select and add an explicit open-source licence before inviting external code contributions.

## Next — Research reproducibility
- [ ] Add session metadata for protocol, software version and acquisition source.
- [ ] Add data-quality summaries and import error reports.
- [ ] Add reproducible synthetic test fixtures.
- [ ] Document a human annotation and agreement-study protocol.
- [ ] Add privacy-conscious export and deletion guidance.

## Later — Hardware feasibility
- [ ] Select a documented, externally testable sensor platform.
- [ ] Specify GATT services, characteristics, packet schema and channel mapping.
- [ ] Implement BLE acquisition only after protocol details are available.
- [ ] Add connection-state, packet-loss and timestamp diagnostics.
- [ ] Complete bench testing and independent safety review before considering human use.

## Research validation — gated milestone
- [ ] Obtain ethics approval and consent where human data are involved.
- [ ] Collect governed, appropriately de-identified reference data.
- [ ] Freeze acquisition and analysis protocols.
- [ ] Obtain independent expert annotations.
- [ ] Conduct pre-specified analysis and report limitations.
- [ ] Publish evidence before making measurement-performance claims.
