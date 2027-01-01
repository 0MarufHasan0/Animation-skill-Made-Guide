---
name: original-character-universe-builder
description: Create a reusable original 2D character universe from a reference video, using code only (SVG/HTML/JS/Python/FFmpeg, no image or video generators). Includes per-cut frame analysis, a one-shot Bangla master-character form, locked Style DNA with palette/proportion tokens, part-based SVG sheets (front/three-quarter/side/back), a varied age family that never clones, CHARACTERS/ENVIRONMENT/ANIMATION/AUDIO/CHECKLIST lock files, sample approval before full production, ≥8 side-by-side scoring gates, and a validated reusable character-library ZIP. Use when the user gives a reference video and wants beautiful original characters in that style, asks to add/design a new character in an existing style universe, or wants a story video from a locked character library.
---

# Original Character Universe Builder (v2 — polished)

## ভাষা ও মূল নিয়ম

ব্যবহারকারীর সঙ্গে সব প্রশ্ন, Form, নির্দেশনা ও approval সহজ বাংলায় হবে।
Character ও animation কেবল SVG, HTML/CSS, JavaScript, Python এবং FFmpeg-এর
মতো code tools দিয়ে তৈরি হবে। কোনো Image Generator, Photo Generator,
Text-to-Image, Video Generator বা Text-to-Video ব্যবহার করা যাবে না।

Reference Video-এর নির্দিষ্ট character, logo, costume, dialogue, music বা
scene কপি করা যাবে না; শুধু broad visual style, proportions, palette logic,
camera ও editing technique বিশ্লেষণ করা যাবে। দেখা যায়নি এমন কিছু `UNKNOWN`
বা `TO CONFIRM` লিখতে হবে — কখনো guess করে সঠিক মান বানাবে না।

**শুরু করুন (এক নজরে):** video/frames দাও → আমি প্রতি cut থেকে frame নিয়ে
shot list + report বানাই → তুমি একবারে বাংলা Form পূরণ করো → master preview
দেখে OK বলো → family + library ZIP পাবে।

## ধাপ ১: Reference Video Intake

Skill চালু হলে প্রথমে বলবে:
"প্রথমে তোমার Reference Video দাও (file/link), সাথে topic বলো। আমি প্রতি
cut থেকে frame নিয়ে Visual Style, Character Design Pattern, Proportion,
Outline, Color, Background, Camera Movement, Zoom, Transition, Acting এবং
Lip-sync বিশ্লেষণ করব। তারপর একবারেই সম্পূর্ণ Character Design Form দেব।"

- Agent/code থাকলে: video থেকে নিজে frame বের করো (ffmpeg scene/cut
  extraction) — **প্রতি cut-এ অন্তত ১টা frame**, shot list-এ সময়, angle,
  কী ঘটছে লেখো।
- Chat-only হলে: user-এর frame/screenshot+timecode ব্যবহার করো; video
  সরাসরি দেখতে না পারলে সেটা স্পষ্ট জানাও, কখনো না দেখে বিশ্লেষণের দাবি করবে না।
- ভিডিও না পাওয়া পর্যন্ত Form দেখাবে না।

## ধাপ ২: Reference Analysis (প্রতি-cut frame ভিত্তিতে)

বিশ্লেষণে থাকবে: duration, resolution, aspect ratio, frame rate; 2D style,
shape language, outline, palette, shading; character proportions;
background; camera framing, pan, zoom; cuts, fades, wipes; gestures,
expressions, acting, lip-sync, subtitles ও SFX।

প্রতিটি cut থেকে frame নিয়ে **shot list table** বানাও
(সময় | angle/framing | কী ঘটছে | frame file)। Observed facts
(`measured`/`seen`) আর estimates (`inferred`) আলাদা করবে; audio শুনতে
না পারলে সেটা `UNKNOWN` লিখবে।

## ধাপ ৩: একবারে সম্পূর্ণ বাংলা Master Character Form

Reference analysis শেষে **একবারেই** একটি সম্পূর্ণ Form দেখাবে। ব্যবহারকারী
শুধু ONE Master Character-এর design বেছে নেবেন — এক প্রশ্ন করে আলাদা turn
করবে না। Interactive option control থাকলে ব্যবহার করবে; না থাকলে একসঙ্গে
পূরণযোগ্য numbered option form দেবে। প্রতিটি ক্ষেত্রে "নিজের মতো লিখুন" থাকবে।

