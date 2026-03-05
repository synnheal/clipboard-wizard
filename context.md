Clipboard Wizard — Implementation Plan
Context

Portfolio project: offline-first text transformer pour le clipboard :

Slugify

Case convert (upper/lower/title/sentence/camel/snake/kebab)

Trim / normalize whitespace

Sort lines / reverse / shuffle

Unique lines / remove empty lines
Bonus :

Macros enchaînables (pipeline de transformations)

Templates (snippets réutilisables, variables)

Stack :

Next.js App Router + React + TypeScript

Tailwind + shadcn/ui

next-intl (EN/FR) + next-themes

State: Zustand

Validation: Zod

Storage: localStorage (ou IndexedDB si tu veux historique lourd)

Clipboard API: read/write (avec fallback manual copy)

Project Structure

clipboard-wizard/
├── src/
│ ├── app/
│ │ ├── [locale]/
│ │ │ ├── layout.tsx # NextIntlClientProvider + ThemeProvider
│ │ │ ├── page.tsx # Main workspace
│ │ │ ├── macros/page.tsx # Macro library
│ │ │ └── templates/page.tsx # Template library
│ │ ├── layout.tsx
│ │ └── globals.css
│ ├── components/
│ │ ├── ui/ # shadcn
│ │ ├── layout/ # Header, AppShell, WorkspaceLayout
│ │ ├── editor/ # InputEditor, OutputViewer, DiffToggle
│ │ ├── transforms/ # TransformCard, TransformPicker
│ │ ├── pipeline/ # PipelineBuilder (dnd), StepEditor, RunBar
│ │ ├── templates/ # TemplateEditor, TemplateVariables
│ │ └── shared/ # Toasts, LanguageToggle, ThemeToggle, CopyButton
│ ├── stores/
│ │ ├── text-store.ts # input, output, lastRun, errors
│ │ ├── pipeline-store.ts # steps[], selectedStep, macros
│ │ ├── templates-store.ts # templates[], activeTemplateId
│ │ └── settings-store.ts # locale, default options
│ ├── lib/
│ │ ├── transforms/
│ │ │ ├── index.ts # registry of transforms
│ │ │ ├── slugify.ts
│ │ │ ├── casing.ts
│ │ │ ├── lines.ts # sort/unique/remove-empty
│ │ │ ├── whitespace.ts # trim/normalize
│ │ │ └── utils.ts # common helpers
│ │ ├── pipeline/
│ │ │ ├── runner.ts # apply steps sequentially
│ │ │ ├── schema.ts # Zod schemas for steps/macros
│ │ │ └── presets.ts # built-in macros
│ │ ├── templates/
│ │ │ ├── engine.ts # {{var}} replacement + functions
│ │ │ └── schema.ts # template schema
│ │ └── utils/
│ │ ├── clipboard.ts # read/write helpers
│ │ ├── storage.ts # localStorage wrapper + migrations
│ │ └── debounce.ts
│ ├── hooks/
│ │ ├── useClipboard.ts
│ │ ├── useKeyboardShortcuts.ts
│ │ ├── usePersistedStore.ts
│ │ └── usePipelineRunner.ts
│ └── types/
│ ├── transforms.ts
│ ├── pipeline.ts
│ └── templates.ts
├── messages/
│ ├── en.json
│ └── fr.json
├── middleware.ts
└── next.config.ts

Key Architecture Decisions
1) Transform registry (extensible)

Chaque transformation est un objet :

id, labelKey, descriptionKey

schema (Zod) pour options

apply(input, options) => output

previewHint (ex: “line-based” vs “string-based”)

➡️ Tu peux ajouter de nouvelles transforms sans toucher le pipeline.

2) Pipeline = liste d’étapes typées

Un step :

type: 'slugify' | 'case' | 'trim' | ...

options: {...}

enabled: boolean

Runner :

applique step par step

capture erreurs + step index

support “dry-run” (preview)

3) Templates = engine simple (safe)

Remplacement {{var}}

Fonctions basiques : {{slug(var)}}, {{upper(var)}}, {{date("YYYY-MM-DD")}}

Pas d’exécution de code arbitraire (sécurité + simplicité)

