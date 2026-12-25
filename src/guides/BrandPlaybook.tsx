import { Checklist, DoDont, GuideSection, Template, Callout, GuideCTA } from "./GuideKit";

/* Lead magnet for the keyword PLAYBOOK. */
function BrandPlaybook() {
  return (
    <>
      <GuideSection title="Before you start: your logo isn't your brand">
        <p>
          Your logo is one stamp. Your brand is <strong>every moment someone meets you</strong>:
          the first Reel they scroll past, your packaging, how your website reads, how fast you
          answer a DM, even the tone of your invoice.
        </p>
        <p>
          People don't remember brands because of a logo. They remember brands that feel the same
          everywhere. This playbook gets you there in 7 steps you can do yourself, in about a
          month, without a big budget.
        </p>
        <Callout>
          Grab a notebook or a blank doc. Every step ends with something you write down. By the end
          you'll have a one-page brand sheet your whole team (or your designer) can follow.
        </Callout>
      </GuideSection>

      <GuideSection number="1" title="Write your one-sentence position">
        <p>
          Before colours or fonts, decide what you stand for. If you can't say it in one sentence,
          your customers can't either.
        </p>
        <Template
          label="Position template"
          text={`For [who you serve] who [the problem or desire they have],
[your brand] is the [what you are]
that [what makes you different],
because [your proof: a reason to believe].`}
        />
        <Template
          label="Example: a small coffee roaster"
          text={`For busy home-office workers who want café coffee without the café trip,
Ridgeline Roasters is the coffee subscription
that roasts to order and ships within days of roasting,
because we roast in small batches and never hold stock.`}
        />
        <p>
          Test it: read it to someone who doesn't know your business. If they can repeat back who
          it's for and why you're different, it works.
        </p>
      </GuideSection>

      <GuideSection number="2" title="Pick 3 personality words">
        <p>
          Imagine your brand walked into a room. How would people describe it? Pick three words,
          then add what each word is <strong>not</strong>. The "not" stops the word from drifting.
        </p>
        <Template
          label="This, not that"
          text={`1. [Word], not [the bad version of it]
2. [Word], not [the bad version of it]
3. [Word], not [the bad version of it]

Example:
1. Bold, not loud
2. Playful, not silly
3. Expert, not stiff`}
        />
        <p>
          Use these three words to judge every design, caption and photo from now on: "Does this
          feel bold, playful and expert?" If not, it doesn't go out.
        </p>
      </GuideSection>

      <GuideSection number="3" title="Set your voice rules">
        <p>
          Your voice is how your brand sounds in writing. Five simple rules are enough. Here are
          common fixes we make for small brands:
        </p>
        <DoDont
          rows={[
            {
              dont: "We are pleased to offer premium quality solutions for your needs.",
              doThis: "Good coffee. At your door. Roasted this week.",
            },
            {
              dont: "Our products are perfect for everyone!",
              doThis: "Made for people who drink two cups before 9am.",
            },
            {
              dont: "Click here to learn more about our offerings.",
              doThis: "See what's roasting this week →",
            },
            {
              dont: "Dear valued customer, we apologise for any inconvenience.",
              doThis: "Our bad. Your order's late, and here's what we're doing about it.",
            },
          ]}
        />
        <Template
          label="Your 5 voice rules"
          text={`1. We sound like: [e.g. a friend who knows their stuff]
2. We always: [e.g. use short sentences and plain words]
3. We never: [e.g. use jargon or hype words like "revolutionary"]
4. We talk to customers as: [e.g. "you", never "customers" or "users"]
5. Our sign-off / catchphrase: [e.g. "Brew good."]`}
        />
      </GuideSection>

      <GuideSection number="4" title="Build a small visual kit">
        <p>
          You don't need a 60-page brand book. You need a small kit you use the same way every
          time. Less is easier to keep consistent.
        </p>
        <Checklist
          items={[
            <><strong>Logo in 3 versions:</strong> full logo, a short version (icon or initials) for small spaces, and a one-colour version.</>,
            <><strong>2 or 3 main colours plus 1 accent.</strong> Write down the exact colour codes so nobody guesses.</>,
            <><strong>2 fonts:</strong> one for headlines, one for body text. That's it.</>,
            <><strong>1 signature graphic device:</strong> a shape, texture, sticker or frame people start to recognise you by.</>,
            <><strong>A photo style in one line:</strong> e.g. "bright, natural light, real hands, no stock photos".</>,
          ]}
        />
        <p>
          The signature device does more work than people expect. It's how someone recognises your
          post before they read your name.
        </p>
      </GuideSection>

      <GuideSection number="5" title="Audit your touchpoints">
        <p>
          Now check where your brand actually shows up. Score each touchpoint: <strong>0</strong>{" "}
          = doesn't match your brand, <strong>1</strong> = close, <strong>2</strong> = nails it.
        </p>
        <Template
          label="Touchpoint audit (score 0 / 1 / 2)"
          text={`[ ] Instagram profile: photo, bio, highlights
[ ] Your last 9 posts as a grid
[ ] Website homepage
[ ] Product or service pages
[ ] Checkout / booking page
[ ] Order confirmation and shipping emails
[ ] Packaging, labels, inserts
[ ] Business cards, signage, menus
[ ] How you answer DMs and emails
[ ] Ads (Facebook / Instagram)
[ ] Google Business profile and reviews replies
[ ] Invoices, quotes, proposals

Total: ___ / 24`}
        />
        <p>
          Circle your three lowest scores. Those are the "trust leaks", places where customers
          meet a different brand from the one you think you have. Fix those first.
        </p>
      </GuideSection>

      <GuideSection number="6" title="Make consistency automatic">
        <p>
          Brands go off track when every post starts from a blank page. Remove the blank page.
        </p>
        <Checklist
          items={[
            <><strong>Make templates</strong> for what you post most: a Reel cover, a quote post, a product post, a promo post.</>,
            <><strong>Put your brand on one page</strong> (the sheet below) and pin it where your team works.</>,
            <><strong>Name one person</strong> who gives the final yes on anything public.</>,
            <><strong>Review monthly:</strong> look at last month's posts side by side. Do they look like one brand?</>,
          ]}
        />
        <Template
          label="Your one-page brand sheet"
          text={`BRAND SHEET: [Brand name]

Position: [your one sentence from step 1]
Personality: [word], not [x] · [word], not [x] · [word], not [x]
Voice rules: [your 5 rules from step 3]

Colours: [main 1 #hex] [main 2 #hex] [main 3 #hex] accent [#hex]
Fonts: headlines [font] · body [font]
Signature device: [what it is and where it goes]
Photo style: [one line]

Final approval: [name]`}
        />
      </GuideSection>

      <GuideSection number="7" title="Your 30-day plan">
        <Template
          label="4 weeks, about 2 hours a week"
          text={`Week 1: Write your position and pick your 3 personality words (steps 1-2).
Week 2: Write your voice rules and gather your visual kit (steps 3-4).
Week 3: Run the touchpoint audit and fix your 3 lowest scores (step 5).
Week 4: Build your templates and brand sheet, then share it with your team (step 6).`}
        />
        <p>
          <strong>Refresh or rebrand?</strong> If your audit total is 14 or more, you probably need
          a refresh: tighten what you have. If it's lower, or your position from step 1 no longer
          matches your logo and look, it may be time for a rebrand.
        </p>
      </GuideSection>

      <GuideCTA
        title="Want us to look at your brand with you?"
        text="Send us your audit score and we'll tell you where we'd start. A free 30-minute call, no pitch deck, no pressure."
        button="Book a Free Brand Call"
      />
    </>
  );
}

export default BrandPlaybook;
