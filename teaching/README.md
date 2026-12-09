# Teaching: Day 2 Deck and Speaker Notes

- `Day2_Whats_New_on_Sui.pptx`: 13 editable slides with presenter notes.
- `Day2_Whats_New_on_Sui.pdf`: the same deck rendered with the real fonts.
- `day2-quiz.md`: the closing quiz, 16 questions on the twelve tips with answers, a line to read after each, spares and an answer key.
- `news.cjs`: the announcements, dates and tips the deck uses, each with its source.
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

What's New on Sui: four months of Sui (August to December 2026) in plain words, for students who do not know Move syntax yet. 13 slides: the four months on one page, how Sui changes, the big announcements (money and payments; builders, AI and a record), the 1 SUI publish charge, what got cheaper, wallets and money, building, reading the chain, what comes next, twelve things to remember, and the quiz (`day2-quiz.md`).

Network facts are checked live by `pnpm verify`. Announcements are dated and linked in `news.cjs` and in the speaker notes; items that could not be confirmed at a source were left out (listed at the end of the sources). Testnet runs: `scripts/verified-run.json` and `move/whats_new/README.md`.
