import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BlogEnhancer from "@/components/blog/BlogEnhancer";
import BlogSeo from "@/components/blog/BlogSeo";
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

const SLUG = "questions-to-ask-before-booking-wedding-resort-igatpuri-touchwood-bliss";
const TITLE = "10 Questions to Ask Before Booking a Wedding Resort in Igatpuri";
const DESC =
  "Choosing the best wedding resort in Igatpuri near Mumbai? 10 smart questions to ask before you book, with answers from Touchwood Bliss Weddings.";

const FAQS = [
  {
    q: "What should I ask before booking a wedding resort in Igatpuri?",
    a: "Ask about guest rooms, outdoor and covered spaces, catering, décor, distance from Mumbai and whether all your functions can happen at one place. A site visit helps you judge all of this.",
  },
  {
    q: "Which is the best wedding resort in Igatpuri near Mumbai?",
    a: "Touchwood Bliss Weddings is a popular choice, with a 4.8 out of 5 Google rating from over 13000 reviews, rooms and suites on site, in-house pure veg catering and open lawns with mountain views.",
  },
  {
    q: "How far is Igatpuri from Mumbai?",
    a: "Touchwood Bliss in Igatpuri is about 120 km from Mumbai, around two and a half to three hours by road.",
  },
  {
    q: "Does the resort offer Jain and pure veg food?",
    a: "Yes. The kitchen is pure vegetarian and Jain menus can be planned function by function.",
  },
  {
    q: "Can we host haldi, mehendi, sangeet and wedding at one venue?",
    a: "Yes. All four can be hosted at Touchwood Bliss, with themed décor for each.",
  },
  {
    q: "Is there a covered backup for outdoor weddings?",
    a: "Yes. Along with open lawns and a poolside area, the resort has banquet spaces that can be used as a backup. Share your dates and the team will plan with you.",
  },
  {
    q: "Can I visit before booking?",
    a: "Yes. Contact the team on WhatsApp or through the contact page to arrange a visit.",
  },
  {
    q: "How do I enquire about my wedding date?",
    a: "Send your dates, guest count and ideas through the contact page or WhatsApp, and the team will get back to you.",
  },
];

