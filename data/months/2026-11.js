window.REVIEW_MONTHS = window.REVIEW_MONTHS || {};
window.REVIEW_MONTHS["2026-11"] = {
  id: "2026-11",
  label: "November 2026",
  status: "active",
  coverage: {
    start: "2026-11-01",
    end: "2026-11-30"
  },
  lede: "I meant to write one album review for the American Record Guide and instead spent the month making arg-search, a search over ARG's review archive since 1993, ready for production. Four agents, each in its own worktree, took the share of reviews that parse clean from 82% to 99.96% in two weeks, and joined the reviews to Discogs, MusicBrainz and Spotify. The Op. 48 edition, which this month was meant for, moved to its last week, ahead of a concert on Dec 6.",
  metrics: [
    {
      value: "192h",
      label: "hands-on hours, modelled",
      note: "From AI-session prompts, the 15 minutes after each; not a timesheet. About 49 on arg-search, 25 on the edition, 20 on Animating Boccherini. ChatGPT and claude.ai chats count too, under Other"
    },
    {
      value: "99.96%",
      label: "of ARG reviews parsed clean",
      url: "https://arg.haydn.institute/coverage",
      note: "Up from 82% on Nov 13, by arg-search's own metrics on Nov 27; some definitions changed along the way. The coverage page is behind the site's login"
    },
    {
      value: "78,797",
      label: "reviews in the archive's index",
      note: "Up from 70,273 on Nov 13, from the same metrics. Mostly reviews the parser had merged, hidden or missed"
    },
    {
      value: "2,089",
      label: "commits",
      note: "Across 21 repos, two of them private. 1,792 are arg-search's, and 723 of those are merges"
    }
  ],
  weeks: [
    {
      id: "w1",
      number: "01",
      range: "Nov 1",
      dates: {
        start: "2026-11-01",
        end: "2026-11-01"
      },
      status: "active",
      intensity: 4,
      title: "Quartet Composers rereads its list.",
      summary: "One day. Quartet Composers refreshed its readership numbers through October and began re-reading its list of composers every month, holding any newcomer until I say yes; Zitterbart was held for a decision and Dora Bright's birth year corrected. ai-log learned to open a claude.ai export's links and keep its scheduled cloud tasks.",
      note: "The rest of this week, Oct 26–31, is in October.",
      themes: [
        "music",
        "infra"
      ],
      projects: [
        {
          name: "Quartet Composers",
          repo: "quartet-composers",
          desc: "A monthly re-read of the composer list, with newcomers held for a yes.",
          url: "https://github.com/jsundram/quartet-composers",
          image: {
            src: "assets/projects/quartet-composers.jpg",
            alt: "String Quartet Composers, Fame view: a histogram of Wikipedia readership above a scatter of 790 composers."
          }
        },
        {
          name: "ai-log",
          repo: "ai-log",
          desc: "claude.ai exports: their links opened, their scheduled cloud tasks kept.",
          url: "https://github.com/jsundram/ai-log"
        }
      ],
      evidence: [
        {
          text: "Re-read the list every month, and hold newcomers for a yes",
          url: "https://github.com/jsundram/quartet-composers/commit/c6dfb665ceaccf5c1e2f3e505a4eae63c862f241"
        },
        {
          text: "Re-read the list: Zitterbart held for a decision, Dora Bright's birth year",
          url: "https://github.com/jsundram/quartet-composers/commit/48ff0f19b784f02cde2fb39ff6e965406734f217"
        },
        {
          text: "Refresh readership through 2026-10",
          url: "https://github.com/jsundram/quartet-composers/commit/a2d01c1aa043a76b1781726ec838c02cf69b1808"
        },
        {
          text: "Open a claude.ai export's links and keep its scheduled cloud tasks",
          url: "https://github.com/jsundram/ai-log/commit/0fbfdb8284f94c6890c72442b83f47f54a1c067c"
        }
      ]
    },
    {
      id: "w2",
      number: "02",
      range: "Nov 2–8",
      dates: {
        start: "2026-11-02",
        end: "2026-11-08"
      },
      status: "active",
      intensity: 4,
      title: "Open models tried as the reader.",
      summary: "Claude reads these manuscripts well enough to drive the edition's /encode flow, but its reasoning is encrypted, so when it works I can't see why. On Nov 3–5 manuscript-labeler tried to find out with open vision models — Gemma 4 and Muse Glimmer, served on Modal through vLLM — given the same job. None read a bar exactly, and the report ends with when to try one again. The week's lasting result was a better MuSViT reader instead: D6, trained with the edition's newly encoded movements and given each staff's key and clef, which became Op. 48's reader on Nov 6. Quartet Composers gained an IMSLP filter and a queue behind its monthly list review.",
      note: "Most of the one-commit repos in this week's count are a hook added on Nov 3 that pushes each cloud session's transcript, encrypted, for ai-log — not work on those projects.",
      themes: [
        "music",
        "infra"
      ],
      projects: [
        {
          name: "Manuscript Labeler",
          repo: "manuscript-labeler",
          desc: "Open vision models asked to read bars, short of the gate; then the D6 reader, with key and clef given.",
          url: "https://github.com/jsundram/manuscript-labeler",
          image: {
            src: "assets/projects/manuscript-labeler.jpg",
            alt: "Five strips of handwritten manuscript staves, each bar line found by a detector marked with its confidence."
          }
        },
        {
          name: "Boccherini Op. 48",
          repo: "boccherini-opus-48",
          desc: "musvit-D6 in D5's place as the edition's reader; the Oct 28 rehearsal's notes logged.",
          url: "https://github.com/jsundram/boccherini-opus-48",
          image: {
            src: "assets/projects/boccherini-opus-48.jpg",
            alt: "The edition's review page for Op. 48 No. 5, Larghetto: each part's manuscript above the engraving, bar line under bar line, under a map of the movement's open CHECKs."
          }
        },
        {
          name: "Quartet Composers",
          repo: "quartet-composers",
          desc: "An IMSLP filter, and the queue behind the monthly list review.",
          url: "https://github.com/jsundram/quartet-composers",
          image: {
            src: "assets/projects/quartet-composers.jpg",
            alt: "String Quartet Composers, Fame view: a histogram of Wikipedia readership above a scatter of 790 composers."
          }
        },
        {
          name: "ai-log",
          repo: "ai-log",
          desc: "Cloud sessions push their transcripts, encrypted; GitLab work credited to the sessions that made it.",
          url: "https://github.com/jsundram/ai-log"
        }
      ],
      evidence: [
        {
          text: "An open model asked about bars, served by vLLM on Modal",
          url: "https://github.com/jsundram/manuscript-labeler/commit/d2ec669df172db118dd4d9d7f05e5e54129be8bc"
        },
        {
          text: "Report: Gemma 4 and Muse Glimmer as the edition's reader, none exact",
          url: "https://github.com/jsundram/manuscript-labeler/commit/a3752b732e1bf658f76bb833ed254c857a26f9b0"
        },
        {
          text: "Report: open vision models can't see what D5 misses; when to try one again",
          url: "https://github.com/jsundram/manuscript-labeler/commit/6ee2af9cb1b5966c8c640ec35fc52584fd35bd7e"
        },
        {
          text: "Reader: musvit-D6 in D5's place",
          url: "https://github.com/jsundram/boccherini-opus-48/commit/47c005d1e637bd855bb5cd3c4c54d510e22df6bf"
        },
        {
          text: "Add an IMSLP filter",
          url: "https://github.com/jsundram/quartet-composers/commit/71fdd95b7b846dfb3aa3e45f753d22758b9db639"
        },
        {
          text: "Have cloud sessions push their transcripts, encrypted, for cloud.py",
          url: "https://github.com/jsundram/ai-log/commit/6da16fcefe2a94bbc19724af10e0150909019452"
        }
      ]
    },
    {
      id: "w3",
      number: "03",
      range: "Nov 9–15",
      dates: {
        start: "2026-11-09",
        end: "2026-11-15"
      },
      status: "active",
      intensity: 4,
      title: "A new Mac, then arg-search.",
      summary: "Nov 9–12 has no commits. A new Mac Studio arrived, and those days went to setting it up and to cleaning drives and external storage; much of the Wagner on Plex needed re-encoding. Alongside it, in the Boccherini knowledge base, Gérard's catalogue became JSON, and from it came a chart of Boccherini's quintets against his quartets, one segment per work, banded by the periods of his career. On Nov 13 arg-search started its push: a main agent and three more in their own worktrees — llm for extracting reviews with a model, parse for the text parser, site for the web app — with work tracked in GitHub issues by stream, extraction paced on the Max plan's quota by a launchd queue, and a /coverage dashboard whose metrics gate every change against a baseline. Quartet Chooser added Dvořák, Schubert and Grieg quartets as extras, and a weekly search for every Spotify recording of the Boccherini quartets.",
      note: "The chart was made on Nov 10–13 and committed on Dec 1.",
      themes: [
        "music",
        "visual",
        "infra"
      ],
      projects: [
        {
          name: "Boccherini in Four & Five",
          repo: "boccherini-haydn-timeline",
          desc: "His quintets against his quartets, from Gérard's catalogue as JSON.",
          url: "https://github.com/jsundram/boccherini-haydn-timeline/blob/main/output/boccherini-quartets-quintets-arenas.pdf",
          linkText: "PDF",
          image: {
            src: "assets/projects/boccherini-quintets.jpg",
            alt: "\"Boccherini in Four & Five\": his quintets on the left and quartets on the right, one segment per work on a shared timeline from 1760 to 1805, banded Travels, Infante, Prussia and Madrid."
          }
        },
        {
          name: "arg-search",
          repo: "arg-search",
          desc: "Four agents on four worktrees; a launchd queue for extraction; /coverage and its baseline gate.",
          url: "https://github.com/jsundram/arg-search"
        },
        {
          name: "Quartet Chooser",
          repo: "quartet-chooser",
          desc: "Dvořák, Schubert and Grieg as extras; a weekly Spotify search for Boccherini.",
          url: "https://github.com/jsundram/quartet-chooser",
          image: {
            src: "assets/projects/quartet-chooser.jpg",
            alt: "Quartet Roulette's home page: a grid of illustrated composer portraits."
          }
        }
      ],
      evidence: [
        {
          text: "Boccherini in Four & Five: quintets against quartets, from Gérard",
          url: "https://github.com/jsundram/boccherini-haydn-timeline/commit/b1eabf4242eeecfe5ce6f48f5eed45e15b5210e6"
        },
        {
          text: "Document parse-fix, LLM, and site workflows; pin Python 3.13",
          url: "https://github.com/jsundram/arg-search/commit/0bf2e69372038c0343b6941af3eb87f73186a332"
        },
        {
          text: "Pace LLM extraction on Max quota via a launchd queue",
          url: "https://github.com/jsundram/arg-search/commit/70256f6353fef0e4411054ff592b6d056ed99a08"
        },
        {
          text: "Add coverage/quality metrics snapshots with baseline regression gate",
          url: "https://github.com/jsundram/arg-search/commit/290445c70e74d6b7e0134760d8114b977cc3c16d"
        },
        {
          text: "Track work in GitHub issues, labeled by stream",
          url: "https://github.com/jsundram/arg-search/commit/da44790db032bbe643ee974db25cb8824df6e9fd"
        },
        {
          text: "Find every Spotify recording of the Boccherini quartets, weekly",
          url: "https://github.com/jsundram/quartet-chooser/commit/db65d025c666c24dffe12072d3c4534717c8e595"
        }
      ]
    },
    {
      id: "w4",
      number: "04",
      range: "Nov 16–22",
      dates: {
        start: "2026-11-16",
        end: "2026-11-22"
      },
      status: "active",
      intensity: 5,
      title: "ARG joined to Discogs, Spotify and MusicBrainz.",
      summary: "arg-search's busiest week. Reviews were matched to Discogs from its releases dump by catalog number and barcode, which gives album covers; to Spotify, capped at 19,999 calls a day after its rate limit blocked the machine; and on Nov 21 to MusicBrainz's releases and works, which gives each review page the other reviews of the same work. Search by meaning arrived on Nov 19 — local embeddings behind a toggle — and with it \"Reviews like this\", critics who write about similar music, and suggested searches on the home page. The site moved to the Mac mini, behind a Cloudflare login and its own approved list. Animating Boccherini, Nov 16–18, moved much of SoulX onto MLX and custom Metal kernels. Op. 48 had a rehearsal on Nov 20; each iPad's screens are now logged so a rehearsal can be replayed, and make follow turns a take into a video of the four iPads following the music.",
      note: "Nov 18 was a trip to Dover, NH, to pick up a Boccherini book and a MacBook Pro.",
      themes: [
        "music",
        "platform"
      ],
      projects: [
        {
          name: "arg-search",
          repo: "arg-search",
          desc: "Discogs covers, Spotify links, MusicBrainz works; search by meaning; hosted on the mini behind a login.",
          url: "https://github.com/jsundram/arg-search"
        },
        {
          name: "Boccherini Op. 48",
          repo: "boccherini-opus-48",
          desc: "The Nov 20 rehearsal: every iPad's screens logged for replay, and takes cut into videos.",
          url: "https://github.com/jsundram/boccherini-opus-48",
          image: {
            src: "assets/projects/boccherini-opus-48.jpg",
            alt: "The edition's review page for Op. 48 No. 5, Larghetto: each part's manuscript above the engraving, bar line under bar line, under a map of the movement's open CHECKs."
          }
        }
      ],
      evidence: [
        {
          text: "Album covers from Discogs, looked up when a review page first opens (#82)",
          url: "https://github.com/jsundram/arg-search/commit/416f3e0bf148c148bc2cb45ede8f15c8926ed34e"
        },
        {
          text: "Play on Spotify: a release's album, looked up when its review page opens (#83)",
          url: "https://github.com/jsundram/arg-search/commit/c05572a0b6ec13dc22e5a4a270fb421b828ddb51"
        },
        {
          text: "Spotify: at most 19,999 calls in any 24 hours",
          url: "https://github.com/jsundram/arg-search/commit/9edad8c621c0d3b082f7017f790887cdbefbfafb"
        },
        {
          text: "MusicBrainz releases and Works, matched offline, loaded at ingest (#174)",
          url: "https://github.com/jsundram/arg-search/commit/0d1ba774e51a4f12c29844c889282f35f7b98ad4"
        },
        {
          text: "Review pages: Other reviews of this work, from MusicBrainz's works; About says where they come from (#174)",
          url: "https://github.com/jsundram/arg-search/commit/492417c52b391ddd743913d5b5236bbb47aad547"
        },
        {
          text: "Search by meaning on the site: a toggle, vectors built hourly and bundled (#106)",
          url: "https://github.com/jsundram/arg-search/commit/6ac066bbad8a5c67c6b703f2549ccac8bb5086a6"
        },
        {
          text: "Meaning: Reviews like this on a review page, and critics who write about similar music on /reviewers (#172)",
          url: "https://github.com/jsundram/arg-search/commit/4469c62b7d7fb844b8681ccc858018cdde8f2e59"
        },
        {
          text: "Access: the app's own approved list, deny by default; critics request, the owner approves (#168)",
          url: "https://github.com/jsundram/arg-search/commit/a916649a5fed543c1666488c32d3cc93e139c187"
        },
        {
          text: "iPad page: each iPad's screens logged beside the rehearsal's log, to replay it exactly",
          url: "https://github.com/jsundram/boccherini-opus-48/commit/373edb5c8581250902de0f70a5151c2771069044"
        },
        {
          text: "make follow: a take as a video, the four iPads following the music",
          url: "https://github.com/jsundram/boccherini-opus-48/commit/54f9410e4ce81dc30d547b8f1205cd60014482c6"
        }
      ]
    },
    {
      id: "w5",
      number: "05",
      range: "Nov 23–29",
      dates: {
        start: "2026-11-23",
        end: "2026-11-29"
      },
      status: "active",
      intensity: 3,
      title: "Op. 48 again, toward Dec 6.",
      summary: "The edition came back a week later than I meant it to, with the concert on Dec 6; Op. 48 had 100 commits, nearly all on Nov 23 and 25. The Oct 28 rehearsal's answers were harvested into No. 1. Proof, the iPad page, got covers cut from each manuscript's title page, taps confined to circles and the screen's outer edges, a Home Screen app that fills the screen, and a server on the mini reachable from anywhere through a Cloudflare tunnel. make excerpt turns a stretch of rehearsal talk into a video with subtitles of who said what. A rehearsal on Nov 25 began the runs toward the concert. arg-search's agents worked down the parser's last errors — reviews missing a reviewer, cut-off openings, gaps in the scans — and manuscript-labeler took labels for seven more paired manuscripts. Quartet Log shows a cellist's parts in cello blue.",
      note: "Nov 27–28 I was visiting my parents in Albany.",
      themes: [
        "music",
        "platform"
      ],
      projects: [
        {
          name: "Boccherini Op. 48",
          repo: "boccherini-opus-48",
          desc: "The Oct 28 rehearsal's answers harvested; make excerpt; rehearsals replayed as they ran.",
          url: "https://github.com/jsundram/boccherini-opus-48",
          image: {
            src: "assets/projects/boccherini-opus-48.jpg",
            alt: "The edition's review page for Op. 48 No. 5, Larghetto: each part's manuscript above the engraving, bar line under bar line, under a map of the movement's open CHECKs."
          }
        },
        {
          name: "Proof",
          repo: "boccherini-opus-48",
          desc: "The iPad page: title-page covers, tap targets, a Home Screen app, reachable through a tunnel.",
          url: "https://youtu.be/W2CSW_dQIY8",
          linkText: "Video",
          image: {
            src: "assets/projects/proof.jpg",
            alt: "The video's title frame: Proof, \"Don't drop a note.\", beside an iPad showing manuscript staves above their engraving, with green note markers pinned to bars."
          }
        },
        {
          name: "arg-search",
          repo: "arg-search",
          desc: "The parser's remaining errors, issue by issue (#161, #190).",
          url: "https://github.com/jsundram/arg-search"
        },
        {
          name: "Manuscript Labeler",
          repo: "manuscript-labeler",
          desc: "Labels for seven paired manuscripts and two Op. 48 sources.",
          url: "https://github.com/jsundram/manuscript-labeler",
          image: {
            src: "assets/projects/manuscript-labeler.jpg",
            alt: "Five strips of handwritten manuscript staves, each bar line found by a detector marked with its confidence."
          }
        },
        {
          name: "Quartet Log",
          repo: "quartet-log",
          desc: "A cellist's parts and composers in cello blue.",
          url: "https://github.com/jsundram/quartet-log",
          image: {
            src: "assets/projects/quartet-log.jpg",
            alt: "Quartet Log's setup screen, asking for the URL of a published Google Sheet."
          }
        }
      ],
      evidence: [
        {
          text: "Op48-1: the 2026-10-28 rehearsal's answers harvested (rechecks R901-R927), its EDITORIALs resolved, the person's CHECKs",
          url: "https://github.com/jsundram/boccherini-opus-48/commit/8776637c024ab13c9ecd0b1a3f6338a481bd1000"
        },
        {
          text: "make excerpt: a stretch of talk as a video, the four iPads with subtitles of who said what",
          url: "https://github.com/jsundram/boccherini-opus-48/commit/8944e9b1dc3fed9c36a694ad87a27dfa726b4bbf"
        },
        {
          text: "iPad build: each cover straightened to its title page's corners, named by what it holds",
          url: "https://github.com/jsundram/boccherini-opus-48/commit/242e48f1dc1704f9c65345b2fda7412c31978953"
        },
        {
          text: "iPad server: a request through the Cloudflare Tunnel answered only with Access's email",
          url: "https://github.com/jsundram/boccherini-opus-48/commit/4915dd07db14c33b02a55ca9fbe4ddc04ac64893"
        },
        {
          text: "Edge gaps in eight more scanned issues, the cut-word test tightened; gaps 2,086 -> 2,484 (#190)",
          url: "https://github.com/jsundram/arg-search/commit/d51458973258ecc4d3f4755be9eabbde67df6520"
        },
        {
          text: "Labels: seven paired manuscripts (Opp. 24, 32, 33, MS 200, KHM 621, Mus. 3403-P-513), a few pages each",
          url: "https://github.com/jsundram/manuscript-labeler/commit/063009000c7212438c4c2b101832f5d8d85154dd"
        },
        {
          text: "Color a cellist's C1/C2 squares cello blue",
          url: "https://github.com/jsundram/quartet-log/commit/f2151e060b0709eaace542f5bcc695da255a6e66"
        }
      ]
    },
    {
      id: "w6",
      number: "06",
      range: "Nov 30",
      dates: {
        start: "2026-11-30",
        end: "2026-11-30"
      },
      status: "active",
      intensity: 4,
      title: "gcal, on the last day.",
      summary: "gcal is a compact, read-only Google Calendar app: a week view split into morning, afternoon and evening, with events coloured by their Google Calendar labels. It was built and deployed on Nov 30, with a privacy policy published for Google's OAuth branding. Op. 48's replay learned to pick one rehearsal day out of a log still open.",
      note: "The rest of this week, Dec 1–6, is in December.",
      themes: [
        "platform"
      ],
      projects: [
        {
          name: "gcal",
          repo: "gcal",
          desc: "A read-only Google Calendar PWA, events coloured by label.",
          url: "https://github.com/jsundram/gcal",
          image: {
            src: "assets/projects/gcal.jpg",
            alt: "The gcal week view on its sample calendar, Nov 30 to Dec 6: each day split into morning, afternoon and evening columns, events coloured by label."
          }
        },
        {
          name: "Boccherini Op. 48",
          repo: "boccherini-opus-48",
          desc: "Replay by rehearsal day, for a log still open.",
          url: "https://github.com/jsundram/boccherini-opus-48",
          image: {
            src: "assets/projects/boccherini-opus-48.jpg",
            alt: "The edition's review page for Op. 48 No. 5, Larghetto: each part's manuscript above the engraving, bar line under bar line, under a map of the movement's open CHECKs."
          }
        }
      ],
      evidence: [
        {
          text: "Build and deploy the gcal calendar PWA",
          url: "https://github.com/jsundram/gcal/commit/9f299a52e92be1eb59775bfb6e558b0b5e0e0bbb"
        },
        {
          text: "Use Google Calendar custom event label colors",
          url: "https://github.com/jsundram/gcal/commit/234f7d6fdce2e98061fa46af4b3304417d4e532e"
        },
        {
          text: "Publish the gcal privacy policy for OAuth branding",
          url: "https://github.com/jsundram/gcal/commit/854b38346691e9782f8dc68d86184599c4cfbff7"
        },
        {
          text: "Replay by rehearsal day: a later rehearsal in a log still open (2026-11-25's runs to the concert) is replayed from its day's stretch of it, 5 am to 5 am",
          url: "https://github.com/jsundram/boccherini-opus-48/commit/37c548ba21aa508cd03c43a80a1845388a4c44ea"
        }
      ]
    }
  ],
  threads: [
    {
      title: "A review of Traditio",
      repo: "ARG Review Tools",
      status: "parked",
      note: "An ARG review of Traditio, an album on Spotify, was the plan for November. arg-search took its place. Paused until the next ARG deadline."
    },
    {
      title: "arg-search, past production-ready",
      repo: "arg-search",
      status: "active",
      note: "By its Nov 27 metrics, 29 reviews still parse broken, 66 garbled and 19 with no reviewer, out of 78,797. The agents checkpoint every night at midnight and resume when I say so.",
      url: "https://arg.haydn.institute/coverage"
    },
    {
      title: "Animating Boccherini",
      repo: "Animating Boccherini",
      status: "parked",
      note: "From an engraving of Boccherini to a talking head: colour, then speech, then animation with the open model SoulX, which I changed extensively to run faster on a Mac. 20 modelled hours. Publishing the speedups for the underlying model, and a website that answers from the Boccherini knowledge base, are both unfinished. Not on GitHub."
    },
    {
      title: "Why Claude reads these manuscripts well",
      repo: "manuscript-labeler",
      status: "parked",
      note: "Open vision models were tried as /encode's reader to see what Claude does that a smaller model doesn't, since Claude's reasoning is encrypted. None was exact, and the question is parked.",
      url: "https://github.com/jsundram/manuscript-labeler/commit/6ee2af9cb1b5966c8c640ec35fc52584fd35bd7e"
    }
  ]
};
