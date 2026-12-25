import { Link } from "react-router";
import { Checklist, GuideSection, Template, Callout, GuideCTA } from "./GuideKit";

/* Lead magnet for the keyword PARTNER. */
function PartnerKit() {
  return (
    <>
      <GuideSection title="What white-label with Komico means">
        <p>
          You sell the work. We make it. It goes out <strong>under your agency's name</strong>,
          in your templates, through your process. Your client deals with you, and never needs to
          know we exist.
        </p>
        <p>
          Agencies use us when they've won more work than their team can handle, when a client
          asks for something outside their core skills (Reels editing, a website, an automation),
          or when they want to grow without hiring full-time staff for every busy month.
        </p>
        <Callout>
          The goal is simple: you take on more clients and keep your margin, without the stress of
          hiring and managing more people.
        </Callout>
      </GuideSection>

      <GuideSection number="1" title="What you can hand us">
        <Checklist
          items={[
            <><strong>Branding:</strong> logos, brand identities, brand guidelines, packaging and print.</>,
            <><strong>Social content:</strong> post designs, carousels, templates, monthly content batches.</>,
            <><strong>Reels:</strong> scripting, editing your clients' footage, motion graphics, captions.</>,
            <><strong>Meta ad creative:</strong> static and video ad variations for testing.</>,
            <><strong>Websites:</strong> landing pages and small business sites.</>,
            <><strong>Automation:</strong> lead capture, email flows, DM funnels and admin workflows.</>,
          ]}
        />
        <p>
          See the kind of work we do on our{" "}
          <Link to="/projects" className="text-komico-blue font-bold underline">
            projects page
          </Link>
          . On a call we can walk you through more, including work we can show privately.
        </p>
      </GuideSection>

      <GuideSection number="2" title="How it works">
        <Template
          label="From first call to steady partner"
          text={`1. INTRO CALL (30 min, free)
   You tell us about your agency, your clients and where you're stretched.

2. PILOT PROJECT
   Start with one real job, so you can judge our quality, speed and
   communication before committing to more.

3. ONBOARDING
   You share brand files, templates, your tools and how you like to work.
   We sign an NDA and set up a shared channel.

4. ONGOING WORK
   Per project, or a monthly block of capacity you can use as you need it.

5. MONTHLY CHECK-IN
   What went well, what to fix, what's coming next month.`}
        />
      </GuideSection>

      <GuideSection number="3" title="Working across time zones">
        <p>We're in Manila (UTC+8). That works in your favour:</p>
        <Checklist
          items={[
            <><strong>Australia and New Zealand:</strong> our working day overlaps most of yours, so we can jump on calls and turn feedback around the same day.</>,
            <><strong>United States:</strong> brief us at the end of your day and wake up to progress. Calls happen in your morning or late afternoon.</>,
            <><strong>Async by default:</strong> clear briefs, written updates and recorded walkthroughs, so nobody waits for a meeting.</>,
          ]}
        />
      </GuideSection>

      <GuideSection number="4" title="Confidentiality and ownership">
        <Checklist
          items={[
            <><strong>NDA before any client files</strong> are shared.</>,
            <><strong>Your name on the work, never ours.</strong> No Komico watermarks or credits in files you deliver.</>,
            <><strong>No contact with your clients</strong> unless you ask us to join a call.</>,
            <><strong>We never show white-label work</strong> in our portfolio without your written OK.</>,
            <><strong>You get the files.</strong> Once a job is paid, the final files and rights pass to you or your client, as you agree with them.</>,
          ]}
        />
      </GuideSection>

      <GuideSection number="5" title="The brief template">
        <p>
          Good briefs make fast, right-first-time work. Copy this into your project tool and send
          it with each job.
        </p>
        <Template
          label="White-label job brief"
          text={`CLIENT (code name is fine):
INDUSTRY / WHAT THEY SELL:
JOB: [e.g. 12 Instagram posts + 4 Reels for March]

GOAL: [what this work needs to achieve]
AUDIENCE: [who it's for]
KEY MESSAGE / OFFER:

BRAND FILES: [link to logos, fonts, colours, guidelines]
EXAMPLES THEY LIKE: [links]
EXAMPLES THEY DON'T LIKE: [links]
MUST INCLUDE / MUST AVOID:

FORMATS AND SIZES:
COPY: [provided / we write it / you write, we polish]
DEADLINE FOR FIRST DRAFT:
FINAL DEADLINE:
WHO GIVES FEEDBACK: [you only / you + client]`}
        />
      </GuideSection>

      <GuideSection number="6" title="Is it a good fit?">
        <p>White-label works best when most of these are true:</p>
        <Checklist
          items={[
            "You have more work (or more leads) than your team can deliver well.",
            "Clients ask for services you'd rather not hire for full-time.",
            "You have a clear process and can brief in writing.",
            "You care about bold, on-brand creative, not just the cheapest option.",
            "You want a partner for months, not a one-off freelancer.",
          ]}
        />
        <p>
          <strong>Pricing</strong> depends on the type and volume of work, so we quote per project
          or per monthly block after a short call. You'll know the cost before anything starts.
        </p>
      </GuideSection>

      <GuideCTA
        title="Let's see if we fit"
        text="Book a free 30-minute partner call. Bring one job you're stuck on, and we'll tell you how we'd handle it."
        button="Book a Partner Call"
      />
    </>
  );
}

export default PartnerKit;
