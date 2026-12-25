import { Checklist, GuideSection, Template, Callout, GuideCTA } from "./GuideKit";

const hooks: { name: string; template: string; example: string }[] = [
  {
    name: "The mistake callout",
    template: "Stop [common thing people do]. Do this instead.",
    example: "Stop posting product photos on a white background. Do this instead.",
  },
  {
    name: "The contrarian",
    template: "[Popular belief] is wrong. Here's why.",
    example: "Free shipping isn't why people buy from you. Here's what is.",
  },
  {
    name: "The number list",
    template: "[Number] [things] every [audience] should [do / know].",
    example: "3 Reels every candle brand should post this month.",
  },
  {
    name: "The question",
    template: "Why do [audience] keep [frustrating result]?",
    example: "Why do people like your posts but never buy?",
  },
  {
    name: "The result first",
    template: "This [simple change] [result we got]. Here's how.",
    example: "This one change to our menu photos got people asking to order. Here's what we did.",
  },
  {
    name: "The story opener",
    template: "We almost [bad outcome]. Then [turning point].",
    example: "We almost threw out 200 mugs. Then a customer sent us this.",
  },
  {
    name: "The POV",
    template: "POV: you're [audience] and [relatable moment].",
    example: "POV: you run a small bakery and someone asks for 'just one quick custom order'.",
  },
  {
    name: "The how-to",
    template: "How to [result] in [short time] without [pain].",
    example: "How to film a product Reel in 10 minutes without a camera crew.",
  },
  {
    name: "The before / after",
    template: "Same [product / space], two very different [results]. Watch.",
    example: "Same coffee, two very different photos. Watch what changes.",
  },
  {
    name: "The secret",
    template: "Nobody tells [audience] this about [topic].",
    example: "Nobody tells new store owners this about their first ad.",
  },
];

/* Lead magnet for the keyword REELS. */
function ReelsKit() {
  return (
    <>
      <GuideSection title="How a Reel earns the watch">
        <p>
          A Reel has to win three times: in the <strong>first second</strong> (stop the scroll), in
          the <strong>middle</strong> (keep them watching), and at the <strong>end</strong> (make
          them act). Most small-brand Reels lose in the first second because they open with a
          logo, a greeting or a slow pan.
        </p>
        <Callout>
          The rule: say the most interesting thing first. Put it on screen as text too, because
          many people watch with the sound off.
        </Callout>
      </GuideSection>

      <GuideSection number="1" title="10 hook templates">
        <p>
          Fill in the brackets with your product, customer or topic. Say the hook out loud and put
          the short version on screen in big text.
        </p>
        <div className="grid gap-4">
          {hooks.map((hook, i) => (
            <Template
              key={hook.name}
              label={`${i + 1}. ${hook.name}`}
              text={`${hook.template}\n\nExample: ${hook.example}`}
            />
          ))}
        </div>
      </GuideSection>

      <GuideSection number="2" title="The 30-second script">
        <p>
          Use the same structure every time. It keeps Reels short and stops you rambling.
        </p>
        <Template
          label="Script template"
          text={`HOOK (0-3s): [one of the 10 hooks above]
ON SCREEN: [the hook in 6 words or fewer]

CONTEXT (3-6s): [one line: why this matters to them]

VALUE (6-24s):
  Point 1: [quick tip, step or reveal]
  Point 2: [quick tip, step or reveal]
  Point 3: [quick tip, step or reveal]

PAYOFF (24-27s): [the result, or the "so what"]

CTA (27-30s): Comment [KEYWORD] and I'll send you [free thing].`}
        />
        <p>
          A clear call to action at the end works better than "follow for more". Ask for{" "}
          <strong>one</strong> thing: a comment, a save or a visit.
        </p>
      </GuideSection>

      <GuideSection number="3" title="The shot list for product brands">
        <p>
          Film these once and you'll have enough clips for weeks of Reels. A phone is enough.
        </p>
        <Template
          label="12 shots to film"
          text={`[ ] 1. Hands picking up or using the product (close up)
[ ] 2. Texture shot: pour, crumble, fold, stretch, sparkle
[ ] 3. The product in its real setting (kitchen, desk, shelf, bag)
[ ] 4. Before / after of the problem it solves
[ ] 5. Packing an order, start to finish
[ ] 6. Unboxing from the customer's point of view
[ ] 7. Making it: the process, sped up
[ ] 8. You talking to camera, one tip, 10 seconds
[ ] 9. Three ways to use it
[ ] 10. Behind the counter / in the studio
[ ] 11. A happy customer moment (always ask permission)
[ ] 12. A clean end shot for your call to action`}
        />
      </GuideSection>

      <GuideSection number="4" title="Filming checklist">
        <Checklist
          items={[
            <><strong>Vertical (9:16)</strong>, phone held steady or on a stand.</>,
            <><strong>Face a window</strong> for soft natural light. Avoid filming with the window behind you.</>,
            <><strong>Tap to lock focus and exposure</strong> so the picture doesn't flicker.</>,
            <><strong>Wipe your lens.</strong> It sounds silly. It makes a big difference.</>,
            <><strong>Record a few extra seconds</strong> before and after each shot, so you have room to cut.</>,
            <><strong>Keep text and faces away from the very bottom and right edge.</strong> That's where Instagram puts the caption and buttons.</>,
            <><strong>Clear sound:</strong> film close to the speaker, away from fans and traffic.</>,
          ]}
        />
      </GuideSection>

      <GuideSection number="5" title="Editing and posting checklist">
        <Checklist
          items={[
            <><strong>Cut the first second</strong> if nothing happens in it.</>,
            <><strong>Change something on screen every few seconds:</strong> a new shot, a zoom, a new line of text.</>,
            <><strong>Add captions</strong> for every spoken word.</>,
            <><strong>Pick a cover</strong> with big readable text, so your grid looks good too.</>,
            <><strong>First line of the caption</strong> repeats or extends the hook. Put the keyword CTA in the caption as well.</>,
            <><strong>3 to 5 relevant hashtags</strong> beat 30 random ones.</>,
            <><strong>Reply to comments</strong> in the first hour or two. Conversation helps the Reel travel.</>,
          ]}
        />
      </GuideSection>

      <GuideSection number="6" title="A simple 4-week plan">
        <p>Three Reels a week, rotating three types so your feed never feels samey:</p>
        <Template
          label="Weekly rhythm"
          text={`Monday: TEACH. A tip, a how-to, or a mistake to avoid (hooks 1, 2, 8, 10)
Wednesday: SHOW. Process, behind the scenes, before / after (hooks 5, 6, 9)
Friday: SELL. Product in use, customer moment, offer (hooks 3, 4, 7)

Each week, look at which Reel got the most views and saves.
Next week, make one more like it with a new hook.`}
        />
      </GuideSection>

      <GuideCTA
        title="Want Reels made for you?"
        text="We script, film-direct, edit and post Reels for brands in our bold comic style. Book a free 30-minute call and we'll show you what we'd make first."
        button="Book a Free Reels Call"
      />
    </>
  );
}

export default ReelsKit;
