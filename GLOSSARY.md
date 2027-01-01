# Glossary

The shared language for this project. Terms are canonical: use exactly these words,
one term per concept, in code, docs, and UI.

## Course

A top-level subject of study (e.g. *Building Micro-Frontends*, *Google Associate Cloud
Engineer*). A Course owns an ordered set of Lessons and is the unit a learner picks from
the home screen.

## Lesson

One self-contained unit of teaching inside a Course. Authored as a Markdown content file,
rendered through the app shell. A Lesson may contain prose, diagrams, and exactly one
Quiz.

## Diagram

A hand-authored inline-SVG illustration embedded in a Lesson. Each Diagram is a small Vue
component, theme-aware, referenced from the Lesson's Markdown.

## Quiz

The set of Questions belonging to one Lesson. Authored inline in the Lesson. Rendered as
an interactive widget with immediate feedback.

## Question

A single multiple-choice item: a prompt, a fixed set of options, and one correct option.
Every Question carries a stable **Question ID** assigned once by the author and never
changed on reword. The Question's text lives only in the content layer; the database
references it solely by Question ID.

## Question ID

The immutable, human-readable identifier of a Question (e.g. `mfe-ch1-l2-q3`). The anchor
that links authored content to stored progress. Rewording a Question's prose must not
change its Question ID.

## Attempt

One answer a learner gives to one Question at one moment: which option was chosen, whether
it was correct, and when. Attempts are append-only history; they are never edited or
deleted.

## Review Card

The spaced-repetition state for one (learner, Question) pair: the current rung on the
interval ladder and the timestamp when the Question is next due. Derived from Attempts.
One Review Card exists per Question a learner has attempted.

## Interval Ladder

The fixed schedule of delays a Question climbs as the learner recalls it correctly
(1d → 3d → 7d → 16d → 35d). A wrong Attempt resets the Question to the first rung.

## Due

The state of a Review Card whose next-due timestamp has passed. Due Questions are the ones
the Review surfaces for practice.

## Review

The cross-Course practice view that presents only Due Questions, interleaved across
Courses, so the learner re-trains what they previously got wrong.

## Learner

The authenticated person using the app. Identified by GitHub OAuth. This app is
single-learner in practice, but the data model keys everything by Learner so the design
does not assume it.

## Progress

A Learner's accumulated state across the app: their Attempts and the Review Cards derived
from them. Progress is synced to the database so it is the same on any device.

## Sync

Writing Progress to the server in the background after it is first applied locally
(local-first). The server is the source of truth; conflicts resolve last-write-wins per
Question.