4) UX “Clipboard-first”

Boutons : “Paste from clipboard”, “Copy output”

Auto-run toggle (run pipeline on input change, debounced)

Diff view optionnel (avant/après)

Implementation Phases
Phase 1 — Foundation

Scaffold Next.js + Tailwind + shadcn/ui + TS

Install deps: zustand, next-intl, next-themes, zod, @dnd-kit (pour pipeline builder), uuid

Setup i18n + theme

Workspace layout:

Left: Input editor

Center: Pipeline builder

Right: Output viewer + actions (copy/download)

Clipboard helpers (read/write) + fallbacks

DoD

Paste → input rempli, run simple transform, copy output fonctionne.

Phase 2 — Core transforms (MVP)

Implement transforms:

trim (start/end/both)

normalizeWhitespace (spaces, tabs, newlines)

caseConvert (upper/lower/title/sentence/camel/snake/kebab)

slugify (accents → ascii, replace spaces, remove punctuation)

sortLines (asc/desc, case sensitive toggle)

uniqueLines (keep order vs sort)

removeEmptyLines

TransformPicker UI (cards)

Apply single transform mode (quick tools) + output render

DoD

Chaque transform a options de base + résultats attendus.

Phase 3 — Pipeline builder (Bonus macros enchaînables)

PipelineBuilder (dnd-kit sortable list)

add step

reorder

enable/disable

duplicate step

StepEditor:

options form généré via Zod schema

Runner:

run pipeline -> output

show per-step preview (option “inspect”)

Presets macros (built-in):

“Clean list” = trim + remove empty + unique

“URL slug” = trim + slugify + lowercase

“CSV column cleanup” = normalize + trim + unique

DoD

Pipeline de 3 étapes reorderable, output correct, presets importables.

Phase 4 — Macro library (save/load/share)

Macro entity:

id, name, steps[], createdAt, updatedAt

Macros page:

save current pipeline as macro

rename, delete, duplicate

import/export JSON (share)

Storage migrations (versioning)

DoD

Refresh → macros persistent; import/export JSON marche.

Phase 5 — Templates (Bonus)

Template engine engine.ts

parse {{token}}

support functions: upper, lower, slug, trim, date

Template editor UI:

template text

variables panel (key/value inputs)

live preview output

Templates library:

save/load templates

presets:

“Git branch name” (feature/{{slug(title)}})

“Commit message” ({{type}}: {{sentence(title)}})

“Filename pack” ({{date}}_{{slug(name)}})

DoD

Modifier variables → preview update instant; apply template → envoie résultat dans output.

Phase 6 — Polish

Keyboard shortcuts:

Ctrl+V paste into input

Ctrl+Enter run

Ctrl+Shift+C copy output

Diff mode (option):

show line diff (simple) ou highlight changed lines

Error UX:

show step failing + reason

Performance:

debounce auto-run

handle huge text (100k+ chars) sans freeze (transformations linéaires)

Verification Checklist

i18n EN/FR + theme ok

Paste clipboard → input ok

Core transforms:

slugify accents ok

case convert correct

unique lines correct

Pipeline:

add steps, reorder, disable

output correct

Macros:

save, load, persist, import/export JSON

Templates:

variables, functions, preview

Copy output works

Offline works (no network)

Risques techniques (et parades)
1) Clipboard API permissions

Bouton “Paste” déclenche action utilisateur (obligatoire)

Fallback : focus input + “Ctrl+V”

Message clair si permission refusée

2) Slugify multi-langues

Utiliser String.normalize("NFD") + remove diacritics

Option “keep unicode” (bonus) si tu veux

3) Transforms sur gros texte

Toutes tes transforms doivent être O(n)

Debounce + pas de recalcul sur chaque keypress si auto-run activé

4) Templates sans exécution code

Limite à fonctions whitelistées

Pas d’eval

“Portfolio narrative” (pitch)

Clipboard Wizard est un studio de transformation de texte offline-first : outils rapides (slugify, casing, tri, dédoublonnage) + un pipeline de macros chaînables et une bibliothèque de templates avec variables. Le tout pensé “clipboard-first” pour automatiser des tâches répétitives en quelques clics.