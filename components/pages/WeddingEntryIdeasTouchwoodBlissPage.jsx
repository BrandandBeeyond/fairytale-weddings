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

const SLUG = "wedding-entry-ideas-bride-groom-entry-touchwood-bliss";
const TITLE = "12 Wedding Entry Ideas for the Bride and Groom at Touchwood Bliss";
const DESC =
  "12 grand wedding entry ideas for the bride and groom: vintage car, cold fireworks, floral arch and more, at Touchwood Bliss resort in Igatpuri.";

const FAQS = [
  {
    q: "What are the best grand entry ideas for a bride and groom?",
    a: "Popular ideas include a vintage car or decorated vehicle, a walk through cold fireworks, a floral arch with falling petals, an entry on a floating stage by the pool, and a baraat with a band or horse. The best one is the one that matches your personality and your venue.",
  },
  {
    q: "Which wedding functions can have a special entry?",
    a: "Almost every function can. The baraat, the bride's entry to the mandap, the sangeet and the reception are the most popular moments for a grand entry. Haldi and mehendi can have lighter, fun entries too.",
  },
  {
    q: "Can we arrive in a vintage car at Touchwood Bliss?",
    a: "Vintage-car baraat entries have been part of celebrations at Touchwood Bliss. Share your idea with the team and they will tell you what can be arranged for your date and plan.",
  },
  {
    q: "Are cold fireworks safe for an entry?",
    a: "Cold fireworks are designed for close, controlled use at celebrations, but the right setup and distance matter. Always plan them with the venue team and the effects vendor, and follow their safety guidance.",
  },
  {
    q: "How long should a wedding entry be?",
    a: "A good entry lasts a few minutes. Long enough to build the moment, short enough to keep guests excited. Plan the music, the route and the timing so the couple is not waiting.",
  },
  {
    q: "Can we plan a different entry for each function?",
    a: "Yes, and many couples do. A fun, high-energy entry for the sangeet, a graceful floral entry for the wedding and a glamorous one for the reception keep each function fresh.",
  },
  {
    q: "What if it rains on the day?",
    a: "Plan a covered version of your entry as a backup, such as an indoor aisle or a covered walkway. Touchwood Bliss offers covered as well as open spaces, so ask the team about the best option for your season.",
  },
  {
    q: "How do I plan an entry with Touchwood Bliss?",
    a: "Send your dates, guest count and entry ideas through the contact page or WhatsApp. The team can advise on the route, décor, music and timing for each function.",
  },
];

