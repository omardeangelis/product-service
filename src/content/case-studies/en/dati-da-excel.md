---
lang: en
translationOf: dati-da-excel
title: "Rethinking data entry across an entire app"
excerpt: "Letting the app's operators copy a row from Excel, Google Sheets or a CSV, paste it, and get numbers normalised in every language and currency, with the feature rolled out across 31 tables."
seo:
  description: "Copy a row from Excel, Google Sheets or a CSV and paste it into the app: numbers normalised in every language and currency, across 31 tables."
tags: ["Real shipped code", "Financial modeling · SaaS", "Reusable architecture"]
order: 3
draft: false
published: "2025-05-21"
cover:
  kind: img
  src: /case-studies/dati-da-excel/2-anteprima.png
  alt: "Preview of the row pasted from Excel"
  width: 3024
  height: 1964

home:
  tag: "Financial modeling · SaaS"
  title: "Copying rows straight into the app from Excel, Sheets and CSV"
  problem: "Filling in a table of financial data took hours of manual input, with hundreds of cells per table."
  solution: "Letting the app's operators copy a row from Excel, Google Sheets or a CSV, paste it, and get numbers normalised in every language and currency, with the feature rolled out across 31 tables"
  metrics:
    - value: "~30s"
      label: "to fill a table (previously ~15 min by hand)"
    - value: "31"
      label: "tables using the same paste engine, with no ad-hoc code"

meta:
  cliente: "Valueize · Financial modeling platform"
  ruolo: "Team"
  durata: "9 weeks"
  stack: "React 19 · TanStack Table · TanStack Query · Zod · Vitest"

contesto:
  heading: "Tables keep a product tidy. Then someone has to fill them in."
  paragraphs:
    - "Valueize is a financial modeling platform covering headcount, revenue, COGS, opex, working capital and cash flow. Each of these modules contains several grid tables that the user fills in to build the model. A model typically describes 3-4 fiscal years of a business at monthly granularity."
    - "An import feature existed, but the most common scenario was users importing partial or wrong files and ending up typing hundreds of cells by hand."

problema:
  heading: "Manual input, cell by cell, with the data already sitting on the other side of the screen."
  intro: "The flow was technically correct and practically painfully slow. Every cell was a validated input, but validation protected the single value, not the user's time or the variety of spreadsheets the data came from."
  items:
    - title: "One grid = dozens of cells to retype."
      text: "A table is usually filled 3-4 years at a time: in the yearly view that's about ten cells per row, in the monthly view it becomes 12 periods per year. Repeated across every line item, it adds up to hundreds of manual inputs and hours spent filling tables."
    - title: "Every spreadsheet speaks a different language."
      text: "An Italian Excel writes <em>1.234,56</em>, an American one <em>1,234.56</em>; one CSV export adds the currency symbol, another uses thousands separators, yet another puts negatives in parentheses. Even if you tried to paste, the input would have rejected almost everything: every format is a different case to handle."
    - title: "Nothing in between 'by hand' and 'full re-import'."
      text: "If after an import you noticed four wrong cells in the middle of a huge table, you had two options: retype them by hand, or re-import the whole table. Neither is a correction; both mean starting over."

risultati:
  heading: "Data entry stopped being the bottleneck."
  cards:
    - { pre: "~", from: 0, to: 30, post: "s", label: "to fill a table, down from an average of ~15 minutes typed by hand (3-4 years of data at a time)" }
    - { pre: "", from: 0, to: 31, post: "", label: "tables in the app served by the same paste engine, with no ad-hoc code" }
    - { pre: "", from: 0, to: 100, post: "%", label: "of pastes reversible with an undo that touches only the affected cells" }
  chart:
    title: "Before / after the change"
    rows:
      - { label: "Time to fill a table · before", width: "100%", value: "~15 min" }
      - { label: "Time to fill a table · after", width: "6%", value: "~30s", after: true }
      - { label: "Spreadsheet formats accepted · before", width: "16%", value: "manual input only", gap: true }
      - { label: "Spreadsheet formats accepted · after", width: "100%", value: "Excel · Sheets · CSV", after: true }
      - { label: "Tables with copy-paste · before", width: "3%", value: "0", gap: true }
      - { label: "Tables with copy-paste · after", width: "100%", value: "31", after: true }
  note: "The number that matters most is <strong>'31 tables'</strong>. The feature reached everywhere because the parser and the table know nothing about each other: two small, generic contracts, wired together with a few lines of configuration per table."

