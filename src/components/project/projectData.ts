import type { StaticImageData } from "next/image";
import quickShopImg from "@/app/assets/quickshop.webp";
import routinesImg from "@/app/assets/routines.webp";
import aboutGoopImg from "@/app/assets/aboutGoop.webp";
import bookClubImg from "@/app/assets/bookclub.webp";
import plpImg from "@/app/assets/plp.webp";
import miniCartImg from "@/app/assets/miniCart.webp";
import goopPlpImg from "@/app/assets/goopPlp.webp";
import editorialImg from "@/app/assets/hydrogenEditorial.webp";
import gToxImg from "@/app/assets/gTox.webp";
import goopSperryImg from "@/app/assets/GoopSperry.webp";
import goopNewsImg from "@/app/assets/goopNews.webp";
import productCardImg from "@/app/assets/productCard.webp";
import blogCardImg from "@/app/assets/blogCard.webp";
import cartCardImg from "@/app/assets/cartCard.webp";
import commerceRowImg from "@/app/assets/commerceRow.webp";
import inPageSearchImg from "@/app/assets/inPageSearch.webp";
import inCartQuickShopPoster from "@/app/assets/inCartQuickShopPoster.webp";
import mobileImgPaginationPoster from "@/app/assets/mobileImgPaginationPoster.webp";
import type { ComponentShot } from "./ComponentGallery";
import type { ProjectFeature } from "./FeatureList";

export interface ProjectDetails {
  context?: string;
  problem?: string;
  what?: string;
  design?: string;
  role?: string[];
  result?: string;
}

export interface Project {
  slug: string;
  year: string;
  title: string;
  description: string;
  fullDescription?: ProjectDetails;
  link?: string;
  demoLink?: string;
  images: StaticImageData[];
  components?: ComponentShot[];
  features?: ProjectFeature[];
  tech: string[];
}

