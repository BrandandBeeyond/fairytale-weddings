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

const SLUG = "haldi-ceremony-ideas-destination-wedding-touchwood-bliss";
const TITLE = "15 Haldi Ceremony Ideas for a Destination Wedding at Touchwood Bliss";
const DESC =
  "15 fun haldi ceremony ideas: sunflower stages, floral swings, petal showers, dress codes and more, at Touchwood Bliss resort in Igatpuri near Mumbai.";

const FAQS = [
  {
    q: "What are the best haldi ceremony ideas for a destination wedding?",
    a: "Popular ideas include a bright sunflower and marigold stage, a floral or marigold swing, a yellow draped entrance, a petal shower and a relaxed lounge area with fresh drinks. An outdoor setting with open lawns and a poolside area makes all of these look even better.",
  },
  {
    q: "What is a good time for a haldi ceremony?",
    a: "Many families hold haldi in the morning or the late afternoon, when the light is soft and the weather is comfortable. Your priest and family customs decide the exact muhurat.",
  },
  {
    q: "What should guests wear to a haldi?",
    a: "Yellow, pastel and white outfits are the classic choice, in light fabrics that are comfortable and easy to wash. Many families share a simple colour code with guests in advance.",
  },
  {
    q: "Can haldi, mehendi, sangeet and the wedding all be held at Touchwood Bliss?",
    a: "Yes. All four functions can be hosted at the resort, with in-house catering, rooms and suites for guests and themed décor for each function.",
  },
  {
    q: "What food works best for a haldi function?",
    a: "Light, easy-to-eat food such as snacks, fresh juices, chaas and fruit works well, so guests can enjoy the rituals without feeling heavy. Touchwood Bliss has a pure veg kitchen, with Jain options on request.",
  },
  {
    q: "How can we keep haldi mess-free for photos and outfits?",
    a: "Use fresh, skin-friendly haldi, keep a few towels and a change of clothes ready, and plan photographs before the messy part. Do a small patch test beforehand if anyone has sensitive skin.",
  },
  {
    q: "Is haldi possible during the monsoon?",
    a: "Yes, with a covered or semi-covered setup and a flexible schedule. The hills look very green in the monsoon, which makes beautiful photographs. Ask the team about covered options for your date.",
  },
  {
    q: "How do I plan a haldi function at Touchwood Bliss?",
    a: "Send your dates, guest count and ideas through the contact page or WhatsApp. The team will guide you on décor, timing and the right spot at the resort.",
  },
];