soluzione:
  heading: "Copy the row from Excel. Paste it. Done."
  intro: "A file import already existed, but it assumed a clean, complete spreadsheet. The typical user arrives with a hand-made plan instead: partial, messy, unlike any other, so a perfect import often wasn't even possible. <strong>Excel, Google Sheets and CSVs all put the same format on the clipboard, though:</strong> rows separated by line breaks, cells separated by tabs. One parser for that shared format is enough, instead of one per tool, and the row pastes as it is, without tidying anything first. It becomes a gesture instead of a procedure."
  items:
    - title: "One gesture: right click, Paste."
      text: "The user copies a row from their spreadsheet, right-clicks a cell and picks <em>Paste</em>. Before writing anything, a preview says how many cells are about to be pasted and shows the raw clipboard content: no surprises, you see what's about to happen."
    - title: "It normalises the numbers on its own."
      text: "<em>1.234,56 €</em> and <em>€1,234.56</em> are the same value written in two languages: both become <em>1234.56</em>. Currency symbols, thousands separators, parentheses for negatives, spaces: the parser interprets them and reduces them to a clean number, whichever spreadsheet produced them."
    - title: "Explicit guardrails, no silent truncation."
      text: "If you paste more cells than the row has, the app tells you and lets you choose instead of cutting silently. If the selection contains empty cells, it offers three clear behaviours: fill them with zero, keep the current value, or skip them."
    - title: "Every paste is reversible."
      text: "Right after pasting, the menu offers an <em>Undo</em> that restores only the cells it touched, leaving the rest of the row and the table alone. That ends the 'retype or re-import' dilemma: you fix four cells in the middle of a huge grid without starting over."
  gallery:
    caption: "The new flow: from the grid to fill in to the paste preview, the guardrails on row limits and empty cells, through to the targeted undo."
    shots:
      - { src: "/case-studies/dati-da-excel/1-griglia.png", alt: "The monthly headcount grid: previously filled one cell at a time" }
      - { src: "/case-studies/dati-da-excel/2-anteprima.png", alt: "Paste preview: 'Paste 16 Cells' with the raw clipboard content" }
      - { src: "/case-studies/dati-da-excel/3-celle-vuote.png", alt: "Three modes for empty cells: fill, keep the current value, skip" }
      - { src: "/case-studies/dati-da-excel/4-limite-riga.png", alt: "Limit guardrail: you paste 16 cells but the row supports 12, the app asks for confirmation" }
      - { src: "/case-studies/dati-da-excel/5-undo.png", alt: "Targeted undo: 'Undo 12 Cells' restores only the cells just pasted" }

