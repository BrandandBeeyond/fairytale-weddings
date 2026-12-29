import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BlogEnhancer from "@/components/blog/BlogEnhancer";
import BlogSeo from "@/components/blog/BlogSeo";
import "@/components/blog/blog-guide.css";
import "@/components/blog/blog-intimate.css";
import "@/components/blog/blog-rush.css";
import "@/components/blog/blog-watch.css";
import "@/components/blog/blog-trip.css";
import "@/components/blog/blog-spots.css";
import "@/components/blog/blog-ring.css";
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

const SLUG = "engagement-ring-ceremony-proposal-ideas-near-mumbai-touchwood-bliss";
const TITLE = "Engagement, Ring Ceremony and Proposal Ideas Near Mumbai";
const DESC =
  "Engagement, ring ceremony and surprise proposal ideas near Mumbai, with stage styles, timing tips and how to plan it at Touchwood Bliss, Igatpuri.";

const FAQS = [
  {
    q: "Can an engagement or ring ceremony be held at Touchwood Bliss?",
    a: "Yes. Share your date, guest count and ideas, and the team can plan the ceremony at the resort along with rooms for your guests.",
  },
  {
    q: "Can I plan a surprise proposal at the resort?",
    a: "Many couples plan a surprise moment. Speak to the team in advance so the timing, lighting, privacy and photographer are arranged without giving it away.",
  },
  {
    q: "What is the best time for a proposal photo?",
    a: "Late afternoon and dusk work well, when the light is soft and fairy lights start to glow. Plan a covered back-up in case the weather changes.",
  },
  {
    q: "Can engagement and sangeet be combined?",
    a: "Yes. Many families combine a ring ceremony with a music evening to keep travel simple for guests.",
  },
  {
    q: "Is the food pure vegetarian?",
    a: "Yes. The resort kitchen is pure vegetarian, and Jain menus can be planned for specific functions.",
  },
  {
    q: "How many days should we plan for?",
    a: "A one-night stay works for a ring ceremony. If you add a dinner or music evening, plan an extra day so guests are not rushed.",
  },
  {
    q: "Can outstation guests stay on site?",
    a: "Yes. The resort has rooms and suites, so guests can enjoy the evening and walk back to their rooms.",
  },
  {
    q: "How far is the resort from Mumbai?",
    a: "Touchwood Bliss in Igatpuri is about 120 km from Mumbai, roughly three hours by road.",
  },
];

