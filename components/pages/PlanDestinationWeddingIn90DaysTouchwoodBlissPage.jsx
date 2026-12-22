import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BlogEnhancer from "@/components/blog/BlogEnhancer";
import BlogSeo from "@/components/blog/BlogSeo";
import "@/components/blog/blog-guide.css";
import "@/components/blog/blog-intimate.css";
import "@/components/blog/blog-rush.css";
import {
  Hero,
  Stats,
  Split,
  SectionTitle,
  Cards,
  Marquee,
  Timeline,
  Compare,
  Duo,
  Quote,
  Faq,
  FaqSchema,
  CtaBand,
  Related,
} from "@/components/blog/BlogParts";

const SLUG = "plan-destination-wedding-in-90-days-near-mumbai-touchwood-bliss";
const TITLE = "Can You Plan a Destination Wedding in 90 Days? Yes, Here Is How";
const DESC =
  "A 90-day plan to organise a destination wedding near Mumbai, with a countdown, do and don't list and a quick enquiry guide for Touchwood Bliss.";

const FAQS = [
  {
    q: "Can I plan a destination wedding in 90 days?",
    a: "Yes, it is possible if you decide your dates, guest count and priorities early and choose a resort that handles the venue, rooms, catering and décor in one place. Availability depends on your dates, so enquire as soon as you can.",
  },
  {
    q: "How do I check if my dates are available at Touchwood Bliss?",
    a: "Send your preferred dates and guest count through the contact page or WhatsApp. The team will tell you what is available and what options they can offer.",
  },
  {
    q: "Can all functions be hosted at one resort?",
    a: "Yes. Haldi, mehendi, sangeet and the wedding can all be hosted at Touchwood Bliss, with in-house catering and rooms and suites for guests.",
  },
  {
    q: "How far is Touchwood Bliss from Mumbai?",
    a: "The resort in Igatpuri is about 120 km from Mumbai, roughly two and a half to three hours by road.",
  },
  {
    q: "Can I get a pure veg or Jain menu at short notice?",
    a: "The kitchen is pure vegetarian, and Jain menus can be planned function by function. Share your requirements early so the team can plan with you.",
  },
  {
    q: "What should I decide first?",
    a: "Start with dates, guest count and budget. Then enquire about the venue, since that shapes everything else.",
  },
  {
    q: "Can I visit the venue first?",
    a: "Yes. Message the team on WhatsApp or use the contact page to arrange a visit.",
  },
  {
    q: "What if my preferred date is not available?",
    a: "Share a backup date or two. The team can suggest alternatives that suit your plan.",
  },
];

