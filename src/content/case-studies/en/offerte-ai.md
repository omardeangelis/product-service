---
lang: en
translationOf: offerte-ai
title: "Automating a project brief in 3 questions"
excerpt: "An interactive chat where the AI interviews you, reads PDFs, images and text files, and walks you through creating the job offer: it suggests a market rate and, in 3 questions, delivers a complete listing ready to publish."
seo:
  description: "A chat where the AI interviews you and reads PDFs, images and text files: it suggests a market rate and writes a ready-to-publish listing in 3 questions."
tags: ["Real shipped code", "Talent platform · SaaS", "AI integration"]
order: 2
published: "2026-04-30"
cover:
  kind: img
  src: /case-studies/offerte-ai/new-flow/1-chat-start.png
  alt: "The chat that opens the brief"
  width: 3024
  height: 1964

home:
  tag: "Talent platform · AI"
  title: "From form to interactive chat: the brief takes 3 questions."
  problem: "The manual wizard accepted one-line descriptions: vague offers, off-market rates, poorly matched applications."
  solution: "An AI chat that interviews you and guides you through the offer: it reads PDFs, images and text files and produces a complete, reviewable result."
  metrics:
    - value: "3"
      label: "questions to the first draft"
    - value: "+64%"
      label: "applications per offer"

meta:
  cliente: "SeVedemo · Talent platform"
  ruolo: "Product Engineer"
  durata: "4 weeks"
  stack: "Express · Effect · OpenAI · Sharp · GCS"

contesto:
  heading: "Fixing how job offers get created."
  paragraphs:
    - "After we cut profile creation to under 37 seconds and improved its accuracy with the <a href='/en/case-study/onboarding-saas'>LinkedIn sync</a>, a similar problem remained on the other side of the marketplace. Companies published offers through a 5-step wizard that did little to help them write a complete, consistent listing."
    - "People looking for a professional are not always recruiters, they rarely write job offers, and they do not know the market in depth. <strong>The result was vague offers, one-line descriptions and rates detached from the market,</strong> which brought few applications, most of them far from the profile they wanted."

problema:
  heading: "A long form that asked users to take in too much before they could start."
  intro: "The creation flow was a classic wizard: Project & Role, Rate, Contract, Interview link & preview before publishing. Technically flawless, and of little use to anyone who does not already know what to write. The form validated the fields and left the quality to chance."
  items:
    - title: "No guidance on content."
      text: "The wizard asked for title, category, tags and description, but did nothing to help write them or back them with data."
    - title: "Rates with no market reference."
      text: "Assuming that anyone hiring a freelancer knows market rates is a bet that does not pay off."
    - title: "Rough descriptions bring mismatched applications."
      text: "Nothing kept the description, responsibilities and expectations consistent with the skills the project actually needed."
  gallery:
    caption: "The old flow: the 5-step wizard that validated fields but did not help fill them in."
    shots:
      - { src: "/case-studies/offerte-ai/old-flow/1-progetto.png", alt: "Old flow: choosing the project type" }
      - { src: "/case-studies/offerte-ai/old-flow/2-offerta.png", alt: "Old flow: form with title, category and free-text description" }
      - { src: "/case-studies/offerte-ai/old-flow/3-contratto.png", alt: "Old flow: contract details and rates with no market reference" }
      - { src: "/case-studies/offerte-ai/old-flow/4-ats.png", alt: "Old flow: choosing the ATS for applications" }
      - { src: "/case-studies/offerte-ai/old-flow/5-preview.png", alt: "Old flow: preview of an offer with a one-line description" }

risultati:
  heading: "Consistent offers, better-matched applications."
  cards:
    - { pre: "", from: 0, to: 3, post: "", label: "questions on average to produce a project brief" }
    - { pre: "22% → ", from: 22, to: 96, post: "%", label: "offers published with a complete description (role, responsibilities, requirements)" }
    - { pre: "+", from: 0, to: 64, post: "%", label: "applications per offer in the 30 days after release" }
  chart:
    title: "Before / after the change"
    rows:
      - { label: "Complete description · before", width: "23%", value: "22%" }
      - { label: "Complete description · after", width: "100%", value: "96%", after: true }
      - { label: "Time to create · before", width: "100%", value: "~18 min", gap: true }
      - { label: "Time to create · after", width: "22%", value: "~4 min", after: true }
      - { label: "Applications per offer · before", width: "38%", value: "5", gap: true }
      - { label: "Applications per offer · after", width: "62%", value: "8.2", after: true }

