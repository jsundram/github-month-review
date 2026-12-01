# Interview — November 2026

Every question comes with the commits behind it, because the point of this page
is to work out where the time went — not to test recall. Read the context, then
answer. Short answers are fine; fragments are fine.

**Voice for the eventual prose:** neutral third person, plain, concrete. No second
person, no 'not merely', no claims about leverage or inflection points. A dull week
reads as dull.

---

## What the snapshot shows

`2026-11-01` to `2026-11-30` · 2076 commits across 21 repos

| repo | commits | first | last |
| --- | ---: | --- | --- |
| `arg-search` | 1792 | 2026-11-14 | 2026-11-28 |
| `boccherini-opus-48` | 133 | 2026-11-03 | 2026-11-30 |
| `manuscript-labeler` | 65 | 2026-11-03 | 2026-11-25 |
| `quartet-composers` | 23 | 2026-11-01 | 2026-11-05 |
| `ai-log` | 14 | 2026-11-01 | 2026-11-17 |
| `quartet-chooser` | 10 | 2026-11-03 | 2026-11-14 |
| `quartet-log` | 9 | 2026-11-03 | 2026-11-29 |
| `github-month-review` | 8 | 2026-11-03 | 2026-11-03 |
| `gcal` | 5 | 2026-11-30 | 2026-11-30 |
| `haydn-info-card` | 4 | 2026-11-03 | 2026-11-03 |
| `quartets.boccherini.org` | 2 | 2026-11-03 | 2026-11-13 |
| `mbta-glx` | 2 | 2026-11-03 | 2026-11-03 |
| `AKM` | 1 | 2026-11-03 | 2026-11-03 |
| `boccherini-haydn-timeline` | 1 | 2026-11-03 | 2026-11-03 |
| `lissajous-tuner` | 1 | 2026-11-03 | 2026-11-03 |
| `pwa-starter` | 1 | 2026-11-03 | 2026-11-03 |
| `somerville-typemap` | 1 | 2026-11-03 | 2026-11-03 |
| `boccherini-sources` | 1 | 2026-11-03 | 2026-11-03 |
| `maestoso-127` | 1 | 2026-11-03 | 2026-11-03 |
| `nh_tax_map` | 1 | 2026-11-03 | 2026-11-03 |
| `boccherini-quartet-data` | 1 | 2026-11-14 | 2026-11-14 |

Commits per day across the month (local days):

```
Sun Nov 01  █ 9
Mon Nov 02  ██ 27
Tue Nov 03  █ 18
Wed Nov 04  ██ 26
Thu Nov 05  ██ 22
Fri Nov 06  █ 10
Sat Nov 07  █ 1
Sun Nov 08  █ 6
Mon Nov 09  ·
Tue Nov 10  ·
Wed Nov 11  ·
Thu Nov 12  ·
Fri Nov 13  ████ 55
Sat Nov 14  █████████████████ 207
Sun Nov 15  ██████████ 123
Mon Nov 16  ████████ 96
Tue Nov 17  ██████████ 118
Wed Nov 18  ████████████ 146
Thu Nov 19  ████████████████████████ 298
Fri Nov 20  ███████████████ 184
Sat Nov 21  █████████ 114
Sun Nov 22  ████████ 103
Mon Nov 23  ████████████████ 195
Tue Nov 24  █ 18
Wed Nov 25  ████████ 101
Thu Nov 26  ███████ 90
Fri Nov 27  ███████ 89
Sat Nov 28  █ 1
Sun Nov 29  █ 12
Mon Nov 30  █ 7
```

**AI sessions:** `drafts/2026-11-sessions.md` has hands-on hours by project and week, travel days, and sessions that ended without a commit. Session titles are in `private/2026-11-sessions.md` — quote them in conversation, never into this file.

## The month

1. In one sentence, what was this month mostly about?
2. What went wrong, stalled, or got thrown away? Nothing in a commit log admits to a dead end, so if this is left blank the page will imply everything worked.
3. Is there work that belongs in the record but is not on public GitHub? How should it be referred to, if at all?
4. Any context — travel, a deadline, a performance, an outage — that explains the shape of the month? Look at the per-day chart above: the gaps and the spikes are the question.
5. `arg-search` is 86% of the month's commits. Was that the intent, or did it crowd out something you meant to do?
6. The draft metrics are **21** repos touched, **2076** commits. Is any of those misleading or beside the point? What would you put there instead?

---

## The weeks

### Week 01 — Nov 1

9 commits · intensity guessed at 1/5

```
Sun Nov 01  █ 9
```

**`quartet-composers`** — 8 commits