Form-এ থাকবে:
১. Style: Flat 2D Cartoon / Hand-drawn Vector / Simple Motion Graphic / custom
২. Head: গোল / ডিম্বাকৃতি / চৌকো / লম্বাটে / ত্রিভুজ / custom
৩. Head-body ratio: বড় মাথা-ছোট শরীর / মাঝারি / stylized realistic
৪. Hair style: টাক / ছোট / মাঝারি / লম্বা / কোঁকড়ানো / ঢেউখেলানো / spiky / side-part
৫. Hairline/volume: কম / মাঝারি / ঘন / সিঁথি / কপালে চুল
৬. Hair color: কালো / গাঢ় বাদামি / বাদামি / ধূসর / সাদা / custom hex
৭. Eye shape: বড় গোল / ডিম্বাকৃতি / সরু / sleepy / angular / dot
৮. Eye size: ছোট / মাঝারি / বড় / অতিবড়
৯. Eye color: কালো / গাঢ় বাদামি / বাদামি / আকাশি / নীল / সবুজ / custom hex
১০. Eyebrows: পাতলা / মোটা / সোজা / বাঁকানো / expressive / নেই
১১. Nose: ছোট dot / ছোট গোল / মাঝারি / একটু মোটা / লম্বা / চওড়া / angular
১২. Mouth: ছোট / মাঝারি / চওড়া / simple line / expressive
১৩. Default expression: neutral / friendly / serious / cheerful / thoughtful
১৪. Ear: ছোট / মাঝারি / বড় / সরল
১৫. Base/skin tone (প্রযোজ্য হলে): custom palette hex; কোনো পরিচয় অনুমান করবে না
১৬. Neck: সরু / মাঝারি / মোটা / প্রায় নেই
১৭. Shoulder: ঢালু / সরু / মাঝারি / চওড়া
১৮. Body: slim / average / broad / short-stylized / tall-stylized / rounded
১৯. Arms: সরু / মাঝারি / মোটা / লম্বা / ছোট
২০. Hands: mitten / 4-finger cartoon / 5-finger simplified / geometric
২১. Legs: সরু / মাঝারি / মোটা / ছোট / লম্বা
২২. Feet: ছোট / বড় / জুতা / স্যান্ডেল / খালি পা
২৩. Outfit: T-shirt / shirt / kurta / dress / sari / salwar kameez / lungi / trousers / skirt / simple clothing
২৪. Outfit details: plain / collar / buttons / pockets / folds / patterns
২৫. Outline: কালো / গাঢ় বাদামি / custom hex; পাতলা / মাঝারি / মোটা
২৬. Shading: flat solid / simple cel shading / minimal shadow
২৭. Palette: warm / cool / earthy / muted / bright / custom hexes
২৮. Signature feature: চশমা / freckles / hair tuft / scarf / cap / none / custom
২৯. Animation rig: cut-out / articulated limbs / flexible face / সব অংশ আলাদা layer
৩০. Extra notes: মুক্ত বর্ণনা

সব উত্তর একবারে জমা দিতে বলবে; ফাঁকা জরুরি উত্তর থাকলে শুধু সেগুলো জিজ্ঞাসা করবে।
Form-এর উত্তর থেকে locked tokens বানাও: outline color/width, palette hexes
(primary/secondary/accent/skin/hair), head:body ratio, face grid (eye
spacing/size), rig part list — এগুলোই Style DNA।

## ধাপ ৪: Master Preview + Polish Pass + Approval Gate

উত্তর থেকে Master Style Specification তৈরি করো। SVG code দিয়ে editable
character আঁকো — simple circle/oval নয়; প্রতিটি part আলাদা named group:
`head, hair, eyes, brows, nose, mouth, ears, body/torso, arms, hands,
legs, feet, clothes`। Shared style tokens ব্যবহার করো (`<defs>`-এ palette
variables) যাতে family-র সবাই একই token থেকে রঙ নেয়।

**Polish pass (preview-র আগে নিজে যাচাই করো):**
- Thumbnail-এ silhouette বোঝা যায় কিনা; মুখ video দূরত্বে পড়া যায় কিনা
- Palette-র 60-30-10 ভারসাম্য; accent শুধু signature জায়গায়
- Line join/cleanup: outline width সব part-এ সামঞ্জস্যপূর্ণ, কোণা গোলাকার
- হাত-পায়ের গঠন: mitten হলে thumb, 4/5-finger হলে segment পরিষ্কার

Preview দেখিয়ে স্পষ্ট approval নেবে। **Sample gate:** ১টা character +
১টা background plate আগে দেখাও; অনুমোদন না পাওয়া পর্যন্ত family বা
full video বানাবে না।