soluzione:
  heading: "An interview in place of a form."
  intro: "<strong>A recruiter does not hand you a form to fill in.</strong> They ask questions, read documents, images and CVs, and when something is unclear they help you sort it out."
  items:
    - title: "The AI interviews like a recruiter."
      text: "It infers and extracts title, category, seniority and skills. The strategy is explicit in the prompt: deliver a first draft within 3 exchanges, then collect what is missing, and finally suggest the rate."
    - title: "Up to 10 files: PDFs, images and text."
      text: "CVs, requirements, project descriptions: PDFs or images are attached straight into the chat, compressed, processed and added to the conversation context."
    - title: "Rates in line with the market."
      text: "Rates are compared with those of the freelancers on the platform. No number is random: the AI suggests a market range consistent with the role, seniority and required skills."
    - title: "Human in the loop."
      text: "A second model extracts the structured offer payload from the conversation and updates the preview next to the chat, so every step can be reviewed before publishing."
  gallery:
    caption: "The new flow: from a brief attached in chat to a complete listing in preview, through to review before publishing."
    shots:
      - { src: "/case-studies/offerte-ai/new-flow/1-chat-start.png", alt: "New flow: the creation chat with the offer preview beside it" }
      - { src: "/case-studies/offerte-ai/new-flow/2-upload-pdf.png", alt: "New flow: uploading a PDF straight into the message" }
      - { src: "/case-studies/offerte-ai/new-flow/3-intervista.png", alt: "New flow: the AI infers profile and skills and asks what is missing" }
      - { src: "/case-studies/offerte-ai/new-flow/4-rifinitura.png", alt: "New flow: the chat suggests a market rate range" }
      - { src: "/case-studies/offerte-ai/new-flow/5-anteprima-live.png", alt: "New flow: complete listing generated in preview next to the chat" }
      - { src: "/case-studies/offerte-ai/new-flow/6-revisione.png", alt: "New flow: reviewing and refining the generated offer before publishing" }

