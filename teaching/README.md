# Teaching: Day 2 Deck and Speaker Notes

- `Day2_What_Changed_on_Sui.pptx`: 15 editable slides with presenter notes.
- `Day2_What_Changed_on_Sui.pdf`: the same deck rendered with the real fonts.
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

The deck follows the class rhythm: what changed and why it matters (mainnet 142 to 144 on 4 December 2026), the publish charge (how it is calculated, where it shows, the budget trap, a failed transaction still pays, pricing a release), new framework functions, new errors and API changes, what each network runs now, transaction expiry on one slide, habits for upgrade weeks, the Protocol Watch demo, hands on, and take home.

Every number on the slides is either read from Sui GraphQL on 4 December 2026 (`pnpm verify` re-checks them) or comes from our five testnet transactions in `scripts/verified-run.json`. The screenshots in `assets/` were taken from the live site, https://day2-protocol-watch.vercel.app, on the same day.