export default function QuestionsBeforeBookingWeddingResortIgatpuriTouchwoodBlissPage() {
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
              image="/assets/img/gallery_banner.jpeg"
              datePublished="2026-12-17T17:30:00+05:30"
              keywords={["best wedding resort in Igatpuri", "wedding venue checklist", "wedding resort near Mumbai", "Touchwood Bliss Weddings"]}
            />

            <Hero
              image="/assets/img/gallery_banner.jpeg"
              alt="A couple under a purple and white floral mandap on a lawn with hills behind at Touchwood Bliss, Igatpuri"
              kicker="Venue checklist"
              title="10 Questions to Ask Before Booking a Wedding Resort in Igatpuri"
              meta={["Touchwood Bliss Weddings", "6 min read", "17 Dec 2026"]}
              fx="petals"
            />

            <Stats
              items={[
                { value: 10, label: "Questions to ask any venue" },
                { value: 120, suffix: " km", label: "From Mumbai, about 3 hours" },
                { value: 4, suffix: " in 1", label: "Haldi, mehendi, sangeet and wedding at one resort" },
                { value: 4.8, decimals: 1, suffix: "/5", label: "Google rating" },
              ]}
            />

            <section className="tbw-section">
              <div className="tbw-narrow tbw-reveal">
                <p className="tbw-lead">
                  Every resort looks beautiful in photos. The right questions tell you which one will actually
                  look after your family on the big day.
                </p>
                <p>
                  <strong>In short:</strong> before you pay an advance for any <strong>wedding resort in
                  Igatpuri</strong>, ask about rooms, weather backups, food, décor and distance. Here are ten
                  questions, with what you can expect at Touchwood Bliss.
                </p>
              </div>
            </section>

            <Split
              image="/assets/img/gallery/barat_swagat/baarat1.webp"
              alt="A groom and bride arriving in a decorated white vintage-style car with family walking beside it"
              eyebrow="Question one"
              title="Can we plan a proper baraat and welcome?"
              caption="A grand arrival"
            >
              <p>
                The arrival sets the mood for the whole wedding. Touchwood Bliss has hosted baraat arrivals with decorated cars and family dancing, along with a warm swagat for guests.
              </p>
              <p>
                <strong>Ask the venue:</strong> where the baraat can enter, how guests are welcomed and how the entrance is decorated.
              </p>
            </Split>

            <Split
              image="/assets/img/classic/swagat-1.jpeg"
              alt="A pink and purple lit entrance gate with hanging flowers at night at Touchwood Bliss"
              eyebrow="Question two"
              title="How does the venue look at night?"
              caption="The entrance after dark"
              flip
            >
              <p>
                Most weddings are photographed in the evening. A good resort has soft lighting, a welcoming entrance and décor that glows after sunset, not just in daylight.
              </p>
              <p>
                <strong>Ask the venue:</strong> to see night photos of real events, or visit in the evening.
              </p>
            </Split>

            <Split
              image="/assets/img/classic/reception1.jpeg"
              alt="Rows of white chairs on a lawn with lanterns and a lit stage at dusk"
              eyebrow="Question three"
              title="Do you have outdoor and covered options?"
              caption="Lawn seating at dusk"
            >
              <p>
                Outdoor lawns are beautiful but weather is unpredictable near the hills. Check that there is a covered or banquet backup. Touchwood Bliss has open lawns, a poolside area and banquet spaces.
              </p>
              <p>
                <strong>Ask the venue:</strong> what the plan is if it rains and how quickly the setup can change.
              </p>
            </Split>

            <Split
              image="/assets/img/vows/perfect_event.jpg"
              alt="Round dining tables set up under a lit canopy outdoors at Touchwood Bliss"
              eyebrow="Question four"
              title="Is the food in-house and flexible?"
              caption="Dining under the lights"
              flip
            >
              <p>
                Food is what guests talk about most. Touchwood Bliss runs an in-house, pure vegetarian kitchen, and Jain menus can be planned function by function.
              </p>
              <p>
                <strong>Ask the venue:</strong> about menus for each function, live counters and special dietary needs.
              </p>
            </Split>

            <Split
              image="/assets/img/crafted/ladkiwale.jpeg"
              alt="A team holding a pink welcome sign for the bride's side at the resort entrance"
              eyebrow="Question five"
              title="How will you welcome both families?"
              caption="A welcome for the ladki wale"
            >
              <p>
                A thoughtful welcome for both sides of the family makes the first impression. Ask what the resort does when guests arrive, from the entrance sign to the room check-in.
              </p>
              <p>
                <strong>Ask the venue:</strong> how guests are received, and who looks after the families on the day.
              </p>
            </Split>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Five more" title="Questions six to ten" />
              <Cards
                items={[
                  { title: "6. How many rooms are on site?", text: "Guests who stay on site can enjoy every function. Touchwood Bliss has rooms and suites for your family." },
                  { title: "7. Can all functions happen here?", text: "Haldi, mehendi, sangeet and the wedding can all be hosted at one resort." },
                  { title: "8. How far is it from Mumbai?", text: "About 120 km, roughly two and a half to three hours by road." },
                  { title: "9. Who plans the décor?", text: "Ask what is included, what can be customised and how themes are agreed." },
                  { title: "10. Can I see it before I book?", text: "Always. Arrange a visit and walk through the lawns, poolside, banquet and rooms." },
                ]}
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Moments" title="A look around Touchwood Bliss" />
              <Marquee
                images={[
                  { src: "/assets/img/gallery/barat_swagat/baarat4.webp", alt: "Guests dancing and celebrating at the baraat welcome" },
                  { src: "/assets/img/slider1.jpeg", alt: "A group celebrating beside the pool in colourful outfits with balloons" },
                  { src: "/assets/img/farmside.jpg", alt: "A lawn set for an evening function with hills behind" },
                  { src: "/assets/img/crafted/reception_pinjara2.jpeg", alt: "A lit dome stage with flower aisle on the lawn at night" },
                  { src: "/assets/img/tentlawn.jpg", alt: "A fairy-lit lawn with a lit stage at night" },
                  { src: "/assets/img/slider3.jpeg", alt: "A couple under a sunflower arch" },
                ]}
              />
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Quick scorecard" title="Your venue checklist" />
              <Compare
                head={["Check", "A good answer sounds like", "At Touchwood Bliss"]}
                rows={[
                  ["Guest rooms", "Enough rooms on site for your family.", "Rooms and suites at the resort."],
                  ["Weather backup", "A clear covered plan for every function.", "Lawns, poolside and banquet spaces."],
                  ["Food", "In-house kitchen with menu flexibility.", "Pure veg kitchen, Jain menus on request."],
                  ["Functions", "All events at one venue.", "Haldi, mehendi, sangeet and wedding."],
                  ["Distance", "A drive your guests can manage.", "About 120 km from Mumbai."],
                ]}
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Your next steps" title="From shortlist to booking" />
              <Timeline
                items={[
                  { time: "Step one", title: "Shortlist two or three resorts", text: "Compare them on the ten questions above." },
                  { time: "Step two", title: "Visit in person", text: "See the lawns, rooms and banquet, ideally at different times of day." },
                  { time: "Step three", title: "Share your dates and guest count", text: "Ask for a clear plan for each function." },
                  { time: "Step four", title: "Confirm and book", text: "Lock your dates and start planning your décor and menu." },
                ]}
              />
            </section>

            <Quote
              text="Our wedding at Touchwood Bliss was nothing short of magical. The perfect management team ensured a stress-free celebration."
              by="Omkar & Riya"
            />

            <section className="tbw-section">
              <div className="tbw-narrow tbw-reveal">
                <span className="tbw-eyebrow">Plan a visit</span>
                <h2 className="tbw-h2">See Touchwood Bliss for yourself</h2>
                <p>
                  Arrange a visit through the <a href="/contact#contactform">contact page</a> or on{" "}
                  <a
                    href="https://api.whatsapp.com/send?phone=917030060902&text=Hi, I am looking for a wedding resort in Igatpuri and would like to plan a visit to Touchwood Bliss. Kindly connect - Thanks"
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp
                  </a>
                  . See the <a href="/gallery">photo gallery</a> first if you like.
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
              <SectionTitle eyebrow="Good to know" title="Choosing a wedding resort: your questions" />
              <Faq items={FAQS} />
              <FaqSchema items={FAQS} />
            </section>

            <section className="tbw-section">
              <CtaBand
                title="Found the right questions? Now find the right venue."
                text="Visit Touchwood Bliss and see why couples choose it for their wedding near Mumbai."
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Keep reading" title="More wedding guides" />
              <Related
                items={[
                  { href: "/why-choose-touchwood-bliss-best-destination-wedding-resort", title: "Why choose Touchwood Bliss for your destination wedding", image: "/assets/img/gallery/wedding/wedding4.webp" },
                  { href: "/best-mountain-wedding-resort-near-mumbai", title: "Best mountain wedding resort near Mumbai", image: "/assets/img/gallery/wedding/wedding9.webp" },
                  { href: "/planning-2027-destination-wedding-near-mumbai-touchwood-bliss", title: "Planning a 2027 wedding", image: "/assets/img/gallery/wedding/wedding7.webp" },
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