tech:
  heading: "How our AI recruiter works."
  intro: "The interface is a Solid.js chat, and the backend is an Express service built with Effect: typed errors, retries with exponential backoff, and every AI call tracked with its cost."
  items:
    - title: "Two models, two jobs."
      text: "One model talks with the user; the second summarises, extracts information and flags what is missing so the right questions get asked. Payload extraction uses a mini model with structured output: no fragile parsing, no invented fields."
      deepDive:
        label: "DeepDive · the two-model service"
        blocks:
          - title: "One model handles the conversation"
            code: |
              export const createChatStream = (
                messages: ChatMessage[],
                context: ChatContext
              ): Effect.Effect<AsyncIterable<ChatCompletionChunk>, AiServiceError> =>
                Effect.tryPromise({
                  try: () =>
                    openai.chat.completions.create({
                      model: CHAT_MODEL, // the recruiter persona lives in the system prompt
                      messages: [
                        { role: "system", content: buildSystemPrompt(context) },
                        ...messages,
                      ],
                      stream: true,
                      stream_options: { include_usage: true },
                    }),
                  catch: (cause) => new AiServiceError({ cause }),
                });
          - title: "The mini model extracts with strict JSON Schema"
            code: |
              export const extractPayload = (
                messages: ChatMessage[],
                context: ChatContext,
                usageContext?: AiUsageContext
              ): Effect.Effect<AiJobOfferPayload, AiServiceError> =>
                createTrackedChatCompletion(
                  {
                    model: EXTRACTION_MODEL, // extraction only, no chat
                    response_format: {
                      type: "json_schema",
                      json_schema: {
                        name: "job_offer_payload",
                        strict: true,
                        schema: aiJobOfferPayloadJsonSchema,
                      },
                    },
                    messages: [
                      { role: "system", content: buildExtractionSystemPrompt(context) },
                      ...messages,
                    ],
                  },
                  { usageContext, callKind: AI_USAGE_CALL_KINDS.EXTRACTION }
                ).pipe(
                  Effect.mapError((cause) => new AiServiceError({ cause })),
                  Effect.map((res) => resolveRatePayload(parsePayload(res)))
                );
          - title: "The rate is normalised before it reaches the form"
            code: |
              const resolveRatePayload = (raw: AiJobOfferPayload): AiJobOfferPayload => {
                if (raw.payment_type === "fixed") {
                  return { ...raw, rate_min: null, rate_max: null, rate_unit: null };
                }

                validateJobOfferRate({
                  daily_rate_min: raw.rate_min ?? null,
                  daily_rate_max: raw.rate_max ?? null,
                  payment_type: "daily",
                });

                return { ...raw, payment_type: "daily", rate_unit: "daily" };
              };
    - title: "Attachments: compression, parsing and temporary storage."
      text: "File type is decided by magic bytes, never by the extension. Images are compressed with Sharp at decreasing quality until they fit the budget, and PDFs become images page by page via Poppler. Everything goes through temporary storage on GCS and is deleted when the process ends or is interrupted."
      deepDive:
        label: "DeepDive · the file pipeline"
        blocks:
          - title: "Orchestration, one Effect per step"
            code: |
              export function validateAndAssemble(message: string, files: StoredFile[]) {
                return Effect.gen(function* () {
                  const processed = yield* processFiles(files); // Sharp for images, Poppler for PDFs
                  const blocks = assembleContentBlocks(message, processed);
                  yield* validateImageBlocksBeforeSend(blocks); // nothing over the limit reaches the model
                  return blocks;
                });
              }
          - title: "Magic bytes decide the type"
            code: |
              export function detectFileType(buffer: Buffer): DetectedFileType | null {
                if (buffer[0] === 0x25 && buffer[1] === 0x50 && buffer[2] === 0x44 && buffer[3] === 0x46) {
                  return { category: "pdf", mimeType: "application/pdf" }; // %PDF
                }
                if (buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47) {
                  return { category: "image", mimeType: "image/png" };
                }
                if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
                  return { category: "image", mimeType: "image/jpeg" };
                }
                return null; // the declared extension counts for nothing
              }
          - title: "Sharp lowers quality until it fits the budget"
            code: |
              const JPEG_QUALITIES = [80, 60, 40, 20] as const;

              for (const quality of JPEG_QUALITIES) {
                const compressed = await sharp(buffer)
                  .resize(width, height, { fit: "inside", withoutEnlargement: true })
                  .jpeg({ quality })
                  .toBuffer();

                if (compressed.length <= IMAGE_TARGET_RAW_SIZE) {
                  return buildImageBlock(compressed, "jpeg");
                }
              }
          - title: "Temporary storage on GCS"
            code: |
              export function storeFile(userId: string, file: UploadedFile) {
                return Effect.tryPromise({
                  try: async () => {
                    const fileId = crypto.randomUUID();
                    await bucket.file(buildGcsPath(userId, fileId)).save(file.buffer, {
                      metadata: { contentType: file.detectedType.mimeType /* ... */ },
                    });
                    return fileId; // the client only gets the id, never the file
                  },
                  catch: (cause) => new GcsStoreError({ operation: "upload", cause }),
                });
              }

              export const downloadFiles = (fileIds: string[], userId: string) =>
                Effect.all(fileIds.map((id) => downloadFile(id, userId)), { concurrency: 3 });
    - title: "Automatic context compaction."
      text: "Every conversation has an estimated token budget. Past the threshold the history is compacted: the first and last messages stay, a summary replaces the rest, and old attachments are removed. Context bloat is the fastest way to degrade both quality and cost."
      deepDive:
        label: "DeepDive · compaction"
        blocks:
          - title: "The budget is estimated before calling the model"
            code: |
              export const TOKEN_BUDGET = 8000;

              export const estimateTokens = (messages: ChatMessage[]): number =>
                messages.reduce((acc, m) => {
                  if (typeof m.content === "string") {
                    return acc + Math.ceil(m.content.length / 4);
                  }
                  return acc + m.content.reduce(
                    (sum, part) =>
                      part.type === "text" ? sum + Math.ceil(part.text.length / 4) : sum + 250,
                    0
                  );
                }, 0);
          - title: "First and last messages stay, with a bridge in between"
            code: |
              const MAX_MESSAGES_FOR_API = 10;
              const ALWAYS_KEEP_FIRST = 2;

              export const trimMessagesForChat = (messages: ChatMessage[]): ChatMessage[] => {
                if (messages.length <= MAX_MESSAGES_FOR_API) return messages;

                const first = messages.slice(0, ALWAYS_KEEP_FIRST);
                const recent = messages.slice(-(MAX_MESSAGES_FOR_API - ALWAYS_KEEP_FIRST));
                const bridge: ChatMessage = {
                  role: "user",
                  content: "[Messaggi precedenti omessi per brevità. Le informazioni raccolte finora sono già riflesse nei messaggi successivi.]",
                };

                return [...first, bridge, ...recent];
              };
          - title: "Old attachments leave the context"
            code: |
              export const stripOldFileContent = (messages: ChatMessage[]): ChatMessage[] =>
                messages.map((msg, i) => {
                  if (i === messages.length - 1) return msg; // the last one keeps its attachments
                  if (Array.isArray(msg.content)) {
                    const textPart = msg.content.find((p) => p.type === "text");
                    return { ...msg, content: textPart?.text ?? "" };
                  }
                  return msg;
                });
    - title: "Explicit guardrails."
      text: "Off-topic requests are redirected through a three-level escalation, instructions hidden in attached files are ignored by design, and hard limits on messages and size keep huge files and runaway costs in check."
      deepDive:
        label: "DeepDive · limits and retries"
        blocks:
          - title: "Typed errors in place of strings"
            code: |
              import { Data } from "effect";

              export class AiServiceError extends Data.TaggedError("AiServiceError")<{
                cause?: unknown;
              }> {}

              export class TokenBudgetExceededError extends Data.TaggedError(
                "TokenBudgetExceededError"
              )<{ cause?: unknown }> {}

              export class DbError extends Data.TaggedError("DbError")<{ cause?: unknown }> {}
          - title: "Hard limits validated with Zod before touching the model"
            code: |
              export const aiJobOfferChatRequestSchema = z.object({
                messages: z.array(chatMessageSchema).min(1).max(50),
                file_ids: z.array(z.string().uuid()).max(10).optional().default([]),
                visibility: z.enum(visibilityEnum),
                company_id: z.string(),
              });
          - title: "Retries with exponential backoff"
            code: |
              Effect.tryPromise({
                try: () => openai.chat.completions.create(params),
                catch: (cause) => new AiServiceError({ cause }),
              }).pipe(
                // two extra attempts, 500ms then 1s: a network blip never becomes a user error
                Effect.retry(
                  Schedule.exponential("500 millis").pipe(Schedule.intersect(Schedule.recurs(2)))
                )
              );

