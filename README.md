# DarsLab Open

**DarsLab Open** is an open-source (MIT) pedagogical methods library, live interactive classroom games platform, and offline A4 printable kit hub built for teachers, lecturers, and students.

Every method in the platform can be used in **both** environments:

1. **Online / Projector Mode:** Launch immediately in the browser with zero registration, customizable lesson topics or term lists, built-in classroom countdown timer, tactile sound cues, and fullscreen view.
2. **Offline / Print Mode:** Generate clean A4 print-ready handouts (Page 1: one-page Teacher Scenario Guide; Page 2: tailored Student Worksheet or 6 unique randomized BINGO sheets), export Markdown (`.md`) lesson plans, or run the entire app offline via its built-in Service Worker PWA cache.

## Included Pedagogical Methods & Live Tool Engines (12)

| Code | Method (UZ / EN) | Interactive Tool Engine | Offline A4 Kit |
| :--- | :--- | :--- | :--- |
| M-01 | B-B-B Jadvali / K-W-L Chart | 3-Column Live Board | 3-Column A4 Worksheet |
| M-02 | Klaster / Cluster Mind Map | Dynamic Branching Cluster | 6-Node Radial SVG Sheet |
| M-03 | Baliq Skeleti / Fishbone Diagram | Cause-and-Fact Fishbone | Printable Fishbone SVG |
| M-04 | T-Jadval / T-Chart | Two-Column Evidence Board | 2-Column A4 Worksheet |
| M-05 | Venn Diagrammasi / Venn Diagram | 3-Zone Overlap Organizer | Overlapping Circles SVG |
| M-06 | Omad Gʻildiragi / Spin Wheel | Animated SVG Spinner | Prompt Cards Sheet |
| M-07 | Tezkor Guruhlar / Team & Role Builder | Random Group & Role Shuffler | Role Responsibility Cards |
| M-08 | 6 Fikrlash Qalpogʻi / Six Thinking Hats | Interactive Hat Selector & Notes | 6-Hat Group Worksheet |
| M-09 | Sinkveyn / Cinquain Builder | Live 5-Line Word Counter & Card | Dual Cinquain Cards |
| M-10 | Juftini Top / Matching & Flashcards | Memory Grid + Flashcard Flip | Cut-Out Pair Cards |
| M-11 | Atamalar BINGO / Terminology BINGO | 3x3 & 4x4 Interactive BINGO | 6 Unique A4 BINGO Sheets |
| M-12 | Blits-Debat / Debate & True/False Blitz | Dual-Side Debate + Blitz Quiz | Statement Response Sheet |

## Key Features

- **Trilingual (UZ / RU / EN):** Instant language switching across the interface, all 12 method guides, interactive classroom tools, and A4 printable worksheets.
- **Zero Backend, Zero Login:** 100% client-side static application with offline PWA support (`public/manifest.webmanifest` and `public/sw.js`).
- **Light & Dark Themes:** Academic warm-paper daylight theme and low-glare dark mode for classroom projectors.
- **Open-Source Contributor Studio:** Built-in form to draft new pedagogical methods, test them immediately in local storage, and export schema-valid JSON for GitHub Pull Requests.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Deployment

DarsLab Open compiles to static files inside `dist/` and deploys with zero environment variables to:

- **Vercel:** Connect the GitHub repository (`vercel.json` is preconfigured).
- **Cloudflare Workers / Pages:** Deploy static assets (`wrangler.jsonc` is preconfigured).
- **GitHub Pages / Netlify:** Serve `dist/` directly.

## Project Structure

```text
darslab-open/
  public/
    favicon.svg
    manifest.webmanifest
    sw.js
  src/
    components/      # Header, Catalog, Detail, ToolsHub, Contribute, PrintKit, Timer
    data/            # 12 trilingual methods + local community storage
    i18n/            # UZ / RU / EN dictionaries and context
    lib/             # Theme manager and WebAudio sound cues
    tools/           # 6 reusable online classroom tool engines + ToolWorkspace
    types/           # Strict TypeScript PedagogicalMethod schema
```

## Contributing

We welcome teachers, instructional designers, students, and developers to contribute new methods, translations, and classroom engines. See [CONTRIBUTING.md](CONTRIBUTING.md) for the schema and Pull Request guide.

## License

Released under the [MIT License](LICENSE).
