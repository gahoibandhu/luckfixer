# Chalisa import - review log (batch 1: Shiv Chalisa)   [overlay on astrobharat-tyohar-pages.zip]

Source: your Chalisa.zip -> shiv-chalisa.pdf (2 pages). Method: the PDF's own text layer is scrambled (legacy font), so the page images were OCR'd (Hindi model) and then
proofread LINE BY LINE against the page images. Published as /aarti/shiv-chalisa and as a "Chalisa" search card (works for "shiv chalisa", "शिव चालीसा", "shiv chaleesa").
Rule used: fix only unmistakable letter-level misprints of the PDF; leave wording, dialect forms and even lines that differ from other editions exactly as the PDF has them.
The page note says "this text follows one widely printed edition; other editions may differ".

## A. Misprints corrected (PDF -> published)
 मुण्माल -> मुण्डमाल        शडानन -> षडानन        पकटी -> प्रकटी        निमेश -> निमेष        विभीशण -> विभीषण
 मनोकमना -> मनोकामना        मैंना -> मैना        भक्ती -> भक्ति        नही -> नहीं        फ़ल -> फल        नागफ़णी -> नागफणी
 (plus OCR/typesetting artefacts such as halant spacing in युद्ध / नैवेद्य, which the page itself shows correctly)

## B. Left AS IN THE PDF but different from the common printed edition (decide, then tell me what to change)
 1 Missing word:  "किया तपहिं भारी"  - the common text is "किया तपहिं भागीरथ भारी" (the PDF has no भागीरथ; the line is short by a word).
 2 Missing word:  "या छवि को जात न काऊ" - common text "या छवि को कहि जात न काऊ".
 3 Missing couplet(s) after "दानिन महं तुम सम कोउ नाहीं": the common edition has
      "सेवक स्तुति करत सदाहीं। वेद नाम महिमा तव गाई।" before "अकथ अनादि भेद नहिं पाई" - the PDF edition does not contain these two lines.
 4 Wording variants (kept as the PDF has them): जरे सुरासुर (common: जरत); वो फल पाहीं (common: सो फल पाहीं); येही अवसर (common: यहि अवसर);
   शिवाये (common: शिवाय); भ्रमत रहे (common: रहौं); ले त्रिशूल (common: लै); ऋनियां (common: ऋणियाँ); कहै अयोध्या आस.
 (This comparison is from my knowledge of common printed editions, not from a second source you gave me - please confirm against a printed edition or your pandit.)
 The published text has 39 chaupai couplets + two dohas.

## C. What I need from you
 - For items B1-B3: restore the common wording (I recommend B1 and B2: single missing words that break the metre; B3 only if you want the fuller edition), or keep the PDF exactly.
 - OK to continue with the other 13 texts the same way? (Durga, Ganesh, Laxmi, Santoshi Maa, Krishna, Gayatri, Saraswati, Shani Dev, Navgraha chalisa, Bajrang Baan, Gajendra Moksha, Shiv Tandav Stotram.)
   Each takes about 4 page-views to proofread; I will deliver them in batches of 3-4 with the same log.

---

# Batch 2 (Dec 2026) — Shani, Khatu Shyam, Durga, Ganesh, Saraswati
Source: the owner's own text collection `Chalisa.txt` (typed text, not a PDF/OCR). Method: the text is imported AS IT IS — a round-trip test
confirms every character of the five texts in the file appears in the page text, in the same order (nothing added, dropped or reworded).
Only the layout was normalised: "12." style numbering (Khatu Shyam) removed, couplets grouped in stanzas of 4 lines like Hanuman/Shiv, blank-line formats cleaned.
Cross-check against printed editions (bhaktibharat.com and others, by search):
- **Durga** — all 40 numbered chaupais of the printed edition are present (the first two sit under a "दोहा" heading in the file). Differences from that print: spelling (लय/लै, बिनशावें/विनशावें, दे/दै),
  the last chaupai reads "दुर्गा चालीसा जो गावे…" (print: "श्री दुर्गा चालीसा जो कोई गावै…"), the extra "देवीदास शरण निज जानी…" couplet is not in the file, and the 4th line of the closing doha differs ("मातु मिटाओ संकट" vs "मातु लिजिये अंक").
