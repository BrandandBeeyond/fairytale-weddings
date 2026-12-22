import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BlogEnhancer from "@/components/blog/BlogEnhancer";
import BlogSeo from "@/components/blog/BlogSeo";
import "@/components/blog/blog-guide.css";
import "@/components/blog/blog-intimate.css";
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

const SLUG = "intimate-destination-wedding-near-mumbai-touchwood-bliss";
const TITLE = "Intimate Destination Wedding Near Mumbai: Why a Small Guest List Is the New Luxury";
const DESC =
  "Planning a small wedding near Mumbai? Myths, benefits, a checklist and a step-by-step plan for an intimate destination wedding at Touchwood Bliss.";

const FAQS = [
  {
    q: "What is an intimate destination wedding?",
    a: "It is a wedding with a smaller guest list, usually close family and friends, held away from home in a resort or scenic venue where everyone stays together.",
  },
  {
    q: "Can Touchwood Bliss host a small wedding?",
    a: "Yes. Touchwood Bliss has open lawns, a poolside area and banquet spaces, and can plan setups to suit your guest count. Share your numbers with the team for options.",
  },
  {
    q: "Can we host all functions at the resort?",
    a: "Yes. Haldi, mehendi, sangeet and the wedding can all be hosted at Touchwood Bliss, with in-house catering and rooms and suites on site.",
  },
  {
    q: "How far is Touchwood Bliss from Mumbai?",
    a: "The resort in Igatpuri is about 120 km from Mumbai, roughly two and a half to three hours by road.",
  },
  {
    q: "Do you offer pure veg and Jain menus?",
    a: "Yes. The kitchen is pure vegetarian, and Jain menus can be planned function by function.",
  },
  {
    q: "How do we handle guests who cannot come?",
    a: "Many couples plan a small reception or get-together at home after the wedding. Planning it early keeps everyone included.",
  },
  {
    q: "When should we book an intimate wedding?",
    a: "As early as you have your dates in mind. An early enquiry gives you more choice of dates and more time to plan calmly.",
  },
  {
    q: "How do I start planning?",
    a: "Send your dates, guest count and ideas through the contact page or WhatsApp. The team will get back to you with options.",
  },
];

