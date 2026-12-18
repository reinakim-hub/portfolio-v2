import type { Metadata } from "next";
import Image from "next/image";
import CaseStudySidebar from "@/components/CaseStudySidebar";
import CaseStudyOpening from "@/components/CaseStudyOpening";
import CaseStudySection from "@/components/CaseStudySection";
import CaseStudyNextNav from "@/components/CaseStudyNextNav";
import CaseStudySummary from "@/components/CaseStudySummary";
import CaseStudyFigure from "@/components/CaseStudyFigure";
import BeforeAfter, { type Mapping } from "@/components/BeforeAfter";
import ImageGallery from "@/components/ImageGallery";
import PullQuote from "@/components/PullQuote";
import ProseColumn from "@/components/ProseColumn";
import SectionLabel from "@/components/SectionLabel";
import Reveal from "@/components/Reveal";
import CaseStudyLayout from "@/components/CaseStudyLayout";

export const metadata: Metadata = {
  title: "SG Live Interpreter — Reina Kim",
};

const SECTIONS = [
  { id: "starting-point", label: "Where I started" },
  { id: "home", label: "Home" },
  { id: "live-screen", label: "Live interpreting" },
  { id: "latency", label: "Latency" },
  { id: "reference-material", label: "Lecture slides" },
  { id: "failure-states", label: "Errors" },
  { id: "history", label: "History" },
  { id: "note-detail", label: "Saved conversations" },
  { id: "mobile-and-handoff", label: "Mobile and handoff" },
  { id: "reflection", label: "Reflection" },
];

const W = 1440;
const H = 900;
const shot = (name: string, alt: string, height = H) => ({
  src: `/images/sg-ba-${name}.webp`,
  alt,
  width: W,
  height,
});

const HOME: Mapping[] = [
  {
    problem: "Two controls to start",
    detail: "“Start interpreting” and the language chip were separate buttons, so choosing languages and starting felt like two different steps.",
    fix: "One bar: language, swap, language, Start",
    why: "I put everything in reading order in one control, so picking the languages and starting become a single action.",
  },
  {
    problem: "Red everywhere",
    detail: "The header, a decorative crest card filling half the screen, and the button were all the same crimson, so nothing stood out.",
    fix: "Brand in a small mark, crimson only on Start",
    why: "Now colour means “press here.” The crest card gave that space nothing to do, so I gave it back to the headline.",
  },
  {
    problem: "Past conversations hidden",
    detail: "A small “Past conversations” hint at the bottom was the only way back to an earlier recording.",
    fix: "Recent conversations on the home screen",
    why: "Going back to last week’s lecture is a common task. It shouldn’t depend on spotting a scroll hint.",
  },
  {
    problem: "No navigation",
    detail: "There was only a settings gear, and History had no clear place in the app.",
    fix: "Top nav: Interpret, History, Settings",
    why: "Three destinations, always visible, so people always know where they are and how to get back.",
  },
];

const LIVE: Mapping[] = [
  {
    problem: "System panels before the conversation",
    detail: "A voice-output card, a four-box latency dashboard, and an auto-translate bar were stacked above the transcript, so the conversation started halfway down the screen.",
    fix: "Collapsed into the top bar",
    why: "Latency became one chip and voice output a switch. The conversation now starts at the top of the screen.",
  },
  {
    problem: "Every turn split into two boxes",
    detail: "The original and the translation were separate cards with equal weight, so you had to scan between boxes to find your own language.",
    fix: "One row per turn, with the current line emphasised",
    why: "The original is small and grey, with the translation in full contrast beneath it. The newest line gets its own larger card, so your eye always lands on “now.”",
  },
  {
    problem: "Thinking in translation direction",
    detail: "“EN → KR / Swap” makes people think about which way the translation runs, in the middle of a conversation.",
    fix: "Speak English / Speak Korean",
    why: "In a real conversation, people think about whose turn it is. Tapping the other side hands over the turn, and a waveform shows who is being heard.",
  },
  {
    problem: "Two modes for one activity",
    detail: "General and Lecture slides tabs split interpreting into two modes, each with its own record button.",
    fix: "Add reference, at any time",
    why: "Slides became something you add to a conversation, not a different mode you have to switch into.",
  },
];

