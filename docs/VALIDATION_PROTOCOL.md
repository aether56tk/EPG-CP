# Validation Protocol — EPG-CP

## 1. Purpose

This document defines a staged plan for evaluating EPG-CP as research software. It is a protocol outline, not evidence that validation has been completed.

## 2. Current evidence boundary

The current application is a research software demonstrator. Its palate contact display can be manually controlled or simulated. Sensor CSV import is a basic parser and requires verification of column mapping. Bluetooth device selection is best-effort only; the device's GATT service, characteristic UUIDs and data protocol are not implemented. Audio and video previews are local and are not automatically analysed.

Therefore:
- simulated contact states must not be reported as physiological observations;
- a selected Bluetooth device must not be described as a functioning sensor stream;
- imported values must be checked against the source file;
- no diagnostic accuracy, treatment benefit or clinical validity is claimed.

## 3. Proposed validation stages

### Stage A — Software verification
- Define supported browsers and minimum versions.
- Test session creation, editing, persistence and deletion.
- Test CSV import with valid, malformed, empty and unexpected-column files.
- Test export round-tripping and report generation.
- Test responsive layouts, keyboard navigation and accessible labels.
- Record defects and link test evidence to the release.

### Stage B — Data integrity and provenance
- Define a documented CSV schema with units, timestamps, channel identifiers and missing-value rules.
- Reject or clearly flag malformed rows and unsupported schemas.
- Preserve original imported files or hashes where ethically and technically appropriate.
- Record whether each value is manually entered, simulated or imported.
- Record software version, import time, protocol version and processing settings.

### Stage C — Sensor integration (future work)
- Obtain manufacturer documentation for the device and its GATT services/characteristics.
- Specify packet format, sampling rate, electrode/channel mapping, timestamps and error handling.
- Test connection loss, reconnection, partial packets, duplicate packets and out-of-order timestamps.
- Use bench-test fixtures and synthetic signals before any human-facing study.
- Complete electrical, thermal, moisture, material, retention and biocompatibility reviews appropriate to the proposed hardware.

### Stage D — Research study (future work)
- Obtain institutional ethics approval and informed consent before collecting human data.
- Define inclusion/exclusion criteria, speech tasks, recording conditions and reference annotations in advance.
- Use participant codes and approved secure storage; do not upload identifiable records to this public repository.
- Obtain independent expert annotations and define inter-rater procedures.
- Predefine outcomes, exclusions, missing-data handling and statistical analysis.
- Report uncertainty, failures, subgroup limitations and deviations from protocol.

## 4. Suggested software metrics

For software/data-pipeline validation, report:
- import acceptance and rejection counts;
- row/field parsing errors;
- timestamp continuity and missing-data rates;
- export/import consistency;
- crash or exception rate;
- reproducibility across repeated runs and supported browsers.

For any future comparison with expert annotations, select agreement and event-detection metrics appropriate to the research question and data structure. Do not select metrics after inspecting results solely to improve apparent performance.

## 5. Release evidence

Each research release should identify:
- version and commit;
- supported browser/platform;
- tested workflows and test data type;
- known defects and limitations;
- whether outputs are simulated, manually entered or sensor-derived;
- validation stage completed and evidence location.

## 6. Status

This document describes planned work. No human-subject validation, physiological measurement accuracy or clinical validity is asserted by the existence of this protocol.