export default function IntimateDestinationWeddingNearMumbaiTouchwoodBlissPage() {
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
              image="/assets/img/banners/nehavilla.jpg"
              datePublished="2026-12-22T12:30:00+05:30"
              keywords={["intimate destination wedding", "small wedding near Mumbai", "micro wedding Igatpuri", "Touchwood Bliss Weddings"]}
            />

            <Hero
              image="/assets/img/banners/nehavilla.jpg"
              alt="A bride in a lehenga standing on the path in front of a villa with a pool at Touchwood Bliss, Igatpuri"
              kicker="Small guest list, big feeling"
              title="Intimate Destination Wedding Near Mumbai: Why a Small Guest List Is the New Luxury"
              meta={["Touchwood Bliss Weddings", "6 min read", "22 Dec 2026"]}
              fx="petals"
            />

            <Stats
              items={[
                { value: 4, suffix: " in 1", label: "Haldi, mehendi, sangeet and wedding at one resort" },
                { value: 120, suffix: " km", label: "From Mumbai, about 3 hours" },
                { value: 13000, suffix: "+", label: "Google reviews" },
                { value: 4.8, decimals: 1, suffix: "/5", label: "Google rating" },
              ]}
            />

            <section className="tbw-section">
              <div className="tbw-qa tbw-reveal">
                <b className="tbw-qa-label">Quick answer</b>
                <p>
                  An intimate destination wedding near Mumbai means inviting your closest people to a resort where
                  everyone stays and celebrates together. At Touchwood Bliss in Igatpuri, all your functions can
                  happen in one place, with in-house catering and rooms on site.
                </p>
              </div>
            </section>

            <section className="tbw-section" style={{ paddingTop: 0 }}>
              <div className="tbw-narrow tbw-reveal">
                <p className="tbw-lead">
                  More and more couples are choosing fewer guests and better moments. A small wedding is not a
                  smaller dream. It is a more personal one.
                </p>
                <p>
                  Here is why an <strong>intimate destination wedding near Mumbai</strong> works so well, what to
                  expect and how to plan one at Touchwood Bliss.
                </p>
              </div>
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Let us clear this up" title="Myths about small weddings" />
              <div className="tbw-wrap">
                <div className="tbw-mf">
                <div className="tbw-mf-row tbw-reveal">
                  <div className="tbw-myth"><b>Myth</b><span>A small wedding means a smaller celebration.</span></div>
                  <div className="tbw-fact"><b>Fact</b>A smaller list lets you put the budget and attention into the experience, from food to décor to time with each guest.</div>
                </div>
                <div className="tbw-mf-row tbw-reveal">
                  <div className="tbw-myth"><b>Myth</b><span>Destination weddings are only for big guest lists.</span></div>
                  <div className="tbw-fact"><b>Fact</b>A resort that hosts every function in one place suits an intimate group very well, because everyone stays together.</div>
                </div>
                <div className="tbw-mf-row tbw-reveal">
                  <div className="tbw-myth"><b>Myth</b><span>You cannot skip anyone without upsetting family.</span></div>
                  <div className="tbw-fact"><b>Fact</b>Many couples invite close family and friends to the destination functions and plan a separate get-together at home.</div>
                </div>
                <div className="tbw-mf-row tbw-reveal">
                  <div className="tbw-myth"><b>Myth</b><span>Intimate weddings are less photogenic.</span></div>
                  <div className="tbw-fact"><b>Fact</b>Fewer guests means cleaner photos, closer moments and more time with your photographer.</div>
                </div>
                <div className="tbw-mf-row tbw-reveal">
                  <div className="tbw-myth"><b>Myth</b><span>It is harder to plan.</span></div>
                  <div className="tbw-fact"><b>Fact</b>One venue, one team and one schedule can make planning simpler, not harder.</div>
                </div>
                </div>
              </div>
            </section>

            <Split
              image="/assets/img/gallery/reception/rec2.webp"
              alt="A couple seated on a sofa in front of a glowing heart-shaped stage with family around"
              eyebrow="Reason one"
              title="More time with every guest"
              caption="Close moments"
            >
              <p>
                With a smaller list you can actually talk to everyone. The stage, the dinner and the dance floor
                feel warm, not rushed.
              </p>
              <p>
                <strong>Tip:</strong> plan a short moment with each family group so no one feels left out.
              </p>
            </Split>

            <Split
              image="/assets/img/weddings/crafted.jpg"
              alt="A purple and floral mandap on a lawn with hills behind at Touchwood Bliss"
              eyebrow="Reason two"
              title="Put the budget into the experience"
              caption="One stunning mandap"
              flip
            >
              <p>
                Instead of spreading the budget across many guests, invest in what everyone will remember: a
                beautiful mandap, a great menu and a lovely setting.
              </p>
              <p>
                <strong>Tip:</strong> choose one or two focal points and keep everything else simple.
              </p>
            </Split>

            <Split
              image="/assets/img/banners/vowbanner.jpg"
              alt="A couple sharing a kiss at sunset with hills in the background"
              eyebrow="Reason three"
              title="Photos full of the people who matter"
              caption="Golden hour moments"
            >
              <p>
                Fewer guests means calmer pictures and more time with your photographer, especially during
                golden hour on the lawns.
              </p>
              <p>
                <strong>Tip:</strong> keep an unhurried hour in the schedule just for the two of you.
              </p>
            </Split>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Is it for you?" title="Tick what sounds like you" />
              <div className="tbw-wrap">
                <div className="tbw-check">
                <label className="tbw-reveal"><input type="checkbox" /><i>&#10003;</i><span>You would rather spend time with every guest than greet hundreds.</span></label>
                <label className="tbw-reveal"><input type="checkbox" /><i>&#10003;</i><span>You love the idea of everyone staying under one roof for the whole weekend.</span></label>
                <label className="tbw-reveal"><input type="checkbox" /><i>&#10003;</i><span>You want to put the budget into food, décor and experiences.</span></label>
                <label className="tbw-reveal"><input type="checkbox" /><i>&#10003;</i><span>You prefer a calm, relaxed celebration over a crowded one.</span></label>
                <label className="tbw-reveal"><input type="checkbox" /><i>&#10003;</i><span>You want photos filled with the people who matter most.</span></label>
                <label className="tbw-reveal"><input type="checkbox" /><i>&#10003;</i><span>You like the idea of one venue and one team looking after everything.</span></label>
                </div>
                <p className="tbw-check-note">Ticked three or more? An intimate wedding may be a great fit.</p>
              </div>
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="How it flows" title="Planning an intimate wedding, step by step" />
              <div className="tbw-wrap">
                <div className="tbw-stpr">
                <div className="tbw-stp tbw-reveal" data-n="1">
                  <h3>Pick your dates and your core circle</h3>
                  <p>Decide who truly must be there, then share dates and guest count with the venue early.</p>
                </div>
                <div className="tbw-stp tbw-reveal" data-n="2">
                  <h3>Choose one resort for every function</h3>
                  <p>Haldi, mehendi, sangeet and the wedding can all happen at Touchwood Bliss, with rooms and suites on site.</p>
                </div>
                <div className="tbw-stp tbw-reveal" data-n="3">
                  <h3>Plan the menu together</h3>
                  <p>Pure veg and Jain menus can be planned function by function with the in-house kitchen.</p>
                </div>
                <div className="tbw-stp tbw-reveal" data-n="4">
                  <h3>Keep décor simple and personal</h3>
                  <p>Choose one or two focal points, like the mandap and the stage, and let the lawns and hills do the rest.</p>
                </div>
                <div className="tbw-stp tbw-reveal" data-n="5">
                  <h3>Add a little hospitality</h3>
                  <p>A welcome drink, a lawn evening or a poolside lunch gives a small group time to enjoy each other.</p>
                </div>
                <div className="tbw-stp tbw-reveal" data-n="6">
                  <h3>Celebrate, then relax</h3>
                  <p>With fewer moving parts, you can enjoy every function instead of managing it.</p>
                </div>
                </div>
              </div>
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Moments" title="A look at Touchwood Bliss" />
              <Marquee
                images={[
                  { src: "/assets/img/banners/why_igatpuri.jpg", alt: "An aerial view of green fields and hills around the resort" },
                  { src: "/assets/img/weddings/bengali.jpg", alt: "A Bengali wedding ritual under a red floral mandap" },
                  { src: "/assets/img/banners/classic_weddings.webp", alt: "A bride and groom with family under a floral swing mandap" },
                  { src: "/assets/img/gallery/reception/rec5.webp", alt: "A couple entering a lit lawn with fireworks and fairy lights" },
                  { src: "/assets/img/gallery/reception/rec6.webp", alt: "A glowing heart-shaped flower frame on the lawn at night" },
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
                <span className="tbw-eyebrow">Plan yours</span>
                <h2 className="tbw-h2">Tell us about your intimate wedding</h2>
                <p>
                  Share your dates and guest count through the <a href="/contact#contactform">contact page</a> or on{" "}
                  <a
                    href="https://api.whatsapp.com/send?phone=917030060902&text=Hi, I am planning an intimate wedding at Touchwood Bliss and would like to check dates and options for a small guest list. Kindly connect - Thanks"
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp
                  </a>
                  . See the <a href="/gallery">photo gallery</a> for more inspiration.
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
              <SectionTitle eyebrow="Good to know" title="Intimate weddings: your questions" />
              <Faq items={FAQS} />
              <FaqSchema items={FAQS} />
            </section>

            <section className="tbw-section">
              <CtaBand
                title="Small guest list? Make it unforgettable."
                text="Share your dates and ideas with the Touchwood Bliss team and plan your intimate wedding in one beautiful place."
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Keep reading" title="More wedding guides" />
              <Related
                items={[
                  { href: "/why-choose-touchwood-bliss-best-destination-wedding-resort", title: "Why choose Touchwood Bliss", image: "/assets/img/gallery/wedding/wedding4.webp" },
                  { href: "/smart-budget-destination-wedding-near-mumbai-touchwood-bliss", title: "Plan a destination wedding on a budget", image: "/assets/img/about_banner.jpeg" },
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