const LATENCY: Mapping[] = [
  {
    problem: "An always-on dashboard",
    detail: "Four latency boxes, mostly showing “- -”, stayed on screen permanently, labelled with acronyms like STT and TTS.",
    fix: "One chip, “Latency 1.73s,” with the breakdown on click",
    why: "One number answers what most people want to know: is it slow right now? The developers still get every stage, now with plain labels and a line explaining what is being measured.",
  },
  {
    problem: "A whole card for one toggle",
    detail: "Voice output took a full-width card with its own description.",
    fix: "A switch in the top bar",
    why: "It’s a setting you set once, so it sits next to End instead of in the reading area.",
  },
];

const SLIDES: Mapping[] = [
  {
    problem: "A separate tab",
    detail: "Using slides meant switching to another tab, away from the normal interpreting view.",
    fix: "Slides docked beside the transcript",
    why: "Students look back and forth between slides and translation constantly, so the two share the screen in a resizable panel.",
  },
  {
    problem: "A second record button",
    detail: "The lecture tab had its own “Record lecture” button, different from the general one.",
    fix: "The same turn controls",
    why: "There is one way to interpret, whether or not slides are open.",
  },
  {
    problem: "An empty panel",
    detail: "Before a PDF was added, half the screen was an empty box with instructions.",
    fix: "Page controls, expand, and close",
    why: "The panel only appears once there’s something in it, with just what you need to follow along.",
  },
  {
    problem: "System messages in the reading area",
    detail: "A long “preparing the speaker’s voice…” message sat where the conversation should be.",
    fix: "The transcript starts immediately",
    why: "Voice preparation happens in the background. The reading area is only for what people said.",
  },
];

const ERRORS: Mapping[] = [
  {
    problem: "Three toasts for one failure",
    detail: "A single server failure stacked two error toasts that repeated each other, plus an unrelated keyboard-shortcut tip.",
    fix: "One banner under the top bar",
    why: "One problem gets one message, always in the same place.",
  },
  {
    problem: "Developer language, no next step",
    detail: "“Kiosk ASR server connection failed” names an internal service, and “check Settings” doesn’t tell anyone what to actually do.",
    fix: "Plain language and one recovery action",
    why: "The banner says what happened and how to fix it (“Allow it from the lock icon in the address bar”), with a single “Try again.”",
  },
  {
    problem: "A misleading empty state",
    detail: "The page still said “Text appears here once recording starts,” as if nothing had gone wrong.",
    fix: "The page says it couldn’t start",
    why: "The main area agrees with the banner, so nobody waits for text that will never arrive.",
  },
];

const HISTORY: Mapping[] = [
  {
    problem: "No search",
    detail: "There was only a language toggle, so finding a lecture meant scanning the whole grid.",
    fix: "Search titles and transcripts, plus a language filter",
    why: "People remember what was said, not exactly when.",
  },
  {
    problem: "Timestamps instead of context",
    detail: "Every card showed “Dec 1, 2026, 5:01 PM,” with the length tucked away at the bottom.",
    fix: "“Today · 48 min”",
    why: "Relative dates and length sit together, because length is how you tell a lecture from a quick question.",
  },
  {
    problem: "Selection always on",
    detail: "A checkbox on every card plus “Select all” made the rare task (bulk delete) compete with the common one (opening a conversation).",
    fix: "An Edit button",
    why: "Selection only appears when you ask for it.",
  },
  {
    problem: "One language only",
    detail: "Previews showed just one side of the conversation.",
    fix: "Both languages in every preview",
    why: "You can recognise a conversation whichever side of it you were on.",
  },
];

const NOTE: Mapping[] = [
  {
    problem: "Live controls on a finished recording",
    detail: "A voice-output toggle, an empty latency dashboard, and “preparing the speaker’s voice” all appeared, even though none of them mean anything once the conversation is over.",
    fix: "A document header: title, languages, date, length",
    why: "A saved conversation is a record, so it should open like one.",
  },
  {
    problem: "Retranslate as the only check",
    detail: "When a translation looked wrong, the only option was to retranslate everything.",
    fix: "Audio playback",
    why: "The first thing you want is to hear what was actually said.",
  },
  {
    problem: "Delete as the loudest action",
    detail: "Lecture, Download, and a red Delete sat side by side, so the destructive action looked like the most important one.",
    fix: "One overflow menu",
    why: "Rename, download, and delete live together, and delete asks for confirmation first.",
  },
  {
    problem: "A boxed transcript",
    detail: "Every line sat in its own tinted box, exactly like the live screen.",
    fix: "A readable transcript",
    why: "Plain lines at a comfortable width, original in grey and translation in bold, made for reading at length.",
  },
];