export default function PlanDestinationWeddingIn90DaysTouchwoodBlissPage() {
  return (
    <>
      <div className="viewport">
        <main className="overflow-hidden">
          <Header />
          <div className="tbw-blog">
            <BlogEnhancer />
            <BlogSeo
              slug={SLUG}
              headline={TITLE}
              description={DESC}
              image="/assets/img/gallery/reception/rec4.webp"
              datePublished="2026-12-22T13:00:00+05:30"
              keywords={["destination wedding in 90 days", "short notice wedding planning", "last minute wedding near Mumbai", "Touchwood Bliss Weddings"]}
            />

            <Hero
              image="/assets/img/gallery/reception/rec4.webp"
              alt="A lit wedding lawn with fairy lights, lanterns and a chequered aisle at night at Touchwood Bliss"
              kicker="Short on time? No problem"
              title="Can You Plan a Destination Wedding in 90 Days? Yes, Here Is How"
              meta={["Touchwood Bliss Weddings", "6 min read", "22 Dec 2026"]}
              fx="petals"
            />

            <Stats
              items={[
                { value: 90, label: "Day plan, step by step" },
                { value: 4, suffix: " in 1", label: "Haldi, mehendi, sangeet and wedding at one resort" },
                { value: 120, suffix: " km", label: "From Mumbai, about 3 hours" },
                { value: 4.8, decimals: 1, suffix: "/5", label: "Google rating" },
              ]}
            />

            <section className="tbw-section">
              <div className="tbw-qa tbw-reveal">
                <b className="tbw-qa-label">Quick answer</b>
                <p>
                  Yes. A destination wedding near Mumbai can be planned in about 90 days if you decide your dates,
                  guest count and budget in the first week and book a resort that handles the venue, rooms, food
                  and décor in one place, like Touchwood Bliss in Igatpuri. Availability depends on your dates,
                  so enquire early.
                </p>
              </div>
            </section>

            <section className="tbw-section" style={{ paddingTop: 0 }}>
              <div className="tbw-narrow tbw-reveal">
                <p className="tbw-lead">
                  A new date, a sudden rishta or a change of plans. Whatever the reason, a short timeline does not
                  have to mean a stressful wedding.
                </p>
                <p>
                  Here is a simple countdown to plan a <strong>destination wedding in 90 days</strong>, what to
                  do and avoid, and how a single resort makes everything faster.
                </p>
              </div>
            </section>

            <section className="tbw-section" style={{ paddingTop: 0 }}>
              <div className="tbw-wrap">
                <div className="tbw-strip tbw-reveal">
                  <div>
                    <h3>Have a date in mind?</h3>
                    <p>Share your dates and guest count and the team will tell you what is available.</p>
                  </div>
                  <a href="https://api.whatsapp.com/send?phone=917030060902&text=Hi, I am planning a wedding at Touchwood Bliss at short notice and would like to check available dates. Kindly connect - Thanks" target="_blank" rel="noreferrer">Check dates on WhatsApp</a>
                </div>
              </div>
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Your countdown" title="The 90-day plan" />
              <div className="tbw-wrap">
                <div className="tbw-rail tbw-reveal">
                  <div className="tbw-leg">
                    <div className="tbw-days-left">Days 90 to 75</div>
                    <h3>Lock the basics</h3>
                    <ul>
                      <li>Fix your preferred dates and a backup date</li>
                      <li>Agree the guest count and total budget</li>
                      <li>Message the resort and check availability</li>
                      <li>Plan a quick site visit</li>
                    </ul>
                  </div>
                  <div className="tbw-leg">
                    <div className="tbw-days-left">Days 75 to 60</div>
                    <h3>Book the essentials</h3>
                    <ul>
                      <li>Confirm the venue and dates</li>
                      <li>Share the functions you want to host</li>
                      <li>Shortlist a décor style and colours</li>
                      <li>Book photographer and key vendors</li>
                    </ul>
                  </div>
                  <div className="tbw-leg">
                    <div className="tbw-days-left">Days 60 to 45</div>
                    <h3>Décor, menu and invites</h3>
                    <ul>
                      <li>Finalise themes for each function</li>
                      <li>Plan menus, including pure veg or Jain options</li>
                      <li>Send save-the-dates and invitations</li>
                      <li>Start outfit shopping</li>
                    </ul>
                  </div>
                  <div className="tbw-leg">
                    <div className="tbw-days-left">Days 45 to 30</div>
                    <h3>Guests and travel</h3>
                    <ul>
                      <li>Share room and travel details with guests</li>
                      <li>Plan arrival timings from Mumbai</li>
                      <li>Confirm music, entertainment and favours</li>
                      <li>Book hair and makeup</li>
                    </ul>
                  </div>
                  <div className="tbw-leg">
                    <div className="tbw-days-left">Days 30 to 15</div>
                    <h3>Fine-tune</h3>
                    <ul>
                      <li>Confirm the final guest count</li>
                      <li>Share the function-wise schedule with the team</li>
                      <li>Plan seating and ritual timings</li>
                      <li>Prepare a guest information note</li>
                    </ul>
                  </div>
                  <div className="tbw-leg">
                    <div className="tbw-days-left">Last two weeks</div>
                    <h3>Relax and arrive</h3>
                    <ul>
                      <li>Reconfirm every vendor</li>
                      <li>Pack and travel early</li>
                      <li>Enjoy the haldi and mehendi</li>
                      <li>Let the team handle the details</li>
                    </ul>
                  </div>
                </div>
                <p className="tbw-rail-hint">Swipe to see every stage</p>
              </div>
            </section>

            <Split
              image="/assets/img/weddings/northindian.jpg"
              alt="A bride and groom seated together in traditional red outfits under a pink canopy"
              eyebrow="Speed tip one"
              title="Decide the big three first"
              caption="Dates, guests, budget"
            >
              <p>
                Almost every other choice depends on three things: your dates, your guest count and your total
                budget. Settle them with both families in the first week and the rest falls into place.
              </p>
              <p>
                <strong>Tip:</strong> keep one or two backup dates ready.
              </p>
            </Split>

            <Split
              image="/assets/img/banners/our_magic.jpg"
              alt="A white and green floral mandap on the lawn at Touchwood Bliss"
              eyebrow="Speed tip two"
              title="Choose a resort that does it all"
              caption="One venue, every function"
              flip
            >
              <p>
                When the venue, rooms, catering and décor come from one team, you skip weeks of coordinating
                separate vendors. Touchwood Bliss hosts haldi, mehendi, sangeet and the wedding in one place.
              </p>
              <p>
                <strong>Tip:</strong> ask what the resort can arrange in-house before you hire outside vendors.
              </p>
            </Split>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Faster with one resort" title="Separate vendors or one resort?" />
              <Compare
                head={["Task", "Separate vendors", "One resort"]}
                rows={[
                  ["Venue and rooms", "Hunt for venue, hotel and transport separately.", "Venue and rooms on site."],
                  ["Food", "Find and brief a caterer.", "In-house pure veg kitchen, Jain menus on request."],
                  ["Décor", "Coordinate with an outside decorator.", "Décor planned with the venue team."],
                  ["Functions", "Move guests between places.", "Haldi, mehendi, sangeet and wedding in one place."],
                  ["Coordination", "Many calls and many people.", "One team to speak to."],
                ]}
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Rules of thumb" title="What to do and what to avoid" />
              <div className="tbw-wrap">
                <div className="tbw-dd">
                  <div className="tbw-do tbw-reveal">
                    <h3>Do this</h3>
                    <ul>
                    <li>Decide dates, guest count and budget in week one</li>
                    <li>Choose a resort that hosts every function</li>
                    <li>Ask for availability before anything else</li>
                    <li>Keep décor simple, with one or two focal points</li>
                    <li>Share a clear schedule with the venue early</li>
                    </ul>
                  </div>
                  <div className="tbw-dont tbw-reveal">
                    <h3>Avoid this</h3>
                    <ul>
                    <li>Wait for every detail before enquiring</li>
                    <li>Book separate venues for each function</li>
                    <li>Plan too many custom elements</li>
                    <li>Leave guest rooms and travel to the end</li>
                    <li>Change the guest count at the last minute</li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="This week" title="Are you ready to enquire?" />
              <div className="tbw-wrap">
                <div className="tbw-check">
                <label className="tbw-reveal"><input type="checkbox" /><i>&#10003;</i><span>I have two or three preferred dates, and one backup.</span></label>
                <label className="tbw-reveal"><input type="checkbox" /><i>&#10003;</i><span>I know roughly how many guests will come.</span></label>
                <label className="tbw-reveal"><input type="checkbox" /><i>&#10003;</i><span>I have a total budget in mind.</span></label>
                <label className="tbw-reveal"><input type="checkbox" /><i>&#10003;</i><span>I have chosen the functions I want to host.</span></label>
                <label className="tbw-reveal"><input type="checkbox" /><i>&#10003;</i><span>I have talked to both families about the plan.</span></label>
                <label className="tbw-reveal"><input type="checkbox" /><i>&#10003;</i><span>I have asked a resort about availability.</span></label>
                </div>
                <p className="tbw-check-note">Ticked a few? You are ready to talk to the venue.</p>
              </div>
            </section>

            <section className="tbw-section" style={{ paddingTop: 0 }}>
              <div className="tbw-wrap">
                <div className="tbw-strip tbw-reveal">
                  <div>
                    <h3>Ready to move fast?</h3>
                    <p>Tell the Touchwood Bliss team your dates and ideas and get a clear plan for your wedding.</p>
                  </div>
                  <a href="https://api.whatsapp.com/send?phone=917030060902&text=Hi, I am planning a wedding at Touchwood Bliss at short notice and would like to check available dates. Kindly connect - Thanks" target="_blank" rel="noreferrer">Check dates on WhatsApp</a>
                </div>
              </div>
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Moments" title="Weddings at Touchwood Bliss" />
              <Marquee
                images={[
                  { src: "/assets/img/weddings/classical.jpg", alt: "A night mandap with petals in the air" },
                  { src: "/assets/img/weddings/weddingbanner.webp", alt: "A floral mandap on the lawn with a long aisle" },
                  { src: "/assets/img/weddings/mahawedding.jpg", alt: "A groom performing the havan during a Maharashtrian wedding" },
                  { src: "/assets/img/gallery/reception/rec6.webp", alt: "A glowing heart-shaped flower frame at night" },
                  { src: "/assets/img/ourwork/work5.jpg", alt: "A sunflower stage beside the pool with hills behind" },
                  { src: "/assets/img/gallery/reception/rec8.webp", alt: "A couple on a round floral sofa under fairy lights" },
                ]}
              />
            </section>

            <Quote
              text="Our wedding at Touchwood Bliss was nothing short of magical. The perfect management team ensured a stress-free celebration."
              by="Omkar & Riya"
            />

            <section className="tbw-section">
              <div className="tbw-narrow tbw-reveal">
                <span className="tbw-eyebrow">Get started</span>
                <h2 className="tbw-h2">Check your dates today</h2>
                <p>
                  Share your preferred dates and guest count through the <a href="/contact#contactform">contact page</a> or on{" "}
                  <a
                    href="https://api.whatsapp.com/send?phone=917030060902&text=Hi, I am planning a wedding at Touchwood Bliss at short notice and would like to check available dates. Kindly connect - Thanks"
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp
                  </a>
                  . See the <a href="/gallery">photo gallery</a> for ideas.
                </p>
                <p>
                  Touchwood Bliss Resort, Plot No. 44, Survey No. 59/3A, Pimpri Pada, Bhavali Dam Road,
                  Igatpuri, Maharashtra 422403 ·{" "}
                  <a href="https://www.google.com/maps/search/?api=1&query=Touchwood+Bliss+Igatpuri" target="_blank" rel="noreferrer">
                    Get directions
                  </a>
                </p>
              </div>
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Good to know" title="Short-notice weddings: your questions" />
              <Faq items={FAQS} />
              <FaqSchema items={FAQS} />
            </section>

            <section className="tbw-section">
              <CtaBand
                title="Short on time? We have got you."
                text="Share your dates with the Touchwood Bliss team and start planning your wedding today."
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Keep reading" title="More wedding guides" />
              <Related
                items={[
                  { href: "/planning-2027-destination-wedding-near-mumbai-touchwood-bliss", title: "Planning a 2027 wedding", image: "/assets/img/gallery/wedding/wedding7.webp" },
                  { href: "/why-choose-touchwood-bliss-best-destination-wedding-resort", title: "Why choose Touchwood Bliss", image: "/assets/img/gallery/wedding/wedding4.webp" },
                  { href: "/best-time-for-destination-wedding-near-mumbai-igatpuri", title: "Best time for a destination wedding near Mumbai", image: "/assets/img/weddings/winterwedding.jpg" },
                ]}
              />
            </section>
          </div>

          <div className="whatsapp">
            <a
              href="https://api.whatsapp.com/send?phone=917030060902&text=Hi, I would like to discuss further on the services offered by your Resort. Kindly Connect - Thanks"
              target="_blank"
              rel="noreferrer"
            >
              <img src="/assets/img/whatsapp.png" loading="lazy" width={60} height={60} alt="whatsapp icon" className="img-fluid" />
            </a>
          </div>
          <Footer />
        </main>
      </div>
    </>
  );
}
