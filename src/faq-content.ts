import type { AccordionItem } from "./home-content";

type Faq = AccordionItem & { id: string; answer: readonly (string | readonly string[])[] };
type FaqCategory = { id: string; title: string; items: readonly Faq[] };

export const faqCategories: readonly FaqCategory[] = [
  {
    id: "about-the-studio",
    title: "About the Studio",
    items: [
      {
        id: "what-makes-nkb-shot-fifty-different-from-other-podcast-studios-in-hsr-layout",
        title: "What makes NKB Shot Fifty different from other podcast studios in HSR Layout?",
        answer: [
          "Our founders bring decades of combined experience in marketing, journalism, content creation, media and interior design. That means we can help you decide both what to say and how your brand should look on camera.",
          "Our HSR Layout studio in Bangalore has an acoustically treated podcast room, modular backdrops, curated furniture and props. You can book the space on its own or add production support.",
        ],
      },
      {
        id: "what-is-a-design-led-content-creation-studio",
        title: "What is a design-led content creation studio?",
        answer: [
          "A design-led content studio brings the principles of interior design and visual storytelling into content production. At NKB Shot Fifty, every shooting space has been thoughtfully designed with attention to colour palettes, textures, furniture, lighting, proportions and composition to create visually distinctive settings for different brands and personalities.",
        ],
      },
      {
        id: "can-i-customise-the-studio-setup-to-match-my-brand-identity",
        title: "Can I customise the studio setup to match my brand identity?",
        answer: [
          "Absolutely. With an interior designer as one of our founders, set design and visual aesthetics are integral to our studio experience. Our modular backdrops, movable furniture, curated props, lighting and digital branding options allow us to customise the setup to reflect your brand's personality, colour palette and creative direction. Bespoke set design can also be explored at an additional cost.",
        ],
      },
      {
        id: "can-you-help-create-a-signature-visual-identity-for-my-podcast-or-video-series",
        title: "Can you help create a signature visual identity for my podcast or video series?",
        answer: [
          "Yes. With in-house expertise in interior design and marketing, we can help develop a distinctive visual identity for your content through customised set styling, furniture selection, colour combinations, props and branding elements. This helps maintain visual consistency and build recognition across episodes.",
        ],
      },
    ],
  },
  {
    id: "location-accessibility",
    title: "Location & Accessibility",
    items: [
      {
        id: "where-is-nkb-shot-fifty-located-in-hsr-layout-bangalore",
        title: "Where is NKB Shot Fifty located in HSR Layout, Bangalore?",
        answer: [
          "NKB Shot Fifty is located in the heart of HSR Layout, one of Bangalore’s most vibrant startup and business hubs. Situated near 19th Main Road, our studio is easily accessible to founders, marketing teams, agencies and content creators travelling from Koramangala, Indiranagar, Sarjapur Road, Bellandur, BTM Layout, Electronic City and other parts of Bangalore.",
        ],
      },
      {
        id: "why-choose-a-content-creation-studio-in-hsr-layout-bangalore",
        title: "Why choose a content creation studio in HSR Layout, Bangalore?",
        answer: [
          "HSR Layout is one of Bangalore's most vibrant startup and entrepreneurial hubs, home to numerous startups, technology companies, co-working spaces and marketing agencies. Having a professionally equipped content studio like NKB Shot Fifty within the neighbourhood makes it convenient for busy founders and marketing teams to plan regular shoots, reduce travel time and maintain a consistent content creation schedule.",
        ],
      },
      {
        id: "is-there-a-content-creation-studio-near-the-co-working-spaces-in-hsr-layout",
        title: "Is there a content creation studio near the co-working spaces in HSR Layout?",
        answer: [
          "Yes! If you're building a startup in HSR, you don't have to leave the neighbourhood to build your personal brand.",
          "Nestled among startups, buzzing cafés and co-working spaces near 19th Main Road, NKB Shot Fifty is your neighbourhood content and podcast studio. Step out for a coffee, a founder meeting or perhaps your next podcast recording.",
        ],
      },
      {
        id: "is-parking-available-at-the-studio",
        title: "Is parking available at the studio?",
        answer: [
          "Limited parking may be available around the studio premises. Please ensure that your vehicles do not obstruct entrances, gates or neighbouring properties. Generator parking in front of the studio is prohibited.",
        ],
      },
    ],
  },
  {
    id: "podcast-production",
    title: "Podcast Production",
    items: [
      {
        id: "is-the-podcast-studio-acoustically-treated",
        title: "Is the podcast studio acoustically treated?",
        answer: [
          "Yes. An acoustics professional with decades of experience designed the room’s acoustic treatment. Its multi-layered construction helps limit outside noise, while specialised materials reduce sound reflections and reverberation so speech sounds clearer.",
          "We also considered the air conditioner’s operating noise level, measured in decibels (dB), when selecting and installing the unit to keep background noise low during recordings.",
        ],
      },
      {
        id: "how-many-people-can-participate-in-a-podcast-recording",
        title: "How many people can participate in a podcast recording?",
        answer: [
          "Our podcast studio can accommodate different recording formats, including solo podcasts, one-on-one interviews and multi-person conversations. The recommended number of participants depends on the seating arrangement, camera angles, microphone requirements and preferred backdrop. Share your recording format with us, and our team will recommend the most suitable setup.",
        ],
      },
      {
        id: "do-you-offer-end-to-end-podcast-production-and-video-editing-services",
        title: "Do you offer end-to-end podcast production and video editing services?",
        answer: [
          "Yes. NKB Shot Fifty offers end-to-end podcast production services, including content guidance, podcast hosting, set styling, multi-camera recording, professional lighting, audio recording and post-production. We can also help repurpose your long-form podcast episodes into short-form reels, teasers, promotional videos and social media content.",
        ],
      },
      {
        id: "can-startup-founders-host-industry-experts-and-business-leaders-for-a-branded-podcast-series",
        title: "Can startup founders host industry experts and business leaders for a branded podcast series?",
        answer: [
          "Yes. NKB Shot Fifty’s acoustically treated podcast room and professionally designed sets provide an ideal environment for hosting industry leaders, customers, investors and subject matter experts. We can also support podcast conceptualisation, guest conversations, hosting, production and content repurposing.",
        ],
      },
    ],
  },
  {
    id: "video-photography",
    title: "Video & Photography",
    items: [
      {
        id: "where-can-i-shoot-ugc-ads-and-performance-marketing-videos-in-bangalore",
        title: "Where can I shoot UGC ads and performance marketing videos in Bangalore?",
        answer: [
          "NKB Shot Fifty in HSR Layout, Bangalore, offers versatile shooting spaces for UGC ads, Meta ads, product demonstrations, influencer-led campaigns and performance marketing videos. With multiple backdrops, professional lighting, teleprompter support and experienced videographers, brands and marketing agencies can produce multiple ad creatives, experiment with different hooks and capture creative variations in a single shoot.",
        ],
      },
      {
        id: "does-nkb-shot-fifty-offer-multiple-backdrops-for-instagram-reels-and-youtube-shorts",
        title: "Does NKB Shot Fifty offer multiple backdrops for Instagram Reels and YouTube Shorts?",
        answer: [
          "Yes. NKB Shot Fifty’s design-led studio offers 15–20 backdrop possibilities through a combination of modular sets, textured walls, curated furniture, decorative props, plants, lamps and interchangeable styling elements. Whether you're looking for a contemporary office, a relaxed lounge or a minimalist setting, you can create multiple visual looks within a single shoot.",
        ],
      },
      {
        id: "can-i-shoot-15-20-performance-marketing-videos-in-a-single-day",
        title: "Can I shoot 15–20 performance marketing videos in a single day?",
        answer: [
          "Yes, shooting 15–20 short-form performance marketing videos in a single day is possible, depending on the length of the scripts, number of artists, setup changes and creative complexity. NKB Shot Fifty’s modular backdrops, teleprompter support and professional production team facilitate efficient batch shooting, helping brands maximise their content output during a full-day booking.",
        ],
      },
      {
        id: "is-the-studio-suitable-for-product-photography-and-fashion-shoots",
        title: "Is the studio suitable for product photography and fashion shoots?",
        answer: [
          "Absolutely. NKB Shot Fifty’s design-led spaces, textured backdrops, curated furniture, premium props and flexible lighting setups make the studio suitable for product photography, fashion shoots, e-commerce catalogues, lifestyle photography, lookbooks and brand campaigns. We also have a dedicated makeup and changing room for models and artists.",
        ],
      },
      {
        id: "is-the-studio-suitable-for-corporate-interviews-and-talking-head-videos",
        title: "Is the studio suitable for corporate interviews and talking-head videos?",
        answer: [
          "Yes. Our studio offers multiple professional settings, including office-style setups, executive desks, meeting tables, contemporary lounges and minimalist backdrops. These are ideal for corporate interviews, leadership communication, founder videos, thought leadership content, employer branding, training videos and talking-head presentations. Teleprompters and professional production support are also available.",
        ],
      },
      {
        id: "can-i-conduct-a-food-or-beverage-shoot",
        title: "Can I conduct a food or beverage shoot?",
        answer: [
          "Yes. Shoots involving potential spills, stains or residue require prior written approval and adequate protective covering.",
        ],
      },
    ],
  },
  {
    id: "for-startups-brands",
    title: "For Startups & Brands",
    items: [
      {
        id: "where-can-startups-shoot-professional-marketing-videos-in-hsr-layout-bangalore",
        title: "Where can startups shoot professional marketing videos in HSR Layout, Bangalore?",
        answer: [
          "Located in the heart of Bangalore's startup ecosystem, NKB Shot Fifty offers a dedicated content creation space for startups and their marketing teams. From product explainers and founder-led videos to UGC ads, performance marketing creatives and branded podcasts, startups can create multiple content formats under one roof.",
        ],
      },
      {
        id: "can-startups-use-nkb-shot-fifty-as-their-extended-content-production-studio",
        title: "Can startups use NKB Shot Fifty as their extended content production studio?",
        answer: [
          "Absolutely. Startups can access NKB Shot Fifty’s professionally designed studio, production equipment, experienced videographers and post-production support without investing in their own in-house studio infrastructure. We offer flexible recurring shoot packages to support weekly and monthly content requirements.",
        ],
      },
      {
        id: "can-saas-and-technology-startups-shoot-product-demos-and-educational-videos-at-your-studio",
        title: "Can SaaS and technology startups shoot product demos and educational videos at your studio?",
        answer: [
          "Yes. NKB Shot Fifty’s office-style setups, presentation screens, teleprompters, modular backdrops and professional audio-visual equipment make the studio suitable for SaaS product explainers, product demonstrations, customer testimonials, educational videos, webinars and industry thought leadership content.",
        ],
      },
      {
        id: "can-startups-shoot-employer-branding-and-recruitment-videos-at-nkb-shot-fifty",
        title: "Can startups shoot employer branding and recruitment videos at NKB Shot Fifty?",
        answer: [
          "Yes. Startups can shoot leadership interviews, employee testimonials, hiring campaigns, workplace culture videos and founder stories at our studio. NKB Shot Fifty’s versatile office-style and contemporary settings allow businesses to create professional employer branding content for LinkedIn, careers pages and social media.",
        ],
      },
      {
        id: "can-startup-marketing-teams-shoot-a-months-worth-of-social-media-content-in-a-single-day",
        title: "Can startup marketing teams shoot a month's worth of social media content in a single day?",
        answer: [
          "It depends on how often you publish and how complex each video is. For example, if you post twice a week, you could plan eight videos for four weeks. Prepare your scripts in advance and group recordings by backdrop to make the most of your shoot day.",
        ],
      },
      {
        id: "can-early-stage-startups-create-professional-marketing-content-without-investing-in-an-in-house-production-team",
        title: "Can early-stage startups create professional marketing content without investing in an in-house production team?",
        answer: [
          "Yes. NKB Shot Fifty provides startups with access to professionally designed shooting spaces, production equipment, videographers, editors and marketing expertise on demand. Our flexible packages allow startups to scale their content production based on their business requirements and marketing budgets.",
        ],
      },
      {
        id: "where-can-startup-founders-in-hsr-layout-record-investor-presentations-and-founder-stories",
        title: "Where can startup founders in HSR Layout record investor presentations and founder stories?",
        answer: [
          "NKB Shot Fifty offers professional settings for recording founder stories, investor presentations, business pitches, product launches and company vision videos. Our team can also provide guidance on storytelling, messaging and presentation to help founders communicate their business ideas effectively.",
        ],
      },
    ],
  },
  {
    id: "personal-branding-marketing",
    title: "Personal Branding & Marketing",
    items: [
      {
        id: "where-can-founders-and-entrepreneurs-shoot-personal-branding-videos-in-bangalore",
        title: "Where can founders and entrepreneurs shoot personal branding videos in Bangalore?",
        answer: [
          "NKB Shot Fifty offers dedicated personal branding packages for founders, entrepreneurs, business owners and industry professionals. Our Founder Spotlight Package combines pre-shoot content guidance, marketing mentorship, professionally designed sets, high-quality video production and post-production. We help you turn your expertise, experiences and perspectives into ready-to-publish content for LinkedIn, Instagram and YouTube Shorts.",
        ],
      },
      {
        id: "how-can-a-podcast-help-me-build-my-personal-brand-as-a-startup-founder",
        title: "How can a podcast help me build my personal brand as a startup founder?",
        answer: [
          "A podcast gives customers, investors and future employees a chance to hear how you think. At our HSR Layout studio, we can help you turn a business decision, a customer problem or a lesson from building your company into a conversation and short clips for social media.",
        ],
      },
      {
        id: "can-you-help-me-decide-what-content-to-create-for-my-personal-brand-or-business",
        title: "Can you help me decide what content to create for my personal brand or business?",
        answer: [
          "Yes. One of our co-founders brings over 18 years of experience across journalism, advertising, digital marketing and brand management, including leadership roles at Dabur and Tata nexarc. We offer content guidance to help you identify relevant themes, audience interests, storytelling angles and key messages before stepping in front of the camera.",
        ],
      },
      {
        id: "i-want-to-start-creating-content-but-have-no-experience-in-front-of-the-camera-can-you-help",
        title: "I want to start creating content but have no experience in front of the camera. Can you help?",
        answer: [
          "Absolutely. We work with first-time content creators, founders and working professionals who want to build their digital presence. Our team can assist with content preparation, talking points, interview-led formats, teleprompter support and on-camera guidance to make the recording experience comfortable and natural.",
        ],
      },
      {
        id: "can-you-help-me-create-content-through-an-interview-instead-of-making-me-memorise-scripts",
        title: "Can you help me create content through an interview instead of making me memorise scripts?",
        answer: [
          "Yes. Our co-founder’s background in journalism and experience in interviewing professionals allow us to offer a conversational approach to content creation. Through a guided interview, we help you articulate your experiences, expertise and perspectives, which can then be edited into engaging, short-form videos.",
        ],
      },
      {
        id: "does-nkb-shot-fifty-offer-marketing-consultation-along-with-video-production",
        title: "Does NKB Shot Fifty offer marketing consultation along with video production?",
        answer: [
          "Yes. As part of our customised content and personal branding packages, we offer marketing consultation covering positioning, target audience identification, content themes, storytelling and platform-specific content planning. These services can be customised based on your business objectives and stage of growth.",
        ],
      },
    ],
  },
  {
    id: "facilities-equipment",
    title: "Facilities & Equipment",
    items: [
      {
        id: "what-facilities-are-included-in-the-studio-rental",
        title: "What facilities are included in the studio rental?",
        answer: [
          "Depending on the space booked, your rental can include the following facilities.",
          [
            "Acoustically treated podcast room and modular shooting spaces",
            "Furniture, props, meeting tables and office-style tables",
            "TV screen for digital branding",
            "Makeup and changing room, mini pantry and separate washrooms",
            "Air conditioning, high-speed Wi-Fi and power backup",
          ],
          "Cameras, lighting, microphones, teleprompters and crew cost extra unless included in your package.",
        ],
      },
      {
        id: "does-the-studio-provide-professional-cameras-lighting-microphones-and-videographers",
        title: "Does the studio provide professional cameras, lighting, microphones and videographers?",
        answer: [
          "Yes. NKB Shot Fifty offers professional-grade Sony cameras, studio lighting, Shure podcast microphones, wireless microphones, teleprompters and other production equipment. We also provide access to experienced cinematographers, videographers and production assistants. You can choose from single-camera or multi-camera setups depending on your content format, production requirements and budget. Equipment and crew are subject to prior booking and availability.",
        ],
      },
      {
        id: "do-you-provide-teleprompters-and-green-screen-setups",
        title: "Do you provide teleprompters and green screen setups?",
        answer: [
          "Yes. We offer teleprompters, green screens and black backdrops for a variety of content production requirements. These are particularly useful for scripted presentations, educational videos, corporate communication, UGC ads and performance marketing creatives. These setups are available on request at an additional cost, subject to prior booking and availability.",
        ],
      },
      {
        id: "can-i-rent-the-studio-and-bring-my-own-production-team-and-equipment",
        title: "Can I rent the studio and bring my own production team and equipment?",
        answer: [
          "Yes. NKB Shot Fifty offers space-only studio rentals in HSR Layout, Bangalore, allowing brands, agencies and independent creators to bring their own cameras, lighting equipment and production teams. Studio rentals include access to furniture, props, air conditioning, Wi-Fi and power backup.",
        ],
      },
      {
        id: "can-i-access-all-areas-of-the-studio",
        title: "Can I access all areas of the studio?",
        answer: [
          "Access is restricted to the studio zones included in your booking.",
        ],
      },
      {
        id: "how-many-people-can-i-bring-to-the-studio",
        title: "How many people can I bring to the studio?",
        answer: [
          "Our studio is designed to accommodate 6–7 people, excluding NKB Shot Fifty staff. This includes crew, talent, clients and guests. The total headcount must be agreed upon at the time of booking.",
        ],
      },
      {
        id: "are-separate-washrooms-available",
        title: "Are separate washrooms available?",
        answer: [
          "Yes. Separate washrooms are available for men and women.",
        ],
      },
    ],
  },
  {
    id: "bookings-payments",
    title: "Bookings & Payments",
    items: [
      {
        id: "how-do-i-book-a-shoot-at-nkb-shot-fifty",
        title: "How do I book a shoot at NKB Shot Fifty?",
        answer: [
          "You can book a shoot by calling or WhatsApping us at +91 89047 52123 or by emailing us at team@nkbshotfifty.com. Share your preferred shoot date, duration, content format and production requirements. Our team will recommend a suitable setup based on your needs and share a customised quotation. Once we confirm availability, you can secure your slot with 100% advance payment.",
        ],
      },
      {
        id: "do-you-offer-bulk-booking-packages-for-brands-and-content-creators",
        title: "Do you offer bulk booking packages for brands and content creators?",
        answer: [
          "Yes. We offer customised bulk booking and recurring shoot packages for brands, marketing agencies, production houses, podcasters, influencers and content creators. Whether you're planning a weekly podcast series, monthly content calendar or regular performance marketing shoots, we can work out preferential pricing based on your booking frequency, duration and production requirements.",
        ],
      },
      {
        id: "can-i-tentatively-block-a-slot",
        title: "Can I tentatively block a slot?",
        answer: [
          "Studio slots are allocated on a first-confirmed basis. Your slot is secured only upon receipt of full payment.",
        ],
      },
      {
        id: "can-i-cancel-or-reschedule-my-booking",
        title: "Can I cancel or reschedule my booking?",
        answer: [
          "Confirmed bookings are non-refundable. We may offer studio credit depending on when you let us know.",
          [
            "24 hours or more before the shoot — We’ll consider your booking for studio credit.",
            "Less than 24 hours before the shoot — We may offer partial studio credit.",
            "No-show — No credit or refund.",
          ],
          "Rescheduling is subject to availability.",
        ],
      },
    ],
  },
  {
    id: "shoot-timings",
    title: "Shoot Timings",
    items: [
      {
        id: "when-does-my-studio-rental-time-begin",
        title: "When does my studio rental time begin?",
        answer: [
          "Your rental time begins at the scheduled call time, irrespective of when you or your team arrive.",
        ],
      },
      {
        id: "what-happens-if-i-arrive-late",
        title: "What happens if I arrive late?",
        answer: [
          "Your booking will end at the originally scheduled time. Delayed arrivals do not qualify for an extension.",
        ],
      },
      {
        id: "is-setup-and-pack-up-time-included-in-the-booking",
        title: "Is setup and pack-up time included in the booking?",
        answer: [
          "Yes. Please account for setup, makeup, styling, equipment installation, shooting and pack-up when booking your time slot.",
        ],
      },
      {
        id: "is-there-a-grace-period-for-packing-up",
        title: "Is there a grace period for packing up?",
        answer: [
          "A complimentary grace period of 20–30 minutes may be allowed exclusively for pack-up, subject to availability. If another booking immediately follows yours, the studio must be vacated on time.",
        ],
      },
      {
        id: "what-happens-if-my-shoot-exceeds-the-booked-duration",
        title: "What happens if my shoot exceeds the booked duration?",
        answer: [
          "Extensions are subject to availability. Overstaying beyond 30 minutes will attract full hourly charges. Rental time ends when the last member of your team exits the studio.",
        ],
      },
    ],
  },
  {
    id: "house-rules",
    title: "House Rules",
    items: [
      {
        id: "can-i-rearrange-the-furniture-and-props-for-my-shoot",
        title: "Can I rearrange the furniture and props for my shoot?",
        answer: [
          "Yes. Furniture and props may be rearranged carefully. Please lift furniture instead of dragging it and restore everything to its original position before leaving.",
        ],
      },
      {
        id: "can-i-bring-my-own-props-and-shoot-materials",
        title: "Can I bring my own props and shoot materials?",
        answer: [
          "Yes. However, we reserve the right to inspect and restrict any materials that may pose a risk to the studio, furniture, fixtures or equipment.",
        ],
      },
      {
        id: "can-i-wear-footwear-inside-the-studio",
        title: "Can I wear footwear inside the studio?",
        answer: [
          "We request everyone to remove their footwear before entering. On-camera talent may wear clean footwear during the shoot.",
        ],
      },
      {
        id: "can-i-stick-branding-materials-or-decorations-on-the-walls",
        title: "Can I stick branding materials or decorations on the walls?",
        answer: [
          "Any taping, drilling, nailing, painting or alteration to studio walls, fixtures or surfaces requires prior written approval.",
        ],
      },
      {
        id: "can-i-bring-food-and-beverages-into-the-studio",
        title: "Can I bring food and beverages into the studio?",
        answer: [
          "Food and beverages may be consumed only in designated areas. Eating and drinking in shooting areas are prohibited.",
        ],
      },
      {
        id: "can-i-use-confetti-glitter-smoke-machines-or-other-special-effects",
        title: "Can I use confetti, glitter, smoke machines or other special effects?",
        answer: [
          "Materials such as confetti, glitter, feathers, paint, powder, flour, smoke machines, firecrackers, party poppers, candles and open flames require prior written approval.",
        ],
      },
      {
        id: "can-i-shoot-inside-the-washrooms",
        title: "Can I shoot inside the washrooms?",
        answer: [
          "Photography and videography inside washrooms require prior written approval.",
        ],
      },
      {
        id: "am-i-responsible-for-cleaning-the-studio-after-my-shoot",
        title: "Am I responsible for cleaning the studio after my shoot?",
        answer: [
          "Yes. Please dispose of all waste in the designated bins and leave the studio clean and organised. Additional garbage bags are available upon request.",
        ],
      },
      {
        id: "are-there-any-additional-cleaning-charges",
        title: "Are there any additional cleaning charges?",
        answer: [
          "A cleaning fee of ₹2,000 will apply if the studio is left excessively dirty, stains or residue are found, or food and beverage shoots are conducted without adequate protective covering. We recommend booking additional cleanup time for shoots involving messy materials.",
        ],
      },
      {
        id: "what-happens-if-something-gets-damaged-during-my-shoot",
        title: "What happens if something gets damaged during my shoot?",
        answer: [
          "Clients are responsible for any damage or loss to studio property, furniture, props, fixtures or equipment during the rental period. Charges will be based on actual repair or replacement costs.",
        ],
      },
      {
        id: "can-the-studio-discontinue-a-shoot",
        title: "Can the studio discontinue a shoot?",
        answer: [
          "NKB Shot Fifty reserves the right to discontinue a shoot without a refund in the event of policy violations, unsafe conduct or misuse of the premises.",
        ],
      },
    ],
  },
];

export const questionsById = Object.fromEntries(
  faqCategories.flatMap((category) => category.items.map((item) => [item.id, item] as const)),
);

export const homeFaqs = [
  "is-the-studio-suitable-for-product-photography-and-fashion-shoots",
  "can-i-rent-the-studio-and-bring-my-own-production-team-and-equipment",
  "what-facilities-are-included-in-the-studio-rental",
  "how-do-i-book-a-shoot-at-nkb-shot-fifty",
].map((id) => questionsById[id]);
