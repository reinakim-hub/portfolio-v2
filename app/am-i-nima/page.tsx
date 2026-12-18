import type { Metadata } from "next";
import Image from "next/image";
import CaseStudySidebar from "@/components/CaseStudySidebar";
import CaseStudyOpening from "@/components/CaseStudyOpening";
import CaseStudySection from "@/components/CaseStudySection";
import CaseStudyNextNav from "@/components/CaseStudyNextNav";
import CaseStudySummary from "@/components/CaseStudySummary";
import ImageGallery from "@/components/ImageGallery";
import PullQuote from "@/components/PullQuote";
import ProseColumn from "@/components/ProseColumn";
import SectionLabel from "@/components/SectionLabel";
import Reveal from "@/components/Reveal";
import CaseStudyLayout from "@/components/CaseStudyLayout";

export const metadata: Metadata = {
  title: "Am I Nima — Reina Kim",
};

const SECTIONS = [
  { id: "inheriting-wave-2", label: "Inheriting Wave 2's feedback form" },
  { id: "redesigning-around-the-loop", label: "Redesigning around the game's own loop" },
  { id: "measuring-progression", label: "Turning prose into measurable signal" },
  { id: "recruiting-interviews", label: "Recruiting interviews through the form" },
  { id: "synthesizing-findings", label: "Synthesizing 14 testers into findings" },
  { id: "reflection", label: "Reflection" },
];

