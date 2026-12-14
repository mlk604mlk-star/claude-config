---
name: historical-video-standards
description: The user's standing rules for any history video for YouTube (long video or Short), on top of map-history-video, video-production or any other video skill. Use whenever a video, script, Short, thumbnail, title or description is about history, historical figures, wars, empires, dynasties or past events. Covers fact and date verification, labelling AI-generated or reconstructed scenes, media licence records, original narrative structure, the upload package, YouTube's AI-disclosure flag and approval before paid generation. Never uploads or publishes.
---

# Historical video standards

These rules apply to every history video, whatever skill produces it (`map-history-video`,
`video-production`, Remotion, ElevenLabs or another tool). When a rule conflicts with a production skill's
default, this skill wins. When it conflicts with the user's explicit instruction for the current video, ask.

## 1. Facts and dates
- Verify every fact, date, number and quotation that the narration states, against reliable sources:
  academic histories, university or museum publications, encyclopaedias with named editors (Britannica),
  primary sources in reputable editions, and official statistics (World Bank, UN, Maddison Project).
  Use the `deep-research` skill or the `source-verification-analyst` agent for anything that carries the story.
- Keep `facts.md` in the project. One line per claim: the claim, the source (title, author or publisher, URL,
  access date), and a status of `VERIFIED` (two independent reliable sources agree), `SINGLE-SOURCE`,
  `DISPUTED` (give the sides), or `NOT FOUND`.
- In the script, say what the evidence supports. Mark the difference between:
  - **established fact** ("In 1453 the Ottomans took Constantinople"),
  - **likely or debated account** ("according to the chronicler X", "historians disagree on whether…"),
  - **imagined or reconstructed scene** ("imagine the walls on that morning…").
- Use round figures and "about" or "by some estimates" when sources differ. Never present legend, a
  single chronicler or a disputed number as settled fact.
- Respect religious, ethnic and national sensitivities. Report atrocities and conflicts factually,
  without gore, and attribute contested judgements.

## 2. Generated and archival images
- Never present an AI-generated or AI-edited image or clip as real archival footage or a real photograph.
- Label reconstructions on screen ("Artistic reconstruction" or "AI reconstruction"; in Arabic
  «مشهد تمثيلي» or «إعادة تصور فنية»), at least the first time that kind of shot appears, and in the description.
- Prefer real public-domain or freely licensed material (Wikimedia Commons, museum open-access collections,
  Library of Congress, national archives) for real people, places and documents.
- Do not generate realistic faces of real historical figures and imply that is what they looked like. Use a
  period portrait, a stylised or silhouetted figure, or label the image clearly as a reconstruction.

## 3. Media and licence record
Keep `media-credits.md` in the project. One line per image, clip, map, music track, sound effect, font and voice:
file name, source URL, author, licence or terms of use (PD, CC0, CC BY, CC BY-SA, paid licence, generated with
tool X), whether attribution is required, and whether the item is real, AI-generated or AI-edited. Use only
items whose licence allows use on a monetised YouTube channel. Copy the required credits into the description.

## 4. Original script
- Write an original script. Do not copy another channel's script or structure. Do not reuse one fixed template:
  vary the opening and the structure with the story. Possible structures include chronological, a mystery to
  solve, a turning point told first and then explained, comparing two paths, or the story of one person or object.
- Every script needs:
  - a hook in the first 15 seconds that sets a real question or tension, without misleading clickbait;
  - a clear sequence: the viewer always knows where and when they are (dates and places on screen);
  - a satisfying ending that answers the opening question and says what it means today.
- Language: follow the user's choice. For Arabic narration use clear Modern Standard Arabic unless the user asks
  for a dialect. Note that the free Kokoro voice in `map-history-video` has no Arabic voice. An Arabic voiceover
  needs another TTS (for example ElevenLabs), which may cost money (see section 7).

## 5. Upload package (prepare it, never publish)
For each video prepare:
- 2–3 title options;
- a thumbnail (and an alternative for A/B testing);
- a description with sources, media credits and the AI-reconstruction note when it applies;
- chapters with real timestamps (starting at 0:00);
- subtitles (`.srt`), in the narration language and in any extra language the user asks for;
- tags.

Never promise views, reach or virality. Describe options as hypotheses to test.
**Never upload, schedule or publish to YouTube or any platform.** The user uploads.

## 6. YouTube AI disclosure
YouTube asks creators to disclose content that is realistic and altered or synthetic. Before delivery, tell the user
plainly whether the video contains realistic AI-generated or AI-altered scenes (for example a realistic person,
place or event that did not happen as shown, or a realistic voice of a real person). If it does, tell them to turn
on the "Altered or synthetic content" disclosure when uploading. Clearly stylised or unrealistic animation, maps,
charts and colour correction usually do not need it. Check YouTube's current policy when unsure, and say that it
was checked or not checked.

## 7. Paid generation
Before any paid generation (AI video, AI images, paid TTS, music, stock):
1. List what would be generated, how many times, with which tool and model.
2. Estimate the cost in credits or money. State the source of the price or mark it `UNVERIFIED`.
3. Offer cheaper options: public-domain archive material, maps and charts, animated stills (Ken Burns),
   fewer or shorter generated shots, the free local voice for English.
4. Wait for the user's explicit approval of the spend. Never retry a failed paid generation without asking.

## 8. Before delivery
Check the rendered file: frames from start to end, audio sync, loudness (about −14 LUFS), subtitles timing,
labels on reconstructed scenes. Then report what was verified, what is single-source or disputed, the media
record, the AI-disclosure verdict and the cost spent.