- `2026-11-01` [Refresh readership through 2026-10](https://github.com/jsundram/quartet-composers/commit/a2d01c1aa043a76b1781726ec838c02cf69b1808)
- `2026-11-01` [Return to rest exactly, not to within tolerance of it](https://github.com/jsundram/quartet-composers/commit/0dee881309fe3708f85c800def07ea6e686c08fc)
- `2026-11-01` [Re-read the list every month, and hold newcomers for a yes](https://github.com/jsundram/quartet-composers/commit/c6dfb665ceaccf5c1e2f3e505a4eae63c862f241)
- `2026-11-01` [Re-read the list: Zitterbart held for a decision, Dora Bright's birth year](https://github.com/jsundram/quartet-composers/commit/48ff0f19b784f02cde2fb39ff6e965406734f217)
- `2026-11-01` [ablate: map the roster and Wikidata suites to the code they cover](https://github.com/jsundram/quartet-composers/commit/9c3bf4f5d1418cb7535c11b7ec22a090bd5eef39)
- `2026-11-01` [Carry the stated composer counts when the roster grows](https://github.com/jsundram/quartet-composers/commit/274f7b36364bbe8403e97df18e17aefa5bede2ce)
- <sub>plus 2 merge/chore/typo commits, not listed</sub>

**`ai-log`** — 1 commit

- `2026-11-01` [Open a claude.ai export's links and keep its scheduled cloud tasks](https://github.com/jsundram/ai-log/commit/0fbfdb8284f94c6890c72442b83f47f54a1c067c)

**Questions**

- Reading those commits back: what were you actually trying to do?
- Which of them mattered, and which are noise dressed up as progress?
- Anything here that took far longer than the commit count suggests, or far less?
- Intensity is guessed at 1/5 from commit counts alone. What did the week actually feel like?

### Week 02 — Nov 2–8

110 commits · intensity guessed at 1/5

```
Mon Nov 02  ██ 27
Tue Nov 03  █ 18
Wed Nov 04  ██ 26
Thu Nov 05  ██ 22
Fri Nov 06  █ 10
Sat Nov 07  █ 1
Sun Nov 08  █ 6
```

**`manuscript-labeler`** — 53 commits

- `2026-11-03` [Push cloud session transcripts, encrypted, for ai-log](https://github.com/jsundram/manuscript-labeler/commit/660af17db45545876c29a10c3269d998401811af)
- `2026-11-03` [Pairing: rules from Op. 48's answer key and the editor's fixed pages](https://github.com/jsundram/manuscript-labeler/commit/4d7a03ac7927b982a7e4eb251bf7ef4fcd4b71ea)
- `2026-11-03` [Data: every paired source re-paired with the new rules](https://github.com/jsundram/manuscript-labeler/commit/a0704f383663486329e682726b1dc8a7f422b2e6)
- `2026-11-03` [Report: pairing recheck, the new rules against the editor's fixed pages](https://github.com/jsundram/manuscript-labeler/commit/c1d2f7488b47290737a17e5e34e164e36c468a06)
- `2026-11-04` [The edition's reader with an open model in Opus's place](https://github.com/jsundram/manuscript-labeler/commit/0d989406f00baa34b7acff7abd655373cb9267c2)
- `2026-11-04` [An open model asked about bars, served by vLLM on Modal](https://github.com/jsundram/manuscript-labeler/commit/d2ec669df172db118dd4d9d7f05e5e54129be8bc)
- `2026-11-04` [Report: an open model reading bars, one look a bar and as the edition's reader](https://github.com/jsundram/manuscript-labeler/commit/530447f6cc3bc24ab4a83a2c2945a371c954f0fc)
- `2026-11-04` [Pairing: a second reader's staves added to each source's pairing](https://github.com/jsundram/manuscript-labeler/commit/c83fd76a38484e9f20b25b65013c2b65a763c02e)
- `2026-11-04` [Data: every paired source read and paired with musvit-D5, its staves added](https://github.com/jsundram/manuscript-labeler/commit/44d172b6301ad45922c63c9e09ae0dc3acbbe95b)
- `2026-11-04` [Report: pairing with musvit-D5's readings, +739 staves](https://github.com/jsundram/manuscript-labeler/commit/d70a53911d4577a56ef52c5e06e6ccd183b1589f)
- `2026-11-04` [Report: Gemma 4 31B shown each bar once, short of the reader test's gate](https://github.com/jsundram/manuscript-labeler/commit/49245fc8a80658631d92602badcaf5c26ba7e355)
- `2026-11-04` [Gemma 4 served and asked about bars: its reasoning parser and sampling](https://github.com/jsundram/manuscript-labeler/commit/382352c043e2551ad5e01372da75aa566198ce95)
- `2026-11-04` [Report: reading a staff one bar box at a time is worse, dropped](https://github.com/jsundram/manuscript-labeler/commit/0b72e40c4666817462da88510cf8ae9ff38f19df)
- `2026-11-04` [Reading a staff one bar box at a time (tried on KHM 587, worse)](https://github.com/jsundram/manuscript-labeler/commit/3387ef28fc350519580c9f99125b2673fbefc0af)
- `2026-11-04` [Report: Gemma 4 and Muse Glimmer as the edition's reader, none exact](https://github.com/jsundram/manuscript-labeler/commit/a3752b732e1bf658f76bb833ed254c857a26f9b0)
- `2026-11-04` [Muse Glimmer served, picture size settable, any open model as the reader](https://github.com/jsundram/manuscript-labeler/commit/b50a4916daf8fd7929afe1c3a50b91e1a26ad907)
- `2026-11-05` [Report: open vision models can't see what D5 misses; when to try one again](https://github.com/jsundram/manuscript-labeler/commit/6ee2af9cb1b5966c8c640ec35fc52584fd35bd7e)
- `2026-11-05` [D5's reading as a draft, a checking loop, and the seeing test](https://github.com/jsundram/manuscript-labeler/commit/338a41f17e36a66663db457cf07cabda378d3152)
- `2026-11-05` [Report: question heads see what their encoder kept, and D5's training dropped some](https://github.com/jsundram/manuscript-labeler/commit/300d94893d87d2a57b0a1374c0004bf60880a2d1)
- `2026-11-05` [Question heads: closed questions answered from a frozen MuSViT encoder](https://github.com/jsundram/manuscript-labeler/commit/dd25708c728732214aec83eb929da0f0e332c762)
- `2026-11-05` [Opus checks the pairing's left-out staves, on the plan's quota](https://github.com/jsundram/manuscript-labeler/commit/0f3e3af24b4f02056fdbfab0a009b34f11d08b43)
- `2026-11-05` [Opus's accepted staves added to the pairing](https://github.com/jsundram/manuscript-labeler/commit/3edea6f2b60e469282282a3be4eea40e0b70963d)
- `2026-11-05` [Set builder: two cuts that put bar lines in the wrong place left out](https://github.com/jsundram/manuscript-labeler/commit/9eb32943790354d9b7d37e96ac02d6db5813da2a)
- `2026-11-05` [Multi-bar rests labelled: rest:measure multirest:N](https://github.com/jsundram/manuscript-labeler/commit/37728d832500be0313f67484758206e40e4e8d74)
- `2026-11-05` [A page to check new labels against their staves](https://github.com/jsundram/manuscript-labeler/commit/cea66849c17a049581f4562121f24a464f741b40)
- …and 28 more in this repo

**`quartet-composers`** — 15 commits

- `2026-11-03` [Push cloud session transcripts, encrypted, for ai-log](https://github.com/jsundram/quartet-composers/commit/6b58374f6bd2ddd6e872baf5b75e44a984bf2fb0)
- `2026-11-04` [Say the IMSLP count is of works, not quartets](https://github.com/jsundram/quartet-composers/commit/423929db3e3fcdeec23a97fa495327d5fee006d4)
- `2026-11-04` [Drop the check and the comment on the IMSLP wording](https://github.com/jsundram/quartet-composers/commit/cd1019de1452290d1996e201bf4267c2594c0eaa)
- `2026-11-04` [Add an IMSLP filter](https://github.com/jsundram/quartet-composers/commit/71fdd95b7b846dfb3aa3e45f753d22758b9db639)
- `2026-11-04` [Let the IMSLP filter's checks fail on a page without the pill](https://github.com/jsundram/quartet-composers/commit/9a242f1f9c31b1cc1172903dd6c696086059f1db)
- `2026-11-05` [Count the list page's title lists, and correct the counts read wrongly](https://github.com/jsundram/quartet-composers/commit/2e075cc6d94f3b121a52274503d3bf802390836e)
- `2026-11-05` [Add the queue behind the monthly list review](https://github.com/jsundram/quartet-composers/commit/e358c5a326e014d0c8790538c1197fdd08753a72)
- `2026-11-05` [Point the branch gates at the list review's script](https://github.com/jsundram/quartet-composers/commit/4e3c049d48245fe33c9730df3035c1178567f879)
- `2026-11-05` [Scan for list discrepancies in the monthly refresh, not the review](https://github.com/jsundram/quartet-composers/commit/e7ce152bc88be171373e344b4ebf7a0c966ef1dc)
- `2026-11-05` [Link the open list review issues from the README](https://github.com/jsundram/quartet-composers/commit/1bfb5209f82038576a80fe39a3d1ffbc1b7f3286)
- <sub>plus 5 merge/chore/typo commits, not listed</sub>

**`ai-log`** — 11 commits

- `2026-11-03` [Find cloud sessions on unmerged branches and GitLab, and catch truncated teleports](https://github.com/jsundram/ai-log/commit/b7b0bc5fb6d4746e404a0ac4e9a9236ea317db87)
- `2026-11-03` [Don't sit out GitLab's hourly rate limit](https://github.com/jsundram/ai-log/commit/f5b907c7c25e9a012f662fecb5d9544552d9443a)
- `2026-11-03` [Have cloud sessions push their transcripts, encrypted, for cloud.py](https://github.com/jsundram/ai-log/commit/6da16fcefe2a94bbc19724af10e0150909019452)
- `2026-11-03` [Retry GitLab requests when the connection drops](https://github.com/jsundram/ai-log/commit/2395d130c013ddd64ab3a508bf5e2d68d65225d7)
- `2026-11-03` [Let transcripts.py install into a git worktree](https://github.com/jsundram/ai-log/commit/266e46a8eb9a15eaccc30df2f4ca0aae8c13d070)
- `2026-11-03` [Delete a pushed transcript's branch once it's archived](https://github.com/jsundram/ai-log/commit/0283a1865242af82679443d33121f15ae5a6cf23)
- `2026-11-03` [Push cloud session transcripts, encrypted, for ai-log](https://github.com/jsundram/ai-log/commit/19c72a17803d376bc6cc25d693df16995fed993e)
- `2026-11-03` [Install the hook in a repo that ignores .claude](https://github.com/jsundram/ai-log/commit/69c9cca05b0fc0372c7675d8f7a4c6832b3385cd)
- `2026-11-03` [Import ChatGPT browser captures alongside the data export](https://github.com/jsundram/ai-log/commit/9673fb992543567633eaedd7231ff7b2044d1cc1)
- `2026-11-03` [Credit GitLab work to sessions; status.py says what a month lacks](https://github.com/jsundram/ai-log/commit/cca0152b07102919276c029f45957389f7848ec5)
- `2026-11-03` [Map a cloud session that ran in /home/user to its repo](https://github.com/jsundram/ai-log/commit/f760b047cb4a172d7106b28d09cb9f2791a5bdc0)

**`github-month-review`** — 8 commits

- `2026-11-03` [Add the build log: modelled hours, local time, and cost per project](https://github.com/jsundram/github-month-review/commit/9581cc04b24b7abf4c42328fbe79e4704d159cda)
- `2026-11-03` [Close out October: all six Op. 48 quartets, MuSViT readers, and Proof](https://github.com/jsundram/github-month-review/commit/0069f718f9d44501d892f9e085bc82d1b718b219)
- `2026-11-03` [October: the upstream LilyPond fix, and its cloud session's hours](https://github.com/jsundram/github-month-review/commit/80eb3b9b012cc2c7c93109ef30f3a879f404d400)
- `2026-11-03` [Build log: the LilyPond diagnosis session's half hour on Oct 23](https://github.com/jsundram/github-month-review/commit/461849a6af8d59f35c183f4cc4c6fd80b8286f1b)
- `2026-11-03` [Screenshots on every card; video cards for midi-align and Proof](https://github.com/jsundram/github-month-review/commit/4da624c34455a76dfbce0fd199539bb2cc5ed131)
- `2026-11-03` [Push cloud session transcripts, encrypted, for ai-log](https://github.com/jsundram/github-month-review/commit/54d8d0b0dc24c06dd804eddadab9239f5a1cb4f8)
- `2026-11-03` [Build log: GitLab work from the ai-log index; print ai-log's status](https://github.com/jsundram/github-month-review/commit/bda2d82589d80148574bdf72021642ada8c87ab9)
- `2026-11-03` [October: LilyPond's hours apart from the edition's](https://github.com/jsundram/github-month-review/commit/dc5a52bf3451806047b3f2d71571092519ce24fa)

**`boccherini-opus-48`** — 6 commits

- `2026-11-03` [Push cloud session transcripts, encrypted, for ai-log](https://github.com/jsundram/boccherini-opus-48/commit/740907d62bb86708f7741e9a14ad86a670aa8e06)
- `2026-11-03` [Rehearsal 2026-10-28: the players' notes, recordings and drawings, the room's topics, the person's hearing, the readings](https://github.com/jsundram/boccherini-opus-48/commit/327c7738e8e22785840178c8c120c8360a8d5c8d)
- `2026-11-03` [Docs: the full-screen voice test's title, without a stray fragment](https://github.com/jsundram/boccherini-opus-48/commit/a24d95ca7ee5cb370066348fa37fd30ab3fbb9b6)
- `2026-11-03` [Bar labels: G229 bar 72 a double bar line; G231's boxes adjusted, mostly violin I](https://github.com/jsundram/boccherini-opus-48/commit/bcd126fcab7c4ceac4db451a2a5af32c5d0bd7aa)
- `2026-11-06` [Reader: musvit-D6 in D5's place](https://github.com/jsundram/boccherini-opus-48/commit/47c005d1e637bd855bb5cd3c4c54d510e22df6bf)
- `2026-11-06` [Reader: musvit-D6's 2026-11-06 version, with Op48-4's key right](https://github.com/jsundram/boccherini-opus-48/commit/859a039f962c0b18653826f246a0af989129e665)

**`haydn-info-card`** — 4 commits

- `2026-11-03` [Push cloud session transcripts, encrypted, for ai-log](https://github.com/jsundram/haydn-info-card/commit/178c69916a7203eb5069761420f44269e16cbc27)
- `2026-11-03` [Rename src/sw_lint.py to sw-lint.py (pwa-starter 0f360ba)](https://github.com/jsundram/haydn-info-card/commit/72f7b4663ced4a094e0c117aa1d954abe077d080)
- `2026-11-03` [Update pill: compare the RUNNING bundle to the server (pwa-starter cef3cd2)](https://github.com/jsundram/haydn-info-card/commit/4a0524318a8dce7492c5d986edc60e4dee5ae135)
- <sub>plus 1 merge/chore/typo commit, not listed</sub>

**`mbta-glx`** — 2 commits

- `2026-11-03` [Push cloud session transcripts, encrypted, for ai-log](https://github.com/jsundram/mbta-glx/commit/d00e28cc97fed0414e707f01a06f05e2b07b6291)
- `2026-11-03` [Daily data through 2026-11-04](https://github.com/jsundram/mbta-glx/commit/5d4bdc04eabdc2b1ced651ace8c8a3b7a2fd30b7)

**`AKM`** — 1 commit

- `2026-11-03` [Push cloud session transcripts, encrypted, for ai-log](https://github.com/jsundram/AKM/commit/f0940b975537ce0a8d72977f6d3784e65e0fbf57)

**`boccherini-haydn-timeline`** — 1 commit

- `2026-11-03` [Push cloud session transcripts, encrypted, for ai-log](https://github.com/jsundram/boccherini-haydn-timeline/commit/d110bd481d939be349ee8be29ae398a25193f972)

**`lissajous-tuner`** — 1 commit

- `2026-11-03` [Push cloud session transcripts, encrypted, for ai-log](https://github.com/jsundram/lissajous-tuner/commit/6d6e4e2d1d0d9eee8771ae0fb89456f0c44a4323)

**`pwa-starter`** — 1 commit

- `2026-11-03` [Push cloud session transcripts, encrypted, for ai-log](https://github.com/jsundram/pwa-starter/commit/7774b18f6c8d1a0822d6375a163da3ddff41485d)

**`quartet-chooser`** — 1 commit

- `2026-11-03` [Push cloud session transcripts, encrypted, for ai-log](https://github.com/jsundram/quartet-chooser/commit/41617817bf443411ee627b6d8427d5726fd7dd99)

**`quartets.boccherini.org`** — 1 commit

- `2026-11-03` [Push cloud session transcripts, encrypted, for ai-log](https://github.com/jsundram/quartets.boccherini.org/commit/cfb826103aaa88fb277452c0002ae3eaa84f83ee)

**`somerville-typemap`** — 1 commit

- `2026-11-03` [Push cloud session transcripts, encrypted, for ai-log](https://github.com/jsundram/somerville-typemap/commit/b133047a31102602b55f4359518505a0aa899ec1)

**`boccherini-sources`** — 1 commit

- `2026-11-03` [Push cloud session transcripts, encrypted, for ai-log](https://github.com/jsundram/boccherini-sources/commit/90774f0d4dd93bd65c9afe9a6688695f2be2f43a)

**`maestoso-127`** — 1 commit

- `2026-11-03` [Push cloud session transcripts, encrypted, for ai-log](https://github.com/jsundram/maestoso-127/commit/994663a0806b076b0dd569055c7eb5bf768ef80a)

**`nh_tax_map`** — 1 commit

- `2026-11-03` [Push cloud session transcripts, encrypted, for ai-log](https://github.com/jsundram/nh_tax_map/commit/475fa1135edffcec9d4c66506af3b4d5e0d5924d)

**`quartet-log`** — 1 commit

- `2026-11-03` [Push cloud session transcripts, encrypted, for ai-log](https://github.com/jsundram/quartet-log/commit/d729da4d60d0d7cac0721b4d7702f0af2077fd88)

**Questions**

- Reading those commits back: what were you actually trying to do?
- Which of them mattered, and which are noise dressed up as progress?
- Anything here that took far longer than the commit count suggests, or far less?
- Intensity is guessed at 1/5 from commit counts alone. What did the week actually feel like?

### Week 03 — Nov 9–15

385 commits · intensity guessed at 2/5

```
Mon Nov 09  ·
Tue Nov 10  ·
Wed Nov 11  ·
Thu Nov 12  ·
Fri Nov 13  ████ 55
Sat Nov 14  █████████████████ 207
Sun Nov 15  ██████████ 123
```

**`arg-search`** — 374 commits

- `2026-11-14` [Document parse-fix, LLM, and site workflows; pin Python 3.13](https://github.com/jsundram/arg-search/commit/0bf2e69372038c0343b6941af3eb87f73186a332)
- `2026-11-14` [Pace LLM extraction on Max quota via a launchd queue](https://github.com/jsundram/arg-search/commit/70256f6353fef0e4411054ff592b6d056ed99a08)
- `2026-11-14` [Add /coverage dashboard](https://github.com/jsundram/arg-search/commit/a536544339eddcc1bd297880aecea9cdd6e75381)
- `2026-11-14` [Add coverage/quality metrics snapshots with baseline regression gate](https://github.com/jsundram/arg-search/commit/290445c70e74d6b7e0134760d8114b977cc3c16d)
- `2026-11-14` [Verify each extraction window actually read its PDF](https://github.com/jsundram/arg-search/commit/869351a62e8c624077c286cb1e8721c729690966)
- `2026-11-14` [Re-baseline metrics for the Jul/Aug 2026 issue](https://github.com/jsundram/arg-search/commit/67d4e63c21d7b8952536c5c7cf2d5c836f298299)
- `2026-11-14` [Line-buffer driver output so the launchd log updates live](https://github.com/jsundram/arg-search/commit/016b3316a842aa53424ba812a5f12dae11b7f3c0)
- `2026-11-14` [Recognize dashless release lines to fix cut-off openings](https://github.com/jsundram/arg-search/commit/740909eeaea8e1095aafcb55898e4a189ec0940a)
- `2026-11-14` [Save the delta table before accepting the baseline](https://github.com/jsundram/arg-search/commit/da6d1967ca260d6f2e8adaa20a4c84aa14431e15)
- `2026-11-14` [Raise paced extraction to 4 windows per 5-hour run](https://github.com/jsundram/arg-search/commit/cf7b77a73d75f26cab7c9aed14d28ea9cab79bab)
- `2026-11-14` [Keep line breaks in the OCR merge to un-merge 1993-2006 reviews](https://github.com/jsundram/arg-search/commit/56f6f652eec080ba6f0ba5c1dc9c5fc3a9688a63)
- `2026-11-14` [Add Sonnet 5.5 extraction windows 1-6 for Jan/Feb 2022](https://github.com/jsundram/arg-search/commit/7f0229f67e0071eec7ef3eba2fe8971a20c589c8)
- `2026-11-14` [Track work in GitHub issues, labeled by stream](https://github.com/jsundram/arg-search/commit/da44790db032bbe643ee974db25cb8824df6e9fd)
- `2026-11-14` [Wire ingest --llm-source to splice in finished LLM windows](https://github.com/jsundram/arg-search/commit/9aaffbd854589361226c5e63d050c7789bebf548)
- `2026-11-14` [Disambiguate F020's MESSIAEN sibling resolver](https://github.com/jsundram/arg-search/commit/3fa632c33284f932d7c0d262d52bff8f2d5dc608)
- `2026-11-14` [Accept dashless release lines as review boundaries](https://github.com/jsundram/arg-search/commit/5532ef99d5590388cefc43903c4db28c2a3a2773)
- `2026-11-14` [Right-align numeric column headings on /coverage](https://github.com/jsundram/arg-search/commit/7b0233e705e71ef4cb0dfa7fba2c61feb33ed3ee)
- `2026-11-14` [Show "Text not available" for short unsigned reviews](https://github.com/jsundram/arg-search/commit/cc2293ed5f0c95dd025aca7face96622cae161ef)
- `2026-11-14` [Add "Report a problem" link to review pages](https://github.com/jsundram/arg-search/commit/3818889310e094b009fb0a0623498525d848228a)
- `2026-11-14` [Extract Sep/Oct 1993 first: the worse issue tests the LLM path harder](https://github.com/jsundram/arg-search/commit/f2f33e452cf5adb3bbb6cf40b8e6c92c21d5d4a0)
- `2026-11-14` [Extract Collections and The Newest Music, not just composer reviews](https://github.com/jsundram/arg-search/commit/ac31f21fc7266fd2ff6cc0485d5b6144fe5c4a7c)
- `2026-11-14` [Document branch syncing: who merges into main and the checks](https://github.com/jsundram/arg-search/commit/c366036c7f52e7b4436772e207406d66d9e5ad31)
- `2026-11-14` [Add compare_parse.py and rules for picking the next issue](https://github.com/jsundram/arg-search/commit/6e9a552fd6afefd0b6d5714d8d0e7e6b2420e382)
- `2026-11-14` [Polish results and review pages](https://github.com/jsundram/arg-search/commit/d7ebc4a76088d9c88705d21234ea4a3e72f6acb1)
- `2026-11-14` [Add README with the source for ARG archive PDFs](https://github.com/jsundram/arg-search/commit/15cccd235d466e489038d40397347514f8468177)
- …and 200 more in this repo
- <sub>plus 149 merge/chore/typo commits, not listed</sub>

**`quartet-chooser`** — 9 commits

- `2026-11-13` [Add Cuarteto Quiroga recording of Boccherini G191 (Op. 24/3)](https://github.com/jsundram/quartet-chooser/commit/5ea117d04c04a7ce0df2cabab0dd8a228b5ce45b)
- `2026-11-14` [Keep the researched sheet rows for the extra quartets](https://github.com/jsundram/quartet-chooser/commit/6ed31ba166f9173050960a4975696c096b1b88e1)
- `2026-11-14` [Add Dvořák Nos. 1–7, Schubert Nos. 1–11 and Grieg No. 2 as extras](https://github.com/jsundram/quartet-chooser/commit/486ef521ffc3dd3fcd3ea047180a3195d8c6d881)
- `2026-11-14` [Document every column of the Google Sheet](https://github.com/jsundram/quartet-chooser/commit/657e8898acf97ace2693ea51ef55df9f7d7628aa)
- `2026-11-14` [Find every Spotify recording of the Boccherini quartets, weekly](https://github.com/jsundram/quartet-chooser/commit/db65d025c666c24dffe12072d3c4534717c8e595)
- <sub>plus 4 merge/chore/typo commits, not listed</sub>

**`quartets.boccherini.org`** — 1 commit

- `2026-11-13` [G191: add Cuarteto Quiroga recording of Op. 24/3](https://github.com/jsundram/quartets.boccherini.org/commit/adbb57a90653b1b3cdf91373e289a9e0dbb1a86b)

**`boccherini-quartet-data`** — 1 commit

- `2026-11-14` [Carry Spotify links into movements.csv; document current sheet columns](https://github.com/jsundram/boccherini-quartet-data/commit/cd6b61de473438ef8fb9f3bc24a3aca9273d19bd)

**Questions**

- Reading those commits back: what were you actually trying to do?
- Which of them mattered, and which are noise dressed up as progress?
- Anything here that took far longer than the commit count suggests, or far less?
- Intensity is guessed at 2/5 from commit counts alone. What did the week actually feel like?

### Week 04 — Nov 16–22

1059 commits · intensity guessed at 5/5

```
Mon Nov 16  ████████ 96
Tue Nov 17  ██████████ 118
Wed Nov 18  ████████████ 146
Thu Nov 19  ████████████████████████ 298
Fri Nov 20  ███████████████ 184
Sat Nov 21  █████████ 114
Sun Nov 22  ████████ 103
```

**`arg-search`** — 1030 commits

- `2026-11-16` [Album covers from Discogs, looked up when a review page first opens (#82)](https://github.com/jsundram/arg-search/commit/416f3e0bf148c148bc2cb45ede8f15c8926ed34e)
- `2026-11-16` [Ignore lookups.db (on-demand Discogs and Spotify lookups)](https://github.com/jsundram/arg-search/commit/029e52d36b7d7245d1488fa47bcc0167945f6b52)
- `2026-11-16` [Play on Spotify: a release's album, looked up when its review page opens (#83)](https://github.com/jsundram/arg-search/commit/c05572a0b6ec13dc22e5a4a270fb421b828ddb51)
- `2026-11-16` [Review page: on a wide screen the cover leads, the header beside it (#82)](https://github.com/jsundram/arg-search/commit/fc27d53d2fd62bb6de2b20c306b4276953acdd80)
- `2026-11-16` [No Spotify search for a release with no performer (#83)](https://github.com/jsundram/arg-search/commit/bc06d221724fb2ea7c67066dc8655aa269c3ea3f)
- `2026-11-16` [Test servers keep lookups to themselves; no answer stores nothing](https://github.com/jsundram/arg-search/commit/4755fe248bf62fb8fccf05b9a5d7822288626d9e)
- `2026-11-16` [Phone: a release box per release (art, label and duration, Listen on Spotify)](https://github.com/jsundram/arg-search/commit/59d6373f639d03344baef68658a39e81e592105e)
- `2026-11-16` [Results get covers fetched since (Back); a review of several releases shows a box per release](https://github.com/jsundram/arg-search/commit/bc6b95d15ed97a77bd779f0f66b8c11818e18052)
- `2026-11-16` [Tests: no Discogs or Spotify credentials unless a test sets its own](https://github.com/jsundram/arg-search/commit/867cf02ccbdc438f2a2eac91e3abc0e86fdea114)
- `2026-11-16` [Spotify: cover art, and the user's eight misses (#83)](https://github.com/jsundram/arg-search/commit/bce71f447050df343d37aca06f1c7999c66b68a9)
- `2026-11-16` [Spaced line-break hyphens join; a release line can name two catalogs](https://github.com/jsundram/arg-search/commit/2b92792f0790178d81b37b4a5f674608c2f96a43)
- `2026-11-16` [Discogs: monthly refresh in one command; ties no longer depend on the hash seed (#82)](https://github.com/jsundram/arg-search/commit/2f77964bd5374d6b755323dd28ab6194e12d6f8d)
- `2026-11-16` [CLAUDE.md: the monthly Discogs refresh command](https://github.com/jsundram/arg-search/commit/ced0c7f6d1129048c7ccd6ec44b9f3ae5dfcaaa0)
- `2026-11-16` [LLM driver: a queue run waits once for arg.db to have its issues, then exits 75](https://github.com/jsundram/arg-search/commit/9e8430518660157cf39347ae64cacdd087ef6c15)
- `2026-11-16` [LLM driver: --status and --dry-run write no state files](https://github.com/jsundram/arg-search/commit/cc9600906acc2c2f7a3f0ead280b5956ec039ed4)
- `2026-11-16` [A performer after the works, behind an em dash, is the performer](https://github.com/jsundram/arg-search/commit/51ce7d544532addb9588902fb4de95c996f1e538)
- `2026-11-16` [Releases as album cards; the linked release gets a fading cue, not a red bar](https://github.com/jsundram/arg-search/commit/f0811ab27a0f293447c8d2cdb637474a0fbd1080)
- `2026-11-16` [Discogs: the CD's "-2" run into the number, and barcodes holding it, for releases otherwise unmatched (#82)](https://github.com/jsundram/arg-search/commit/752f28dd009af2da712b0aeb1d1902599df56541)
- `2026-11-16` [Discogs: catalog numbers of 1-3 digits on their own label, with two names (#82)](https://github.com/jsundram/arg-search/commit/459d9f8f27267d82dcbea01e98aa36577d01407c)
- `2026-11-16` [Spotify: the user's misses 8-13, and a hard stop on 429 (#83)](https://github.com/jsundram/arg-search/commit/201b187d1bec674d6743540c530ffe3d3d41ca6e)
- `2026-11-16` [Spotify: a page's releases looked up side by side, and one at a time (#83)](https://github.com/jsundram/arg-search/commit/be978717d59aec362a9dc65446a74563fa84cdad)
- `2026-11-16` [Lookups never move the page; Spotify asked per release](https://github.com/jsundram/arg-search/commit/2c8b406009a162b8f29c7e07140c700c05f530ff)
- `2026-11-16` [Release lines with a format or distributor before the duration](https://github.com/jsundram/arg-search/commit/198c02222e9f9ccd8a67adb88f5cf595ca87cec6)
- `2026-11-16` [Spotify: a collection's subtitle in its performer, and the surname query (#83)](https://github.com/jsundram/arg-search/commit/b85686833a92399fa2e8d9512f9f5e3fe6ea8cc7)
- `2026-11-16` [Discogs: rematch after parse reads labels on 542 more release lines (#82)](https://github.com/jsundram/arg-search/commit/f37500aae31650b4c6d5d05fbc7788ba8ac50c0b)
- …and 589 more in this repo
- <sub>plus 416 merge/chore/typo commits, not listed</sub>

**`boccherini-opus-48`** — 25 commits

- `2026-11-20` [iPad page: each iPad's screens logged beside the rehearsal's log, to replay it exactly](https://github.com/jsundram/boccherini-opus-48/commit/373edb5c8581250902de0f70a5151c2771069044)
- `2026-11-20` [Replay: a player's screens from what their iPad logged, inferred only before it was](https://github.com/jsundram/boccherini-opus-48/commit/ee254137008baa84e2007bd175bd0428d8b0773e)
- `2026-11-20` [iPad page: a newer page on the Mac offered as a tap to reload](https://github.com/jsundram/boccherini-opus-48/commit/2a9aa7e025d8f85b78ba0f110e6e392f4a310d91)
- `2026-11-20` [iPad notes: Chrome back in full screen short after a note offers a Full screen tap instead](https://github.com/jsundram/boccherini-opus-48/commit/abd9104d0cd4bea1c7a56c0b7a0cea321ec6158b)
- `2026-11-21` [Books: pypdf below 7](https://github.com/jsundram/boccherini-opus-48/commit/c4547d1388afb5eb55b3998fc16bd25e3852e9d0)
- `2026-11-21` [iPad page: each quartet's parts in score order](https://github.com/jsundram/boccherini-opus-48/commit/46f9e5e9cdef3c37907819dfb30670d76eb3c8b4)
- `2026-11-21` [Score proof page: a question's box beside its bar](https://github.com/jsundram/boccherini-opus-48/commit/32b2e584f81464cfea1b0eac88a45a8f038c79eb)
- `2026-11-21` [Score proof page: a test of the rehearsal review, on a made-up rehearsal](https://github.com/jsundram/boccherini-opus-48/commit/406c1c79061f6150e0644e4d0e3760fc417ad448)
- `2026-11-21` [Rehearsal pictures named by their source, not their place in the item](https://github.com/jsundram/boccherini-opus-48/commit/94cf51b1d43b452bf4c9d4a6eef6ec30fe0c74a5)
- `2026-11-21` [Replay: where each player looked, and for how long, back on the page](https://github.com/jsundram/boccherini-opus-48/commit/d121fbffb261abee5b47a93df64d4100c2ea0689)
- `2026-11-21` [make replay PORT=: another port than 8051](https://github.com/jsundram/boccherini-opus-48/commit/e89f85ded98b191f002598094895e48d2f67391a)
- `2026-11-21` [Replay: the same sections on every build](https://github.com/jsundram/boccherini-opus-48/commit/f99886ab3c0bc3b3af7174019cd8cc22b3eefa3e)
- `2026-11-21` [Replay: the iPad page's install hint served beside it](https://github.com/jsundram/boccherini-opus-48/commit/fcdffd8ea0d810d4d5adb538f9e5e410fbbf038e)
- `2026-11-21` [Score proof page: answered rehearsal items ticked, a bar all answered grey, on the map too](https://github.com/jsundram/boccherini-opus-48/commit/de866b1cf24d1b13987619c7ac84e15f6a774832)
- `2026-11-21` [Score proof page: a room topic at the item its reading answers; the score's own row](https://github.com/jsundram/boccherini-opus-48/commit/8c5ca40f72ae1102b9e687bd07b1188a494d0bd6)
- `2026-11-21` [Rehearsal harvest: a request filed at the item its reading answers](https://github.com/jsundram/boccherini-opus-48/commit/3322d371b894f0b2b79046bedb64561109343da3)
- `2026-11-21` [iPad page: another quartet opens at its cover, or where this iPad last was in it](https://github.com/jsundram/boccherini-opus-48/commit/1030c49868ee513befbc8c13a25b35fc547f7483)
- `2026-11-21` [make takes: a rehearsal's movements played through, cut, checked and barred](https://github.com/jsundram/boccherini-opus-48/commit/62b6879d69a7c99ef0f083fe39fd3e7eb0d02491)
- `2026-11-21` [Rehearsal 2026-11-20: its takes, for make takes and make follow](https://github.com/jsundram/boccherini-opus-48/commit/82a1c3dd05dfc67977337141e9af9bf9459a3133)
- `2026-11-21` [make follow: a take as a video, the four iPads following the music](https://github.com/jsundram/boccherini-opus-48/commit/54f9410e4ce81dc30d547b8f1205cd60014482c6)
- `2026-11-21` [iPad build: the players' parts without the CHECKs' red notes](https://github.com/jsundram/boccherini-opus-48/commit/ad81edfe76c88deb0d07ac6192d696cd8bb4deec)
- `2026-11-21` [Follow: a burst is three or more different pages, not three page changes](https://github.com/jsundram/boccherini-opus-48/commit/f7c2bec2f40008a1bcc7685d8e34939076cc0223)
- `2026-11-21` [Takes: a splice crossfaded over 0.1 s, as tonight's 1/I was joined](https://github.com/jsundram/boccherini-opus-48/commit/224cd80806ad2f81e310cd3259b2c9b8d2e9e84d)
- `2026-11-21` [iPad build: each movement's tempo over its first staff](https://github.com/jsundram/boccherini-opus-48/commit/b2ab23ede7405d5d91842619512b2095c431d560)
- `2026-11-21` [iPad page: the manuscript view crops each page to the labeler's corners](https://github.com/jsundram/boccherini-opus-48/commit/0ea06f7d734e5a5074f7ecdae292552f1b4f3586)

**`ai-log`** — 2 commits

- `2026-11-17` [status.py lists the other Macs' daily runs](https://github.com/jsundram/ai-log/commit/96d6bd62ba4d696d551809cbe2b121567f3da3fe)
- `2026-11-17` [Say where the transcript key is backed up](https://github.com/jsundram/ai-log/commit/bfb29558dfe4a9a8610a1781c050390fa0b74c1b)

**`quartet-log`** — 2 commits

- <sub>routine commits only — nothing worth narrating</sub>
- <sub>plus 2 merge/chore/typo commits, not listed</sub>

**Questions**

- Reading those commits back: what were you actually trying to do?
- Which of them mattered, and which are noise dressed up as progress?
- Anything here that took far longer than the commit count suggests, or far less?
- Intensity is guessed at 5/5 from commit counts alone. What did the week actually feel like?

### Week 05 — Nov 23–29

506 commits · intensity guessed at 3/5

```
Mon Nov 23  ████████████████ 195
Tue Nov 24  █ 18
Wed Nov 25  ████████ 101
Thu Nov 26  ███████ 90
Fri Nov 27  ███████ 89
Sat Nov 28  █ 1
Sun Nov 29  █ 12
```

**`arg-search`** — 388 commits

- `2026-11-23` [Baseline after parse 5605ad9 (#161): broken sentences back to the review before, cut-off 27 -> 24](https://github.com/jsundram/arg-search/commit/42c7cab256e3ec1b7cd317a3af5e8589aba610be)
- `2026-11-23` [Patches p0205-p0206 for #167's run, commented out until the user approves it (#161)](https://github.com/jsundram/arg-search/commit/ddcd17ce8d37e9046e5ef2431e6409f263d18388)
- `2026-11-23` [More of the scan's gaps placed in the stored text: before a running head, past a letter the VLM left off, by a line end's last words (#190)](https://github.com/jsundram/arg-search/commit/c53e7472b11af300ed0b0c4922c8bf1aaa4ee729)
- `2026-11-23` [Hybrid: a long review carried on pages past where the LLM stopped, a cross-reference's first line; no reviewer 35 -> 33 (#161)](https://github.com/jsundram/arg-search/commit/ae32937acee22c167e4740680444f76695dc2fe6)
- `2026-11-23` [Baselines after parse d9f0d70 and llm ae32937 (no reviewer 41 -> 33, broken 123 -> 115), then the garbled definition change 4f29a55 (145 -> 138, dated in DEFINITION_CHANGES)](https://github.com/jsundram/arg-search/commit/737b1f22aa76851c5067f950d4ecf9756a0dc039)
- `2026-11-23` [Edge gaps: May/Jun 1993's lines the right edge cut where clipped_lines found none, as gaps; 733 -> 1,895 (#190)](https://github.com/jsundram/arg-search/commit/d16e9f6d2395428e2406570fd78e7886c0c9a931)
- `2026-11-23` [Hybrid: jumps whose line the text layer lost or garbled; Song of My Heart whole, VROON's (#161)](https://github.com/jsundram/arg-search/commit/372dc5a0de0b6d7aa6b82e94422d2b1ee606aa7a)
- `2026-11-23` [Index entries missing 30 -> 28: the reviews under an Overview's last page, a column's banner, and signatures the scan's layer lost (#161)](https://github.com/jsundram/arg-search/commit/5ed92575421b93df52c7906a7697a4043655158f)
- `2026-11-23` [Index errors: Sep/Oct 2008's FALCKENHAGEN 33701 is Falconieri's La Suave Melodia (#161)](https://github.com/jsundram/arg-search/commit/e05b441d861fdd2e8b3173ae2be2dc784a352444)
- `2026-11-23` [Edge gaps in eight more scanned issues, the cut-word test tightened; gaps 2,086 -> 2,484 (#190)](https://github.com/jsundram/arg-search/commit/d51458973258ecc4d3f4755be9eabbde67df6520)
- `2026-11-23` [May/Jun 1993's signatures the right edge cut split the reviews they ran together; Index entries missing -2, reviewer disagrees -2 (#161)](https://github.com/jsundram/arg-search/commit/fce58ff361325a54b33af955654cd318c46384e3)
- `2026-11-23` [Baseline after parse 8821bc8 and llm d514589 (#161, #190): edge gaps marked, garbled 138 -> 111, Index missing 30 -> 28, +15 reviews](https://github.com/jsundram/arg-search/commit/ebd2f289ec2903bff41537175c0102c4f42fb6b9)
- `2026-11-23` [Hold Mar/Apr 2000 composer reviews: window 17 reads the Saint-Saëns Overview's end as a review (#161)](https://github.com/jsundram/arg-search/commit/f4c97c91a014f768d04d72792d730b06b4531215)
- `2026-11-23` ["From the Archives" over a composer's header, on a text-only page, is the header's; Cherubini found, Lied between the Wars signed by the Index (#161)](https://github.com/jsundram/arg-search/commit/9d535d775ac7096d644edca2e6414f192c656c30)
- `2026-11-23` [Splice: a window's composer-less review an Overview or feature on its page holds is left out (#161)](https://github.com/jsundram/arg-search/commit/1605b77c8decb8de4aa8d8ca8d0e7cfa205a1b60)
- `2026-11-23` [Mar/Apr 1993's marked signatures: "ib McKELVEY" and "UFF" for LIFF; four reviews split, reviewer disagrees -3 (#161)](https://github.com/jsundram/arg-search/commit/9040ea38d56162d7dc6ef9d883e49b90700906b3)
- `2026-11-23` [Mar/Apr 2000 composer reviews: window 17 (p57) in, now that the splice leaves out the Overview's end; hold lifted (#161)](https://github.com/jsundram/arg-search/commit/973c0ef7c1023b6c0170dd8b39bc1fa1b695bcc4)
- `2026-11-23` [Baseline after parse a2c0ad4, llm 1605b77 and Mar/Apr 2000 window 17 (#161): Index missing 28 -> 24, reviewer disagrees 29 -> 26, +4 reviews](https://github.com/jsundram/arg-search/commit/a9ca0f136e197ab02879cb275201de085dc18dbc)
- `2026-11-23` [Reviewer disagrees 23 -> 19: three Index misattributions read on the page, and a review that ran on into a jump's text gives back its signer (#161)](https://github.com/jsundram/arg-search/commit/909eaccba183ba0f305040c8c1b6f915319a85c8)
- `2026-11-23` [Metrics: a column the Index names in a critic's place names no one; reviewer disagrees 19 -> 17 (definition change, #161)](https://github.com/jsundram/arg-search/commit/ebec08973e9b6d945a5179215ca1c925ac56896c)
- `2026-11-23` [Index misattributions: Jan/Feb 1994's MEDTNER 54839 is signed D MOORE (#161)](https://github.com/jsundram/arg-search/commit/4fd4ccbdee1cfa320d4c3b05c6992003e8e7c07d)
- `2026-11-23` [Vision: a section banner read in the left crop only splits the page into bands; 23 pages (#194)](https://github.com/jsundram/arg-search/commit/cf06246107b79d74c11ef962065c9e742b6a6d20)
- `2026-11-23` [Vision layer: the rebuild's new swaps that are clearly better, 4,925 of 5,613; the committed ones kept (#192)](https://github.com/jsundram/arg-search/commit/bc4bdc45ffd6ff57583a24ba76847480fe359b61)
- `2026-11-23` [Baselines after parse 909eacc (reviewer disagrees 26 -> 19, +4 reviews), then ebec089's definition change and 4fd4ccb's misattribution (19 -> 16, dated in DEFINITION_CHANGES)](https://github.com/jsundram/arg-search/commit/9e13f8366d3445256b69eb99a3dc1a274a7bbe98)
- `2026-11-23` [Hybrid: the page's signature over a window's neighbour's critic; reviewer disagreements 26 -> 21 (#161)](https://github.com/jsundram/arg-search/commit/15281babd54d1f9bd556c1c0b8539c0156927fac)
- …and 212 more in this repo
- <sub>plus 151 merge/chore/typo commits, not listed</sub>

**`boccherini-opus-48`** — 100 commits

- `2026-11-23` [Op48-1: the 2026-10-28 rehearsal's answers harvested (rechecks R901-R927), its EDITORIALs resolved, the person's CHECKs](https://github.com/jsundram/boccherini-opus-48/commit/8776637c024ab13c9ecd0b1a3f6338a481bd1000)
- `2026-11-23` [Rehearsal room recordings kept beside the log, never on GitHub](https://github.com/jsundram/boccherini-opus-48/commit/fa537a2a2974a9ac7d631b1e147144883c20a7d1)
- `2026-11-23` [iPad page: another quartet opens at its title page; the Home Screen app where it last was](https://github.com/jsundram/boccherini-opus-48/commit/d2269294f5d9f5386aecff501399dff1361778d9)
- `2026-11-23` [iPad build: each cover straightened to its title page's corners, named by what it holds](https://github.com/jsundram/boccherini-opus-48/commit/242e48f1dc1704f9c65345b2fda7412c31978953)
- `2026-11-23` [Op48-2: covers from KHM 603's title pages](https://github.com/jsundram/boccherini-opus-48/commit/e1250a7d960a3178f231519a64ffe33816906aae)
- `2026-11-23` [iPad page: each load logs the room the iPad gives the page (safe-area insets, viewport heights)](https://github.com/jsundram/boccherini-opus-48/commit/1d0803e35a03b49ad4de49708771b09cfe991e6f)
- `2026-11-23` [iPad page: a line's label and first bar number in circles, the only places a tap opens a view](https://github.com/jsundram/boccherini-opus-48/commit/a5b7bd4ee48ccf83fbcd3447ff6b0b3dfc7f2dca)
- `2026-11-23` [iPad page: a tap turns on the outer eighth of the screen each side, not a quarter](https://github.com/jsundram/boccherini-opus-48/commit/0de0e366388302c0510d1b0530abf85f56ee69a8)
- `2026-11-23` [Bar labels: RES 507 (18) corners: the cello's title page (p. 13) on the paper, pp. 3 and 7 trimmed](https://github.com/jsundram/boccherini-opus-48/commit/0202bde570a329a2a67be1351f996a0812eea473)
- `2026-11-23` [iPad page: the page takes the window's shape when it's near 4:3, so it fills the screen](https://github.com/jsundram/boccherini-opus-48/commit/5f53b372c4aa6c7353b0f56274cda41089d3c8cd)
- `2026-11-23` [iPad page: the page-turn edges marked on the paper's top and bottom margins](https://github.com/jsundram/boccherini-opus-48/commit/b5b0befa3cce23a912ba445f8e98332d5c91aa90)
- `2026-11-23` [iPad page: a replay shows a line's label and first bar number as players saw them, not the circles](https://github.com/jsundram/boccherini-opus-48/commit/6f044a47f4636b6fa5de16bc48be66166c59f5d6)
- `2026-11-23` [Takes: the music's start and end where the alignment finds them, not at the first and last loud second](https://github.com/jsundram/boccherini-opus-48/commit/76c63a5103c47978e1d69ecc6a3fd530ef2969b9)
- `2026-11-23` [Takes test: the music's start and end on 2026-11-20's four takes](https://github.com/jsundram/boccherini-opus-48/commit/bb2a6a266d597f5c805c871b117ea57b368bdade)
- `2026-11-23` [make excerpt: a stretch of talk as a video, the four iPads with subtitles of who said what](https://github.com/jsundram/boccherini-opus-48/commit/8944e9b1dc3fed9c36a694ad87a27dfa726b4bbf)
- `2026-11-23` [Rehearsal 2026-11-20: two talk excerpts in takes.json](https://github.com/jsundram/boccherini-opus-48/commit/85a9b41a1f996899c82f6e240ebd57727ba4a1ed)
- `2026-11-23` [iPad server: --as-of DATE serves the page and build a rehearsal ran with, for its replays](https://github.com/jsundram/boccherini-opus-48/commit/4e4705092bb07f74e10ffce5eb96eeb0a449e225)
- `2026-11-23` [Follow and excerpt videos: the iPads as the players had them that night](https://github.com/jsundram/boccherini-opus-48/commit/7049238417c88cd567cc2361e8209cd7824802d6)
- `2026-11-23` [Rehearsal pictures: the marks on the page and build of that night](https://github.com/jsundram/boccherini-opus-48/commit/64baf0eb941fe905a383ad31d8b6b0a3c9ac3c43)
- `2026-11-23` [iPad server: pictures and recordings kept a year, everything else asked for each time](https://github.com/jsundram/boccherini-opus-48/commit/4de19e8f948081e6580c7928359b0a3935dec575)
- `2026-11-23` [Score proof page: a click on a bar sets where play starts; it no longer plays](https://github.com/jsundram/boccherini-opus-48/commit/e280b20b54d1cc6e6f1deb17eeccacdc0b690219)
- `2026-11-23` [iPad build: each cover a JPEG, not a PNG](https://github.com/jsundram/boccherini-opus-48/commit/5ad24d479f52f989b3f7f2c03ea3bbed9998e10d)
- `2026-11-23` [iPad server: a request through the Cloudflare Tunnel answered only with Access's email](https://github.com/jsundram/boccherini-opus-48/commit/4915dd07db14c33b02a55ca9fbe4ddc04ac64893)
- `2026-11-23` [iPad server: the Share button's address the one the iPad came by](https://github.com/jsundram/boccherini-opus-48/commit/0138a0b79944300197752c171b595cf13b7014be)
- `2026-11-23` [iPad server: a send too large refused before any of it is read](https://github.com/jsundram/boccherini-opus-48/commit/3b254aa225402a0a27ebf2b5d633f139fdd7e208)
- …and 75 more in this repo

**`manuscript-labeler`** — 12 commits

- `2026-11-23` [Labels: F-Po RES 507 (18), Op. 48 No. 6 (G. 231), all 16 pages reviewed](https://github.com/jsundram/manuscript-labeler/commit/8cc7356f3e23d6016ff61edc9760a46e811c83b2)
- `2026-11-23` [Ink labels: D-B KHM 602 page 8, whose ink each staff's is](https://github.com/jsundram/manuscript-labeler/commit/bb59093f28fd03ce85cd04e14fe41584a8761a58)
- `2026-11-23` [gitignore: the ink labels' PNGs are kept](https://github.com/jsundram/manuscript-labeler/commit/276a6e9dc04e9ebc819c4dcad3979d961ab6442a)
- `2026-11-23` [Labels: seven paired manuscripts (Opp. 24, 32, 33, MS 200, KHM 621, Mus. 3403-P-513), a few pages each](https://github.com/jsundram/manuscript-labeler/commit/063009000c7212438c4c2b101832f5d8d85154dd)
- `2026-11-23` [Labels: F-Pn MS 202 (G. 159), page 18 edited](https://github.com/jsundram/manuscript-labeler/commit/5e4e91a05e7d31d4e2b775f43862d6b74b04090e)
- `2026-11-23` [Labels: D-B KHM 587 (G. 213), 41 pages edited, 11 of them reviewed](https://github.com/jsundram/manuscript-labeler/commit/d38b3c69955dc8e6d74dd0448227613a5c421074)
- `2026-11-23` [Labels: F-Pn Vma ms 1067 (4), Op. 48 No. 6 (G. 231), every page edited, 8 of 24 reviewed](https://github.com/jsundram/manuscript-labeler/commit/1f5fa7dae3546f971444746d838979b170b71029)
- `2026-11-23` [Activity log: the rest of October](https://github.com/jsundram/manuscript-labeler/commit/15bfcb02d04ff72b7a0ddb56c9ac468ad5422f43)
- `2026-11-23` [Activity log: November so far](https://github.com/jsundram/manuscript-labeler/commit/3d8309d32ff9bc5e80e36250f36c855375977365)
- `2026-11-25` [Server: --no-paired leaves the paired manuscripts out of the list](https://github.com/jsundram/manuscript-labeler/commit/4965ef5af7a8617b872831c3a58dcf7f602fda03)
- `2026-11-25` [Server: make the cache folder at startup](https://github.com/jsundram/manuscript-labeler/commit/79348fae5968689c97c046a44fac27e460a091b1)
- `2026-11-25` [Detectors' predictions hold on another computer: the PDF's date is compared to the second](https://github.com/jsundram/manuscript-labeler/commit/24fa1ec8a3be75c58e8002fdd313b211a97d279a)

**`quartet-log`** — 6 commits

- `2026-11-29` [Upgrade Playwright to 1.65.1](https://github.com/jsundram/quartet-log/commit/bb63a902ad899e6bb16318625fde46156ebca92c)
- `2026-11-29` [Name a sheet problem on the status line instead of "Offline?"](https://github.com/jsundram/quartet-log/commit/ee5bf75a746579812d3c9191db70928b0d7072e6)
- `2026-11-29` [Color a cellist's C1/C2 squares cello blue](https://github.com/jsundram/quartet-log/commit/f2151e060b0709eaace542f5bcc695da255a6e66)
- `2026-11-29` [Add npm run test:local for checks against real users' sheets](https://github.com/jsundram/quartet-log/commit/a4a66b101c3cfbb7b0524fedc0b99111a036aeba)
- `2026-11-29` [Show a cellist's parts and composers in cello blue on the dashboard](https://github.com/jsundram/quartet-log/commit/1c5912ac4c175c6e6c39495e81fc1d2903e99780)
- <sub>plus 1 merge/chore/typo commit, not listed</sub>

**Questions**

- Reading those commits back: what were you actually trying to do?
- Which of them mattered, and which are noise dressed up as progress?
- Anything here that took far longer than the commit count suggests, or far less?
- Intensity is guessed at 3/5 from commit counts alone. What did the week actually feel like?

### Week 06 — Nov 30

7 commits · intensity guessed at 1/5

```
Mon Nov 30  █ 7
```

**`gcal`** — 5 commits

- `2026-11-30` [Build and deploy the gcal calendar PWA](https://github.com/jsundram/gcal/commit/9f299a52e92be1eb59775bfb6e558b0b5e0e0bbb)
- `2026-11-30` [Publish the gcal privacy policy for OAuth branding](https://github.com/jsundram/gcal/commit/854b38346691e9782f8dc68d86184599c4cfbff7)
- `2026-11-30` [Make Google Calendar colors more visible](https://github.com/jsundram/gcal/commit/920f9b81b94f907913668aef72a890fa2bdeea61)
- `2026-11-30` [Use Google Calendar custom event label colors](https://github.com/jsundram/gcal/commit/234f7d6fdce2e98061fa46af4b3304417d4e532e)
- `2026-11-30` [Recolor events with existing Google Calendar labels](https://github.com/jsundram/gcal/commit/b8f56337432ad867f5bd484cf629e30a80601d3d)

**`boccherini-opus-48`** — 2 commits

- `2026-11-30` [Replay by rehearsal day: a later rehearsal in a log still open (2026-11-25's runs to the concert) is replayed from its day's stretch of it, 5 am to 5 am](https://github.com/jsundram/boccherini-opus-48/commit/37c548ba21aa508cd03c43a80a1845388a4c44ea)
- `2026-11-30` [rehearsal-pictures: --build and --page, for a later rehearsal in a log that ran another page and build (29 Nov's compact scores drew nothing on 25 Nov's)](https://github.com/jsundram/boccherini-opus-48/commit/08e5dac97fc246d0375faea3aacc767c225291ef)

**Questions**

- Reading those commits back: what were you actually trying to do?
- Which of them mattered, and which are noise dressed up as progress?
- Anything here that took far longer than the commit count suggests, or far less?
- Intensity is guessed at 1/5 from commit counts alone. What did the week actually feel like?

---

## Data fixes before the answers (2026-12-01)

- The first run was sandboxed: ai-log, GitLab, cloud sessions failed. Re-run with access.
- Swarm had no token on this Mac (the new Mac Studio). The mini's
  `~/Dropbox/Code/swarm/config.json` was copied into `.env`; 62 check-ins fetched.
  Away days: Nov 18 Dover, NH; Nov 27 Becket, MA; Nov 28 West Stockbridge, MA.
- Modal: `~/.modal.toml` was here but the CLI was not; installed with `uv tool install modal`.
  November's bill: $65.35.
- The claude.ai export is from Nov 1, so November's claude.ai chats are not in the hours.
- The arg-search worktree folders (`arg-search-site`, `-parse`, `-llm`) and the temp extraction
  folders were filed under arg-search, per the answer below. The new Obsidian vault's
  ARG folder takes the label of the old one, ARG Review Tools.
- The main folder had been labelled "ARG Archive Search", so once arg-search was a listed private
  repo its November commits were counted twice in the build log (1,792 from GitHub + 1,076 from
  `git log`). Every ARG folder is now labelled `arg-search`, which makes it that repo. Cost: the
  25 local commit subjects from June and September drop out of the build log, since those months'
  snapshots predate arg-search's listing; their hours stay.

## Answers (2026-12-01) — the month

1. **What the month was about.** I meant to write an ARG review of Traditio (a Spotify album)
   and instead got absorbed in making arg-search production-ready. Four agents, each on its own
   worktree — main, llm, parse, site — took what I had started and ran with it, closing many of
   the parse errors and data problems, so the site is now surprisingly functional. A join with
   Discogs, MusicBrainz and Spotify gives album art, links, and suggestions of various kinds.
   I count it as possibly my most successful agentic setup.
2. **What it displaced.** arg-search pushed the Boccherini edition (Op. 48) much later in the
   month than intended. The Traditio review itself was not written — a loose thread.
3. **Work not on GitHub.**
   - A new project to animate Boccherini's head: engraving → colour → speech → animation, using
     the open model SoulX, customised extensively to run faster on a Mac. (Whether it is named
     on the page: asked, not yet answered.)
   - The Gérard catalogue as JSON, and a graphic of Boccherini's quintets against his quartets
     (`boccherini-haydn-timeline/boccherini-quartets-quintets-arenas.html`, with
     `-arrangements` and `-movements` variants). A major accomplishment, both as structured data
     and for understanding the quintets. As of Dec 1 these files are uncommitted in that repo.
4. **arg-search's worktrees** count as ARG Archive Search (see 1).
5. **Context.** A new Mac Studio. Time went to cleaning up hard drives and organising external
   storage — much of the Wagner needed re-encoding — so Plex and the mini's SSD are in much
   better shape. This is most of Nov 9–12, which has no commits.

## Answers (2026-12-01) — the weeks

1. **Away days.** Nov 18: a trip to Dover, NH, to pick up a Boccherini book and a MacBook Pro.
   Nov 27–28: visiting my parents in Albany; the Becket and West Stockbridge check-ins were
   stops along the way, not where I was. Recorded in `private/places.json`, which now
   overrides the check-ins for a day: Nov 27–28 read Albany, NY (New York on the month page).
2. **Op. 48.** The concert is on Dec 6. The Nov 20 and Nov 25 rehearsals are runs toward it.
3. **Open models as the reader (Nov 3–5).** An attempt to see *why* Claude is so good at the
   encode flow: its reasoning blocks are encrypted, so when it works I can't see why. Parked.
4. **Loose threads.** The Traditio review is paused until the next ARG deadline. Animating
   Boccherini is fine for now; publishing the speedups to the underlying model and a website
   built on the knowledge base are both incomplete.
5. **Naming.** The animation project is "Animating Boccherini" (recorded in
   `private/projects.json`; 20 local commits, Nov 7–18, publish as subjects).
6. **The quintets graphic.** Committed and pushed: boccherini-haydn-timeline `b1eabf4`
   (HTML, PDF, PNG). Card image key `boccherini-quintets` in `capture_projects.py`.
7. **gcal** is important, and I'm glad it got in under the wire on Nov 30.
8. **Metrics.** Modelled hours always belong. A metric may link to arg-search's `/coverage`
   (https://arg.haydn.institute/coverage — behind Cloudflare Access, so readers without a
   login hit a sign-in page).

## After the answers

1. Rewrite every `TODO` in `data/months/2026-11.js`.
2. Delete any `note` field that has nothing honest to say.
3. Add the month to `data/index.js` (newest first) with a one-sentence `blurb`.
4. Open `index.html#2026-11` and read it end to end.
5. Keep this file. It is the provenance for prose that is otherwise unfalsifiable.

## Corrections (2026-12-01, after the chat imports)

- With November's ChatGPT capture (35 chats) and claude.ai export (3 chats) in ai-log, the modelled
  hours rose from 175 to 192. The per-project figures did not move; the chats have no folder, so they
  sit under Other. The metric note no longer says the chats are uncounted.
- The commit metric said 2,076, the count from the first fetch. The snapshot the page was committed
  against has 2,089 (Op. 48 141, arg-search 1,792 unchanged), so the metric now says 2,089.
- Four folders left undecided are now named in `private/projects.json`: the Wagner re-encoding and the
  new Mac and storage cleanup get their own labels, a Claude folder for the edition counts as
  boccherini-opus-48, and realtime-voice-chat counts as Animating Boccherini. The edition's modelled
  hours went from about 24 to about 25.
- Week intensities 1, 3, 3, 5, 4, 2 were the draft's guesses. Asked to confirm them, I said I had no
  way to judge them and that they seemed reasonable, so they stand unchanged.
- Then I asked for intensity to come from modelled hours. `draft_month.py` now sets it from each
  week's modelled hours per day (under 1, 1–3, 3–5, 5–7, 7 or more → 1–5). November's weeks ran 5.7,
  6.5, 6.9, 7.8, 4.5 and 6.3 hours a day, so 1, 3, 3, 5, 4, 2 became 4, 4, 4, 5, 3, 4. Week 1 and week 6
  are one day each, so their intensity reflects that one day.