- **Ganesh** — opening doha + 38 chaupais + closing doha, same count as the printed edition (numbered to 38). The second closing doha ("सम्बन्ध अपने सहस्त्र दश…") is not in the file.
- **Saraswati** — this is the OTHER widely printed edition (opening "जनक जननि पद कमल रज… बुद्धि बल देहु उदारि", "तबहि मातु ले निज अवतारा"), also seen on drikpanchang / aajtak; the bhaktibharat edition differs in many words and a few lines.
  Both editions have 39 chaupais, two opening and two closing dohas. Kept as in the file.
- **Shani, Khatu Shyam** — 40 chaupais each (Khatu Shyam is numbered 1–40 in the file); opening lines match printed editions. A word-by-word comparison with a print was NOT done for these two — please check them against the edition you trust.
New page fields (from the file): "मुख्य भाव" and "पाठ के लाभ" (shown under the text; the benefits heading says "श्रद्धा और मान्यता के अनुसार"). English versions of those two fields are my translation.
Added by me (not in the file — please confirm): "रचना: पारंपरिक"; the deity-day line (Shani: Saturday; Khatu Shyam: Ekadashi; Durga: Navratri and Friday; Ganesh: Wednesday and Chaturthi; Saraswati: Basant Panchami).
Not imported yet: the other 18 sections of Chalisa.txt (incl. Vishnu section = 5 chalisas, Kuber = 3 mantras only, Navgrah has a stray banner line) — see the plan in the chat.

---

# Batch 3 (Dec 2026) — all remaining sections of Chalisa.txt
Method (same as batch 2): text imported as it is from the owner's Chalisa.txt (round-trip test: every character of each live text is on the page, in order);
layout normalised only (one-line "a।b॥" couplets split, blank-line formats cleaned, stanzas of 4 lines, "a,b" -> "a, b"). Two non-verse lines were dropped: the stray banner
"अन्य प्रमुख चालीसा संग्रह" (end of Navgrah) and the description line "प्रचलित पारंपरिक पाठ — एक दोहा, 40 चौपाइयाँ और समापन दोहा।" (Vishnu).
The Vishnu section of the file really holds FIVE chalisas (Vishnu, Ganga, Tulsi, Vishwakarma, Narmada); they were split.

IMPORTANT FINDING — the file is not a faithful copy of printed editions everywhere. Each chalisa was compared with printed editions (bhaktibharat.com, bharatdiscovery.org, drikpanchang, aajtak, and others)
by checking 12–50 printed lines, the printed numbering and the ending. Some texts in the file are shortened or have composed endings. Only chalisas that matched are live.

## LIVE (9) — matched printed editions
- **Vishnu** — 12/12 printed lines exact, 40 chaupais.
- **Ganga** — 33/33 (27 exact, 6 spelling variants such as साठि/साथी, पद/पड), 40 chaupais, printed numbering ॥4॥ ॥8॥ ॥24॥ and the final doha match.
- **Tulsi** — 25/25 exact; printed numbering "२०" falls on exactly the 20th chaupai in the file; 40 chaupais; ending matches.
- **Vishwakarma** — 27/27 (25 exact, 2 spelling variants), 40 chaupais, closing chhand matches.
- **Narmada** — 43/43 (28 exact, 15 spelling variants of the ै/े kind), 40 chaupais, ending matches.
- **Sheetala** — a different printed edition from bhaktibharat's (drikpanchang-style readings: पीरा/पीड़ा, गुणखानी/गुणधानी); 30 of 37 lines identical, the rest spelling variants, the printed closing "यह चालीसा शीतला…" doha is not in the file. 39 chaupais.
  The file's "पाठ के लाभ" for Sheetala says protection from infectious diseases — held back from the page (a health claim); only "मुख्य भाव" is shown. Decide the wording and add it back in lib/aarti-extra.js.
- **Ram** — 48/48 printed lines present (6 spelling variants); the printed numbers ॥10॥ and ॥30॥ fall on exactly the 10th and 30th chaupai of the file; closing dohas match. 46 chaupai-couplets because both variant couplets ("और आस मन में…" and "तीनहुँ काल…") are present.
- **Bhairav** — 48/50 present; the printed final doha "जो यह चालीसा पढ़े प्रेम सहित सत बार…" is not in the file (it ends with "जय जय जय भैरव बटुक स्वामी…", the other common ending). 36 chaupais.
- **Kali** — all 31 sampled lines of the "जय काली जगदम्ब जय…" edition are in the file and the ending doha matches. The file has 54 couplets; the extra ones beyond the sampled lines were NOT compared — please check once against your trusted print.

