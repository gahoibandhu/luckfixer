# DEVOTIONAL LIBRARY — import log (Dec 2026)

Source: the owner's `devotional_library_clean.json` (109 items) and `devotional_tree.json` — copied unchanged to `data/`.

## Rule used to decide what goes online (lib/devotional.js)
Only items whose text was **supplied by the owner** (`text_status` = user_supplied_reviewed / user_supplied_cleaned / proofread) are published.
Items marked `drafted_unverified` (the file says: "written by Claude, needs proofreading") and all vrat kathas (own-words retellings written by Claude) are **kept in the data but not shown** — the chalisa work showed that
texts written from memory can differ from the printed ones. To publish them later: proofread, set `text_status` to `proofread` in `data/devotional_library.json`, redeploy (or add 'drafted_unverified' to PUBLISH_STATUSES if you really want drafts online).

## Published (56 items): {'mantra': 33, 'arti': 7, 'stotra': 12, 'ashtakam': 4}
- 49 pages under /mantra-stotra (33 mantras, 12 stotras, 4 ashtakams); empty groups (e.g. Bhairav) are not shown. (Routes: app/mantra-stotra/[kind]/[group]/[slug] — since v19.14; v19.13 used a catch-all folder that git tools disliked.)
- 6 new aartis at the flat URL /aarti/<slug> (existing /aarti URLs unchanged). `arti-14` (Santoshi Mata aarti) is NOT added again: /aarti/santoshi-mata-aarti already exists.
- All of them are in the search (new types "मंत्र" and "स्तोत्र"), in sitemap.xml (69 new URLs) and linked from the footer and the /aarti page.
- Every item page says that the text is a compilation that is not fully proofread (the owner's own notes say "needs proofreading").
- Fields shown only if present in the owner's file: purpose, summary, key points, meaning, word meanings, significance, how to chant, benefits ("श्रद्धा और मान्यता के अनुसार"), related texts.
- chat_policy: the file marks some items "never recommend in chat". The data and a helper (`chatRecommendable`) are in place; the chat does not use the library yet.

## Held back (53 items): {'mantra': 9, 'arti': 18, 'stotra': 2, 'ashtakam': 9, 'vrat_katha': 15}
| id | title | category | status |
|---|---|---|---|
| mantra-03-02 | सूर्य आरोग्य मंत्र एवं सूर्याष्टक (Surya Arogya Mantra) | mantra | drafted_unverified |
| mantra-03-03 | श्री धन्वन्तरि मंत्र (Shri Dhanvantari Mantra) | mantra | drafted_unverified |
| mantra-03-04 | रोगनाशक दुर्गा मंत्र (Rog Nashak Durga Mantra) | mantra | drafted_unverified |
| mantra-04-02 | सरस्वती मूल एवं गायत्री मंत्र (Saraswati Mantra) | mantra | drafted_unverified |
| mantra-04-03 | गणेश विद्या एवं बुद्धि मंत्र (Ganesh Vidya Mantra) | mantra | drafted_unverified |
| mantra-04-04 | हयग्रीव मंत्र (Hayagriva Mantra) | mantra | drafted_unverified |
| mantra-05-02 | दुर्गा आपद् उद्धार मंत्र (Durga Apad Uddhar Mantra) | mantra | drafted_unverified |
| mantra-05-03 | चंद्र शांति मंत्र (Chandra Shanti Mantra) | mantra | drafted_unverified |
| mantra-05-04 | नवग्रह शांति मंत्र (Navgrah Shanti Mantra) | mantra | drafted_unverified |
| arti-01 | श्री लक्ष्मी रमणा / सत्यनारायण जी की आरती (Shri Lakshmi Ramana Satyanarayan Aarti) | arti | drafted_unverified |
| arti-02 | कर्पूरगौरं करुणावतारम् (Karpuragauram Karunavataram) | arti | drafted_unverified |
| arti-03 | श्री शिव जी की आरती - ॐ जय शिव ओंकारा (Om Jai Shiv Omkara) | arti | drafted_unverified |
| arti-04 | श्री हनुमान जी की आरती (Shri Hanuman Ji Ki Aarti) | arti | drafted_unverified |
| arti-06 | श्री दुर्गा माता की आरती - जय अम्बे गौरी (Shri Durga Aarti) | arti | drafted_unverified |
| arti-07 | श्री गणेश जी की आरती - जय गणेश देवा (Shri Ganesh Aarti) | arti | drafted_unverified |
| arti-08 | श्री गणेश जी की पारंपरिक आरती - सुखकर्ता दुखहर्ता (Sukhkarta Dukhaharta) | arti | drafted_unverified |
| arti-09 | श्री जगदीश जी / विष्णु जी की आरती (Om Jai Jagdish Hare) | arti | drafted_unverified |
| arti-10 | श्री लक्ष्मी माता की आरती (Shri Laxmi Mata Ki Aarti) | arti | drafted_unverified |
| arti-11 | श्री कुंजबिहारी / बांके बिहारी जी की आरती (Shri Kunj Bihari Aarti) | arti | drafted_unverified |
| arti-12 | आरती श्री रामायण जी की (Aarti Shri Ramayan Ji Ki) | arti | drafted_unverified |
| arti-13 | श्री सरस्वती माता की आरती (Shri Saraswati Mata Ki Aarti) | arti | drafted_unverified |
| arti-15 | श्री शनिदेव जी की आरती (Shri Shanidev Ji Ki Aarti) | arti | drafted_unverified |
| arti-17 | श्री गंगा माता की आरती (Shri Ganga Mata Ki Aarti) | arti | drafted_unverified |
| arti-20 | श्री भैरव जी की आरती (Shri Bhairav Ji Ki Aarti) | arti | drafted_unverified |
| arti-21 | श्री तुलसी माता की आरती (Shri Tulsi Mata Ki Aarti) | arti | drafted_unverified |
| arti-25 | श्री गायत्री माता की आरती (Shri Gayatri Mata Ki Aarti) | arti | drafted_unverified |
| arti-26 | श्री रामचन्द्र कृपालु भजु मन (श्री राम स्तुति) (Shri Ramchandra Kripalu Bhaju Man (Ram Stuti)) | arti | drafted_unverified |
| stotra-10 | श्री दुर्गा सप्तश्लोकी एवं कवच (Durga Saptashloki & Kavach) | stotra | drafted_unverified |
| stotra-12 | श्री रुद्राष्टकम् (Shri Rudrashtakam) | stotra | None |
| ashtakam-01 | श्री लिंगाष्टकम् (Shri Lingashtakam) | ashtakam | drafted_unverified |
| ashtakam-02 | श्री रुद्राष्टकम् (Shri Rudrashtakam) | ashtakam | drafted_unverified |
| ashtakam-03 | श्री संकटमोचन हनुमानाष्टक (Sankatmochan Hanumanashtak) | ashtakam | drafted_unverified |
| ashtakam-04 | श्री मधुराष्टकम् (Shri Madhurashtakam) | ashtakam | drafted_unverified |
| ashtakam-05 | श्री कालभैरवाष्टकम् (Shri Kalabhairavashtakam) | ashtakam | drafted_unverified |
| ashtakam-06 | श्री महालक्ष्म्यष्टकम् (Shri Mahalakshmyashtakam) | ashtakam | drafted_unverified |
| ashtakam-07 | श्री बिल्वाष्टकम् (Shri Bilvashtakam) | ashtakam | drafted_unverified |
| ashtakam-10 | श्री अच्युताष्टकम् (Shri Achyutashtakam) | ashtakam | drafted_unverified |
| ashtakam-11 | श्री भवानी अष्टकम् (Shri Bhavanyashtakam) | ashtakam | drafted_unverified |
| vrat_katha-01 | श्री सत्यनारायण व्रत कथा (Shri Satyanarayan Vrat Katha) | vrat_katha | drafted_unverified |
| vrat_katha-02 | बृहस्पतिवार / गुरुवार व्रत कथा (Guruvar Vrat Katha) | vrat_katha | drafted_unverified |
| vrat_katha-03 | प्रदोष व्रत कथा (Pradosh Vrat Katha) | vrat_katha | drafted_unverified |
| vrat_katha-04 | सोमवार व्रत कथा (Somvar Vrat Katha) | vrat_katha | drafted_unverified |
| vrat_katha-05 | मंगलवार व्रत कथा (Mangalvar Vrat Katha) | vrat_katha | drafted_unverified |
| vrat_katha-06 | बुधवार व्रत कथा (Budhvar Vrat Katha) | vrat_katha | drafted_unverified |
| vrat_katha-07 | श्री वैभव लक्ष्मी व्रत कथा (Vaibhav Lakshmi Vrat Katha) | vrat_katha | drafted_unverified |
| vrat_katha-08 | करवा चौथ व्रत कथा (Karwa Chowth Vrat Katha) | vrat_katha | drafted_unverified |
| vrat_katha-09 | एकादशी व्रत कथा (Ekadashi Vrat Katha) | vrat_katha | drafted_unverified |
| vrat_katha-10 | संतोषी माता व्रत कथा (Santoshi Mata Vrat Katha) | vrat_katha | drafted_unverified |
| vrat_katha-11 | हरतालिका तीज व्रत कथा (Hartalika Teej Vrat Katha) | vrat_katha | drafted_unverified |
| vrat_katha-12 | वट सावित्री व्रत कथा (Vat Savitri Vrat Katha) | vrat_katha | drafted_unverified |
| vrat_katha-13 | छठ पूजा व्रत कथा (Chhath Puja Vrat Katha) | vrat_katha | drafted_unverified |
| vrat_katha-14 | संकष्टी चतुर्थी व्रत कथा (Sankashti Chaturthi Vrat Katha) | vrat_katha | drafted_unverified |
| vrat_katha-15 | गणेश चतुर्थी व्रत कथा (Ganesh Chaturthi Vrat Katha) | vrat_katha | drafted_unverified |

## Not done
- The tree's "चालीसा" node is empty in the file; the site already has 30 chalisa pages at /aarti/<slug>, so nothing was moved.
- The tree's /aarti/<group>/<slug> and /vrat-tyohar/... URLs were NOT created: existing flat URLs (/aarti/<slug>, /vrat/<slug>) stay as they are. The header navigation was not redesigned.
- No line-by-line proofreading of the owner-supplied texts was done in this step (the file notes say several are "stored as given, not checked against a printed source").

## Cost
/search page: 509 KB -> 725 KB uncompressed, 96 KB -> 135 KB gzip (the library cards carry the full text).


## Hanuman Prashnavali (added v20.2.1; module v1.2.1) — status: needs_review, PUBLISHED with a "not yet fully proofread" caution under both pages
- What it is: /hanuman-prashnavali (49-number chakra, one answer per question) and /hanuman-prashnavali/all-guidance (all 49 answers by topic).
- Source of the 49 answers: the list at bhaktisatsang.com/hanuman-prashnawali-chakra-shlaka/ provided by the owner (2026-12-04); the wording is a rewording, the English is a translation.
- Written by Claude and NOT from a printed source: topic, title, detail, chaupai pairing, meanings of the chaupais, the category guidance, the layout of the triangle.
- Checked against the site's own Hanuman Chalisa text (lib/aarti.js): 22 chaupais used; 6 spellings aligned to the site's text (महाबीर, पिसाच, सोइ, आपन, सजीवन, विद्यावान).
  The earlier verse ch01 ("कवन सो काज कठिन जग माहीं…") is not in that Chalisa text; it was removed and its two answers (1, 39) now use ch02 ("दुर्गम काज जगत के जेते…"), the Chalisa couplet with the same meaning.
- Note: the site's rule in lib/devotional.js is that text written by Claude from memory is not published until the owner has proofread it. The owner asked for this module to go live, so it is live with the caution above.
- To do by the owner: read the 49 answers and the chaupai pairings once; then set `meta.status` in data/hanuman-prashnavali.json to a reviewed value and delete app/hanuman-prashnavali/Caution.jsx (and its two uses).

- **December 2026: proofread by the owner, all fine.** `meta.status` is now `reviewed_by_owner`; the "not yet fully proofread" caution (Caution.jsx) was removed from both pages.

## Vrat Katha Sangrah (added v20.8) — status: user_supplied_cleaned, published as supplied
- Source: `vrat_katha_sangrah.txt` supplied by the site owner (December 2026), kept at `data/source/vrat_katha_sangrah.txt`. 51 kathas.
- Nothing was written or reworded by Claude. `scripts/import-vrat-kathas.mjs` only finds the structure (title, group, देवता / तिथि style facts, section headings) and `npm run validate:kathas`
  proves the text on the site is identical to the owner's file (spaces and blank lines aside).
- Pages: `/vrat-katha` (hub) and `/vrat-katha/<slug>` (51 pages, each with its own search entry and full text in /search). The English titles and the URL names (slugs) were written by Claude.
- Not checked by Claude: the correctness of the kathas and vidhis themselves; they follow the owner's file. The pages carry the usual note that practice differs by family and region.