function Comparison({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-16">
      <Reveal>
        <div>
          <CaseStudySection divider id={id} title={title} paragraphs={[intro]} />
          <div className="mt-8">{children}</div>
        </div>
      </Reveal>
    </div>
  );
}

export default function SG() {
  return (
    <CaseStudyLayout
      left={
        <CaseStudySidebar
          name="SG Live Interpreter"
          role="UX Designer (Freelance)"
          meta={[
            { label: "Team", value: "Me + 2 developers" },
            { label: "Year", value: "Dec 1 - 2, 2026" },
            { label: "Tools", value: "Figma" },
            { label: "Scale", value: "14 screens → 47 desktop + 19 mobile" },
          ]}
          sections={SECTIONS}
        />
      }
      right={
        <CaseStudySummary
          previousCaseStudy={{ label: "Am I Nima", href: "/am-i-nima" }}
          nextCaseStudy={{ label: "Simplii Financial", href: "/simpliifinancial" }}
          summary={
            <>
              Two developers had used AI to build a working real-time
              English&ndash;Korean interpreter for SG University lectures
              and conversations. In two days, I redesigned it from 14
              generated screens into a 47-screen desktop flow and a
              19-screen mobile version: a quieter live screen, slides
              docked beside the transcript, and a designed state for
              every way the pipeline can fail. It&rsquo;s now being
              implemented.
            </>
          }
        />
      }
      middle={
        <>
          <CaseStudyOpening>
            <Image
              src="/images/sg-home-en.webp"
              alt="Redesigned SG Live Interpreter home: a dotted sphere, the headline 'Different languages, natural conversation.', a single language-and-start control, and recent conversations"
              width={1440}
              height={1136}
              priority
              className="pointer-events-none block h-auto w-full"
            />
          </CaseStudyOpening>

          <section id="introduction" className="scroll-mt-24">
            <Reveal className="mt-14">
              <ProseColumn>
                <p className="case-study-heading whitespace-pre-line">
                  Redesigning an AI-generated interpreter around the
                  people actually talking
                </p>
                <div className="copy-body mt-6 space-y-4 text-body">
                  <p>
                    SG Live Interpreter listens to two people speaking
                    different languages, transcribes each turn, translates
                    it, and reads the translation aloud &mdash; a speech
                    recognition, translation, and text-to-speech pipeline
                    built for lectures, office hours, and everyday campus
                    conversations.
                  </p>
                  <p>
                    Two developers had already built a working version with
                    AI tools. The pipeline worked; the interface was
                    whatever the AI had generated around it. They asked me
                    to redesign the product end to end, fast enough that
                    they could keep building without waiting on me.
                  </p>
                </div>
              </ProseColumn>
            </Reveal>
          </section>

          <div className="mt-16">
            <Reveal>
              <CaseStudySection
                divider
                id="starting-point"
                title="Where I started"
                paragraphs={[
                  <>
                    I started by using the existing build the way a student
                    would: open it before class, start interpreting, glance
                    at the slides, look back at the conversation afterwards.
                    Every feature the pipeline supported was on screen, and
                    all of it had the same visual weight. The generated UI
                    was organised around how the system works &mdash; STT,
                    translation, TTS, latency &mdash; not around what a
                    person is trying to do at each moment.
                  </>,
                  <>
                    So for every screen I asked one question: what is this
                    moment actually for? Below, each screen starts with the
                    original and its numbered problems, followed by my
                    redesign with the same numbers showing where each
                    problem went.
                  </>,
                ]}
              />
            </Reveal>
          </div>

          <Comparison
            id="home"
            title="Home: one decision, one control"
            intro="The only decision on the home screen is “which two languages, and go.” The original spread that decision across the screen and gave most of the space to decoration."
          >
            <BeforeAfter
              before={shot("home-before", "Original home screen with numbered problems: 1 separate start button and language chip, 2 large decorative crest card, 3 hidden past-conversations hint, 4 settings gear as the only navigation")}
              after={shot("home-after", "Redesigned home screen with matching numbers: 1 single language-and-start bar, 2 small brand mark, 3 recent conversations, 4 top navigation", 1136)}
              items={HOME}
            />
          </Comparison>

          <Comparison
            id="live-screen"
            title="Live: the transcript is the product"
            intro="During a conversation, people glance at the screen between sentences. They need to find “what was just said” instantly, and the original made them read past the system first."
          >
            <BeforeAfter
              before={shot("live-before", "Original live screen with numbered problems: 1 stacked system panels, 2 boxed transcript pairs, 3 translation-direction chip, 4 mode tabs")}
              after={shot("live-after", "Redesigned live screen with matching numbers: 1 latency chip and voice switch in the top bar, 2 transcript feed with the current line emphasised, 3 Speak English / Speak Korean controls, 4 Add reference button")}
              items={LIVE}
            />
            <ProseColumn className="mt-10">
              <PullQuote>
                People shouldn&rsquo;t have to read past the
                system&rsquo;s diagnostics to find what was just said.
              </PullQuote>
            </ProseColumn>
          </Comparison>

          <Comparison
            id="latency"
            title="Latency: keep it, but quietly"
            intro="The developers were still tuning the pipeline, so deleting the latency dashboard wasn’t an option. Keeping it on screen for everyone wasn’t either."
          >
            <BeforeAfter
              before={shot("latency-before", "Original live screen with numbered problems: 1 permanent latency dashboard, 2 full-width voice-output card")}
              after={shot("latency-after", "Redesigned live screen with matching numbers: 1 latency chip opened into a breakdown popover, 2 voice-output switch in the top bar")}
              items={LATENCY}
            />
          </Comparison>

          <Comparison
            id="reference-material"
            title="Slides: one mode, not two"
            intro="Following slides and reading the translation are things a student does at the same time, but the original treated them as separate modes."
          >
            <BeforeAfter
              before={shot("slides-before", "Original lecture-slides tab with numbered problems: 1 separate tab, 2 its own record button, 3 empty slide panel, 4 long system message")}
              after={shot("slides-after", "Redesigned live screen with slides docked, with matching numbers: 1 slide panel, 2 the same turn controls, 3 page controls, 4 transcript")}
              items={SLIDES}
            />
          </Comparison>

          <Comparison
            id="failure-states"
            title="Errors: one message, one fix"
            intro="A live pipeline on a remote server can fail in many ways, and this is where the generated UI hurt most. Here is the same failure, starting a conversation, before and after."
          >
            <BeforeAfter
              before={shot("errors-before", "Original start failure with numbered problems: 1 three stacked toasts, 2 technical banner, 3 empty state that still says text will appear")}
              after={shot("errors-after", "Redesigned start failure with matching numbers: 1 one banner, 2 Try again action, 3 'Couldn't start interpreting' message")}
              items={ERRORS}
            />
            <ProseColumn className="mt-10">
              <p className="copy-body text-body">
                I gave every failure its own state in the same pattern:
                server off, microphone blocked, no sound, voice output not
                supported for a language, and the connection dropping
                mid-conversation. When the connection drops mid-lecture,
                the banner first confirms the conversation so far has been
                saved, because that&rsquo;s the first worry. With the
                server off, Start is disabled instead of inviting a click
                that will fail.
              </p>
            </ProseColumn>
            <div className="mt-8">
              <ImageGallery
                images={[
                  {
                    src: "/images/sg-error-disconnected-en.webp",
                    alt: "Connection lost mid-conversation: a banner confirms the conversation so far was saved, with a Reconnect action, and the turn controls dim",
                    width: W,
                    height: H,
                    frame: true,
                  },
                  {
                    src: "/images/sg-error-server-en.webp",
                    alt: "Server off on the home screen: a banner says the server is off and to contact the administrator, and Start is disabled",
                    width: W,
                    height: 1182,
                    frame: true,
                  },
                ]}
              />
            </div>
          </Comparison>

          <Comparison
            id="history"
            title="History: findable, not just stored"
            intro="The original archive stored everything, but the only way to find last Tuesday’s lecture was to scan the whole grid."
          >
            <BeforeAfter
              before={shot("history-before", "Original history with numbered problems: 1 language toggle only, 2 full timestamps, 3 Select all and checkboxes, 4 one-language preview")}
              after={shot("history-after", "Redesigned history with matching numbers: 1 search and language filter, 2 relative date and length, 3 Edit button, 4 bilingual preview")}
              items={HISTORY}
            />
          </Comparison>

          <Comparison
            id="note-detail"
            title="Saved conversations: a record, not a session"
            intro="Opening a saved lecture showed the same controls as a live session, even though the conversation was over."
          >
            <BeforeAfter
              before={shot("note-before", "Original saved conversation with numbered problems: 1 live controls, 2 retranslate button, 3 header actions with red Delete, 4 boxed transcript")}
              after={shot("note-after", "Redesigned saved conversation with matching numbers: 1 document header, 2 audio player, 3 overflow menu, 4 readable transcript", 846)}
              items={NOTE}
            />
          </Comparison>

          <div className="mt-16">
            <Reveal>
              <div>
                <CaseStudySection
                  divider
                  id="mobile-and-handoff"
                  title="Mobile and handoff"
                  paragraphs={[
                    <>
                      Interpreting happens in hallways and offices as much
                      as at a desk, and the original had no mobile layout at
                      all. I adapted the flow to 19 mobile screens: the turn
                      buttons became a segmented &ldquo;Speak English / Speak
                      Korean&rdquo; switch within thumb reach, the top bar
                      collapsed to timer, menu, and End, and the home screen
                      stacked into one start column with tab navigation.
                    </>,
                    <>
                      With two developers building in parallel, a pile of
                      screens wasn&rsquo;t enough. I wired the prototype and
                      made a flow map that groups all 47 desktop screens by
                      area and labels every click and automatic transition,
                      so each state has an obvious way in and out.
                    </>,
                  ]}
                />
                <div className="mt-8">
                  <SectionLabel>Mobile</SectionLabel>
                  <div className="mt-4 grid grid-cols-3 gap-4">
                    {[
                      {
                        src: "/images/sg-mobile-home-en.webp",
                        alt: "Mobile home: headline, language picker, full-width Start button, and recent conversations above a tab bar",
                      },
                      {
                        src: "/images/sg-mobile-live-en.webp",
                        alt: "Mobile live interpreting with the current line emphasised and Speak English selected",
                      },
                      {
                        src: "/images/sg-mobile-turn-en.webp",
                        alt: "Mobile live interpreting on the other speaker's turn, with Speak Korean selected",
                      },
                    ].map((image) => (
                      <CaseStudyFigure
                        key={image.src}
                        src={image.src}
                        alt={image.alt}
                        width={390}
                        height={844}
                        frame
                      />
                    ))}
                  </div>
                </div>
                <div className="mt-8">
                  <SectionLabel>Flow map handed to the developers</SectionLabel>
                  <div className="mt-4">
                    <CaseStudyFigure
                      src="/images/sg-flow-map-en.webp"
                      alt="PC screen flow map: the main path from first run to a saved conversation, then all 47 screens grouped into first run, home and archive, live interpretation, conversation detail, and settings, each annotated with its transitions"
                      width={1736}
                      height={2600}
                      frame
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="mt-16">
            <Reveal>
              <CaseStudySection
                divider
                id="reflection"
                title="Reflection"
                paragraphs={[
                  "AI got the developers to a working product quickly, but it built the interface the way the system is structured: every capability on screen, with equal weight. My job was deciding what each moment is actually for, and giving everything else a quieter place to live.",
                  "Working in two days alongside an existing build also changed what a useful deliverable looked like. The flow map and the failure states did as much for the developers as the polished screens did, because they answered the questions an AI-generated first version never asks.",
                ]}
              />
            </Reveal>
          </div>

          <Reveal>
            <CaseStudyNextNav
              previous={{ label: "Am I Nima", href: "/am-i-nima" }}
              next={{ label: "Simplii Financial", href: "/simpliifinancial" }}
            />
          </Reveal>
        </>
      }
    />
  );
}
