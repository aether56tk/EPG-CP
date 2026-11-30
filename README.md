# Wireless EPG-CP — Smart Palate & Speech Analysis System

**EPG-CP is an early-stage, browser-based research software prototype for EPG-inspired palate configuration, tongue–palate contact visualization and speech-session documentation.**

It is designed as an exploratory workspace for students, researchers and developers in speech science and speech-language pathology.

> **Research and safety status:** This is not a medical device, diagnostic system or clinically validated assessment tool. Contact patterns may be manually controlled or simulated. Do not interpret simulated states as physiological measurements or use the software to make clinical decisions.

## Project goals

- Explore individualized digital palate configuration.
- Visualize illustrative tongue–palate contact patterns.
- Organize research sessions and speech observations.
- Import and inspect structured sensor CSV files.
- Associate locally previewed audio/video with research sessions.
- Export session logs and print-ready research summaries.

## Current features

- Dashboard and anonymous participant/session identifiers.
- Research session creation and recent-session views.
- Digital palate measurement form and STL/PLY filename selection.
- Configurable illustrative electrode grid.
- Interactive four-state EPG-style contact visualization.
- Local event log and CSV export.
- Sensor CSV import with explicitly labelled simulated sensor values.
- Best-effort Web Bluetooth device selection.
- Local audio/video previews and metadata associations.
- Browser print workflow for research reports.
- Responsive laptop and mobile interface.

## Try the application

Open the GitHub Pages deployment if enabled:

https://aether56tk.github.io/EPG-CP/

For local use, open `index.html` in a modern browser. A local development server (for example, VS Code Live Server) may provide a more consistent experience.

The workspace stores its current local data in the browser's local storage. Treat shared devices and exported files accordingly. Do not enter identifiable participant information.

## How the prototype works

The current workflow is:

1. Create a research session using a participant code.
2. Configure the illustrative palate/electrode layout.
3. Manually explore or simulate contact states.
4. Optionally import a sensor CSV and verify its column mapping.
5. Associate local media previews and session notes.
6. Review the event log and export available research data/report.

The workflow is for software demonstration and research planning. It is not a validated acquisition or measurement pipeline.

## Known limitations — read before use

| Area | Current status |
|---|---|
| Contact visualization | Manually controlled or simulated; not physiological measurement |
| Bluetooth | Device selection is best-effort; custom GATT service/characteristic protocol is not implemented |
| Sensor CSV | Basic parser; column mapping and imported values require verification |
| STL/PLY | Filename selection only; actual 3D mesh rendering is not implemented |
| Audio/video | Local preview only; content is not automatically analysed |
| Clinical output | No diagnosis, treatment recommendation or validated clinical speech score |
| Validation | No clinical validity or measurement accuracy claim is made |

## Research integrity and validation

The project separates software functionality from evidence of clinical or research validity. A working interface, synthetic test or passing software check does not establish physiological accuracy.

See:
- [Validation protocol](docs/VALIDATION_PROTOCOL.md)
- [Data dictionary draft](docs/DATA_DICTIONARY.md)
- [Development roadmap](ROADMAP.md)

Before any human-subject study, obtain the required institutional ethics approval and informed consent, define a protocol, use approved secure storage, and protect participant confidentiality. Any future intraoral hardware requires qualified engineering and safety review, including material, retention/aspiration, electrical, thermal and moisture risk assessment before human use.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening an issue or pull request. Use synthetic data only in public examples, screenshots and tests. Contributions must preserve clear labels for simulated, manually entered and imported data.

## Security and privacy

Read [SECURITY.md](SECURITY.md) before reporting a vulnerability. Never commit credentials, participant recordings, identifiable health information, consent documents or private clinical records.

## Citation

Citation metadata is provided in [CITATION.cff](CITATION.cff). If you use this software in academic work, cite the repository version or commit used and describe the prototype's limitations.

## Licence

No open-source licence has been selected for this repository yet. Until a licence is added, do not assume that the code may be reused, redistributed or modified under an open-source licence. The maintainer should select a licence before inviting external code contributions.

## Maintainer

Adithyan Tk — BASLP student exploring speech science, research software and healthcare technology.