tech:
  heading: "Abstraction over duplication: two generic contracts."
  intro: "Underneath there are two things, deliberately kept apart. A <strong>pure parser</strong> that knows nothing about tables: it takes text from the clipboard and returns validated numbers. And a <strong>generic provider</strong> that knows nothing about numbers: it takes a list of data and a key, and knows how to paste, validate, mutate and undo. They fit together with minimal config, which is why the same feature ended up in 31 different tables without a single line of dedicated code."
  items:
    - title: "One parser, any spreadsheet."
      text: "An Excel/Sheets/CSV paste is tab-separated text: it's split on line breaks and tabs, and each cell goes through an interchangeable validator. The validators are Zod schemas (numeric, percentage, positive numeric) and the table picks one by passing a string. Adding a new one doesn't touch the parser."
      deepDive:
        label: "DeepDive · the clipboard parser"
        blocks:
          - title: "Split rows and cells, validate one by one"
            code: |
              export function parseExcelData(
                pastedData: string,
                options: ClipboardParseOptions
              ): ClipboardParseResult {
                const rows = pastedData.split(/\r\n|\r|\n/) // Windows, Mac, Unix
                if (rows.length > 0 && rows[rows.length - 1] === ``) rows.pop()

                const cells = (rows[0] ?? ``).split(`\t`) // Excel/Sheets/CSV → tab-separated
                const parsedData: ClipboardParsedItem[] = []

                cells.forEach((cell, index) => {
                  const trimmed = cell.trim()
                  const { success, value, error } =
                    typeof options.validate === `function`
                      ? options.validate(trimmed)
                      : VALIDATE_FNS[options.validate](trimmed) // validator chosen by the table
                  parsedData.push({ id: index, originalValue: trimmed, validatedValue: value, error })
                })

                return { clipboardContent: pastedData, data: parsedData, /* ...errors */ }
              }
          - title: "Interchangeable validators, as Zod schemas"
            code: |
              const VALIDATE_FNS = {
                numeric: (input: string) => run(z.string().transform(parseInputValue)
                  .refine((v) => !Number.isNaN(Number(v)), `invalid_numeric`), input),

                percentage: (input: string) => run(z.string().transform(parseInputValue)
                  .refine((v) => !Number.isNaN(Number(v)), `invalid_numeric`)
                  .refine((v) => Number(v) >= 0 && Number(v) <= 100, `invalid_percentage`), input),

                positiveNumeric: (input: string) => run(z.string().transform(parseInputValue)
                  .refine((v) => !Number.isNaN(Number(v)), `invalid_numeric`)
                  .refine((v) => Number(v) >= 0, `invalid_positive`), input),
              }
              // the table picks with a string: dataValidationType="percentage"
    - title: "Numbers, in any language and currency."
      text: "The core is <code>parseInputValue</code>. First it cleans up: currency symbols, letters, spaces and percentages go; parentheses become a minus sign. Then it disambiguates the trickiest part, thousands separator versus decimal separator, with a precise rule instead of a guess."
      deepDive:
        label: "DeepDive · decimal parsing"
        blocks:
          - title: "Cleanup: currency, letters, spaces, parentheses = negative"
            code: |
              const cleanInput = (value: string) => {
                const parsed = value
                  .replace(currencySymbolsPattern, ``) // €, $, £, ...
                  .replace(/[a-zA-Z]/g, ``)
                  .replace(/[%]/, ``)
                  .replace(/[" "]/g, ``)
                  .trim()

                // accounting notation: (342) → -342
                const hasParentheses = parsed.startsWith(`(`) && parsed.endsWith(`)`)
                return hasParentheses ? `-${parsed.slice(1, -1)}` : parsed
              }
          - title: "Thousands or decimals? A rule instead of a guess"
            code: |
              const processDecimalPart = (value: string) => {
                let processedValue = value
                if (value.includes(`,`)) {
                  const parts = value.split(`,`)
                  // 2 digits after the comma → it's a decimal (1234,56 → 1234.56)
                  if (parts[1]?.length <= 2) processedValue = value.replace(`,`, `.`)
                  // otherwise it's a thousands separator (1,234 → 1234)
                  else processedValue = value.replace(/,/g, ``)
                }
                // several dots: the last one is the decimal, the others are thousands
                const split = processedValue.split(`.`)
                if (split.length > 1) {
                  const decimalPart = split.pop()
                  return `${split.join(``)}.${decimalPart}`
                }
                return processedValue
              }
          - title: "Mixed separators: both present"
            code: |
              // "1.234,56" and "1,234.56" coexist: the last separator is the decimal
              const handleMixedSeparators = (value: string) => {
                const parts = value.split(/[,.]/)
                if (parts.length >= 2) {
                  const decimalPart = parts.pop()
                  return `${parts.join(``)}.${decimalPart}`
                }
                return parts.join(``)
              }

              export const parseInputValue = (value: string) => {
                const parsed = cleanInput(value)
                if (INVALID_NUMERIC_INPUTS.includes(parsed)) return ``      // ".", ",", "..." → discarded
                if (parsed.includes(`,`) && parsed.includes(`.`)) return handleMixedSeparators(parsed)
                return processDecimalPart(parsed)
              }
    - title: "One function, dozens of tables."
      text: "The provider is generic over the row type: <code>TableActionableRowProvider&lt;DataItem&gt;</code>. It doesn't know what a 'headcount' or 'revenue' cell is. It receives the current data, the table's mutation function and, the key piece, <code>mutateDataKey</code>: the path to the field to update, typed on the nested keys of <code>DataItem</code>. That's how the same provider serves completely different data structures."
      deepDive:
        label: "DeepDive · the generic provider"
        blocks:
          - title: "The signature: generic over the data, with a typed key"
            code: |
              export const TableActionableRowProvider = <DataItem extends object>({
                children,
                currentData,
                mutateDataKey,                       // path to the field, e.g. "value" or "config.rate"
                rowUpdateMutationArgs: { mutationItemFn },
                dataValidationType = `numeric`,      // which Zod validator the parser uses
              }: {
                currentData: DataItem[]
                mutateDataKey: NestedKeyOf<DataItem>  // only valid paths for DataItem
                dataValidationType?: ClipboardParseValidationType
                rowUpdateMutationArgs: {
                  mutationItemFn: (item: DataItem & { itemIndex: number }, extra: {
                    rowType: StandardInputType
                  }) => Promise<unknown>
                }
              }) => { /* ... */ }
          - title: "NestedKeyOf: the path is checked by the compiler"
            code: |
              // "id" | "config" | "config.rate" | "config.view" ... — no random strings
              type NestedKeyOf<T> = {
                [K in keyof T & (string | number)]: T[K] extends object
                  ? `${K}` | `${K}.${NestedKeyOf<T[K]>}`
                  : `${K}`
              }[keyof T & (string | number)]
          - title: "The patch follows the path without mutating the original"
            code: |
              function getPatchedObjectByNestedProps<T extends object, V>(obj: T, path: string, value: V): T {
                const result = { ...obj }
                const keys = path.split(`.`)
                let current = result as Record<string, any>
                for (let i = 0; i < keys.length - 1; i++) {
                  current[keys[i]] = { ...current[keys[i]] } // copy the nested level
                  current = current[keys[i]]
                }
                current[keys[keys.length - 1]] = value
                return result
              }
    - title: "Surgical edits instead of re-imports."
      text: "The three paste modes, the row-limit guardrail, and an undo that restores only the affected cells. Mutations run in parallel but in groups of ten, with per-cell feedback: a large grid doesn't freeze the interface and an error on one cell doesn't fail the others."
      deepDive:
        label: "DeepDive · paste, limits, batches, undo"
        blocks:
          - title: "Three explicit modes for empty cells"
            code: |
              const PASTE_ACTION_TYPES = {
                PASTE_ALL: `PASTE_ALL`,                     // paste everything
                PASTE_PRESERVE_EMPTY: `PASTE_PRESERVE_EMPTY`, // empty → keep the current value
                PASTE_SKIP_EMPTY: `PASTE_SKIP_EMPTY`,        // empty → skip the cell
              } as const

              const typePrepareFn = {
                [PASTE_ACTION_TYPES.PASTE_ALL]: (cps) => cps.data,
                [PASTE_ACTION_TYPES.PASTE_PRESERVE_EMPTY]: (cps) => cps.data,
                [PASTE_ACTION_TYPES.PASTE_SKIP_EMPTY]: (cps) =>
                  cps.data.filter((item) => item.validatedValue !== ``),
              }
          - title: "The limit guardrail: ask, don't truncate"
            code: |
              // pasting more cells than remain in the row from the starting point?
              if (clipboardParseResult.data.length > currentData.length - triggerCellIndex) {
                errorCode = PENDING_PASTE_ERROR.LIMIT_OVERFLOW // → dialog "Paste within limit?"
              }
          - title: "Mutations in batches of 10, per-cell feedback"
            code: |
              // allSettled instead of Promise.all: one failing cell doesn't take down the others
              const promises = args.upsertData.map((item, index) =>
                mutationItemFn(item, { rowType })
                  .then(() => ({ item, index, success: true }))
                  .catch(() => ({ item, index, success: false }))
              )

              const batchSize = 10
              const batched = []
              for (let i = 0; i < promises.length; i += batchSize) {
                batched.push(Promise.all(promises.slice(i, i + batchSize)))
              }
              const results = (await Promise.all(batched)).flat()
              // each result updates its own cell's feedback (green/red)
          - title: "Targeted undo: only the cells touched"
            code: |
              const restoreDataCells = fullRowDataBeforePaste.filter(
                (_, i) =>
                  i >= contextMenuTriggerCellIndex &&
                  i < contextMenuTriggerCellIndex + pastedData.length
              )
              // restores the previous state only on those cells: no calls
              // for the rest of the row, which was never touched