## HELD BACK (7) — kept in lib/chalisa-pending.js (not on the site; each entry has a `review` note)
- **Gayatri** — printed 40 chaupais, file 35, some lines reworded ("सब समर्थ गायत्री माता" missing).
- **Krishna** — printed 40, file 35; last chaupai and the closing doha ("अष्ट सिद्धि नव निधि मिले, कृपा करें बनवारी") are not in the printed edition.
- **Lakshmi** — printed 29 (bharatdiscovery) or 39 (bhaktibharat); the file has 23: the first 22 match, then its own ending and a closing doha found in no print.
- **Santoshi Mata** — printed edition opens "बन्दौं सन्तोषी चरण रिद्धि-सिद्धि दातार", 40 chaupais and a different closing doha; the file opens differently, has 30 chaupais and a closing doha found in no print.
- **Surya** — (compared later, Dec 2026) it IS the traditional Surya Chalisa but incomplete: the months passage ("अरुण माघ महं सूर्य फाल्गुन" … "कातिक होत दिवाकर नेता") and the couplet "दूर हटत सो भव के भ्रमसों" are missing (28 chaupais in the file).
- **Radha, Navgrah** — (compared later, Dec 2026) the file's texts are NOT the traditional chalisas: the printed Radha Chalisa opens "जय वृषभान कुंवारी श्री श्यामा…"; the printed Navgrah Chalisa opens "श्री गणपति गुरुपद कमल, प्रेम सहित सिरनाय…" with a stuti for each graha. The file's versions look newly written and must not be shown as the traditional chalisa.
- **Kuber** — the file has only three mantras (Kuber mantra, beej mantra, gayatri) — no chalisa text, so nothing was imported. Needs either the real chalisa text or a decision to publish the three mantras as a "Kuber mantra" page.
Reminder for modern chalisas (Santoshi Mata, Navgrah, Khatu Shyam, Radha etc.): confirm you may publish the exact edition you use.

Added by me (not in the file — please confirm): "रचना: पारंपरिक"; the deity-day lines; English translations of "मुख्य भाव"/"पाठ के लाभ".

## Drikpanchang validation (Dec 2026)
Requested by the owner. Drikpanchang pages are marked "All images and data — copyright drikpanchang.com", so they were used ONLY to compare; none of their text was copied into the site.
- **Surya** — full page read (40 couplets). The file has couplets 1–28 only (17 identical, 10 with spelling-level differences, couplet 9 second line different); couplets 29–40 are missing. Still pending until those 12 couplets are supplied.
- **Krishna** — only the first 25 couplets could be read (then bot-blocked): all present in the file, 2 lines differ. 35 vs 40 couplets, closing doha altered. Still pending.
- **Gayatri** — Drikpanchang page readable only in part (via search); with four other editions: the file omits the closing benefits passage, about 12 couplets ("घर वर सुख प्रद लहैं कुमारी…" … "सुमिरन करे सुरूयि बडभागी…"). 35 vs 40 couplets. Still pending.
- **Lakshmi** — Drikpanchang opens with the "मातु लक्ष्मी करि कृपा…" and "रामदास धरि ध्यान नित…" dohas; the file lacks the second doha and, after about 22 couplets, has its own ending instead of the printed tail and closing doha. Still pending.
- **Santoshi Mata** — no page on Drikpanchang; eight other sites agree with each other and not with the file. Still pending.
- **Radha** — Drikpanchang (40 couplets, opens "जय वृषभानु कुँवरि श्री श्यामा…"): 24 of 27 printed lines are not in the file; the file's text is newly written. Not publishable as the traditional chalisa.
- **Navgrah** — Drikpanchang confirms the traditional text (opens "श्री गणपति गुरुपद कमल…", "विरचित सुन्दरदास"); the file's text is different and newly written. Not publishable as the traditional chalisa.
Drikpanchang blocks automated page fetches (bot detection) after the first request, so its pages could only be read partly, through search results.

---

# Batch 4 (Dec 2026) — the owner re-sent the missing texts
Sent: Surya (full), Krishna, Lakshmi, Radha, Navgrah, Kuber, Santoshi Mata, Gayatri. (The first Gayatri and Santoshi copies came from a PDF whose font broke the matras and could not be read; clean copies were sent afterwards.)
Imported as given (round-trip test: every character of each text is on the page, in order, apart from the fixes below). Layout normalised as before.

