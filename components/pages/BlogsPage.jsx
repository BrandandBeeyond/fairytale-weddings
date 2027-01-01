import HeaderAbout from "@/components/layout/HeaderAbout";
import FooterAbout from "@/components/layout/FooterAbout";
import BlogPager from "@/components/blog/BlogPager";

export default function BlogsPage() {
  return (
    <>
      <div className="viewport">
        <main className="overflow-hidden">
          <HeaderAbout />
          <section className="position-relative gallerybanner">
            <div className="d-flex justify-content-center align-items-center h-100">
              <h2 className="text-center text-black maintitle top-down">Blogs</h2>
            </div>
          </section>
          <section className="sec-padding position-relative abtigt">
            <div className="container-fluid">
              <div className="row mt-5" id="blog-grid">
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img src="/assets/img/gallery/barat_swagat/baarat7.webp" alt="Personalise Your Destination Wedding: Ideas That Feel Like You" className="card-img-top object-fit-cover" style={{ height: "300px" }} loading="lazy" />
                    <div className="card-body">
                      <h5 className="card-title">Personalise Your Destination Wedding: Ideas That Feel Like You</h5>
                      <p className="card-text text-muted">Personalised destination wedding ideas near Mumbai: your story, vows, playlist, notes and small details that make the day yours, at Touchwood Bliss.</p>
                      <a href="/personalise-your-destination-wedding-ideas-touchwood-bliss" className="btn sendform-btn">Read More</a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img src="/assets/img/gallery/reception/rec10.webp" alt="Destination Wedding Invitations: Save the Date Guide and What to Include" className="card-img-top object-fit-cover" style={{ height: "300px" }} loading="lazy" />
                    <div className="card-body">
                      <h5 className="card-title">Destination Wedding Invitations: Save the Date Guide and What to Include</h5>
                      <p className="card-text text-muted">What to put in a destination wedding invitation and save the date near Mumbai: stay, travel, dress code and when to send, with tips from Touchwood Bliss.</p>
                      <a href="/destination-wedding-invitation-save-the-date-guide-touchwood-bliss" className="btn sendform-btn">Read More</a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img src="/assets/img/gallery/wedding/wedding10.webp" alt="Wedding Day Schedule: Hour-by-Hour Timeline at a Destination Wedding" className="card-img-top object-fit-cover" style={{ height: "300px" }} loading="lazy" />
                    <div className="card-body">
                      <h5 className="card-title">Wedding Day Schedule: Hour-by-Hour Timeline at a Destination Wedding</h5>
                      <p className="card-text text-muted">A sample hour-by-hour wedding day schedule for a destination wedding near Mumbai, from morning prep to the reception, planned at Touchwood Bliss.</p>
                      <a href="/wedding-day-schedule-hour-by-hour-timeline-touchwood-bliss" className="btn sendform-btn">Read More</a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img src="/assets/img/gallery/barat_swagat/baarat8.webp" alt="Wedding Photography Tips: Best Light and Shots at a Destination Wedding" className="card-img-top object-fit-cover" style={{ height: "300px" }} loading="lazy" />
                    <div className="card-body">
                      <h5 className="card-title">Wedding Photography Tips: Best Light and Shots at a Destination Wedding</h5>
                      <p className="card-text text-muted">Wedding photography tips for a destination wedding near Mumbai: morning, golden hour and night light, must-have shots and timings at Touchwood Bliss.</p>
                      <a href="/wedding-photography-tips-golden-hour-destination-wedding-touchwood-bliss" className="btn sendform-btn">Read More</a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img src="/assets/img/gallery/wedding/wedding11.webp" alt="How to Keep Wedding Guests Happy at a Destination Wedding" className="card-img-top object-fit-cover" style={{ height: "300px" }} loading="lazy" />
                    <div className="card-body">
                      <h5 className="card-title">How to Keep Wedding Guests Happy at a Destination Wedding</h5>
                      <p className="card-text text-muted">Guest hospitality ideas for a destination wedding near Mumbai: elders, kids, outstation friends, welcome kits and rooms, planned at Touchwood Bliss.</p>
                      <a href="/keep-wedding-guests-happy-destination-wedding-near-mumbai-touchwood-bliss" className="btn sendform-btn">Read More</a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img src="/assets/img/blogs/pink-aisle.webp" alt="Engagement, Ring Ceremony and Proposal Ideas Near Mumbai" className="card-img-top object-fit-cover" style={{ height: "300px" }} loading="lazy" />
                    <div className="card-body">
                      <h5 className="card-title">Engagement, Ring Ceremony and Proposal Ideas Near Mumbai</h5>
                      <p className="card-text text-muted">Engagement, ring ceremony and surprise proposal ideas near Mumbai, with stage styles, timing tips and how to plan it at Touchwood Bliss, Igatpuri.</p>
                      <a href="/engagement-ring-ceremony-proposal-ideas-near-mumbai-touchwood-bliss" className="btn sendform-btn">Read More</a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img src="/assets/img/gallery/reception/rec1.webp" alt="Wedding Reception Ideas: A Grand Night at a Destination Wedding Near Mumbai" className="card-img-top object-fit-cover" style={{ height: "300px" }} loading="lazy" />
                    <div className="card-body">
                      <h5 className="card-title">Wedding Reception Ideas: A Grand Night at a Destination Wedding Near Mumbai</h5>
                      <p className="card-text text-muted">Reception night ideas for a destination wedding near Mumbai: stage, lighting, entry, dinner and dance floor, planned at Touchwood Bliss, Igatpuri.</p>
                      <a href="/wedding-reception-ideas-destination-wedding-near-mumbai-touchwood-bliss" className="btn sendform-btn">Read More</a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img src="/assets/img/banners/anjsudmusic.webp" alt="Hindu Wedding Dates 2027: Shubh Vivah Muhurat and Best Dates at Touchwood Bliss" className="card-img-top object-fit-cover" style={{ height: "300px" }} loading="lazy" />
                    <div className="card-body">
                      <h5 className="card-title">Hindu Wedding Dates 2027: Shubh Vivah Muhurat and Best Dates at Touchwood Bliss</h5>
                      <p className="card-text text-muted">Month-wise Hindu wedding dates and shubh vivah muhurat for 2027, with weekend dates, Kharmas notes and how to book a destination wedding near Mumbai.</p>
                      <a href="/hindu-wedding-dates-2027-shubh-vivah-muhurat-touchwood-bliss" className="btn sendform-btn">Read More</a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img src="/assets/img/blogs/bridal-villa-3.jpg" alt="Pre-Wedding Photoshoot Locations Near Mumbai: 6 Picture-Perfect Spots at Touchwood Bliss" className="card-img-top object-fit-cover" style={{ height: "300px" }} loading="lazy" />
                    <div className="card-body">
                      <h5 className="card-title">Pre-Wedding Photoshoot Locations Near Mumbai: 6 Picture-Perfect Spots at Touchwood Bliss</h5>
                      <p className="card-text text-muted">Six scenic spots for a pre-wedding photoshoot at Touchwood Bliss, Igatpuri, with the best time for each, a shot list and tips for stunning couple photos.</p>
                      <a href="/pre-wedding-photoshoot-locations-igatpuri-touchwood-bliss" className="btn sendform-btn">Read More</a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img src="/assets/img/crafted/reception_pinjara2.jpeg" alt="Classic, Crafted or Heart Crafted? Choose Your Wedding Style at Touchwood Bliss" className="card-img-top object-fit-cover" style={{ height: "300px" }} loading="lazy" />
                    <div className="card-body">
                      <h5 className="card-title">Classic, Crafted or Heart Crafted? Choose Your Wedding Style at Touchwood Bliss</h5>
                      <p className="card-text text-muted">Not sure which wedding style suits you? Compare Classic, Crafted and Heart Crafted weddings at Touchwood Bliss, Igatpuri, function by function.</p>
                      <a href="/classic-vs-crafted-vs-heart-crafted-weddings-touchwood-bliss" className="btn sendform-btn">Read More</a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img src="/assets/img/gallery/barat_swagat/baarat5.webp" alt="Watch Real Weddings at Touchwood Bliss, Igatpuri: Video and Photos" className="card-img-top object-fit-cover" style={{ height: "300px" }} loading="lazy" />
                    <div className="card-body">
                      <h5 className="card-title">Watch Real Weddings at Touchwood Bliss, Igatpuri: Video and Photos</h5>
                      <p className="card-text text-muted">See real moments from weddings at Touchwood Bliss, Igatpuri: a resort video, a photo wall and what to expect for your own wedding near Mumbai.</p>
                      <a href="/watch-real-weddings-at-touchwood-bliss-igatpuri-video-photos" className="btn sendform-btn">Read More</a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img src="/assets/img/gallery/reception/rec4.webp" alt="Can You Plan a Destination Wedding in 90 Days? Yes, Here Is How" className="card-img-top object-fit-cover" style={{ height: "300px" }} loading="lazy" />
                    <div className="card-body">
                      <h5 className="card-title">Can You Plan a Destination Wedding in 90 Days? Yes, Here Is How</h5>
                      <p className="card-text text-muted">A 90-day plan to organise a destination wedding near Mumbai, with a countdown, do and don't list and a quick enquiry guide for Touchwood Bliss.</p>
                      <a href="/plan-destination-wedding-in-90-days-near-mumbai-touchwood-bliss" className="btn sendform-btn">Read More</a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img src="/assets/img/banners/nehavilla.jpg" alt="Intimate Destination Wedding Near Mumbai: Why a Small Guest List Is the New Luxury" className="card-img-top object-fit-cover" style={{ height: "300px" }} loading="lazy" />
                    <div className="card-body">
                      <h5 className="card-title">Intimate Destination Wedding Near Mumbai: Why a Small Guest List Is the New Luxury</h5>
                      <p className="card-text text-muted">Planning a small wedding near Mumbai? Myths, benefits, a checklist and a step-by-step plan for an intimate destination wedding at Touchwood Bliss.</p>
                      <a href="/intimate-destination-wedding-near-mumbai-touchwood-bliss" className="btn sendform-btn">Read More</a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img src="/assets/img/weddings/summerwedding.jpg" alt="Things to Do Near Igatpuri: A Guest Guide for Your Wedding Weekend" className="card-img-top object-fit-cover" style={{ height: "300px" }} loading="lazy" />
                    <div className="card-body">
                      <h5 className="card-title">Things to Do Near Igatpuri: A Guest Guide for Your Wedding Weekend</h5>
                      <p className="card-text text-muted">Nearby places, treks and temples near Igatpuri, plus a sample weekend plan to keep your wedding guests happy at Touchwood Bliss resort near Mumbai.</p>
                      <a href="/things-to-do-near-igatpuri-wedding-guests-touchwood-bliss" className="btn sendform-btn">Read More</a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img src="/assets/img/farmside.jpg" alt="12 Mehendi Ceremony Ideas for a Destination Wedding at Touchwood Bliss" className="card-img-top object-fit-cover" style={{ height: "300px" }} loading="lazy" />
                    <div className="card-body">
                      <h5 className="card-title">12 Mehendi Ceremony Ideas for a Destination Wedding at Touchwood Bliss</h5>
                      <p className="card-text text-muted">12 mehendi ceremony ideas: lounge corners, colour themes, props, favours and a sample schedule for a destination wedding at Touchwood Bliss, Igatpuri.</p>
                      <a href="/mehendi-ceremony-ideas-destination-wedding-touchwood-bliss" className="btn sendform-btn">Read More</a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img src="/assets/img/about_banner.jpeg" alt="12 Smart Ways to Plan a Destination Wedding Near Mumbai on a Budget" className="card-img-top object-fit-cover" style={{ height: "300px" }} loading="lazy" />
                    <div className="card-body">
                      <h5 className="card-title">12 Smart Ways to Plan a Destination Wedding Near Mumbai on a Budget</h5>
                      <p className="card-text text-muted">Plan a destination wedding near Mumbai without overspending. 12 practical budget tips, a planning timeline and a quote guide from Touchwood Bliss.</p>
                      <a href="/smart-budget-destination-wedding-near-mumbai-touchwood-bliss" className="btn sendform-btn">Read More</a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img src="/assets/img/gallery_banner.jpeg" alt="10 Questions to Ask Before Booking a Wedding Resort in Igatpuri" className="card-img-top object-fit-cover" style={{ height: "300px" }} loading="lazy" />
                    <div className="card-body">
                      <h5 className="card-title">10 Questions to Ask Before Booking a Wedding Resort in Igatpuri</h5>
                      <p className="card-text text-muted">Choosing the best wedding resort in Igatpuri near Mumbai? 10 smart questions to ask before you book, with answers from Touchwood Bliss Weddings.</p>
                      <a href="/questions-to-ask-before-booking-wedding-resort-igatpuri-touchwood-bliss" className="btn sendform-btn">Read More</a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img src="/assets/img/gallery/wedding/wedding7.webp" alt="Planning a 2027 Wedding? Your Destination Wedding Guide for Touchwood Bliss" className="card-img-top object-fit-cover" style={{ height: "300px" }} loading="lazy" />
                    <div className="card-body">
                      <h5 className="card-title">Planning a 2027 Wedding? Your Destination Wedding Guide for Touchwood Bliss</h5>
                      <p className="card-text text-muted">Planning a 2027 wedding near Mumbai? Ideas, a month-by-month booking timeline and a venue checklist for Touchwood Bliss, Igatpuri.</p>
                      <a href="/planning-2027-destination-wedding-near-mumbai-touchwood-bliss" className="btn sendform-btn">Read More</a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img src="/assets/img/gallery/sangeet/sangeet3.webp" alt="14 Sangeet Night Ideas for a Destination Wedding at Touchwood Bliss" className="card-img-top object-fit-cover" style={{ height: "300px" }} loading="lazy" />
                    <div className="card-body">
                      <h5 className="card-title">14 Sangeet Night Ideas for a Destination Wedding at Touchwood Bliss</h5>
                      <p className="card-text text-muted">14 sangeet night ideas: stage themes, dance floors, cold fireworks, mocktail bars and planning tips, at Touchwood Bliss resort in Igatpuri near Mumbai.</p>
                      <a href="/sangeet-night-ideas-destination-wedding-touchwood-bliss" className="btn sendform-btn">Read More</a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img src="/assets/img/gallery/haldi/haldi10.webp" alt="15 Haldi Ceremony Ideas for a Destination Wedding at Touchwood Bliss" className="card-img-top object-fit-cover" style={{ height: "300px" }} loading="lazy" />
                    <div className="card-body">
                      <h5 className="card-title">15 Haldi Ceremony Ideas for a Destination Wedding at Touchwood Bliss</h5>
                      <p className="card-text text-muted">15 fun haldi ceremony ideas: sunflower stages, floral swings, petal showers, dress codes and more, at Touchwood Bliss resort in Igatpuri near Mumbai.</p>
                      <a href="/haldi-ceremony-ideas-destination-wedding-touchwood-bliss" className="btn sendform-btn">Read More</a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img src="/assets/img/classic/grand-entry1.jpeg" alt="12 Wedding Entry Ideas for the Bride and Groom at Touchwood Bliss" className="card-img-top object-fit-cover" style={{ height: "300px" }} loading="lazy" />
                    <div className="card-body">
                      <h5 className="card-title">12 Wedding Entry Ideas for the Bride and Groom at Touchwood Bliss</h5>
                      <p className="card-text text-muted">12 grand wedding entry ideas for the bride and groom: vintage car, cold fireworks, floral arch and more, at Touchwood Bliss resort in Igatpuri.</p>
                      <a href="/wedding-entry-ideas-bride-groom-entry-touchwood-bliss" className="btn sendform-btn">Read More</a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img src="/assets/img/vows/nutri_food.webp" alt="Pure Veg Wedding Menu Ideas: How to Plan a Delicious Menu for Your Destination Wedding" className="card-img-top object-fit-cover" style={{ height: "300px" }} loading="lazy" />
                    <div className="card-body">
                      <h5 className="card-title">Pure Veg Wedding Menu Ideas: How to Plan a Delicious Menu for Your Destination Wedding</h5>
                      <p className="card-text text-muted">Pure veg and Jain wedding menu ideas for haldi, sangeet and the wedding feast, plus tips to plan a crowd-pleasing menu at Touchwood Bliss, Igatpuri.</p>
                      <a href="/pure-veg-wedding-menu-ideas-destination-wedding-touchwood-bliss" className="btn sendform-btn">Read More</a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img src="/assets/img/weddings/winterwedding.jpg" alt="Best Time for a Destination Wedding Near Mumbai: A Month-by-Month Guide to Igatpuri" className="card-img-top object-fit-cover" style={{ height: "300px" }} loading="lazy" />
                    <div className="card-body">
                      <h5 className="card-title">Best Time for a Destination Wedding Near Mumbai: A Month-by-Month Guide to Igatpuri</h5>
                      <p className="card-text text-muted">When is the best time for a destination wedding near Mumbai? A month-by-month Igatpuri guide to winter, summer and monsoon weddings at Touchwood Bliss.</p>
                      <a href="/best-time-for-destination-wedding-near-mumbai-igatpuri" className="btn sendform-btn">Read More</a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img src="/assets/img/1.webp" alt="NRI Wedding in India: How to Plan a Destination Wedding at Touchwood Bliss From Abroad" className="card-img-top object-fit-cover" style={{ height: "300px" }} loading="lazy" />
                    <div className="card-body">
                      <h5 className="card-title">NRI Wedding in India: How to Plan a Destination Wedding at Touchwood Bliss From Abroad</h5>
                      <p className="card-text text-muted">Planning an NRI wedding in India? Plan it from abroad at Touchwood Bliss, Igatpuri near Mumbai: timeline, checklist, stay and pure veg food.</p>
                      <a href="/nri-destination-wedding-in-india-touchwood-bliss" className="btn sendform-btn">Read More</a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img src="/assets/img/blogs/bridal-villa-3.jpg" alt="Why Choose Touchwood Bliss as Your Destination Wedding Resort Near Mumbai" className="card-img-top object-fit-cover" style={{ height: "300px" }} loading="lazy" />
                    <div className="card-body">
                      <h5 className="card-title">Why Choose Touchwood Bliss as Your Destination Wedding Resort Near Mumbai</h5>
                      <p className="card-text text-muted">Pure veg kitchen, luxury stay, mountain views and every wedding function at one resort. 9 reasons couples choose Touchwood Bliss in Igatpuri.</p>
                      <a href="/why-choose-touchwood-bliss-best-destination-wedding-resort" className="btn sendform-btn">Read More</a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img src="/assets/img/weddings/mahawedding.jpg" alt="How to Host a Wedding That Reflects Both Families' Cultures and Traditions" className="card-img-top object-fit-cover" style={{ height: "300px" }} loading="lazy" />
                    <div className="card-body">
                      <h5 className="card-title">How to Host a Wedding That Reflects Both Families&apos; Cultures and Traditions</h5>
                      <p className="card-text text-muted">Blend two families&apos; rituals, food and ceremonies at Touchwood Bliss, a destination wedding resort in Igatpuri near Mumbai.</p>
                      <a href="/cultural-traditional-weddings-at-touchwood-bliss" className="btn sendform-btn">Read More</a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img src="/assets/img/blog1.jpg" alt="Resort Wedding vs Traditional City Wedding: Why Touchwood Bliss Is the Perfect Destination" className="card-img-top object-fit-cover" style={{ height: "300px" }} loading="lazy" />
                    <div className="card-body">
                      <h5 className="card-title">Resort Wedding vs Traditional City Wedding: Why Touchwood Bliss Is the Perfect Destination</h5>
                      <p className="card-text text-muted">Compare a city banquet with a resort wedding at Touchwood Bliss, a luxury wedding venue near Mumbai and Nashik.</p>
                      <a href="/resort-wedding-vs-city-wedding-touchwood-bliss" className="btn sendform-btn">Read More</a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img decoding="async" src="/assets/img/tentlawn.jpg" className="card-img-top object-fit-cover" style={{ height: "300px" }} alt="Winter Wedding Decor Ideas for a Magical Celebration" loading="lazy" />
                    <div className="card-body bg-transparent">
                      <h5 className="card-title">Winter Wedding D&eacute;cor Ideas for a Magical Celebration</h5>
                      <p className="card-text text-muted">Fairy lights, warm palettes, marigolds and cosy corners. Winter wedding decor ideas that work beautifully with the hills of Igatpuri.</p>
                      <a href="/winter-wedding-decor-ideas-for-a-magical-celebration" className="btn sendform-btn">Read More</a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img decoding="async" src="/assets/img/blogs/bridal-villa-1.jpg" className="card-img-top object-fit-cover" style={{ height: "300px" }} alt="Bridal Villa at Touchwood Bliss Igatpuri" loading="lazy" />
                    <div className="card-body bg-transparent">
                      <h5 className="card-title">Give Your Bride a Special Beginning at the Bridal Villa at Touchwood Bliss</h5>
                      <p className="card-text text-muted">A calm, nature-led space for the bride and her family, with a bridal closet, bathtub and room for her closest people.</p>
                      <a href="/give-your-bride-a-special-beginning-at-the-bridal-villa-at-touchwood-bliss" className="btn sendform-btn">Read More</a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img decoding="async" src="/assets/img/blogs/guest-stay-1.jpg" className="card-img-top object-fit-cover" style={{ height: "300px" }} alt="Wedding guest accommodation at Touchwood Bliss" loading="lazy" />
                    <div className="card-body bg-transparent">
                      <h5 className="card-title">Wedding Accommodation: How to Make Your Guests Feel at Home</h5>
                      <p className="card-text text-muted">Glamping tents, courtyard villas and Farmsyde villa rooms, plus simple tips to keep every guest comfortable.</p>
                      <a href="/wedding-accommodation-how-to-make-your-guests-feel-at-home" className="btn sendform-btn">Read More</a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img decoding="async" src="/assets/img/farmside.jpg" className="card-img-top object-fit-cover" style={{ height: "300px" }} alt="Monsoon Wedding Resort in Igatpuri" loading="lazy" />
                    <div className="card-body bg-transparent">
                      <h5 className="card-title">Monsoon Wedding Resort in Igatpuri: Rain, Mist and a Wedding to Remember</h5>
                      <p className="card-text text-muted">Why the hills turn magical in the rains, what a rain-ready venue needs, and how to plan a monsoon wedding day with a Plan B.</p>
                      <a href="/monsoon-wedding-resort-in-igatpuri-touchwood-bliss" className="btn sendform-btn">Read More</a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img decoding="async" src="/assets/img/slider1.jpeg" className="card-img-top object-fit-cover" style={{ height: "300px" }} alt="Igatpuri vs Goa destination wedding" loading="lazy" />
                    <div className="card-body bg-transparent">
                      <h5 className="card-title">Why Couples Are Choosing Igatpuri Over Goa for Destination Weddings Near Mumbai</h5>
                      <p className="card-text text-muted">An honest comparison of travel, food, guest comfort and rituals, and who should pick which.</p>
                      <a href="/igatpuri-vs-goa-destination-wedding-near-mumbai" className="btn sendform-btn">Read More</a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img
                      decoding="async"
                      src="/assets/img/banners/vowbanner.jpg"
                      className="card-img-top object-fit-cover"
                      style={{ height: "300px" }}
                      alt="This Wedding Season, Say &apos;I Do&apos; in the Beautiful Hills of Touchwood Bliss"
                      loading="lazy"
                    />
                    <div className="card-body bg-transparent">
                      <h5 className="card-title">This Wedding Season, Say &lsquo;I Do&rsquo; in the Beautiful Hills of Touchwood Bliss</h5>
                      <p className="card-text text-muted">
                        Fresh air, open skies and mountain views. Discover why couples are choosing the hills of Igatpuri for a calm, beautiful and deeply personal destination wedding.
                      </p>
                      <a href="/say-i-do-in-the-beautiful-hills-of-touchwood-bliss" className="btn sendform-btn">
                        Read More
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img
                      decoding="async"
                      src="/assets/img/slider3.jpeg"
                      className="card-img-top object-fit-cover"
                      style={{ height: "300px" }}
                      alt="Make This Wedding Season Unforgettable with Touchwood Bliss Resort, Igatpuri"
                      loading="lazy"
                    />
                    <div className="card-body bg-transparent">
                      <h5 className="card-title">Make This Wedding Season Unforgettable with Touchwood Bliss Resort, Igatpuri</h5>
                      <p className="card-text text-muted">
                        Venue, stay, pure veg food and planning in one place. A simple guide to a stress-free destination wedding near Mumbai.
                      </p>
                      <a href="/make-this-wedding-season-unforgettable-touchwood-bliss-resort-igatpuri" className="btn sendform-btn">
                        Read More
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img
                      decoding="async"
                      src="/assets/img/best-wedding-resort-near-mumbai.jpeg"
                      className="card-img-top object-fit-cover"
                      style={{ height: "300px" }}
                      alt="Your Dream Wedding Awaits: Celebrate This Season at Touchwood Bliss"
                      loading="lazy"
                    />
                    <div className="card-body bg-transparent">
                      <h5 className="card-title">Your Dream Wedding Awaits: Celebrate This Season at Touchwood Bliss</h5>
                      <p className="card-text text-muted">
                        Imagine your wedding day by the mountains, then make it real. Plan a heartcrafted celebration shaped around your story and your families.
                      </p>
                      <a href="/your-dream-wedding-awaits-celebrate-this-season-at-touchwood-bliss" className="btn sendform-btn">
                        Read More
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img
                      decoding="async"
                      src="/assets/img/weddings/weddingbanner.webp"
                      className="card-img-top object-fit-cover"
                      style={{ height: "300px" }}
                      alt="Best Mountain Wedding Resort Near Mumbai: A Guide to Hill Weddings in the Sahyadris"
                      loading="lazy"
                    />
                    <div className="card-body bg-transparent">
                      <h5 className="card-title">
                        Best Mountain Wedding Resort Near Mumbai: A Guide to Hill Weddings in the Sahyadris
                      </h5>
                      <p className="card-text text-muted">
                        Ask couples what they picture for a destination wedding and most say pheras in the
                        open air with hills behind the mandap. Here is how the hill destinations near Mumbai
                        compare, what a mountain wedding resort must get right, and how to plan around the
                        season and the light.
                      </p>
                      <a href="/best-mountain-wedding-resort-near-mumbai" className="btn sendform-btn">
                        Read More
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img
                      decoding="async"
                      src="/assets/img/venuebanner.jpg"
                      className="card-img-top object-fit-cover"
                      style={{ height: "300px" }}
                      alt="Best Wedding Venues in Igatpuri: A Function-by-Function Guide for Haldi, Sangeet, Pheras and More"
                      loading="lazy"
                    />
                    <div className="card-body bg-transparent">
                      <h5 className="card-title">
                        Best Wedding Venues in Igatpuri: A Function-by-Function Guide for Haldi, Sangeet,
                        Pheras and More
                      </h5>
                      <p className="card-text text-muted">
                        An Indian wedding is not one event. It is a Haldi in the morning, a Mehendi in the
                        afternoon, a Sangeet that runs late, pheras timed to a muhurat and a reception for
                        everyone you have ever met. Here is how to choose the right venue for each function.
                      </p>
                      <a href="/best-wedding-venue-in-igatpuri" className="btn sendform-btn">
                        Read More
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img
                      decoding="async"
                      src="/assets/img/slider2.jpeg"
                      className="card-img-top object-fit-cover"
                      style={{ height: "300px" }}
                      alt="Fairytale Destination Wedding in Igatpuri: Venues, Views & Vows at Touchwood Bliss"
                      loading="lazy"
                    />
                    <div className="card-body bg-transparent">
                      <h5 className="card-title">
                        {"Fairytale Destination Wedding in Igatpuri: Venues, Views & Vows at Touchwood Bliss"}
                      </h5>
                      <p className="card-text text-muted">
                        Every couple imagines a wedding that feels like a story: open skies, warm lights,
                        family gathered close and a setting that makes every photograph look like a page from
                        a fairytale. If you are searching for the best destination wedding resort in Igatpuri.
                      </p>
                      <a
                        href="/fairytale-destination-wedding-igatpuri-touchwood-bliss"
                        className="btn sendform-btn"
                      >
                        Read More
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img
                      decoding="async"
                      src="/assets/img/slider1.jpeg"
                      className="card-img-top object-fit-cover"
                      style={{ height: "300px" }}
                      alt="Where Dreams Meet the Mountains: A Fairytale Destination Wedding Near Mumbai"
                      loading="lazy"
                    />
                    <div className="card-body bg-transparent">
                      <h5 className="card-title">
                        Where Dreams Meet the Mountains: A Fairytale Destination Wedding Near Mumbai
                      </h5>
                      <p className="card-text text-muted">
                        Discover a fairytale destination wedding near Mumbai at Touchwood Bliss Igatpuri,
                        surrounded by majestic mountains, nature, beautiful venues, and unforgettable
                        celebrations.
                      </p>
                      <a href="/where-dreams-meet-the-mountains" className="btn sendform-btn">
                        Read More
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img
                      decoding="async"
                      src="/assets/img/slider3.jpeg"
                      className="card-img-top object-fit-cover"
                      style={{ height: "300px" }}
                      alt="Where Forever Begins: A Magical Mountain Wedding Near Mumbai at Touchwood Bliss"
                      loading="lazy"
                    />
                    <div className="card-body bg-transparent">
                      <h5 className="card-title">
                        Where Forever Begins: A Magical Mountain Wedding Near Mumbai at Touchwood Bliss
                      </h5>
                      <p className="card-text text-muted">
                        Celebrate your forever at Touchwood Bliss Igatpuri with a magical mountain wedding
                        near Mumbai surrounded by nature, scenic views, beautiful venues, and unforgettable
                        moments.
                      </p>
                      <a
                        href="/where-forever-begins-magical-mountain-wedding-near-mumbai"
                        className="btn sendform-btn"
                      >
                        Read More
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img
                      decoding="async"
                      src="/assets/img/reception.jpg"
                      className="card-img-top object-fit-cover"
                      style={{ height: "300px" }}
                      alt="How to Choose the Perfect Destination Wedding Venue Near Mumbai in 2026"
                      loading="lazy"
                    />
                    <div className="card-body bg-transparent">
                      <h5 className="card-title">
                        How to Choose the Perfect Destination Wedding Venue Near Mumbai in 2026
                      </h5>
                      <p className="card-text text-muted">
                        Learn how to choose the perfect destination wedding venue near Mumbai. Discover key
                        factors like location, budget, guest comfort, and why Igatpuri is ideal.
                      </p>
                      <a href="/destination-wedding-venue-near-mumbai" className="btn sendform-btn">
                        Read More
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img
                      decoding="async"
                      src="/assets/img/tentlawn.jpg"
                      className="card-img-top object-fit-cover"
                      style={{ height: "300px" }}
                      alt="Destination Wedding Resort Near Mumbai | Wedding by the Mountains at Touchwood Bliss"
                      loading="lazy"
                    />
                    <div className="card-body bg-transparent">
                      <h5 className="card-title">
                        Destination Wedding Resort Near Mumbai | Wedding by the Mountains at Touchwood Bliss
                      </h5>
                      <p className="card-text text-muted">
                        Plan your dream wedding by the mountains at Touchwood Bliss Igatpuri. A beautiful
                        destination wedding resort near Mumbai with stunning views, wedding venues,
                        accommodations, and unforgettable celebrations
                      </p>
                      <a
                        href="/best-fairytale-destination-wedding-resort-near-mumbai"
                        className="btn sendform-btn"
                      >
                        Read More
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img
                      decoding="async"
                      src="/assets/img/slider1.jpeg"
                      className="card-img-top object-fit-cover"
                      style={{ height: "300px" }}
                      alt="Fairytale Weddings at Touchwood Bliss with Mountain View"
                      loading="lazy"
                    />
                    <div className="card-body bg-transparent">
                      <h5 className="card-title">Fairytale Weddings at Touchwood Bliss with Mountain View</h5>
                      <p className="card-text text-muted">
                        Discover why Mumbai couples are choosing mountain weddings over traditional ballrooms.
                        Explore Touchwood Bliss, a scenic destination wedding venue near Mumbai with
                        breathtaking views and unforgettable celebrations.
                      </p>
                      <a
                        href="/destination-wedding-resort-in-igatpuri-mountian-view"
                        className="btn sendform-btn"
                      >
                        Read More
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img
                      decoding="async"
                      src="/assets/img/blog1.jpg"
                      className="card-img-top object-fit-cover"
                      style={{ height: "300px" }}
                      alt="Best Wedding Resorts Near Mumbai"
                      loading="lazy"
                    />
                    <div className="card-body bg-transparent">
                      <h5 className="card-title">Best Wedding Resorts Near Mumbai</h5>
                      <p className="card-text text-muted">
                        Looking for the best wedding resort near Mumbai? Discover Touchwood Bliss Igatpuri, a
                        scenic destination wedding resort offering mountain views, luxury stays, elegant
                        venues, and unforgettable celebrations for your special day.
                      </p>
                      <a href="/low-budget-wedding-resort-in-igatpuri" className="btn sendform-btn">
                        Read More
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img
                      decoding="async"
                      src="/assets/img/classic/grand-entry1.jpeg"
                      className="card-img-top object-fit-cover"
                      style={{ height: "300px" }}
                      alt="A Place That Feels Like Your Love Story — Touchwood Bliss, Igatpuri"
                      loading="lazy"
                    />
                    <div className="card-body bg-transparent">
                      <h5 className="card-title">
                        A Place That Feels Like Your Love Story — Touchwood Bliss, Igatpuri
                      </h5>
                      <p className="card-text text-muted">
                        At Touchwood Bliss by Fairytale Weddings, your wedding doesn’t begin with décor or
                        rituals—it begins with a feeling. The kind you get when you arrive, pause for a
                        moment, and just know this is where it’s meant to happen. If you’ve been searching for
                        the best destination wedding resorts near Mumbai, this is where it stops feeling like
                        a checklist… and starts feeling like something deeply personal.
                      </p>
                      <a href="/best-destination-wedding-resorts-near-mumbai" className="btn sendform-btn">
                        Read More
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img
                      decoding="async"
                      src="/assets/img/best-wedding-resort-near-mumbai.jpeg"
                      className="card-img-top object-fit-cover"
                      style={{ height: "300px" }}
                      alt="Why Igatpuri Is the Perfect Destination for Weddings Near Mumbai"
                      loading="lazy"
                    />
                    <div className="card-body bg-transparent">
                      <h5 className="card-title">
                        Why Igatpuri Is the Perfect Destination for Weddings Near Mumbai
                      </h5>
                      <p className="card-text text-muted">
                        In recent years, many couples have started choosing destination weddings near Mumbai
                        instead of traditional city banquet weddings. Families want celebrations that feel
                        intimate, beautiful, and memorable rather than rushed events in crowded venues.
                      </p>
                      <a href="/igatpuri-perfect-for-destination-wedding" className="btn sendform-btn">
                        Read More
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img
                      decoding="async"
                      src="/assets/img/slider4.jpeg"
                      className="card-img-top object-fit-cover"
                      style={{ height: "300px" }}
                      alt="Best Wedding Resort Near Mumbai-Touchwood Bliss "
                      loading="lazy"
                    />
                    <div className="card-body bg-transparent">
                      <h5 className="card-title">Best Wedding Resort Near Mumbai-Touchwood Bliss</h5>
                      <p className="card-text text-muted">
                        If you are dreaming of a fairytale destination wedding near Mumbai, surrounded by
                        mountains, fresh air, and nature, then Touchwood Bliss is one of the best wedding
                        resorts near Mumbai.
                      </p>
                      <a href="/destination-wedding-resorts-near-mumbai" className="btn sendform-btn">
                        Read More
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img
                      decoding="async"
                      src="/assets/img/weddingm/muhurt-banner.png"
                      className="card-img-top object-fit-cover"
                      style={{ height: "300px" }}
                      alt="2026 Wedding Muhurat Dates "
                      loading="lazy"
                    />
                    <div className="card-body bg-transparent">
                      <h5 className="card-title">2026 Wedding Muhurat Dates</h5>
                      <p className="card-text text-muted">
                        If you are searching for Wedding Muhurat 2026, Shubh Vivah Dates 2026, or the best
                        wedding venue near Mumbai for muhurat weddings, you are at the right place.
                      </p>
                      <a href="/2026-hindu-wedding-dates-with-shubh-muhurat" className="btn sendform-btn">
                        Read More
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img
                      decoding="async"
                      src="/assets/img/crafted/crafted_haldi2.jpeg"
                      className="card-img-top object-fit-cover"
                      style={{ height: "300px" }}
                      alt="Dos and Don’ts While Planning a Destination Wedding"
                      loading="lazy"
                    />
                    <div className="card-body bg-transparent">
                      <h5 className="card-title">Dos and Don’ts While Planning a Destination Wedding</h5>
                      <p className="card-text text-muted">
                        A destination wedding is not just about a beautiful location. It is about creating an
                        unforgettable wedding experience where love, families, rituals, and memories come
                        together effortlessly. While the idea of a fairytale destination wedding sounds
                        magical, planning it requires clarity, foresight, and the right decisions at the right
                        time.
                      </p>
                      <a href="/dos-and-donts-of-planning-a-destination-wedding" className="btn sendform-btn">
                        Read More
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img
                      decoding="async"
                      src="/assets/img/banners/vowbanner.jpg"
                      className="card-img-top object-fit-cover"
                      style={{ height: "300px" }}
                      alt="Where Love Meets the Mountains: A Fairytale Wedding Near Mumbai"
                      loading="lazy"
                    />
                    <div className="card-body bg-transparent">
                      <h5 className="card-title">
                        Where Love Meets the Mountains: A Fairytale Wedding Near Mumbai
                      </h5>
                      <p className="card-text text-muted">
                        A wedding surrounded by hills, fresh air, open skies, and nature feels different. It
                        slows everyone down.
                      </p>
                      <a href="/best-wedding-resorts-near-mumbai" className="btn sendform-btn">
                        Read More
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img
                      decoding="async"
                      src="/assets/img/banners/classic_weddings.webp"
                      className="card-img-top object-fit-cover"
                      style={{ height: "300px" }}
                      alt="Fairytale Weddings by the Mountains"
                      loading="lazy"
                    />
                    <div className="card-body bg-transparent">
                      <h5 className="card-title">Fairytale Weddings by the Mountains</h5>
                      <p className="card-text text-muted">
                        Where Nature Becomes the Most Beautiful Witness to Your Love
                      </p>
                      <a href="/fairytale-weddings-by-the-mountains" className="btn sendform-btn">
                        Read More
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img
                      decoding="async"
                      src="/assets/img/best-wedding-resort-near-mumbai.jpeg"
                      className="card-img-top object-fit-cover"
                      style={{ height: "300px" }}
                      alt="Top Reasons Touchwood Bliss Is the Perfect Pure Veg Wedding Venue"
                      loading="lazy"
                    />
                    <div className="card-body bg-transparent">
                      <h5 className="card-title">
                        Top Reasons Touchwood Bliss Is the Perfect Pure Veg Wedding Venue
                      </h5>
                      <p className="card-text text-muted">
                        A wedding is more than rituals and celebrations — it is a promise, a union of
                        families, and a moment that stays alive in memories forever.
                      </p>
                      <a
                        href="/top-reasons-touchwood-bliss-perfect-pure-veg-wedding-venue"
                        className="btn sendform-btn"
                      >
                        Read More
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                  <div className="card shadow bg-transparent rounded-4 border-0 h-100">
                    <img
                      decoding="async"
                      src="/assets/img/banners/why_igatpuri.jpg"
                      className="card-img-top object-fit-cover"
                      style={{ height: "300px" }}
                      alt="Best Wedding Destinations Near Mumbai for a Dream Celebration"
                      loading="lazy"
                    />
                    <div className="card-body bg-transparent">
                      <h5 className="card-title">
                        Best Wedding Destinations Near Mumbai for a Dream Celebration
                      </h5>
                      <p className="card-text text-muted">
                        Explore the most beautiful and scenic wedding destinations near Mumbai, perfect for
                        your dream celebration.
                      </p>
                      <a href="/best-wedding-destinations-near-mumbai" className="btn sendform-btn">
                        Read More
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <BlogPager targetId="blog-grid" perPage={6} />
            </div>
          </section>
          <div className="whatsapp">
            <a
              href="https://api.whatsapp.com/send?phone=917030060422&text=Hi, I would like to discuss further on the services offered by your Resort. Kindly Connect - Thanks"
              target="_blank"
              rel="noreferrer"
            >
              <img
                decoding="async"
                src="/assets/img/whatsapp.png"
                loading="lazy"
                width={60}
                height={60}
                alt="whatsapp icon"
                className="img-fluid"
              />
            </a>
          </div>
          <FooterAbout />
        </main>
      </div>
    </>
  );
}