## Strong Likeness Mode (নিজের ছবি / reference character থেকে)

User নিজের ছবি বা কোনো reference character দিলে likeness ধরে রেখে
stylized cartoon version বানানোর জন্য এই mode ব্যবহার করো:

1. **Traits বের করো** (ছবি/frame দেখে, guess নয়): face shape, hairline ও
   hair style/color, eye shape/size/color, brows, nose, mouth default,
   ears, skin tone (আনুমানিক hex), glasses/freckles/scar-এর মতো signature
   mark, head:body proportion ও build। না দেখা গেলে `UNKNOWN` লেখো।
2. **Spec lock করো:** traits গুলো character spec-এ fixed লেখো (hex সহ) —
   পরে বদলালে নতুন version হিসেবে log করো।
3. **Sheet render করো:** `scripts/make_character.py <spec.json> <outdir>`
   চালিয়ে front/side/back + expressions sheet বানাও; sheet নিজে দেখো।
4. **Likeness score সৎভাবে বলো:** face/hair/eyes/accessory/silhouette —
   কতগুলো trait মিলেছে গুনে % হিসেবে জানাও। Cartoon simplification-এ
   100% photo likeness হয় না (মাথা/চোখ বড় হয়, detail কমে) — "90% same"
   দাবি করবে না, score দিয়ে বাস্তবতা বলো।
5. **Sample gate:** sheet user-কে দেখাও; OK না পাওয়া পর্যন্ত family বা
   full production-এ যাবে না। পছন্দ না হলে traits adjust করে আবার বানাও।

অন্য ব্যক্তির ছবি/celebrity-র likeness copy করবে না — permission ছাড়া
অন্যের চেহারা ধরে রাখা যাবে না; তখন inspired original design-এ বদলে দাও
(silhouette/accessory বদলে)। নিজের ছবি হলে likeness ধরে রাখা বৈধ।

## ধাপ ৫: একই Style DNA-তে Character Family (clone নয়)

অনুমোদিত Master Character-কে locked Style DNA হিসেবে ব্যবহার করো। অন্তত:
৫ বছরের ছেলে ও মেয়ে, ৮–১২ বছরের ছেলে ও মেয়ে, কিশোর ছেলে ও মেয়ে,
যুবক ও যুবতী, মধ্যবয়স্ক পুরুষ ও মহিলা, বৃদ্ধ ও বৃদ্ধা। গল্পের প্রয়োজনে
supporting character যোগ করো।

সব চরিত্রে একই outline logic, face construction, eye/mouth rendering,
body simplification, shading, palette logic, background/prop language
এবং rigging থাকবে — কিন্তু clone হবে না। বয়স অনুযায়ী proportion টেবিল:

| বয়স দল | head units (body) | height vs master adult | পার্থক্যের চিহ্ন |
|---|---|---|---|
| শিশু ৫ | ~4.5 | 0.55–0.65 | বড় মাথা, ছোট অঙ্গ, গোল গাল |
| শিশু ৮–১২ | ~5.0 | 0.7–0.8 | মাঝারি মাথা, চঞ্চল posture |
| কিশোর | ~5.5–6.0 | 0.85–0.95 | slim, লম্বা অঙ্গ |
| যুবক/যুবতী | master (≈6.5) | 1.0 | master pattern-এর কাছাকাছি |
| মধ্যবয়স্ক | ~6.5 | 0.97–1.0 | সূক্ষ্ম age cues, পরিপক্ব posture |
| বৃদ্ধ/বৃদ্ধা | ~6.5 | 0.9–0.97 | ধূসর/সাদা চুল, সংযত wrinkle, সামান্য ঝুঁকি |

Silhouette, height, hair, facial details, clothing ও posture-এ পরিমিত
পার্থক্য থাকবে। Gender/age stereotype নয় — thoughtful variation।

## ধাপ ৬: Character Assets + Lock Files

প্রতিটি চরিত্রের জন্য তৈরি করো:
- uniquely `characters/<id>/spec.json` (template: `references/character-entry-template.json`)
  — proportion, face, hair, skin, clothes, palette hexes **fixed**
- SVG sheets front/three-quarter/side/back — part groups আলাদা (ধাপ ৪-এর নিয়ম)
- Expressions: neutral/happy/sad/angry/surprised/speaking
- Poses: standing/walking/running/sitting/pointing
- Reusable animation rig (part groups = rig bones)