chicca:
  heading: "Multi-language and multi-currency, tested on every combination."
  intro: "A financial number parser fails silently: <strong>1,234</strong> is one thousand two hundred thirty-four to an American and one-point-two-three-four to an Italian, and misreading a figure means corrupting a balance sheet without anyone noticing. That's why the parser is covered by more than a few hand-picked tests: a suite runs it on <strong>every supported language crossed with every allowed currency</strong>, plus the edge cases that break naive parsers: mixed separators, accounting parentheses, symbols stuck to the number, garbage input."
  deepDive:
    label: "DeepDive · the parsing suite"
    blocks:
      - title: "Every language × every currency: format and re-parse"
        code: |
          it(`Should return number without currency`, () => {
            ALLOWED_CURRENCIES.forEach((currency) => {
              numbers.forEach((number) => {
                const formatted = formatNumber(number.input, { currency, style: `currency` })
                // whatever currency writes it, the parser must get the clean number back
                expect(parseInputValue(formatted)).toBe(Number(number.expected).toFixed(number.precision))
              })
            })
          })

          it(`Should return formatted number for all supported locales`, () => {
            SUPPORTED_LOCALES.forEach((locale) => {
              numbers.forEach((number) => {
                const formatted = formatNumber(number.input, { language: locale })
                expect(parseInputValue(formatted)).toBe(Number(number.expected).toFixed(number.precision))
              })
            })
          })
      - title: "The edge cases that break naive parsers"
        code: |
          expect(parseInputValue(`1,234.56`)).toBe(`1234.56`)   // US thousands + decimal
          expect(parseInputValue(`1234,56`)).toBe(`1234.56`)    // IT decimal
          expect(parseInputValue(`1.234,567.89`)).toBe(`1234567.89`) // mixed separators
          expect(parseInputValue(`(342,56)`)).toBe(`-342.56`)   // parentheses = negative
          expect(parseInputValue(`$1234.56`)).toBe(`1234.56`)   // attached symbol
          expect(parseInputValue(`1 234.56`)).toBe(`1234.56`)   // space as separator

          // input that is NOT a number must not silently become 0
          INVALID_NUMERIC_INPUTS.forEach((input) => expect(parseInputValue(input)).toBe(``))