export default function AmINima() {
  return (
    <CaseStudyLayout
      left={
        <CaseStudySidebar
          name="Am I Nima"
          role="Playtest Coordinator & UX Researcher"
          meta={[
            { label: "Studio", value: "Ho! Games" },
            { label: "Year", value: "Oct 30 - Nov 8, 2026" },
            { label: "Tools", value: "Google Forms, Sheets, Docs, Notion, Discord" },
            { label: "Scale", value: "14 Wave 3 testers · 5 follow-up interviews" },
          ]}
          sections={SECTIONS}
        />
      }
      right={
        <CaseStudySummary
          previousCaseStudy={{ label: "Nokia", href: "/nokia" }}
          nextCaseStudy={{ label: "SG Live Interpreter", href: "/sg" }}
          summary={
            <>
              As Playtest Coordinator and UX Researcher for Am I Nima, a
              narrative horror visual novel, I inherited a 139-question
              feedback form I hadn&rsquo;t written, then redesigned Wave 3 as
              two shorter surveys matched to the game&rsquo;s own replay
              loop, trading recall-heavy prose for trackable progression
              signals that fed directly into five tester interviews and a
              synthesized findings report.
            </>
          }
        />
      }
      middle={
        <>
          <CaseStudyOpening>
            <Image
              src="/images/nima-hero.webp"
              alt="Am I Nima title card: Nima sitting under a bathroom light fixture"
              width={1920}
              height={1080}
              priority
              className="pointer-events-none block h-auto w-full"
            />
          </CaseStudyOpening>

          <section id="introduction" className="scroll-mt-24">
            <Reveal className="mt-14">
              <ProseColumn>
                <p className="case-study-heading whitespace-pre-line">
                  Rebuilding a playtest survey around the questions it
                  actually needed to ask
                </p>
                <div className="copy-body mt-6 space-y-4 text-body">
                  <p>
                    Am I Nima is a narrative horror visual novel built around
                    a looping structure: players replay the same days,
                    gathering new information each time through a
                    word-combination dialogue system, and branch toward one
                    of several endings.
                  </p>
                  <p>
                    I joined partway through Ho! Games&rsquo; playtesting
                    cycle for the project as Playtest Coordinator and UX
                    Researcher. Wave 2 &mdash; a single Google Form open from
                    July 8 to October 23, 2026 &mdash; had already shipped and
                    collected 33 responses before I joined. My first task
                    wasn&rsquo;t writing a survey, it was analyzing one I
                    hadn&rsquo;t designed.
                  </p>
                  <p>
                    That analysis became the starting point for Wave 3: two
                    new forms I wrote and ran myself between October 30 and
                    November 8, 2026, plus five follow-up interviews run in
                    that same window &mdash; built to find out where testers
                    were actually getting stuck, instead of asking them to
                    narrate the entire game back to us.
                  </p>
                </div>
              </ProseColumn>
            </Reveal>
          </section>

          <div className="mt-16">
            <Reveal>
              <div>
                <CaseStudySection
                  divider
                  id="inheriting-wave-2"
                  title="Inheriting Wave 2's feedback form"
                  paragraphs={[
                    <>
                      Wave 2 was one continuous Google Form: 139 questions,
                      answered by 33 testers over the roughly three and a half
                      months it stayed open, walking every tester
                      scene-by-scene through the entire game in chronological
                      order &mdash; the bedroom exploration, the boiler test,
                      the mirror scene, the ending &mdash; asking what
                      literally happened, how they felt about Nima, the
                      Mother, and the other voice, and whether the pacing
                      dragged, for every chapter in sequence.
                    </>,
                    <>
                      Reading through it as a whole surfaced the problems a
                      single tester filling it out never would: the same
                      question (&ldquo;were there any points where you were
                      confused on what to do next?&rdquo;) appeared twice, once
                      mid-form and once near the end, and a 139-question form
                      after a multi-hour playthrough meant answers got shorter
                      and vaguer the further along a tester got &mdash; and not
                      every tester answered every question; a question late in
                      the form could end up with 28 answers instead of 33.
                    </>,
                  ]}
                />
                <ProseColumn className="copy-body mt-8 space-y-4 text-body">
                  <p>
                    I turned that read-through into an eight-slide report back
                    to Ho! Games, and being honest about what a partial,
                    mostly-qualitative response set could actually support
                    became its own design decision. Every count was labelled
                    against the number of people who&rsquo;d answered that
                    specific question, not the 33 total &mdash; 29 of 33
                    rated the opening tutorials 4 or 5 out of 5, 16 of the 28
                    who answered the discovery question found the bunker
                    trapdoor (12 missed it, five skipped the question
                    entirely), and 19 of 28, or 68%, rated their likelihood of
                    replaying for a different ending a full 5 out of 5.
                  </p>
                  <p>
                    Where the data was just a handful of free-text answers
                    describing how a tester interpreted their ending, the
                    report said so directly rather than dressing an anecdote
                    up as a trend:
                  </p>
                </ProseColumn>
                <ProseColumn className="mt-6">
                  <blockquote className="copy-body border-l-2 border-accent pl-5 text-body italic">
                    These examples summarize individual written responses.
                    They do not establish how frequently each view occurred.
                  </blockquote>
                </ProseColumn>
                <ProseColumn className="mt-8">
                  <SectionLabel>From the Wave 2 playtest report</SectionLabel>
                  <div className="mt-4">
                    <ImageGallery
                      images={[
                        {
                          src: "/images/nima-wave2-report-bunker.webp",
                          alt: "Wave 2 playtest report slide: Discovery of the bunker trapdoor, showing 16 of 28 respondents found it, 12 missed it, and a grid chart marking the 5 who left the question unanswered",
                          width: 2670,
                          height: 1478,
                          frame: true,
                        },
                        {
                          src: "/images/nima-wave2-report-establish.webp",
                          alt: "Wave 2 playtest report closing slide, What the responses establish, distinguishing measured replay intent from written ending-interpretation feedback",
                          width: 2670,
                          height: 1478,
                          frame: true,
                        },
                      ]}
                    />
                  </div>
                </ProseColumn>
                <ProseColumn className="copy-body mt-8 space-y-4 text-body">
                  <p>
                    Wave 2 answered a real question &mdash; how clearly the
                    story was landing, and how enthusiastic testers were
                    about replaying &mdash; but every one of those 33
                    submissions was a tester&rsquo;s only playthrough. It
                    couldn&rsquo;t say anything about the game&rsquo;s
                    structural core, the replay loop itself.
                  </p>
                </ProseColumn>
              </div>
            </Reveal>
          </div>

          <div className="mt-16">
            <Reveal>
              <div>
                <CaseStudySection
                  divider
                  id="redesigning-around-the-loop"
                  title="Redesigning around the game's own loop"
                  paragraphs={[
                    <>
                      Am I Nima&rsquo;s core structure is a loop: a tester
                      finishes a first playthrough with an ending, then may
                      continue into a second (or third) loop on retained
                      progress, unlocking new words and scenes along the way.
                      Wave 2&rsquo;s one-form-per-tester shape couldn&rsquo;t
                      capture that at all &mdash; it treated the game as a
                      single linear read.
                    </>,
                    <>
                      So Wave 3 split into two forms, matched to the two
                      different moments in that loop: an{" "}
                      <span className="italic">
                        &ldquo;Am I Nima Wave 3 First Playthrough&rdquo;
                      </span>{" "}
                      form, filled out right after a tester&rsquo;s first
                      ending, and an{" "}
                      <span className="italic">
                        &ldquo;Am I Nima Wave 3 Returning &amp; Repeat
                        Playthrough&rdquo;
                      </span>{" "}
                      form, filled out after a second loop or after returning
                      on a save carried over from an earlier wave.
                    </>,
                    <>
                      The First Playthrough form (38 questions) captured
                      setup and hardware once, a tester&rsquo;s stated goals
                      going in, the ending they reached plus a satisfaction
                      rating and reasoning, confusion points, one positive
                      highlight, and &mdash; the part Wave 2 had no way to
                      ask &mdash; stated motivation and goals for the next
                      loop, so I could later check what testers actually did
                      against what they&rsquo;d said they&rsquo;d try.
                    </>,
                    <>
                      Its own intro page did the routing: new testers were
                      told explicitly that if they&rsquo;d continued a save
                      from an earlier wave, they should fill out the other
                      form instead, so nobody repeated onboarding or hardware
                      questions meant for a first-time tester.
                    </>,
                  ]}
                />
                <ProseColumn className="copy-body mt-8 space-y-4 text-body">
                  <p>
                    Before writing either form, I mapped the branching itself
                    as a diagram: a new-file tester answers Survey 1 after
                    their first run, then plays a second time before Survey
                    2, while a tester continuing a save skips straight to the
                    second playthrough and Survey 2 &mdash; plus the
                    finer-grained logic underneath it (returning vs. new
                    participant, same vs. different computer, whether specs
                    had changed since the last wave), so the branching lived
                    on paper before it lived in Google Forms&rsquo; own
                    section-skip settings.
                  </p>
                </ProseColumn>
                <ProseColumn className="mt-6">
                  <ImageGallery
                    images={[
                      {
                        src: "/images/nima-survey-guide.webp",
                        alt: "Player-facing play and survey guide: start a new or saved game, complete Survey 1 after the first run, play again, then complete Survey 2",
                        width: 920,
                        height: 984,
                        frame: true,
                      },
                      {
                        src: "/images/nima-survey-diagram.webp",
                        alt: "Internal branching diagram for the two Wave 3 forms, covering new vs. returning participants, same vs. different computer, and changed specs between runs",
                        width: 1732,
                        height: 2468,
                        frame: true,
                      },
                    ]}
                  />
                </ProseColumn>
                <ProseColumn className="mt-8">
                  <SectionLabel>The two Wave 3 forms</SectionLabel>
                  <div className="mt-4">
                    <ImageGallery
                      images={[
                        {
                          src: "/images/nima-form-wave3-first.webp",
                          alt: "Am I Nima Wave 3 First Playthrough form, telling testers who continued a save from an earlier wave to fill out the Returning and Repeat form instead",
                          width: 1916,
                          height: 905,
                          frame: true,
                        },
                        {
                          src: "/images/nima-form-wave3-returning.webp",
                          alt: "Am I Nima Wave 3 Returning and Repeat Playthrough form, gated to testers who reused a save or replayed twice, with a spoiler warning before the true-ending questions begin",
                          width: 1918,
                          height: 907,
                          frame: true,
                        },
                      ]}
                    />
                  </div>
                </ProseColumn>
                <ProseColumn className="copy-body mt-8 space-y-4 text-body">
                  <p>
                    The Returning &amp; Repeat form (65 questions) was gated
                    to testers who met one of two conditions &mdash;{" "}
                    &ldquo;used a save file from a previous playtest
                    wave&rdquo; or &ldquo;played through the game at least
                    twice during this playtest&rdquo; &mdash; and its intro
                    page carried an explicit spoiler warning, since its
                    questions referenced the Abyss route and the true ending
                    directly: &ldquo;This form contains hints and spoilers
                    about the true ending. Please play as much of the game as
                    you&rsquo;d like before opening the form.&rdquo;
                  </p>
                  <p>
                    The split meant every tester only ever answered questions
                    relevant to the state they were actually in: nobody filled
                    out hardware specs twice, and nobody who hadn&rsquo;t
                    reached a second loop was asked about word retention they
                    hadn&rsquo;t experienced yet.
                  </p>
                </ProseColumn>
              </div>
            </Reveal>
          </div>

          <div className="mt-16">
            <Reveal>
              <CaseStudySection
                divider
                id="measuring-progression"
                title="Turning prose into measurable signal"
                paragraphs={[
                  <>
                    Wave 2 asked testers to narrate their own progress:
                    whether they found the bunker, unlocked the locker, or
                    got into the lab were all free-text questions, which
                    meant every milestone had to be hand-read out of 33
                    paragraph answers before anyone could say how many
                    testers had actually reached it.
                  </>,
                  <>
                    The Returning &amp; Repeat form rebuilt the game&rsquo;s
                    major checkpoints as a sequence of direct yes/no and
                    multi-select questions instead: did you unlock the
                    locker in the bedroom, did you find the hole in the
                    bathroom at night, did you exit the storage room to
                    explore the basement, did you find the hidden bunker
                    door, did you unlock the number-locked door beneath it,
                    did you get into the Abyss route, did you get into the
                    true-ending route, and which hidden memories or endings
                    did you see.
                  </>,
                  <>
                    Open-ended questions stayed where a number alone
                    couldn&rsquo;t explain the &ldquo;why&rdquo; &mdash;
                    confusion, pacing, satisfaction reasoning &mdash; but
                    everything that could be reduced to a flag became one.
                    That&rsquo;s what let the resulting dataset get counted
                    instead of just read, which is the difference between
                    telling the dev team &ldquo;some testers struggled with
                    the lab&rdquo; and telling them{" "}
                      13 of 14 testers never got into the lab without an
                      outside hint.
                  </>,
                ]}
              />
            </Reveal>
          </div>

          <div className="mt-16">
            <Reveal>
              <CaseStudySection
                divider
                id="recruiting-interviews"
                title="Recruiting interviews through the form"
                paragraphs={[
                  "At the end of the Returning & Repeat Playthrough form, I added an opt-in interview section: a yes/no on willingness, a multi-select of available dates, and a free-text field for each date's convenient time window.",
                  <>
                    Running this as the very last step of the survey &mdash;
                    after a tester had already walked back through their full
                    playthrough and reasoning &mdash; meant interview
                    candidates were self-selected from people who&rsquo;d
                    already shown they had opinions worth going deeper on,
                    and scheduling could happen without a separate outreach
                    round.
                  </>,
                  <>
                    Both forms launched October 30, 2026, and the survey
                    window closed November 8, 2026; the five interviews ran
                    inside that same window, each one following up on the
                    specific confusion points that tester&rsquo;s own form
                    answers had already flagged &mdash; the lab puzzle, the
                    bunker code, how words carried over between loops &mdash;
                    rather than a generic script.
                  </>,
                ]}
              />
            </Reveal>
          </div>

          <div className="mt-16">
            <Reveal>
              <CaseStudySection
                divider
                id="synthesizing-findings"
                title="Synthesizing 14 testers into findings"
                paragraphs={[
                  "After the window closed, I compiled every tester's Wave 3 responses — First Playthrough and, where applicable, Returning & Repeat — plus the five interview notes into a single findings document, organized the same way the surveys were: overall, then Run 1, Run 2, and Run 3, each split into positive and negative patterns with a named tester quoted under each one.",
                  <>
                    The headline numbers came straight out of the structured
                    questions: 14 testers total across Wave 3 (12 in Run 1, 8
                    in Run 2, 1 in Run 3); 4 of 14 reached the True Ending,
                    all through the Abyss route; every tester who finished a
                    second run (8 of 8) rated the game 8/10 or higher; and 10
                    of 12 rated their intent to replay 7/10 or higher after
                    Run 1.
                  </>,
                ]}
              />
              <ProseColumn className="mt-8">
                <PullQuote>
                  13 of 14 testers never found their way into the lab
                  without an outside hint.
                </PullQuote>
              </ProseColumn>
              <ProseColumn className="copy-body mt-8 space-y-4 text-body">
                <p>
                  That lab finding, and others like it, came directly out of
                  the checkbox questions rather than a reading of the prose:
                  7 of 14 testers reported freezes or long loads; 7 of 14
                  said part of the story felt unresolved after the ending
                  they saw; 4 of 14 found the word list tedious to search
                  once it grew past roughly 200 entries; and 4 of 14 found
                  the skip-dialogue control confusing.
                </p>
                <p>
                  The same structure surfaced what was working, just as
                  clearly: 12 of 14 testers named the mystery and the
                  story&rsquo;s pacing as what hooked them, 7 of 14 called
                  out the art and presentation specifically, and 6 of 14
                  praised the word-combination system itself as
                  &ldquo;show, don&rsquo;t tell&rdquo; storytelling.
                </p>
                <p>
                  This became the reference document the team used to decide
                  what to prioritize before the next wave: a hint path into
                  the lab and bunker that doesn&rsquo;t depend on pinging
                  Discord, a way to parse the word list once it passes a
                  hundred-plus entries, and a clearer answer to the
                  questions testers kept raising about the Dad reveal and
                  the bunker, before the next round of testers hit the same
                  wall.
                </p>
              </ProseColumn>
            </Reveal>
          </div>

          <div className="mt-16">
            <Reveal>
              <CaseStudySection
                divider
                id="reflection"
                title="Reflection"
                paragraphs={[
                  "Joining a playtest mid-cycle meant my first job wasn't writing a form, it was reading someone else's — learning what 139 questions and 33 transcripts could and couldn't tell a dev team before deciding what Wave 3 actually needed to ask.",
                  "The real lesson was that a feedback form's job isn't to document everything a tester experienced, it's to produce data a team can act on — which sometimes means asking fewer questions, not more, and turning as many of the rest as possible into something you can count.",
                ]}
              />
            </Reveal>
          </div>

          <Reveal>
            <CaseStudyNextNav
              previous={{ label: "Nokia", href: "/nokia" }}
              next={{ label: "SG Live Interpreter", href: "/sg" }}
            />
          </Reveal>
        </>
      }
    />
  );
}
