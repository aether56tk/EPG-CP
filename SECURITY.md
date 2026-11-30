# Security Policy

## Scope

EPG-CP is a browser-based research software prototype. This policy covers security issues in the public repository and its browser application.

## Reporting a vulnerability

Please do not publish exploitable details, credentials, personal data or participant information in a public issue. Use GitHub's private vulnerability reporting feature if it is enabled for this repository. If private reporting is unavailable, contact the repository maintainer through the contact method listed on the GitHub profile and provide a concise description without attaching sensitive data.

Include:
- affected page, component or commit;
- steps to reproduce using synthetic data;
- expected and observed behaviour;
- potential impact;
- a suggested mitigation, if known.

Do not test against systems, accounts or devices you do not own or have explicit permission to assess.

## Data protection

- Do not commit real participant data, names, recordings, clinical notes, consent forms, access tokens or secrets.
- Use synthetic or properly de-identified test data.
- Treat browser local storage and exported files as data that may be accessible to other users of the same device.
- Review third-party dependencies and external assets before adding them.
- Never put privileged keys or service credentials in client-side code.

## Current limitations

The project README describes the current prototype boundaries. In particular, selecting a Bluetooth device does not establish a working sensor data connection, and simulated or manually controlled contact states are not physiological measurements.

## Response

The maintainer will assess reports, attempt to reproduce issues and coordinate a fix or mitigation. No response-time guarantee is made for this early-stage project.