sfide:
  heading: "What could have gone wrong (and how we avoided it)."
  paragraphs:
    - "<strong>The comma that corrupts a balance sheet.</strong> The ambiguity between thousands and decimal separators is far more than cosmetic: reading <em>1,234</em> as 1234 instead of 1.234 inflates a number a thousandfold, silently, inside a financial model. The defence is a deterministic rule (two digits after the separator are decimals, three or more are thousands) instead of guessing the user's language, plus a test suite that checks it on every language and currency before any parser change reaches production."
    - "<strong>The parallel paste that returned the wrong cell.</strong> The first version sent every mutation in a single <code>Promise.all</code>. On refetch, with large selections, the first cell often didn't show the pasted value, even though the POST request was correct. A comment in the code still documents it. The fix was moving to <code>allSettled</code> in groups of ten: errors stay isolated to their cell and no updates are lost, keeping even a large grid responsive."

primaDopo:
  statLabel: "Time to fill a table"
  before:
    stat: "~15 min"
    width: "100%"
    items:
      - "Manual input cell by cell: ~15 min per table on average, often 3-4 years of data at once"
      - "Every spreadsheet format (currency, separators, language) adapted by hand"
      - "Four wrong cells = retype or re-import the whole table"
      - "Zero tables with copy-paste"
  after:
    stat: "~30s"
    width: "6%"
    items:
      - "Direct copy-paste from Excel, Google Sheets or CSV"
      - "Numbers normalised in every language and currency by a single parser"
      - "Targeted undo on the touched cells only, no re-import"
      - "The same engine reused in 31 tables, with no dedicated code"

cta:
  heading: "Got a complicated flow slowing your users down?"
  text: "Let's talk: 30 minutes to look at it together, see whether it can be reduced to a few gestures, and tell you honestly whether it's worth it."
---