## LIVE now (7 more -> 30 pages in /aarti)
- **Surya** — 40/40 couplets identical to Drikpanchang.
- **Krishna** — 40 couplets; printed verse numbers ॥10 and ॥30 fall exactly on the 10th and 30th couplet; first 25 couplets compared with Drikpanchang/bhaktibharat (22 identical, 2 spelling-level, 1 different); closing doha matches the printed one.
- **Lakshmi** — 40 couplets; all 40 sampled printed lines present (36 identical, 4 spelling-level such as बुद्घि/बुद्धि). The intro paragraph before the title (it says Lakshmi Chalisa removes "दरिद्रमा" and cures Venus doshas) was NOT imported.
- **Radha** — 40 couplets; the 11 sampled couplets identical to Drikpanchang. The owner's text was cut at the very end ("…श्रीवृन्दा").
- **Navgrah** — 40 couplets: nine graha stutis (Surya to Ketu) + the "नवग्रह शांति फल" section; opens and closes like Drikpanchang's ("विरचित सुन्दरदास").
- **Santoshi Mata** — 40 couplets; the printed verse numbers ॥4॥ ॥8॥ … ॥40॥ fall exactly on the 4th, 8th … 40th couplet; opening and closing dohas as in the printed edition.
- **Kuber** — 44 couplets; printed numbers ॥4॥, ॥20॥ and ॥44॥ (bhaktibharat) fall on the 4th, 20th and 44th couplet; Drikpanchang's text agrees where it could be read. (The earlier file only had three mantras.)

## Fixes made to the owner's texts (revert any in lib/aarti-extra.js if you disagree)
- Surya: "!" after the names removed (typographic). Krishna: "ननन्दलाला" -> "नन्दलाला"; "दै भिन्हीं तृण चीर सहारा" -> "दै भीमहिं तृण चीर सहारा" (printed edition, Bhima).
- Lakshmi: "दर्शन दजै" -> "दर्शन दीजै"; missing closing "॥" added after "विश्व विदित त्रिभुवन की स्वामी".
- Radha: last line completed from the known doha: "करहुँ निरंतर बास मैं, श्रीवृन्दावन धाम" — **please confirm** against your source.
- Navgrah: a web-copy leftover "ertisement: 0:17" removed. Kuber: a stray "\" line removed. Santoshi: zero-width joiners (श्‍व / निश्‍चय) removed; printed verse numbers removed from all texts.
- Santoshi couplet 21 ends with "।" instead of "॥" in the owner's text — left as is.

## STILL PENDING (lib/chalisa-pending.js)
- **Gayatri** — the clean text is the SHORT edition (19 chaupais); the printed edition (Drikpanchang etc.) has 40. Needs a clean copy of all 40 (copy it from the web page, not from the PDF).

Modern compositions (Santoshi Mata, Kuber, Navgrah's printed edition credits Sundardas) — confirm you may publish the exact edition you used. Benefit lines ("पाठ के लाभ") and deity-day lines are from your earlier file / my additions as noted before; the Kuber page has no "मुख्य भाव/पाठ के लाभ" yet.

---

# Batch 5 (Dec 2026) — Gayatri and the owner's answers
- **Gayatri** — the owner sent the full text (2 dohas + 40 chaupais + closing doha). Checked against Drikpanchang and four other editions: of 30 couplets compared, 24 identical, 5 spelling-level, 1 edition variant ("सिताम्बर" in the printed edition, "श्वेतांबर" here — both mean white-clad). Live now. Printed verse numbers removed; "॥॥" gaps closed.
- **Radha** — last doha confirmed by the owner (…रसिकेश्वर घनश्याम। करहुँ निरंतर बास मैं, श्री वृन्दावन धाम॥); our completed line matches.
- **Sheetala** — "पाठ के लाभ" now uses the owner's wording: "…स्वास्थ्य, शीतलता, सुख-शांति और कष्टों के निवारण के लिए पढ़ा जाता है" (no medical promise).
- **Kuber** — "मुख्य भाव" and "पाठ के लाभ" added from the owner's text (belief wording heading). Santoshi Mata and Kuber: owner confirmed they may be published.
- Nothing is pending now; `lib/chalisa-pending.js` is an empty list.

