# Teaching: Day 2 Deck and Speaker Notes

- `Day2_Whats_New_on_Sui.pptx`: 24 editable slides with presenter notes.
- `Day2_Whats_New_on_Sui.pdf`: the same deck rendered with the real fonts.
- `day2-quiz.md`: the closing quiz, 17 questions on the twelve tips with answers, a line to read after each, spares and an answer key.
- `day2-speaker-notes.md`: before-class checks, run of show, the testnet runs used in class, sources, and the notes for every slide.

## Rebuild

```sh
pnpm slides                                           # pptx + speaker notes

PYTHON=/path/to/python-with-pymupdf pnpm slides:pdf   # macOS only: Quick Look + Chrome
```

`pnpm slides:pdf` asks Quick Look for an HTML preview of the pptx, rasterises the shapes Quick Look stores as PDFs (`render-quicklook.py`, needs PyMuPDF), injects the fonts from `fonts/`, and prints the PDF in Chrome. Set `SHOTS=<dir>` to keep one PNG per slide for checking.

Quick Look renders rounded shapes in parallel and often drops a card from one slide onto another (a white or blue card over a screenshot). `render.ts` now matches every rendered shape to a shape of its own slide by position, removes the ones that match nothing, and renders again if a slide is left missing one. It prints how many it removed.

## The style kit

`deck-kit.cjs` is copied unchanged from the November Day 3 deck: DM Sans and JetBrains Mono, dark `07080F`, paper `F4F5F8`, blue `2338FF`, periwinkle `A3B2FF`, mono `[ EYEBROW ]` labels. Fonts are under the SIL Open Font License; the licences are in `fonts/`.

## Day 2 specifics

What's New on Sui: the Sui the class knows, and what changed since 4 September 2026, when mainnet ran protocol 135. The deck opens with the three months (nine upgrades, the numbers, this morning's move to 145, how a release becomes the rules), then walks one transaction through eight stops (sign, submit, PTB, Move, framework, balances, gas, read), each a table of what you knew at 135 against what is true at 145 with the date it reached mainnet. Each stop is written as what changed for the student, not syntax. Then protocol 146 on its way, Protocol Watch, hands on, two questions, the line, twelve dated tips (slides 22 and 23) and the quiz on them (`day2-quiz.md`).

Every fact on the slides is checked live by `pnpm verify` (sections 7 to 9 for the since-September claims) or comes from our testnet runs: `scripts/verified-run.json` (4 December) and `move/whats_new/README.md` (9 December). The screenshots in `assets/` were taken from the live site, https://day2-protocol-watch.vercel.app.
