import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BlogEnhancer from "@/components/blog/BlogEnhancer";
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

const FAQS = [
  {
    "q": "Can we include rituals from both families at Touchwood Bliss?",
    "a": "Yes. Haldi, mehendi, sangeet and the wedding ceremony can all be hosted at the resort, so each family can bring its own rituals. Share your priest's requirements and the order of events with the team early so the setup, timings and décor can be planned around them."
  },
  {
    "q": "Is Touchwood Bliss a pure vegetarian venue?",
    "a": "Yes. The resort runs a pure veg kitchen with in-house catering, and Jain options can be arranged on request. That keeps menu planning simple when two families have different food customs."
  },
  {
    "q": "Can we bring our own priest or pandit?",
    "a": "Families usually choose a priest who knows their own tradition, and the resort team coordinates the mandap, timings and materials around that plan. Talk to the team about your ritual requirements before you finalise the schedule."
  },
  {
    "q": "How do we split time between two sets of ceremonies?",
    "a": "Many couples either blend the rituals into one flow or give each family its own day or session. Having every function at one resort makes both options easy, because guests do not have to travel between venues."
  },
  {
    "q": "Is Igatpuri easy to reach for guests from different cities?",
    "a": "Igatpuri is around two and a half to three hours from Mumbai by road and also on the Mumbai to Nashik rail route, so it works well for relatives travelling from Maharashtra and beyond. Rooms at the resort let guests stay on site."
  }
];