export default function WeddingEntryIdeasTouchwoodBlissPage() {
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
              image="/assets/img/classic/grand-entry1.jpeg"
              datePublished="2026-12-16T12:45:00+05:30"
              keywords={["wedding entry ideas", "bride entry ideas", "groom entry ideas", "Touchwood Bliss Weddings"]}
            />

            <Hero
              image="/assets/img/classic/grand-entry1.jpeg"
              alt="A couple making a grand entry through cold fireworks at Touchwood Bliss, Igatpuri"
              kicker="Make an entrance"
              title="12 Wedding Entry Ideas for the Bride and Groom"
              meta={["Touchwood Bliss Weddings", "7 min read", "16 Dec 2026"]}
              fx="petals"
            />

            <Stats
              items={[
                { value: 12, label: "Entry ideas in this guide" },
                { value: 6, label: "Seen at Touchwood Bliss celebrations" },
                { value: 4, suffix: " in 1", label: "Haldi, mehendi, sangeet and wedding at one resort" },
                { value: 4.8, decimals: 1, suffix: "/5", label: "Google rating" },
              ]}
            />

            <section className="tbw-section">
              <div className="tbw-narrow tbw-reveal">
                <p className="tbw-lead">
                  The first thirty seconds of a function set the mood for the whole night. A great entry makes
                  guests put down their phones, then pick them right back up to film it.
                </p>
                <p>
                  <strong>In short:</strong> from a vintage car to cold fireworks and a floral arch, here are
                  twelve <strong>wedding entry ideas</strong> for the bride and groom. Six are moments seen at
                  Touchwood Bliss celebrations, and six are ideas to discuss with the team for your own
                  destination wedding in Igatpuri.
                </p>
              </div>
            </section>

            <Split
              image="/assets/img/gallery/barat_swagat/baarat1.webp"
              alt="A groom arriving in a vintage car decorated with flowers for the baraat"
              eyebrow="Idea one"
              title="The vintage car baraat"
              caption="Arrive like a classic"
            >
              <p>
                A flower-decked vintage car turns the baraat into a scene from an old film. It looks elegant
                in photographs and gives the family a beautiful moment as the groom arrives.
              </p>
              <p>
                <strong>Best for:</strong> the baraat and the welcome. Pair it with a band and a lane of
                guests for the full effect.
              </p>
            </Split>

            <Split
              image="/assets/img/crafted/crafted_sangeet2.jpeg"
              alt="A couple on a decorated vehicle under a sunflower arch at Touchwood Bliss"
              eyebrow="Idea two"
              title="A decorated ride and a burst of colour"
              caption="Flowers, wheels and colour smoke"
              flip
            >
              <p>
                A vehicle covered in blooms, a floral arch overhead and a puff of colour smoke is pure
                celebration. It is playful, bright and perfect for the sangeet or haldi.
              </p>
              <p>
                <strong>Best for:</strong> sangeet, haldi and mehendi, where the mood is fun and relaxed.
              </p>
            </Split>

            <Split
              image="/assets/img/classic/grand-entry1.jpeg"
              alt="A couple walking through bursts of cold fireworks on a night stage"
              eyebrow="Idea three"
              title="A walk through cold fireworks"
              caption="Sparks without the smoke"
            >
              <p>
                Fountains of sparks on both sides of the stage create a dramatic night-time entrance, and
                it is one of the most photographed moments at a reception or sangeet.
              </p>
              <p>
                <strong>Best for:</strong> reception and sangeet. Plan it with the venue team for safe
                distances and timing.
              </p>
            </Split>

            <Split
              image="/assets/img/gallery/wedding/wedding3.webp"
              alt="A bride and groom under a floral arch as petals fall around them"
              eyebrow="Idea four"
              title="Under the floral arch, with petals"
              caption="A shower of petals"
              flip
            >
              <p>
                A towering floral arch and a shower of petals as the couple walks through is graceful,
                traditional and gorgeous in daylight or evening light.
              </p>
              <p>
                <strong>Best for:</strong> the wedding ceremony, where you want elegance rather than noise.
              </p>
            </Split>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="More ideas" title="Eight more entries to talk about" />
              <Cards
                items={[
                  { title: "5. The floating stage", text: "Glide across a stage on the pool with the hills behind you. Seen at Touchwood Bliss, and dreamy at sunset." },
                  { title: "6. The horse and band baraat", text: "A groom on a horse with a live band is the classic baraat, loud, joyful and full of family." },
                  { title: "7. The lit aisle walk", text: "Fairy lights above and a lantern-lined aisle below make a calm, romantic reception entry." },
                  { title: "8. The phoolon ki chaadar", text: "The bride walks under a canopy of flowers held by her brothers and cousins." },
                  { title: "9. The palki entry", text: "A decorated palanquin carried by family adds tradition and a lot of emotion." },
                  { title: "10. The dance entry", text: "A short choreographed dance as you arrive gets the whole crowd on their feet." },
                  { title: "11. The dhol and drums", text: "A drum-led entry fills the lawn with energy and makes every guest join in." },
                  { title: "12. The mist walk", text: "Soft mist or fog effects with warm lights create a cinematic, dreamy arrival." },
                ]}
              />
              <div className="tbw-narrow tbw-reveal" style={{ marginTop: 28 }}>
                <p>
                  <strong>Please note:</strong> ideas 5 and 6 have been part of celebrations at the resort.
                  Ideas 7 to 12 are suggestions to discuss with the team, who will tell you what can be
                  arranged for your date, season and guest count.
                </p>
              </div>
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Moments" title="Entrances worth remembering" />
              <Marquee
                images={[
                  { src: "/assets/img/gallery/barat_swagat/baarat5.webp", alt: "A couple arriving in a flower-decorated vehicle with colour smoke" },
                  { src: "/assets/img/gallery/sangeet/sangeet5.webp", alt: "A couple standing in cold fireworks and mist" },
                  { src: "/assets/img/2.webp", alt: "Couple celebrating on a floating stage over the pool" },
                  { src: "/assets/img/gallery/barat_swagat/baarat6.webp", alt: "A baraat with a band and a groom on a horse" },
                  { src: "/assets/img/gallery/reception/rec5.webp", alt: "A couple walking down a lit aisle at the reception" },
                  { src: "/assets/img/gallery/wedding/wedding4.webp", alt: "Couple under a mandap with colour smoke" },
                  { src: "/assets/img/gallery/reception/rec8.webp", alt: "Couple on a swan-themed sofa at the reception" },
                  { src: "/assets/img/heartcrafted/heart_sangeet3.jpeg", alt: "A couple on a glowing heart-shaped sangeet stage" },
                ]}
              />
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Match the moment" title="Which entry for which function?" />
              <Compare
                head={["Function", "Entry idea", "Why it works"]}
                rows={[
                  ["Baraat", "Vintage car, horse or dhol", "Traditional, loud and full of family energy."],
                  ["Haldi", "Decorated ride or petal shower", "Bright, playful and relaxed."],
                  ["Sangeet", "Cold fireworks or dance entry", "High energy for a night of music."],
                  ["Wedding", "Floral arch or phoolon ki chaadar", "Graceful and emotional for the ceremony."],
                  ["Reception", "Lit aisle or floating stage", "Glamorous and photogenic at night."],
                ]}
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Plan it well" title="From idea to entrance in five steps" />
              <Timeline
                items={[
                  { time: "Step 1", title: "Pick the mood", text: "Decide if each function should feel grand, playful or romantic." },
                  { time: "Step 2", title: "Choose the route", text: "Plan where you start, the path you walk and where you end up." },
                  { time: "Step 3", title: "Select the music", text: "Choose a song that builds, and agree the exact moment it peaks." },
                  { time: "Step 4", title: "Brief the team", text: "Share timings, effects and the family roles with the resort team and vendors." },
                  { time: "Step 5", title: "Rehearse once", text: "A short run-through avoids surprises and makes you feel confident on the night." },
                ]}
              />
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Decide together" title="Classic or modern entry?" />
              <Duo
                left={{
                  title: "Go classic if…",
                  points: [
                    "Family traditions matter most to you",
                    "You love flowers, a baraat and a band",
                    "You want timeless photographs",
                  ],
                }}
                right={{
                  title: "Go modern if…",
                  points: [
                    "You want a show-stopping moment",
                    "You love lights, effects and music",
                    "You would like a surprise for your guests",
                    "You want something people will talk about",
                  ],
                }}
              />
            </section>

            <Quote
              text="Our wedding at Touchwood Bliss was nothing short of magical. The perfect management team ensured a stress-free celebration."
              by="Omkar & Riya"
            />

            <section className="tbw-section">
              <div className="tbw-narrow tbw-reveal">
                <span className="tbw-eyebrow">Plan your entrance</span>
                <h2 className="tbw-h2">Tell us your entry idea</h2>
                <p>
                  Send your dates and ideas through the <a href="/contact#contactform">contact page</a> or on{" "}
                  <a
                    href="https://api.whatsapp.com/send?phone=917030060902&text=Hi, I am planning a wedding at Touchwood Bliss and would like to discuss entry ideas for my functions. Kindly connect - Thanks"
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp
                  </a>
                  . Get more inspiration in the <a href="/gallery">photo gallery</a>.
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
              <SectionTitle eyebrow="Good to know" title="Wedding entry ideas: your questions" />
              <Faq items={FAQS} />
              <FaqSchema items={FAQS} />
            </section>

            <section className="tbw-section">
              <CtaBand
                title="Ready to make your grand entrance?"
                text="Share your dates and ideas with the Touchwood Bliss team and plan an entrance your guests will never forget."
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Keep reading" title="More wedding guides" />
              <Related
                items={[
                  { href: "/why-choose-touchwood-bliss-best-destination-wedding-resort", title: "Why choose Touchwood Bliss as your destination wedding resort", image: "/assets/img/gallery/wedding/wedding2.webp" },
                  { href: "/winter-wedding-decor-ideas-for-a-magical-celebration", title: "Winter wedding décor ideas for a magical celebration", image: "/assets/img/gallery/sangeet/sangeet3.webp" },
                  { href: "/igatpuri-vs-goa-destination-wedding-near-mumbai", title: "Igatpuri vs Goa for a destination wedding", image: "/assets/img/slider4.jpeg" },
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