chicca:
  heading: "Evaluation pipelines, and plenty of them."
  intro: "Each model has its own prompt and relies on tools shared with other parts of the product. To avoid regressions, every change to a prompt or a tool goes through an evaluation pipeline: it generates 30 different scenarios and runs them, a model grader scores them and compares the result with the previous one, and if the score drops past the pass threshold the release is blocked. All automatic, all in CI/CD."
  deepDive:
    label: "DeepDive · the evaluation pipeline"
    blocks:
      - title: "1 · The dataset generates itself"
        code: |
          // an LLM generates varied scenarios: personas, edge cases, languages
          const scenarios = yield* evaluator.generateDataset({
            taskDescription: JOB_OFFER_TASK,
            totalScenarios: 30,
            generationModel: GENERATION_MODEL,
          });
      - title: "2 · Each scenario runs and a judge model scores it"
        code: |
          const results = yield* Effect.all(
            scenarios.map((scenario) =>
              Effect.gen(function* () {
                const input = extractInput(scenario);
                const output = yield* runPromptFn(input);
                const grade = yield* grader.grade(input, output, scenario);
                return { scenario, input, output, grade };
              })
            ),
            { concurrency: 3 }
          );
      - title: "3 · Pass rate and blocking criteria"
        code: |
          const passThreshold = options.passThreshold ?? 7; // below 7 does not pass
          const passRate =
            (scores.filter((s) => s >= passThreshold).length / scores.length) * 100;

          // blocking criteria override the score: if violated, the run is red
          const mandatoryCriteria = grader.getMandatoryCriteria();
          const mandatoryViolationCount = results.filter((r) =>
            r.grade.violations.some((v) => mandatoryCriteria.includes(v))
          ).length;

sfide:
  heading: "Handling different formats and content without losing the conversation."
  paragraphs:
    - "Everything becomes an image. It sounds counterintuitive, but we chose to convert files and PDFs into images and run them through incremental compression. This way the model never has to parse a PDF or DOCX: it reads the images like screenshots and never loses the context of the conversation."

primaDopo:
  statLabel: "Offers with a complete description"
  before:
    stat: "22%"
    width: "23%"
    items:
      - "5-step wizard, ~18 minutes to publish"
      - "One-line descriptions accepted with no guidance"
      - "Rates set by gut feeling, often off-market"
      - "Few applications, poorly matched"
  after:
    stat: "96%"
    width: "100%"
    items:
      - "A chat interview that wraps up in 3 questions"
      - "Complete listing generated: role, responsibilities, requirements"
      - "Rate range suggested from market data"
      - "PDFs and briefs attached in chat, live preview, one-click publishing"

cta:
  heading: "Want to bring AI into your product?"
  text: "Let's talk: 30 minutes to see whether an integration makes sense for you."
---
