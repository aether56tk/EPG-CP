# Data Dictionary — Draft

This is a proposed minimum schema for future structured contact/sensor CSV files. It does not imply that every field is currently implemented or required by the existing importer. Confirm the importer behaviour before using this schema with current application builds.

| Field | Type | Meaning | Rule |
|---|---|---|---|
| participant_code | string | Pseudonymous study code | Do not use a name or direct identifier |
| session_code | string | Unique session code | Unique within a study |
| timestamp_ms | integer | Time relative to session start | Non-negative; document clock origin |
| channel_id | string | Electrode/sensor channel identifier | Must match documented channel map |
| contact_state | string | Recorded state | Define allowed values and encoding |
| source_type | enum | Data provenance | simulated, manual or sensor_import |
| protocol_version | string | Task/protocol identifier | Record exact version |
| device_id | string | Pseudonymous device identifier | Do not include serial numbers if identifying |

## Required metadata for a future validated dataset

- schema version;
- units and sampling rate;
- device and firmware model/version where relevant;
- channel/electrode mapping;
- timestamp origin and time zone policy;
- missing-value and dropped-packet representation;
- acquisition source and processing settings;
- software release/commit identifier.

Never put identifiable participant data in public example files. Use synthetic fixtures for tests and demonstrations.