export const projectData: Project[] = [
  {
    slug: "storefront-design",
    year: "2025-2026",
    title: "post-launch design & features",
    description: "Designed and built by me for goop.com",
    fullDescription: {
      context:
        "After goop.com relaunched on Shopify in August 2025, the team no longer had a dedicated designer, but the storefront still needed new features and ongoing improvements. I took on more of the design and UX decisions, working within the design system established for the relaunch and partnering with marketing and merchandising to understand their goals. I then designed and implemented the solutions.",
      design: "Me, using Claude to explore early options",
    },
    features: [
      {
        title: "in-cart quick shop",
        problem:
          "New upsell carousels in the mini cart needed to accommodate products with multiple sizes or colors. Preselecting a variant risked adding the wrong option to a shopper's cart, while excluding those products would limit the recommendations we could show. The carousel cards also didn't have enough space to display variant options.",
        solution:
          "Built a quick shop that opens at the bottom of the mini cart, allowing shoppers to select a size or color without leaving their cart. I used Claude to explore several visual treatments side by side. Since the mini cart already opens as an overlay, I ruled out another overlay and chose a drop shadow to distinguish the quick shop while keeping it visually consistent with the existing design system.",
        video: {
          src: "/videos/in-cart-quick-shop.mp4",
          poster: inCartQuickShopPoster,
        },
      },
      {
        title: "mobile image carousel",
        problem:
          "Marketing wanted product images displayed in a horizontal carousel rather than stacked vertically, particularly on mobile where vertical image stacks took up considerable space.",
        solution:
          "Recommended starting with mobile, where horizontal swiping is a natural interaction. I also redesigned the pagination to make it easier for shoppers to understand where they were within the image set.",
        video: {
          src: "/videos/mobile-image-pagination.mp4",
          poster: mobileImgPaginationPoster,
        },
      },
    ],
    images: [],
    tech: ["React", "TypeScript", "Tailwind CSS", "Shopify Hydrogen", "Claude"],
  },
  {
    slug: "shopify-migration",
    year: "2025",
    title: "e-commerce replatform & redesign",
    description: "Shopify replatforming and complete website redesign",
    fullDescription: {
      problem:
        "goop.com's legacy platform made it difficult for internal teams to manage and update the site independently, creating a reliance on engineering for routine changes. A slow checkout experience was also a longstanding source of friction for customers.",
      what: "Rebuilt goop.com, migrating from Spree to Shopify alongside a complete site redesign. The headless storefront was built with Shopify Hydrogen, React Router, and Tailwind CSS, integrating Shopify for commerce and Payload CMS for editorial content.",
      design: "An outside agency",
      role: [
        "Built site-wide navigation and search, integrating Algolia's search and discovery capabilities",
        "Developed product listing pages with filtering and product discovery functionality",
        "Built modular page-building components powered by Shopify metaobjects and Payload CMS, giving internal teams the flexibility to create and manage pages without engineering support",
        "Developed specialized components for editorial experiences, including articles, recipes, travel guides, and podcasts, integrating content from Payload CMS",
      ],
      result:
        "Improved site speed by 41%.\n\nThe new platform gives internal teams more control over site content and merchandising, streamlines editorial publishing, and delivers a faster shopping experience. Teams can now manage more updates independently, reducing their reliance on engineering.",
    },
    link: "link",
    images: [goopPlpImg, inPageSearchImg, editorialImg, aboutGoopImg],
    tech: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Hydrogen",
      "React Router",
      "GraphQL",
      "Algolia",
      "Payload CMS",
    ],
  },
  {
    slug: "legacy-goop",
    year: "2024",
    title: "goop.com legacy experience",
    description: "Legacy goop.com features and enhancements",
    fullDescription: {
      problem:
        "The legacy site was slow and missing the table-stakes features shoppers need to find and buy products easily.",
      what: "Improved site speed, Core Web Vitals, and accessibility across goop.com, and shipped new features that made it easier for shoppers to find products, often validating them through A/B tests.",
      design: "goop's in-house UX designer",
      role: [
        "Added category and price filters to make products easier to find",
        "Refreshed the fashion product cards",
        "Built a quick shop on product listing pages so shoppers can see key details, availability, and every product image without leaving the page",
        "Built most of the front end for a site-wide mini cart, letting shoppers review and update their cart without interrupting their browsing",
        "Built an account dropdown menu in the site header, giving shoppers quick access to key account areas like subscriptions and addresses, and encouraging sign-ins and sign-ups that power personalization",
      ],
      result: "The new account dropdown increased account creation by 21%.",
    },
    link: "link",
    images: [plpImg, routinesImg, miniCartImg, quickShopImg],
    tech: ["React", "TypeScript", "Styled Components", "Next.js", "GraphQL"],
  },
  {
    slug: "component-library",
    year: "2024",
    title: "component libraries & design systems",
    description: "React component libraries and design systems across goop.com",
    fullDescription: {
      problem:
        "goop needed to ensure consistent branding across its website, both in the legacy experience (which was composed of micro-frontends) and during its redesign.",
      what: "Worked across several generations of goop's component libraries, starting with an early library for the original Spree storefront. Most extensively, developed and maintained a React component library in Storybook for the legacy goop.com experience, keeping branding consistent across its micro-frontends. For the Shopify rebuild, built a design system of reusable components within the Hydrogen storefront, also documented in Storybook, working with designers to translate Figma designs and prototypes into functional UI.",
      design:
        "goop's in-house UX designer and an outside agency (for the Shopify rebuild)",
      role: [
        "Created foundational components such as buttons, headlines, and form elements, accounting for each interactive state (hover, active, disabled)",
        "Built product cards, carousels, and other commerce components",
        "Developed larger page modules used to merchandise the site",
      ],
    },
    link: "link",
    images: [],
    components: [
      { label: "product card", image: productCardImg },
      { label: "blog card", image: blogCardImg },
      { label: "cart card", image: cartCardImg },
      { label: "commerce row", image: commerceRowImg },
    ],
    tech: [
      "React",
      "TypeScript",
      "Styled Components",
      "Tailwind CSS",
      "Storybook",
    ],
  },
  {
    slug: "newsletter",
    year: "2019-2020",
    title: "editorial & brand experiences",
    description: "300+ editorial pages, newsletters, and campaigns",
    fullDescription: {
      design: "goop's design team",
      role: [
        "Built 300+ high-fidelity editorial web pages and digital experiences on a fast-paced web team, working closely with designers and editors to turn designs into responsive pages",
        "Developed marketing landing pages for product launches",
        "Created the goop Book Club experience",
        "Built the landing page and editorial content for goop’s Netflix series",
        "Built ticketing and event pages for In goop Health",
      ],
    },
    link: "link",
    images: [gToxImg, goopSperryImg, bookClubImg, goopNewsImg],
    tech: ["JavaScript", "CSS", "SCSS", "HTML", "jQuery"],
  },
];

export const earlyProjectData: Project[] = [
  {
    slug: "better-groceries",
    year: "2024",
    title: "Better Groceries",
    description:
      "A shopping app that helps people transition to a vegan lifestyle by making vegan products and alternatives easier to discover. Includes a public product search and an admin interface for managing product data. Built through Philosophie's Product for Good program for Better Eating International.",
    demoLink: "https://www.youtube.com/watch?v=wqQSk1_DrG8",
    images: [plpImg],
    tech: ["React", "Styled Components", "Unstated", "PostgreSQL"],
  },
  {
    slug: "trello-clone",
    year: "",
    title: "Trello Clone",
    description:
      "A clone of the project management app Trello, where users can create and organize task cards, drag them between customizable lists, change board backgrounds, and add members. Built with the Chingu developer network.",
    link: "https://github.com/chingu-voyage7/Geckos-Team-14",
    demoLink: "https://chingu-voyage7.github.io/Geckos-Team-14/",
    images: [aboutGoopImg],
    tech: ["React", "SCSS", "Flexbox"],
  },
];
