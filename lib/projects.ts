export type ProjectRepository = {
  label: string;
  url: string;
};

export type ProjectFeature = {
  title: string;
  description: string;
};

export type ProjectGalleryImage = {
  src: string;
  alt: string;
};

export type ProjectHighlight = {
  label: string;
  value: string;
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  type: string;
  tag: string;
  year: string;
  role: string;
  status: string;
  image: string;
  gallery: ProjectGalleryImage[];
  description: string;
  overview: string[];
  features: ProjectFeature[];
  stack: string[];
  highlights: ProjectHighlight[];
  liveUrl: string | null;
  repositories: ProjectRepository[];
  isPlaceholder?: boolean;
};

export const projects: Project[] = [
  {
    slug: "slicestack",
    title: "SliceStack",
    subtitle:
      "A full-stack pizza marketplace that connects customers with multiple vendors, enabling users to explore menus, discover pizza options, and manage food orders through a modern web experience.",
    category: "Food ordering platform",
    type: "Next.js · TypeScript · Tailwind CSS",
    tag: "Full-stack",
    year: "2026",
    role: "Full-stack development · UI/UX",
    status: "Live",
    image: "/projects/slicestack-cover.webp",
    gallery: [
      {
        src: "/projects/slicestack-menu.webp",
        alt: "SliceStack menu page with category filters, search, and pizza cards",
      },
      {
        src: "/projects/slicestack-home.webp",
        alt: "SliceStack landing page with the Crave More, Bite Better hero and pizza artwork",
      },
      {
        src: "/projects/slicestack-detail.webp",
        alt: "SliceStack menu item page for Chicken Parmesan Pizza",
      },
      {
        src: "/projects/slicestack-offers.webp",
        alt: "SliceStack offers page featuring the Ultimate Combo deal",
      },
    ],
    description:
      "SliceStack is a modern pizza ordering experience that brings local kitchens and customers into one storefront. Customers can explore menus, filter by category or location, view item details, and follow their orders, while vendors manage their shop from a dedicated dashboard.",
    overview: [
      "SliceStack brings local pizza kitchens and hungry customers together in a single, polished storefront. The experience starts with an appetite first landing page and continues into a searchable menu where shoppers can filter by category, city, or shop.",
      "Behind the interface, a separate Express and MongoDB API handles authentication, vendor operations, menu management, and order data. That split keeps the Next.js client fast and the backend free to grow independently.",
    ],
    features: [
      {
        title: "Menu discovery",
        description:
          "Search pizzas and shops, filter by category or city, and move through paginated results without losing context.",
      },
      {
        title: "Detailed item pages",
        description:
          "Every menu item has a home for its photo, description, price, shop details, and ordering guidance.",
      },
      {
        title: "Vendor workflows",
        description:
          "A dedicated API and dashboard give shop owners a clear place to manage their menu and incoming orders.",
      },
      {
        title: "Offers and combos",
        description:
          "A dedicated deals page highlights featured combos, limited-time discounts, and everyday savings.",
      },
      {
        title: "Secure authentication",
        description:
          "Better Auth and JWT-backed sessions keep customer and vendor areas protected and role-aware.",
      },
      {
        title: "Responsive by default",
        description:
          "A mobile-first layout keeps browsing, filtering, and item details comfortable on every screen size.",
      },
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Better Auth",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST API",
      "Vercel",
    ],
    highlights: [
      {
        label: "Full-stack build",
        value:
          "A Next.js storefront paired with an Express and MongoDB API for real order and menu data.",
      },
      {
        label: "Commerce flow",
        value:
          "Menu discovery, item detail pages, offers, and vendor dashboards work as one connected experience.",
      },
      {
        label: "Live deployment",
        value:
          "Running in production on Vercel with a responsive interface and real menu content.",
      },
      {
        label: "Design system",
        value:
          "Tailwind CSS and shadcn/ui components keep spacing, states, and interactions consistent.",
      },
    ],
    liveUrl: "https://slicestack.vercel.app",
    repositories: [
      {
        label: "Client repository",
        url: "https://github.com/kamrulcode/slicestack-client",
      },
      {
        label: "API repository",
        url: "https://github.com/kamrulcode/slicestack-server",
      },
    ],
  },
  {
    slug: "knitcivic",
    title: "KnitCivic",
    subtitle:
      "A community platform for discovering, creating, and joining local volunteer events.",
    category: "Community events platform",
    type: "Next.js · TypeScript · Tailwind CSS",
    tag: "Community",
    year: "2026",
    role: "Full-stack development · Product design",
    status: "Live",
    image: "/projects/knitcivic-cover.webp",
    gallery: [
      {
        src: "/projects/knitcivic-events.webp",
        alt: "KnitCivic upcoming events page with search, filters, and event cards",
      },
      {
        src: "/projects/knitcivic-home.webp",
        alt: "KnitCivic landing page with the Small Actions Create Big Change hero",
      },
      {
        src: "/projects/knitcivic-detail.webp",
        alt: "KnitCivic event detail page for Winter Care Packages for Street Children",
      },
    ],
    description:
      "KnitCivic makes community engagement easier by bringing donation drives, cleanups, tree plantations, and education initiatives into one welcoming platform. Visitors can explore upcoming events, filter by category or location, view event details, and join with a single account.",
    overview: [
      "KnitCivic is built around a simple idea: small actions create big change. It gives volunteers one place to find meaningful events and gives organisers the tools to publish and manage their initiatives.",
      "The experience pairs a warm, human visual language with practical flows: category and location filters, detailed event pages, participant tracking, and authenticated event joining. A Node.js and MongoDB API supports the client with event and user data.",
    ],
    features: [
      {
        title: "Event discovery",
        description:
          "Browse upcoming events with search, category, location, and sort controls that make finding a cause effortless.",
      },
      {
        title: "Rich event pages",
        description:
          "Dedicated pages show the date, venue, organiser, participant count, and a live countdown to the event.",
      },
      {
        title: "Create an event",
        description:
          "Organisers can publish new community initiatives with the details volunteers need to take part.",
      },
      {
        title: "Volunteer participation",
        description:
          "Sign in, join an event, and keep track of registrations from one simple account area.",
      },
      {
        title: "Purpose-led categories",
        description:
          "Donation, plantation, cleanup, and education categories make it easy to find the right initiative.",
      },
      {
        title: "Community storytelling",
        description:
          "Impact statistics, a community gallery, and volunteer testimonials give the platform a human centre.",
      },
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "HeroUI",
      "shadcn/ui",
      "Better Auth",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST API",
      "Vercel",
    ],
    highlights: [
      {
        label: "Social impact",
        value:
          "Built to make volunteering easier to find and community initiatives easier to organise.",
      },
      {
        label: "Complete journey",
        value:
          "From event discovery and filters to detailed pages, joining, and organiser event creation.",
      },
      {
        label: "Live deployment",
        value:
          "Deployed on Vercel with a responsive layout that works across mobile, tablet, and desktop.",
      },
      {
        label: "Human-centred design",
        value:
          "Warm imagery, clear hierarchy, and accessible controls keep the focus on people and causes.",
      },
    ],
    liveUrl: "https://knitcivic.vercel.app",
    repositories: [
      {
        label: "Client repository",
        url: "https://github.com/kamrulcode/knit-civic-client",
      },
      {
        label: "API repository",
        url: "https://github.com/kamrulcode/knit-civic-server",
      },
    ],
  },
  {
    slug: "movie-verse",
    title: "Movie Verse",
    subtitle:
      "A cinematic movie discovery app for finding trending films, exploring rich details, and building a personal watchlist.",
    category: "Movie discovery platform",
    type: "Next.js · TypeScript · Tailwind CSS",
    tag: "Entertainment",
    year: "2026",
    role: "Frontend development · UI/UX",
    status: "Live",
    image: "/projects/movieverse-cover.webp",
    gallery: [
      {
        src: "/projects/movieverse-browse.webp",
        alt: "Movie Verse trending movie gallery with poster cards, search, and genre details",
      },
      {
        src: "/projects/movieverse-detail.webp",
        alt: "Movie Verse film detail view with backdrop, rating, synopsis, and cast",
      },
      {
        src: "/projects/movieverse-watchlist.webp",
        alt: "Movie Verse personal watchlist with progress tracking and saved films",
      },
    ],
    description:
      "Movie Verse turns movie browsing into a cinematic experience. It brings trending titles, powerful search, detailed film pages, and a persistent watchlist together in one polished interface built for film lovers.",
    overview: [
      "Movie Verse is designed around the way people actually choose what to watch: browse what is popular, search for a mood or title, compare ratings, and save the shortlist for later. The interface keeps poster artwork and key details at the centre of the experience.",
      "The app pairs a responsive Next.js front end with live movie data, so trending lists and detail pages stay current. Every screen, from the discovery grid to the watchlist, is built to feel consistent and comfortable on mobile and desktop.",
    ],
    features: [
      {
        title: "Trending discovery",
        description:
          "A curated home view surfaces popular and trending films with poster artwork, ratings, and release details.",
      },
      {
        title: "Search and filter",
        description:
          "Find films by title, genre, or mood with a fast search experience that keeps browsing effortless.",
      },
      {
        title: "Rich movie pages",
        description:
          "Every title gets a dedicated page with a backdrop, synopsis, rating, runtime, cast, and related recommendations.",
      },
      {
        title: "Personal watchlist",
        description:
          "Save films for later and return to a clean watchlist that keeps your next movie night organised.",
      },
      {
        title: "Recommendations",
        description:
          "Related titles and suggestions help you move naturally from one film to the next without endless scrolling.",
      },
      {
        title: "Responsive by default",
        description:
          "Poster grids, detail layouts, and navigation adapt smoothly from small phones to large desktops.",
      },
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "TMDB API",
      "Vercel",
    ],
    highlights: [
      {
        label: "Discovery first",
        value:
          "Trending lists, search, and related titles make it easy to find the right film without friction.",
      },
      {
        label: "Cinematic design",
        value:
          "Poster-led layouts, rich backdrops, and a dark visual language keep the focus on the films.",
      },
      {
        label: "Saved for later",
        value:
          "A personal watchlist and progress cues turn browsing into a repeatable movie-night habit.",
      },
      {
        label: "Live deployment",
        value:
          "Running in production on Vercel with a responsive interface across every screen size.",
      },
    ],
    liveUrl: "https://movie-verse-new.vercel.app/",
    repositories: [],
  },
  {
    slug: "dhaka-tesla-pool",
    title: "Dhaka Tesla Pool",
    subtitle:
      "A shared electric ride platform for matching Tesla journeys, reserving seats, and splitting fares across Dhaka.",
    category: "Electric carpool platform",
    type: "Next.js · TypeScript · Tailwind CSS",
    tag: "Mobility",
    year: "2026",
    role: "Full-stack development · Product design",
    status: "Live",
    image: "/projects/dhakatesla-cover.webp",
    gallery: [
      {
        src: "/projects/dhakatesla-route.webp",
        alt: "Dhaka Tesla Pool route matcher with pickup, drop-off, and matched ride cards",
      },
      {
        src: "/projects/dhakatesla-booking.webp",
        alt: "Dhaka Tesla Pool booking summary with Tesla ride details, fare, and confirmation",
      },
      {
        src: "/projects/dhakatesla-mobile.webp",
        alt: "Dhaka Tesla Pool mobile experience with active route, driver details, and EV stats",
      },
    ],
    description:
      "Dhaka Tesla Pool makes shared electric travel simple. It matches riders heading in the same direction, turns the route into a clear seat-booking flow, and brings fares, driver details, and EV trip information into one modern experience.",
    overview: [
      "Dhaka Tesla Pool is built for commuters who want a smarter way across the city. Riders enter a pickup and destination, compare matched Tesla journeys, and reserve a seat with the fare and timing shown upfront.",
      "The experience is designed around trust and clarity: verified driver profiles, clear pickup and drop-off points, transparent per-seat pricing, and EV details such as battery range and emissions saved. The result is a carpool flow that feels calm, fast, and easy to repeat.",
    ],
    features: [
      {
        title: "Route matching",
        description:
          "Enter a pickup and destination to see Tesla journeys travelling the same way, with timings and stops shown clearly.",
      },
      {
        title: "Seat reservations",
        description:
          "Choose a matched ride, review the details, and reserve a seat through a focused booking summary.",
      },
      {
        title: "Transparent fares",
        description:
          "Per-seat pricing, platform fees, discounts, and the final total are visible before anything is confirmed.",
      },
      {
        title: "Verified drivers",
        description:
          "Driver profiles bring rating, trip history, and vehicle details together so riders know who they are travelling with.",
      },
      {
        title: "EV trip insights",
        description:
          "Battery range, route distance, and emissions saved give every shared ride a clearer environmental context.",
      },
      {
        title: "Responsive experience",
        description:
          "The route map, booking flow, and mobile views are designed to stay comfortable on every screen size.",
      },
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "MongoDB",
      "Vercel",
    ],
    highlights: [
      {
        label: "Shared by design",
        value:
          "Route matching and seat booking make it easier for commuters heading the same way to travel together.",
      },
      {
        label: "Clear pricing",
        value:
          "Every fare, fee, and discount is visible before booking, so riders always know the final total.",
      },
      {
        label: "Electric focus",
        value:
          "EV range, battery status, and emissions savings are part of the ride experience, not an afterthought.",
      },
      {
        label: "Live deployment",
        value:
          "Deployed on Vercel with a responsive layout built for real city journeys on mobile and desktop.",
      },
    ],
    liveUrl: "https://dhakatesla-pool.vercel.app/",
    repositories: [],
  },
];

export const getProject = (slug: string) =>
  projects.find((project) => project.slug === slug);
