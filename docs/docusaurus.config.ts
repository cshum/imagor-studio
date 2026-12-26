import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";

const config: Config = {
  title: "Imagor Studio",
  tagline:
    "Self-hosted image gallery and live editing web application for creators",
  favicon: "img/favicon.ico",

  // Set the production url of your site here
  url: "https://docs.studio.imagor.net",
  // Set the /<baseUrl>/ pathname under which your site is served
  baseUrl: "/",

  // GitHub pages deployment config.
  organizationName: "cshum",
  projectName: "imagor-studio",

  onBrokenLinks: "throw",

  // Enable SWC for faster builds
  future: {
    experimental_faster: {
      swcJsLoader: true,
      swcJsMinimizer: true,
      swcHtmlMinimizer: true,
    },
  },

  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: "warn",
    },
  },

  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: "./sidebars.ts",
          editUrl: "https://github.com/cshum/imagor-studio/tree/main/docs/",
          routeBasePath: "/",
        },
        blog: false,
        theme: {
          customCss: "./src/css/custom.css",
        },
        gtag: {
          trackingID: "G-ZVZSTF13C4",
          anonymizeIP: true,
        },
      } satisfies Preset.Options,
    ],
  ],

  themes: ["@docusaurus/theme-mermaid"],

  themeConfig: {
    image: "img/social-card.jpg",
    metadata: [
      {
        property: "og:site_name",
        content: "Imagor Studio Docs",
      },
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
    ],
    navbar: {
      title: "Imagor Studio",
      items: [
        {
          href: "https://studio.imagor.net",
          label: "imagor.net",
          position: "left",
        },
        {
          type: "dropdown",
          label: "Ecosystem",
          position: "left",
          items: [
            {
              label: "imagor",
              href: "https://docs.imagor.net/",
            },
            {
              label: "imagor Studio",
              href: "https://studio.imagor.net",
            },
            {
              label: "imagorvideo",
              href: "https://github.com/cshum/imagorvideo",
            },
            {
              label: "imagorvision",
              href: "https://github.com/cshum/imagorvision",
            },
          ],
        },
        {
          href: "https://github.com/cshum/imagor-studio",
          label: "GitHub",
          position: "right",
        },
        {
          href: "https://studio.imagor.net/buy/early-bird/",
          label: "Early Bird $39",
          position: "right",
          className: "navbar-buy-button",
        },
      ],
    },
    footer: {
      style: "dark",
      links: [
        {
          title: "imagor Docs",
          items: [
            {
              label: "Documentation",
              href: "https://docs.imagor.net/",
            },
            {
              label: "Benchmarks",
              href: "https://docs.imagor.net/benchmarks",
            },
            {
              label: "Security",
              href: "https://docs.imagor.net/security",
            },
            {
              label: "Configuration",
              href: "https://docs.imagor.net/configuration",
            },
          ],
        },
        {
          title: "Ecosystem",
          items: [
            {
              label: "imagor",
              href: "https://docs.imagor.net/",
            },
            {
              label: "imagor Studio",
              href: "https://studio.imagor.net",
            },
            {
              label: "imagorvideo",
              href: "https://github.com/cshum/imagorvideo",
            },
            {
              label: "imagorvision",
              href: "https://github.com/cshum/imagorvision",
            },
          ],
        },
        {
          title: "More",
          items: [
            {
              label: "GitHub",
              href: "https://github.com/cshum/imagor-studio",
            },
            {
              label: "Docker Hub",
              href: "https://hub.docker.com/r/shumc/imagor-studio",
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Imagor Studio.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ["bash", "yaml", "docker", "go"],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
