import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BlogEnhancer from "@/components/blog/BlogEnhancer";
import { Hero, Stats, SectionTitle, Marquee, CtaBand, Related } from "@/components/blog/BlogParts";

export default function WeddingAccommodationHowToMakeYourGuestsFeelAtHomePage() {
  return (
    <>
      <div className="viewport">
        <main className="overflow-hidden">
          <Header />
          <div className="tbw-blog">
            <BlogEnhancer />

            <Hero
              image="/assets/img/blogs/guest-stay-1.jpg"
              alt="Wedding guest accommodation at Touchwood Bliss Igatpuri"
              kicker="Guest Stay · Touchwood Bliss"
              title="Wedding Accommodation: How to Make Your Guests Feel at Home"
              meta={["Touchwood Bliss, Igatpuri", "4 min read", "Accommodation guide"]}
              fx="petals"
            />

            <Stats
              items={[
                { value: 4.8, decimals: 1, suffix: "/5", label: "Google rating" },
                { value: 13000, suffix: "+", label: "Google reviews" },
                { value: 600, suffix: "+", label: "WedMeGood reviews" },
                { value: 300, suffix: "+", label: "WeddingWire reviews" },
              ]}
            />

            <article className="tbw-article">
              <h3 className="mb-3">Guests remember how comfortable they felt long after they forget the menu</h3>
              <p className="tbw-lead">
                At a destination wedding, guests travel, stay and celebrate for days. Good accommodation
                is what turns that trip into a pleasant memory for everyone.
              </p>
              <p>
                {"At "}<strong>Touchwood Bliss</strong>{" in Igatpuri, families can stay on the same property where the wedding happens, so the celebration and the stay come together in one place."}
              </p>
              <h3 className="mt-5">Stay Options for Every Kind of Guest</h3>
              <p>
                The resort offers a mix of stays, including glamping tents, courtyard villa rooms and the Farmsyde villa rooms. Elders can choose a quiet villa room, while younger guests may enjoy the novelty of a glamping tent.
              </p>
              <ul>
                <li>6 glamping tents for a fun stay in nature</li>
                <li>16 courtyard villa rooms for comfortable family stays</li>
                <li>Farmsyde villa rooms, close to the hills and lawns</li>
              </ul>
              <figure className="tbw-figure">
                <div className="tbw-figure__img">
                  <img src="/assets/img/blogs/guest-stay-1.jpg" alt="Courtyard villa rooms at Touchwood Bliss" loading="lazy" decoding="async" />
                </div>
                <figcaption>Courtyard villa rooms</figcaption>
              </figure>
              <h3 className="mt-5">Stay Where the Celebration Is</h3>
              <p>
                When rooms and venues share one property, guests move between functions on foot or a short walk. There is no daily travel, no late-night drives and no waiting for transport, which matters most to elders and children.
              </p>
              <h3 className="mt-5">Plan Room Allocation Early</h3>
              <p>
                Group families by relationship and need. Keep grandparents and young children close to the main areas, and place friends together so they can enjoy the celebration as a group. Sharing a clear room list before guests arrive avoids confusion at check-in.
              </p>
              <figure className="tbw-figure">
                <div className="tbw-figure__img">
                  <img src="/assets/img/farmside.jpg" alt="Evening lawn setup at Touchwood Bliss" loading="lazy" decoding="async" />
                </div>
                <figcaption>Evenings on the lawn</figcaption>
              </figure>
              <h3 className="mt-5">Food That Makes Everyone Comfortable</h3>
              <p>
                Touchwood Bliss is a pure vegetarian resort, and it can cater to Jain food preferences too. Guests do not need to worry about dietary needs, which makes a multi-day stay easier.
              </p>
              <h3 className="mt-5">Small Touches That Make Guests Feel at Home</h3>
              <ul>
                <li>Welcome notes with the schedule of functions</li>
                <li>Clear directions and arrival details for guests from Mumbai and Nashik</li>
                <li>Space for families to relax between functions</li>
                <li>Warm, homely hospitality from the resort team</li>
              </ul>
              <h3 className="mt-5">Easy to Reach for Guests</h3>
              <p>
                Igatpuri is about 120 km from Mumbai, roughly three hours by road on the Mumbai–Nashik highway, and guests can also take a train to Igatpuri station.
              </p>
              <figure className="tbw-figure">
                <div className="tbw-figure__img">
                  <img src="/assets/img/slider1.jpeg" alt="Guests celebrating beside the pool at Touchwood Bliss" loading="lazy" decoding="async" />
                </div>
                <figcaption>Guests enjoying the resort</figcaption>
              </figure>
              <h3 className="mt-5">Wedding Accommodation at Touchwood Bliss, Igatpuri</h3>
              <p>
                {"If you are searching for a "}<strong>wedding resort with guest accommodation near Mumbai</strong>{", Touchwood Bliss brings stay, venues and pure vegetarian food together in one place. Share your guest count with the team to plan the right rooms."}
              </p>
              <h3 className="mt-5">Explore More Wedding Venue Guides</h3>
              <ul>
                <li><a href="/best-wedding-venue-in-igatpuri">Best wedding venue in Igatpuri</a></li>
                <li><a href="/best-mountain-wedding-resort-near-mumbai">Best mountain wedding resort near Mumbai</a></li>
                <li><a href="/best-destination-wedding-resorts-near-mumbai">Best destination wedding resorts near Mumbai</a></li>
                <li><a href="/dos-and-donts-of-planning-a-destination-wedding">Dos and don&rsquo;ts of planning a destination wedding</a></li>
              </ul>
            </article>

            <section className="tbw-section">
              <SectionTitle eyebrow="Moments" title="A glimpse of Touchwood Bliss" />
              <Marquee
                images={[
                  { src: "/assets/img/slider4.jpeg", alt: "Floral stage by the pool with mountains behind" },
                  { src: "/assets/img/haldi_decor.jpeg", alt: "Yellow Haldi setup beside the pool" },
                  { src: "/assets/img/gallery/wedding/wedding2.webp", alt: "Couple under a floral mandap" },
                  { src: "/assets/img/gallery/reception/rec1.webp", alt: "Couple in a heart-shaped floral frame" },
                  { src: "/assets/img/slider3.jpeg", alt: "Couple under a sunflower arch" },
                  { src: "/assets/img/gallery/wedding/wedding1.webp", alt: "Bride and groom under a floral canopy" },
                  { src: "/assets/img/slider1.jpeg", alt: "Guests celebrating beside the pool at Touchwood Bliss" },
                  { src: "/assets/img/farmside.jpg", alt: "Evening lawn setup with hills behind at Touchwood Bliss" },
                ]}
              />
            </section>

            <section className="tbw-section">
              <CtaBand
                title="Ready to plan your fairytale wedding?"
                text="Share your dates and ideas with the Touchwood Bliss team and let your celebration start taking shape in the hills of Igatpuri."
              />
            </section>

            <section className="tbw-section">
              <SectionTitle eyebrow="Keep reading" title="More wedding guides" />
              <Related
                items={[
                  { href: "/winter-wedding-decor-ideas-for-a-magical-celebration", title: "Winter Wedding Décor Ideas for a Magical Celebration", image: "/assets/img/tentlawn.jpg" },
                  { href: "/give-your-bride-a-special-beginning-at-the-bridal-villa-at-touchwood-bliss", title: "Give Your Bride a Special Beginning at the Bridal Villa at Touchwood Bliss", image: "/assets/img/blogs/bridal-villa-1.jpg" },
                  { href: "/top-reasons-touchwood-bliss-perfect-pure-veg-wedding-venue", title: "Top Reasons Touchwood Bliss Is the Perfect Pure Veg Wedding Venue", image: "/assets/img/best-wedding-resort-near-mumbai.jpeg" },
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
              <img
                src="/assets/img/whatsapp.png"
                loading="lazy"
                width={60}
                height={60}
                alt="whatsapp icon"
                className="img-fluid"
              />
            </a>
          </div>
          <Footer />
        </main>
      </div>
    </>
  );
}
