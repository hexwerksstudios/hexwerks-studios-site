(function () {
  "use strict";

  var ebayStore = {
    name: "Hexwerks Studios on eBay",
    href: "https://www.ebay.com/str/hexwerksstudios",
    verifiedOn: "2026-10-27"
  };

  window.HexwerksContent = {
    store: ebayStore,
    navigation: [
      { name: "Home", href: "/" },
      { name: "Death Spiral", href: "/death-spiral/", featured: true },
      { name: "Shop on eBay", href: ebayStore.href, featured: true },
      { name: "Systems", href: "/systems/" },
      { name: "Games", href: "/games/" },
      { name: "Downloads", href: "/downloads/" },
      { name: "Development", href: "/development/" },
      { name: "Community", href: "/community/" }
    ],
    socials: [
      {
        name: "Discord",
        label: "Join the Discord",
        href: "https://discord.gg/AYHMBYaMqc",
        ariaLabel: "Join the Hexwerks Studios Discord"
      },
      {
        name: "Facebook",
        label: "Facebook",
        href: "https://www.facebook.com/share/1GFVj7dBUQ/?mibextid=wwXIfr",
        ariaLabel: "Hexwerks Studios on Facebook"
      },
      {
        name: "Instagram",
        label: "Instagram",
        href: "https://www.instagram.com/hexwerks.studios/",
        ariaLabel: "Hexwerks Studios on Instagram"
      },
      {
        name: "YouTube",
        label: "YouTube",
        href: "https://www.youtube.com/@HexwerksStudios",
        ariaLabel: "Hexwerks Studios on YouTube"
      },
      {
        name: "TikTok",
        label: "TikTok",
        href: "https://www.tiktok.com/@hexwerks.studios",
        ariaLabel: "Hexwerks Studios on TikTok"
      },
      {
        name: "Reddit",
        label: "Reddit",
        href: "https://www.reddit.com/user/Hexwerksstudios/",
        ariaLabel: "Hexwerks Studios on Reddit"
      }
    ],
    systems: [
      {
        name: "HexFlight",
        slug: "hexflight",
        summary: "Physical 1/144 resin aircraft are listed on eBay. Wider system development continues. Prototype models are pictured here; see eBay for product photos.",
        status: "1/144 miniatures on eBay",
        href: "/systems/hexflight/",
        category: "Aircraft system",
        prominence: "primary",
        image: "/images/death-spiral/open-table-flight-stands.webp",
        imageAlt: "Painted WWI aircraft on the current upright flight stands at different heights",
        homepageImage: "/images/death-spiral/homepage-component-hexflight.webp",
        homepageImageAlt: "Front three-quarter view of a painted biplane miniature in cream and red",
        sortOrder: 1
      },
      {
        name: "HexAxis",
        slug: "hexaxis",
        summary: "Flight stands for miniatures on the open table. Paper aircraft tokens can be used without stands.",
        status: "Prototype",
        href: "/systems/hexaxis/",
        category: "Flight stand system",
        prominence: "primary",
        image: "/images/death-spiral/open-table-flight-stands.webp",
        imageAlt: "Painted WWI aircraft on the current upright flight stands at different heights",
        homepageImage: "/images/death-spiral/homepage-component-hexaxis.webp",
        homepageImageAlt: "Aircraft on adjustable blue-gray flight stands with marked bases on the open tabletop",
        sortOrder: 2
      },
      {
        name: "Printable Accessories",
        slug: "accessories",
        summary: "Aircraft dashboards, paper aircraft tokens, and Movement Gauges.",
        status: "In development",
        href: "/systems/accessories/",
        category: "Table support",
        prominence: "secondary",
        image: "/images/death-spiral/open-table-movement-gauge.webp",
        imageAlt: "Overhead view of the Movement Gauge beside two aircraft bases on the open table",
        sortOrder: 4
      }
    ],
    games: [
      {
        name: "Death Spiral",
        slug: "death-spiral",
        summary: "Fast, character-driven WWI air combat played on an open tabletop with miniatures or paper aircraft tokens.",
        status: "Flagship in development",
        href: "/death-spiral/",
        image: "/images/death-spiral/open-table-formations.webp",
        imageAlt: "Two groups of painted WWI aircraft miniatures facing one another on a flat scenic mat",
        featured: true,
        sortOrder: 1
      },
      {
        name: "Hell Below",
        slug: "hell-below",
        summary: "An alternate-history World War I miniatures game where armored walkers fight alongside infantry.",
        status: "In development",
        href: "/hell-below.html",
        image: "/images/hell-below/tabletop-walker-cover.webp",
        imageAlt: "Painted Terrier walker miniature on muddy trench terrain",
        featured: false,
        sortOrder: 2
      },
      {
        name: "Black Oaths",
        slug: "black-oaths",
        summary: "A grim Viking Age skirmish game of oath-bound warbands, blood debt, relics, and broken faith.",
        status: "Rules in development",
        href: "/black-oaths.html",
        image: "/images/black-oaths/black-oaths-featured-cover.jpg",
        imageAlt: "Black Oaths cover with a dark winged figure standing above a mound of skulls",
        featured: false,
        sortOrder: 3
      },
      {
        name: "EINV\u00cdGI",
        slug: "einvigi",
        summary: "A brutal Norse duel game of hidden intent, distance, commitment, Wyrd, and the killing ground.",
        status: "Prototype",
        href: "/einvigi.html",
        image: "/images/einvigi/einvigi-cover.webp",
        imageAlt: "EINVIGI cover showing two Norse fighters facing each other among runestones",
        featured: false,
        sortOrder: 4
      }
    ],
    // Verified physical listings with photos from our eBay store, not a live inventory feed.
    aircraft: [
      {
        name: "Fokker Dr.I",
        slug: "fokker-dr-i",
        image: "/images/death-spiral/listing-fokker-dr-i.webp",
        imageAlt: "Fokker Dr.I resin miniature from the eBay listing",
        scale: "1/144",
        format: "Physical resin miniature",
        status: "Listed on eBay",
        href: ebayStore.href,
        sortOrder: 1
      },
      {
        name: "Fokker D.VII",
        slug: "fokker-d-vii",
        image: "/images/death-spiral/listing-fokker-d-vii.webp",
        imageAlt: "Fokker D.VII resin miniature from the eBay listing",
        scale: "1/144",
        format: "Physical resin miniature",
        status: "Listed on eBay",
        href: ebayStore.href,
        sortOrder: 2
      },
      {
        name: "Albatros D.Va",
        slug: "albatros-d-va",
        image: "/images/death-spiral/listing-albatros-d-va.webp",
        imageAlt: "Albatros D.Va resin miniature from the eBay listing",
        scale: "1/144",
        format: "Physical resin miniature",
        status: "Listed on eBay",
        href: ebayStore.href,
        sortOrder: 3
      },
      {
        name: "Pfalz D.III",
        slug: "pfalz-d-iii",
        image: "/images/death-spiral/listing-pfalz-d-iii.webp",
        imageAlt: "Pfalz D.III resin miniature from the eBay listing",
        scale: "1/144",
        format: "Physical resin miniature",
        status: "Listed on eBay",
        href: ebayStore.href,
        sortOrder: 4
      }
    ],
    downloads: [],
    updates: [
      {
        title: "Building Death Spiral",
        slug: "building-death-spiral",
        category: "Studio Note",
        summary: "The project’s beginnings, publishing news, and why open-table play is now the main way to fly.",
        href: "/development/building-death-spiral/",
        status: "Foundation note",
        image: "/images/death-spiral/open-table-overhead.webp",
        imageAlt: "Overhead view of opposing WWI aircraft miniatures on a gridless play surface",
        sortOrder: 1
      },
      {
        title: "Aircraft as Tabletop Pieces",
        slug: "aircraft-as-tabletop-pieces",
        category: "Aircraft Workshop",
        summary: "A working design brief for aircraft that read clearly, survive repeated handling, and belong on the table.",
        href: "/systems/hexflight/#design-principles",
        status: "Design brief",
        image: "/images/death-spiral/open-table-flight-stands.webp",
        imageAlt: "Painted WWI aircraft on the current upright flight stands at different heights",
        sortOrder: 2
      }
    ]
  };
}());