export default function EngagementRingCeremonyProposalIdeasNearMumbaiTouchwoodBlissPage() {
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
              image="/assets/img/blogs/pink-aisle.webp"
              datePublished="2026-12-29T18:30:00+05:30"
              keywords={["engagement ideas near Mumbai", "ring ceremony venue", "surprise proposal ideas", "Touchwood Bliss Weddings"]}
            />

            <Hero
              image="/assets/img/blogs/pink-aisle.webp"
              alt="A pink and white draped lawn aisle with petals leading toward the hills"
              kicker="Before the wedding"
              title="Engagement, Ring Ceremony and Proposal Ideas Near Mumbai"
              meta={["Touchwood Bliss Weddings", "6 min read", "29 Dec 2026"]}
              fx="petals"
            />

            <Stats
              items={[
                { value: 3, label: "Ways to celebrate: proposal, rings, party" },
                { value: 1, label: "Resort for every function" },
                { value: 120, suffix: " km", label: "From Mumbai, about 3 hours" },
                { value: 4.8, decimals: 1, suffix: "/5", label: "Google rating" },
              ]}
            />

            <section className="tbw-section">
              <div className="tbw-qa tbw-reveal">
                <b className="tbw-qa-label">Quick answer</b>
                <p>
                  Pick the moment first: a private proposal, a family ring ceremony or a bigger engagement party.
                  Then match it with the right setting. At Touchwood Bliss in Igatpuri you can plan all three with
                  one team, with lawns, villas and rooms for guests on site.
                </p>
              </div>
            </section>

            <section className="tbw-section" style={{ paddingTop: 0 }}>
              <div className="tbw-narrow tbw-reveal">
                <p className="tbw-lead">
                  The wedding is not the only big day. The proposal, the ring ceremony and the engagement party are
                  the moments that start the story.
                </p>
                <p>
                  Here are <strong>engagement and ring ceremony ideas</strong> near Mumbai, plus how to plan a
                  surprise proposal without any stress.
                </p>
              </div>
            </section>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Mood board" title="Settings that suit the moment" />
              <div className="tbw-wrap">
                <div className="tbw-mood">
                  <figure className="tbw-reveal"><img src="/assets/img/blogs/proposal-night.webp" alt="A man kneeling to propose to a woman in a red ruffled gown under fairy lights at night" loading="lazy" /><figcaption><b>Proposal</b><span>A quiet moment under the lights</span></figcaption></figure>
                  <figure className="tbw-reveal"><img src="/assets/img/blogs/pink-aisle.webp" alt="A pink and white draped lawn aisle with petals leading toward the hills" loading="lazy" /><figcaption><b>Aisle</b><span>A petal-lined walk</span></figcaption></figure>
                  <figure className="tbw-reveal"><img src="/assets/img/blogs/yellow-mandap.webp" alt="A yellow and gold framed stage with marigold garlands on a lawn" loading="lazy" /><figcaption><b>Ring stage</b><span>A golden frame for the rings</span></figcaption></figure>
                  <figure className="tbw-reveal"><img src="/assets/img/blogs/lotus-mandap-lawn.webp" alt="A white stage with lotus-shaped petal pillars and a mirrored aisle on the lawn" loading="lazy" /><figcaption><b>Statement</b><span>Lotus pillars on the lawn</span></figcaption></figure>
                  <figure className="tbw-reveal"><img src="/assets/img/blogs/villa-sunset.webp" alt="A resort villa and pool path at sunset" loading="lazy" /><figcaption><b>Stay</b><span>Sunset by the villas</span></figcaption></figure>
                </div>
              </div>
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Pick your moment" title="Proposal, ring ceremony or party?" />
              <Compare
                head={["Occasion", "Best for", "Keep in mind"]}
                rows={[
                  ["Surprise proposal", "A private moment for two, with a hidden photographer.", "Plan timing, lighting and a covered back-up."],
                  ["Ring ceremony", "Close family and friends exchanging rings on a styled stage.", "Share guest count and stage ideas early."],
                  ["Engagement party", "A bigger evening with dinner, music and dance.", "Plan food, seating and music together."],
                  ["Engagement plus sangeet", "Families travelling once for two celebrations.", "Allow an extra day and rooms for guests."],
                ]}
              />
            </section>

            <section className="tbw-section" style={{ paddingTop: 0 }}>
              <div className="tbw-wrap">
                <div className="tbw-strip tbw-reveal">
                  <div>
                    <h3>Planning a ring ceremony?</h3>
                    <p>Share your date and guest count and we will help plan the evening.</p>
                  </div>
                  <a href="https://api.whatsapp.com/send?phone=917030060902&text=Hi, we are planning an engagement or ring ceremony and would like to know more about Touchwood Bliss. Kindly connect - Thanks" target="_blank" rel="noreferrer">Plan my ceremony on WhatsApp</a>
                </div>
              </div>
            </section>

            <Split
              image="/assets/img/blogs/colour-smoke-mandap.webp"
              alt="A couple under a floral and greenery canopy with colour smoke on a white stage"
              eyebrow="The stage"
              title="Style the ring stage"
              caption="Florals, greenery and colour smoke"
              flip
            >
              <p>
                A ring ceremony needs a small, beautiful frame. A floral canopy, a draped backdrop or a golden
                structure keeps the focus on the couple and looks good in every family photo.
              </p>
              <p>
                <strong>Tip:</strong> keep the stage simple, and add one moment such as a petal shower or colour smoke.
              </p>
            </Split>

            <section className="tbw-section" style={{ background: "#fff4f4" }}>
              <SectionTitle eyebrow="Surprise proposal" title="Do and avoid" />
              <Duo
                left={{
                  title: "Do",
                  points: [
                    "Choose a quiet spot with soft lighting.",
                    "Share the plan with the venue team in advance.",
                    "Ask a photographer to stay out of sight.",
                    "Keep a covered back-up ready.",
                  ],
                }}
                right={{
                  title: "Avoid",
                  points: [
                    "Telling too many people in advance.",
                    "A crowded spot where the moment gets lost.",
                    "Planning at harsh midday light.",
                    "Forgetting the weather plan.",
                  ],
                }}
              />
            </section>

            <Split
              image="/assets/img/blogs/villa-sunset.webp"
              alt="A resort villa with a pool path in golden sunset light"
              eyebrow="Stay"
              title="Make it an overnight celebration"
              caption="Villas at sunset"
            >
              <p>
                An engagement feels more relaxed when families stay together. With rooms on site, guests can enjoy
                the evening, rest and join breakfast the next morning.
              </p>
              <p>
                <strong>Tip:</strong> add a sunset tea or a bonfire evening for the two families to bond.
              </p>
            </Split>

            <section className="tbw-section">
              <SectionTitle eyebrow="Moments" title="Celebrations at Touchwood Bliss" />
              <Marquee
                images={[
                  { src: "/assets/img/blogs/purple-petal-mandap.webp", alt: "A white and purple petal-pillar stage with a wooden bench seating" },
                  { src: "/assets/img/blogs/lotus-mandap-lawn.webp", alt: "A lotus-pillar stage with a mirrored aisle on the lawn" },
                  { src: "/assets/img/blogs/yellow-mandap.webp", alt: "A golden framed stage with marigold garlands" },
                  { src: "/assets/img/gallery/reception/rec3.webp", alt: "A couple standing in an open vintage car under fairy lights at night" },
                  { src: "/assets/img/gallery/wedding/wedding5.webp", alt: "A couple with a groom's friend dressed in a festive theme on a lit stage" },
                  { src: "/assets/img/blogs/proposal-night.webp", alt: "A proposal under fairy lights at night" },
                ]}
              />
            </section>

            <section className="tbw-section" style={{ paddingTop: 0 }}>
              <div className="tbw-wrap">
                <div className="tbw-follow">
                  <a className="tbw-ig tbw-reveal" href="https://www.instagram.com/touchwoodbliss/" target="_blank" rel="noopener noreferrer">
                    <b>Instagram</b>
                    <h3>@touchwoodbliss</h3>
                    <p>Recent weddings, reels and life at the resort.</p>
                    <span>Follow on Instagram</span>
                  </a>
                  <a className="tbw-yt tbw-reveal" href="https://www.youtube.com/channel/UCU69Q-oQ5uptU63bUdoxFcw" target="_blank" rel="noopener noreferrer">
                    <b>YouTube</b>
                    <h3>Touchwood Bliss</h3>
                    <p>Videos of the resort, the venues and celebrations.</p>
                    <span>Watch on YouTube</span>
                  </a>
                </div>
              </div>
            </section>

            <Quote
              text="Our wedding at Touchwood Bliss was nothing short of magical. The perfect management team ensured a stress-free celebration."
              by="Omkar & Riya"
            />

            <section className="tbw-section">
              <div className="tbw-narrow tbw-reveal">
                <span className="tbw-eyebrow">Start planning</span>
                <h2 className="tbw-h2">Celebrate your engagement at Touchwood Bliss</h2>
                <p>
                  Share your date, guest count and ideas through the <a href="/contact#contactform">contact page</a> or on{" "}
                  <a href="https://api.whatsapp.com/send?phone=917030060902&text=Hi, we are planning an engagement or ring ceremony and would like to know more about Touchwood Bliss. Kindly connect - Thanks" target="_blank" rel="noreferrer">WhatsApp</a>. Browse the <a href="/gallery">photo gallery</a> for more ideas.
                </p>
                <p>
                  Touchwood Bliss Resort, Plot No. 44, Survey No. 59/3A, Pimpri Pada, Bhavali Dam Road,
                  Igatpuri, Maharashtra 422403 ·{" "}
                  <a href="https://www.google.com/maps/search/?api=1&query=Touchwood+Bliss+Igatpuri" target="_blank" rel="noreferrer">Get directions</a>
                </p>
              </div>
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Good to know" title="Engagement ideas: your questions" />
              <Faq items={FAQS} />
              <FaqSchema items={FAQS} />
            </section>

            <section className="tbw-section">
              <CtaBand
                title="Start your story in a beautiful setting."
                text="Share your date with the Touchwood Bliss team and plan your engagement today."
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Keep reading" title="More wedding guides" />
              <Related
                items={[
                  { href: "/intimate-destination-wedding-near-mumbai-touchwood-bliss", title: "Intimate destination weddings", image: "/assets/img/gallery/wedding/wedding7.webp" },
                  { href: "/wedding-reception-ideas-destination-wedding-near-mumbai-touchwood-bliss", title: "Wedding reception ideas", image: "/assets/img/gallery/reception/rec4.webp" },
                  { href: "/plan-destination-wedding-in-90-days-near-mumbai-touchwood-bliss", title: "Plan a wedding in 90 days", image: "/assets/img/gallery/reception/rec6.webp" },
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