export default function CulturalTraditionalWeddingsAtTouchwoodBlissPage() {
  return (
    <>
      <div className="viewport">
        <main className="overflow-hidden">
          <Header />
          <div className="tbw-blog">
            <BlogEnhancer />

            <Hero
              image="/assets/img/weddings/mahawedding.jpg"
              alt="A couple performing the havan ritual during a traditional wedding at Touchwood Bliss"
              kicker="Two families, one celebration"
              title="How to Host a Wedding That Reflects Both Families' Cultures and Traditions"
              meta={["Touchwood Bliss", "7 min read", "Planning guide"]}
              fx="petals"
            />

            <Stats
              items={[
                { value: 4, suffix: " in 1", label: "Haldi, mehendi, sangeet and wedding at one resort" },
                { value: 100, suffix: "%", label: "Pure veg kitchen" },
                { value: 13000, suffix: "+", label: "Google reviews" },
                { value: 4.8, decimals: 1, suffix: "/5", label: "Google rating" },
              ]}
            />

            <section className="tbw-section">
              <div className="tbw-narrow tbw-reveal">
                <p className="tbw-lead">
                  When two families come together, so do two sets of customs: different rituals, different
                  songs, different ideas of what a wedding should feel like. Done well, that is the most
                  beautiful part of the day.
                </p>
                <p>
                  If you are planning <strong>multi-cultural wedding celebrations</strong> and looking for a
                  <strong> wedding venue in Igatpuri</strong> that can hold every tradition under one roof,
                  here is a simple way to plan it, and how Touchwood Bliss makes it easier.
                </p>
              </div>
            </section>

            <Split
              image="/assets/img/weddings/bengali.jpg"
              alt="A couple seated under a red floral mandap during a Bengali-style wedding ritual"
              eyebrow="Start together"
              title="Begin with what matters most to each family"
              caption="Every tradition has a place"
            >
              <p>
                Before you talk about décor or menus, sit down with both sets of parents and list the rituals
                each side feels cannot be skipped. Some will be short, some will need a specific time or
                setup. Knowing this early keeps the plan calm and respectful.
              </p>
              <p>
                A resort that hosts every function in one place means these rituals do not have to compete
                for a venue or a slot.
              </p>
            </Split>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="A simple plan" title="Six steps to a blended wedding" />
              <Cards
                items={[
                  { title: "1. Make a must-have list", text: "Each family writes down the rituals, songs and customs that are non-negotiable." },
                  { title: "2. Speak to the priests", text: "Ask each priest about timings, materials and the order of ceremonies, then agree one flow." },
                  { title: "3. Choose blend or alternate", text: "Merge the rituals into one ceremony, or give each family its own session or day." },
                  { title: "4. Plan food for everyone", text: "Agree a menu that suits both sides. A pure veg kitchen with Jain options on request keeps it simple." },
                  { title: "5. Dress the venue for both", text: "Mix décor details, colours and flowers from each tradition so both families feel at home." },
                  { title: "6. Brief your coordinators", text: "Share the final run of show with the resort team so every moment is ready on time." },
                ]}
              />
            </section>

            <Split
              image="/assets/img/gallery/wedding/wedding3.webp"
              alt="A bride and groom walking out under a floral arch as petals fall"
              eyebrow="One flow"
              title="Let the mandap tell both stories"
              caption="Petals, flowers and a shared moment"
              flip
            >
              <p>
                Floral arches, a shared entry, colours from both families: small design choices make a
                blended wedding feel like one story instead of two programmes.
              </p>
              <p>
                Touchwood Bliss designs themed décor in-house, so your ideas from both sides can be turned
                into a single, cohesive setup.
              </p>
            </Split>

            <section className="tbw-section">
              <SectionTitle eyebrow="Moments" title="Traditions in colour" />
              <Marquee
                images={[
                  { src: "/assets/img/classic/divtya_budhlya.jpeg", alt: "Traditional wooden figurines and marigolds at a haldi setup" },
                  { src: "/assets/img/gallery/haldi/haldi8.webp", alt: "Family showering petals on the couple during haldi" },
                  { src: "/assets/img/gallery/barat_swagat/baarat3.webp", alt: "Women in colourful sarees celebrating during the baraat" },
                  { src: "/assets/img/crafted_decor.jpg", alt: "Pink and gold pooja mandap with flowers and mountains behind" },
                  { src: "/assets/img/gallery/barat_swagat/baarat6.webp", alt: "Baraat with a band and a groom on a horse" },
                  { src: "/assets/img/gallery/haldi/haldi10.webp", alt: "Yellow draped haldi entrance" },
                  { src: "/assets/img/gallery/wedding/wedding9.webp", alt: "Couple seated in front of a lavender floral wall" },
                  { src: "/assets/img/classic/fwedding2.jpeg", alt: "Couple during the pheras at night" },
                ]}
              />
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Sample flow" title="A three-day blended celebration" />
              <Timeline
                items={[
                  { time: "Day 1 · Morning", title: "Haldi", text: "A bright, family-first ritual that works for most traditions. Yellow décor and open lawns suit it well." },
                  { time: "Day 1 · Evening", title: "Mehendi and sangeet", text: "Music from both families, with songs and dances that each side loves." },
                  { time: "Day 2 · Morning", title: "Baraat and welcome", text: "The groom's arrival and the welcome rituals of the bride's family." },
                  { time: "Day 2 · Main ceremony", title: "Pheras and vows", text: "The core ceremony, with each priest guiding the rituals agreed in advance." },
                  { time: "Day 2 · Night", title: "Reception", text: "A shared celebration with food, lights and time to be together." },
                ]}
              />
              <div className="tbw-narrow tbw-reveal" style={{ marginTop: 28 }}>
                <p>
                  <strong>Please note:</strong> this is only a sample. Rituals and their order differ from
                  family to family and priest to priest, so always finalise your own schedule with your
                  priests and the resort team.
                </p>
              </div>
            </section>

            <Split
              image="/assets/img/classic/haldi_madap.jpeg"
              alt="Aerial view of the resort with a haldi mandap among the fields"
              eyebrow="Everything in one place"
              title="Why a resort makes blending easier"
              caption="Space for every ritual"
            >
              <p>
                When haldi, mehendi, sangeet and the wedding all happen at one resort, you can give each
                tradition its own space and time without moving guests around.
              </p>
              <p>
                Rooms and suites on site mean elders can rest between functions, and the in-house team keeps
                the schedule moving.
              </p>
            </Split>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Decide together" title="Blend the rituals or give each family a day?" />
              <Duo
                left={{
                  title: "Blend into one ceremony",
                  points: [
                    "A shorter overall programme",
                    "Both families share every moment",
                    "Needs careful agreement between priests",
                  ],
                }}
                right={{
                  title: "Give each family a session",
                  points: [
                    "Each tradition is done fully and in order",
                    "More room for songs, food and customs",
                    "Easy at a resort where every function is on site",
                    "Guests stay on site across the days",
                  ],
                }}
              />
            </section>

            <Quote
              text="Our wedding at Touchwood Bliss was nothing short of magical. The perfect management team ensured a stress-free celebration."
              by="Saurabh & Rutuja"
            />

            <section className="tbw-section">
              <SectionTitle eyebrow="Good to know" title="Cultural weddings: your questions" />
              <Faq items={FAQS} />
              <FaqSchema items={FAQS} />
            </section>

            <section className="tbw-section">
              <CtaBand
                title="Honour both families, beautifully"
                text="Share your rituals and guest list with the Touchwood Bliss team and plan a celebration that feels like home to everyone."
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Keep reading" title="More wedding guides" />
              <Related
                items={[
                  { href: "/best-wedding-venue-in-igatpuri", title: "Best wedding venue in Igatpuri", image: "/assets/img/gallery/haldi/haldi4.webp" },
                  { href: "/top-reasons-touchwood-bliss-perfect-pure-veg-wedding-venue", title: "Why Touchwood Bliss is a perfect pure veg wedding venue", image: "/assets/img/crafted/crafted_entry1.jpeg" },
                  { href: "/wedding-accommodation-how-to-make-your-guests-feel-at-home", title: "Wedding accommodation: make your guests feel at home", image: "/assets/img/classic/swagat-1.jpeg" },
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