export default function HaldiCeremonyIdeasTouchwoodBlissPage() {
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
              image="/assets/img/gallery/haldi/haldi10.webp"
              datePublished="2026-12-16T13:10:00+05:30"
              keywords={["haldi ceremony ideas", "haldi decoration ideas", "outdoor haldi ceremony", "Touchwood Bliss Weddings"]}
            />

            <Hero
              image="/assets/img/gallery/haldi/haldi10.webp"
              alt="A yellow draped haldi entrance with green hills at Touchwood Bliss, Igatpuri"
              kicker="Yellow, fun and full of colour"
              title="15 Haldi Ceremony Ideas for a Destination Wedding"
              meta={["Touchwood Bliss Weddings", "7 min read", "16 Dec 2026"]}
              fx="petals"
            />

            <Stats
              items={[
                { value: 15, label: "Haldi ideas in this guide" },
                { value: 5, label: "Seen at Touchwood Bliss haldis" },
                { value: 4, suffix: " in 1", label: "Haldi, mehendi, sangeet and wedding at one resort" },
                { value: 4.8, decimals: 1, suffix: "/5", label: "Google rating" },
              ]}
            />

            <section className="tbw-section">
              <div className="tbw-narrow tbw-reveal">
                <p className="tbw-lead">
                  Haldi is the function where everyone relaxes. There is yellow everywhere, family is laughing,
                  and the bride and groom finally stop worrying about the schedule.
                </p>
                <p>
                  <strong>In short:</strong> a great haldi mixes a beautiful backdrop, a few playful details
                  and comfortable seating. Here are fifteen <strong>haldi ceremony ideas</strong> for a
                  destination wedding, with five that have been part of haldi celebrations at Touchwood Bliss
                  and ten more to discuss with the team.
                </p>
              </div>
            </section>

            <Split
              image="/assets/img/gallery/haldi/haldi9.webp"
              alt="A sunflower and marigold haldi stage beside the pool at Touchwood Bliss"
              eyebrow="Idea one"
              title="The sunflower and marigold stage"
              caption="Sunflowers by the pool"
            >
              <p>
                Sunflowers, marigolds and bamboo cones on a bright yellow platform by the pool make a haldi
                setup that looks like a painting. It photographs beautifully in daylight and suits every
                age group.
              </p>
              <p>
                <strong>Best for:</strong> a morning or late afternoon haldi with open sky and the hills in
                the background.
              </p>
            </Split>

            <Split
              image="/assets/img/gallery/haldi/haldi4.webp"
              alt="A couple walking through a yellow draped entrance at a haldi ceremony"
              eyebrow="Idea two"
              title="A yellow draped entrance"
              caption="Walk in through the drapes"
              flip
            >
              <p>
                Flowing yellow fabric and a floral gateway turn the entrance itself into a photo moment.
                Guests walk through the drapes and feel the mood of the celebration straight away.
              </p>
              <p>
                <strong>Best for:</strong> setting the tone for the haldi from the very first step.
              </p>
            </Split>

            <Split
              image="/assets/img/classic/haldi-2.jpeg"
              alt="A couple on a marigold swing at a haldi ceremony"
              eyebrow="Idea three"
              title="A marigold swing"
              caption="Swing into the ritual"
            >
              <p>
                A flower-covered swing is romantic, a little playful and wonderful for portraits. It also
                gives the couple a place to sit while family comes up to apply haldi.
              </p>
              <p>
                <strong>Best for:</strong> couple portraits and the main ritual moment.
              </p>
            </Split>

            <Split
              image="/assets/img/crafted/crafted_haldi2.jpeg"
              alt="Family and friends throwing flower petals over the couple at haldi"
              eyebrow="Idea four"
              title="A shower of petals"
              caption="Petals in the air"
              flip
            >
              <p>
                When the family joins in and throws petals over the couple, the whole lawn lights up.
                It is simple, joyful and far less messy than coloured powders.
              </p>
              <p>
                <strong>Best for:</strong> the closing moment of the haldi, with everyone together.
              </p>
            </Split>

            <Split
              image="/assets/img/crafted/crafted_haldi.jpeg"
              alt="A blue and white poolside lounge setup for haldi with mountains behind"
              eyebrow="Idea five"
              title="A cool, relaxed poolside lounge"
              caption="Seating that invites guests to stay"
            >
              <p>
                Not every haldi has to be yellow from head to toe. A blue and white lounge with comfortable
                seating by the pool gives elders a place to rest and guests a calm corner to chat.
              </p>
              <p>
                <strong>Best for:</strong> a mixed-age group that wants to sit, sip and watch the fun.
              </p>
            </Split>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="More ideas" title="Ten more ideas to discuss" />
              <Cards
                items={[
                  { title: "6. Floor cushions and bolsters", text: "Low seating in yellow and white gives a relaxed, traditional feel." },
                  { title: "7. A flower jewellery corner", text: "Fresh flower bangles and hairpieces for the bride, her friends and cousins." },
                  { title: "8. Fresh drinks bar", text: "Chaas, coolers, juices and nimbu pani keep guests happy through the ritual." },
                  { title: "9. A haldi photo booth", text: "A flower wall or marigold frame with props for quick, fun group photos." },
                  { title: "10. Hanging marigold décor", text: "Strings of marigolds overhead soften the space and add a warm glow." },
                  { title: "11. A dhol or live music", text: "A dhol player or a soft playlist keeps the energy high without a big stage." },
                  { title: "12. Rangoli and name plates", text: "A rangoli at the entrance and handwritten haldi plates add a traditional touch." },
                  { title: "13. Fun games", text: "Light games between the families break the ice and create laughs." },
                  { title: "14. A kids' corner", text: "A small play area with simple activities keeps little ones busy and happy." },
                  { title: "15. A memory wall", text: "Old photos of the couple and family make guests smile and talk." },
                ]}
              />
              <div className="tbw-narrow tbw-reveal" style={{ marginTop: 28 }}>
                <p>
                  <strong>Please note:</strong> ideas 1 to 5 have been part of haldi celebrations at the
                  resort. Ideas 6 to 15 are suggestions to discuss with the team, who will tell you what can
                  be arranged for your date and guest count.
                </p>
              </div>
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Moments" title="Haldi at Touchwood Bliss" />
              <Marquee
                images={[
                  { src: "/assets/img/gallery/haldi/haldi8.webp", alt: "Family showering petals on the couple during haldi" },
                  { src: "/assets/img/gallery/haldi/haldi3.webp", alt: "Guests dancing and laughing during a haldi" },
                  { src: "/assets/img/blogs/bridal-villa-2.jpg", alt: "A yellow platform haldi stage with sunflowers by the pool" },
                  { src: "/assets/img/haldi_decor.jpeg", alt: "Sunflower and marigold haldi stage in soft evening light" },
                  { src: "/assets/img/classic/haldi_madap.jpeg", alt: "A haldi mandap with the resort lawns around it" },
                  { src: "/assets/img/ourwork/work5.jpg", alt: "Haldi stage with bamboo cones and sunflowers" },
                  { src: "/assets/img/classic/haldi_decor1.jpeg", alt: "A bright yellow haldi setup with flowers" },
                  { src: "/assets/img/gallery/haldi/haldi4.webp", alt: "Couple standing under yellow drapes at haldi" },
                ]}
              />
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Dress code" title="What to wear to a haldi" />
              <Compare
                head={["Guest", "Outfit idea", "Tip"]}
                rows={[
                  ["Bride", "Soft yellow or white with light jewellery or flowers.", "Choose fabric that washes easily."],
                  ["Groom", "A cream or yellow kurta.", "Keep a spare for photos afterwards."],
                  ["Family", "Matching yellow and pastel tones.", "Share the colour code in advance."],
                  ["Friends", "Bright yellows, whites and florals.", "Go light and comfortable."],
                  ["Kids", "Easy cotton outfits.", "Pack a second set."],
                ]}
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Plan the flow" title="A simple haldi schedule" />
              <Timeline
                items={[
                  { time: "Arrival", title: "Welcome and drinks", text: "Guests arrive through the entrance and cool down with fresh drinks." },
                  { time: "Next", title: "Photos before the mess", text: "Take family and couple portraits while everyone is still fresh." },
                  { time: "Main ritual", title: "Applying the haldi", text: "Family members come forward in turns, with music playing softly." },
                  { time: "Fun time", title: "Petals and games", text: "A petal shower, a few games and plenty of laughter." },
                  { time: "Wrap-up", title: "Freshen up and snacks", text: "Guests rest, snack and head back to their rooms to get ready for the evening." },
                ]}
              />
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Choose your time" title="Morning haldi or evening haldi?" />
              <Duo
                left={{
                  title: "Morning haldi",
                  points: [
                    "Soft, bright light for photographs",
                    "A relaxed, cool start to the day",
                    "Leaves the evening free for other functions",
                  ],
                }}
                right={{
                  title: "Late afternoon haldi",
                  points: [
                    "Golden-hour light on the yellow décor",
                    "Guests arrive rested and in a festive mood",
                    "Great for a pool or lawn setting",
                    "Flows naturally into the evening function",
                  ],
                }}
              />
            </section>

            <Quote
              text="Our wedding at Touchwood Bliss was nothing short of magical. The perfect management team ensured a stress-free celebration."
              by="Saurabh & Rutuja"
            />

            <section className="tbw-section">
              <div className="tbw-narrow tbw-reveal">
                <span className="tbw-eyebrow">Plan your haldi</span>
                <h2 className="tbw-h2">Tell us your haldi vision</h2>
                <p>
                  Send your dates and ideas through the <a href="/contact#contactform">contact page</a> or on{" "}
                  <a
                    href="https://api.whatsapp.com/send?phone=917030060902&text=Hi, I am planning a wedding at Touchwood Bliss and would like to discuss haldi ceremony ideas and décor. Kindly connect - Thanks"
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp
                  </a>
                  . See more in the <a href="/gallery">photo gallery</a>.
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
              <SectionTitle eyebrow="Good to know" title="Haldi ceremony ideas: your questions" />
              <Faq items={FAQS} />
              <FaqSchema items={FAQS} />
            </section>

            <section className="tbw-section">
              <CtaBand
                title="Ready for a haldi full of colour?"
                text="Share your dates and ideas with the Touchwood Bliss team and plan a haldi your family will remember."
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Keep reading" title="More wedding guides" />
              <Related
                items={[
                  { href: "/cultural-traditional-weddings-at-touchwood-bliss", title: "How to host a wedding that reflects both families' traditions", image: "/assets/img/weddings/mahawedding.jpg" },
                  { href: "/best-mountain-wedding-resort-near-mumbai", title: "Best mountain wedding resort near Mumbai", image: "/assets/img/slider1.jpeg" },
                  { href: "/dos-and-donts-of-planning-a-destination-wedding", title: "Do's and don'ts of planning a destination wedding", image: "/assets/img/gallery/wedding/wedding7.webp" },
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