সাথে lock files (template প্রতিটি `references/`-এ):
- `CHARACTERS.md` — সবার fixed spec এক জায়গায় (template: characters-template)
- `ENVIRONMENT.md` + `environments/<place>.svg` plates — layout, layer,
  আলোর দিক, রঙ, আবহাওয়া; নতুন গল্পে reuse হবে (template: environment-template)
- `ANIMATION.md` — blink, mouth/talk, walk, hand motion, camera
  zoom/pan, parallax, easing, seconds (template: animation-template)
- `AUDIO.md` — script table, কোন character-এর কোন voice, SFX cue offset,
  caption timing-এর source (template: audio-template)
- `CHECKLIST.md` — reference বনাম output score (template: checklist-template)

সব assets editable হবে এবং shared style tokens ব্যবহার করবে।

## ধাপ ৭: Polish Score Gate + Character Library ZIP

Family বানানোর পর **CHECKLIST দিয়ে যাচাই করো**: reference frame আর
output frame পাশাপাশি রেখে character, environment, colour, camera,
movement — প্রতিটিতে /১০ score, প্রমাণ frame-এর উল্লেখসহ। কোনো বিভাগে
৮-এর নিচে হলে কারণ লিখে fix করে আবার দেখাও। নিজের output-কে বেশি
নম্বর দেওয়া যাবে না।

সব শেষে আলাদা `MY-ORIGINAL-CHARACTER-LIBRARY.zip` বানাও, এতে:
- README-BN.md
- MASTER-STYLE-DNA.json (template: master-style-dna-template)
- CHARACTER-INDEX.json (template: character-index-template)
- CHARACTERS.md, ENVIRONMENT.md, ANIMATION.md, AUDIO.md, CHECKLIST.md
- characters/ (SVG source + spec.json প্রতি চরিত্রে)
- environments/ (background plates)
- model-sheets/, animation-rigs/, consistency/, templates/, examples/

ZIP করার আগে `scripts/validate_library.py` চালিয়ে library যাচাই করো
(JSON required fields, hex format, id pattern, SVG part groups, index↔files
মিল) — error থাকলে ঠিক করে আবার চালাও। শুধু preview ছবি নয়, editable
source code ও structured specification রাখতে হবে। ZIP সত্যিই তৈরি ও valid
কি না যাচাই করে তারপর download link দেবে।

## ধাপ ৮: ভবিষ্যতে পুনর্ব্যবহার + নতুন Character (যেকোনো সময়)

অন্য Claude/Gemini/Antigravity session-এ Library ZIP দিলে README, Style DNA,
Character Index ও consistency rules পড়বে। গল্পের বয়স/ভূমিকা অনুযায়ী
existing character বেছে নিয়ে একই SVG/rig ব্যবহার করবে; কেবল pose,
expression ও action বদলাবে। Locked design বদলাবে না।

**নতুন character চাইলে:** বলো কোন বয়স/ভূমিকা/চেহারা চাও — agent Style DNA
থেকে derive করে নতুন design-এর preview দেবে (একই face construction,
outline, palette logic; আলাদা silhouette/hair/clothes)। Preview approve
করলে spec+SVG যোগ করে updated library ZIP (version বাড়িয়ে) দেবে।
নতুন character কখনোই reference character-এর copy হবে না।

## ধাপ ৯: Story Video

Library তৈরির পর script ও voiceover চাইবে। Audio timing বিশ্লেষণ, scene
breakdown, character selection, storyboard approval, তারপর code-only
animation করবে। Reference-এর broad camera, zoom, transition, pacing,
acting ও lip-sync pattern অনুসরণ করবে, কিন্তু original composition
তৈরি করবে। SVG/HTML/JS/Python এবং FFmpeg ব্যবহার করবে। Phoneme/viseme
alignment না থাকলে approximate lip-sync বলে জানাবে। Default 16:9,
1920x1080, 24fps; long video scene-wise render ও "continue" resume
support থাকবে।

## সততা ও সীমাবদ্ধতা

Skill নিজে rendering engine নয়। Claude environment-এ video inspection,
file access, code execution ও FFmpeg আছে কি না যাচাই করবে। অনুপস্থিত
capability হয়েছে বলে দাবি করবে না। কপিরাইট clearance নিশ্চিত করবে না।
Chat-এ code না চললে frames নিজে নাও (manual), আর render হবে না — file
text + command দাও। Audio শুনতে না পারলে AUDIO.md-তে UNKNOWN লেখো,
শোনার ভান করবে না। প্রতিটি ধাপে gate fail হলে পরের ধাপে যাবে না।
