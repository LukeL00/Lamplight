# Lamplight

A bite-sized Bible study app. Lessons run down a path from night to dawn, and an oil lamp lights up for each one you finish. Your guide is Wick, a small clay lamp. It shares its lesson engine with [Burrow](https://github.com/LukeL00/Burrow-).

- **Path:** 21 built-in lessons in two courses, "The Bible's big story" and "Parables of Jesus"
- **Read:** the whole Bible, with verses you can tap to learn by heart or have explained
- **Courses:** type a book, person or theme and get a course
- **Review:** spaced repetition, verses by heart, a word bank and a 60-second round
- **Rewards:** XP, levels, daily quests with a chest, and a streak that forgives one missed day a week

## Installing it on a phone

Open https://lukel00.github.io/Lamplight/ in Chrome, then use the menu and choose **Add to Home screen**. Leave it open for a few seconds the first time so it can save the Bible for offline use (about 4 MB).

## What works where

Lamplight was built as a Claude artifact, and Claude writes and marks the new material.

| | In Claude | Home screen app |
|---|---|---|
| Built-in lessons, Bible reader, verses by heart, review, streak and XP | Yes | Yes |
| Works offline | No | Yes, after the first visit |
| Answers in your own words | Marked by Claude | You mark yourself against a model answer |
| New courses, passage explanations, follow-up questions | Yes | No |
| Progress | Saved to your Claude account | Saved in that browser only |

Progress does not sync, but you can move it: use **Back up or move your progress** at the bottom of the Review tab. Restoring merges with what is already there. Courses and explanations made in Claude can be moved this way too.

## Files

- `index.html`: the whole app. There is no build step.
- `bible/`: one JSON file per book. Each is a list of chapters, and each chapter is a list of verses. `¶` starts a paragraph, `§…§` holds a psalm's title and a line break marks a line of poetry.
- `sw.js`, `manifest.webmanifest`, `icons/`: what makes it installable and work offline.

## Bible text

World English Bible, which is in the public domain. It writes God's name as Yahweh where many Bibles print LORD. Converted from the [world-english-bible](https://github.com/TehShrike/world-english-bible) package.
