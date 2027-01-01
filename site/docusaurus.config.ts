import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const tagline =
  'A Flutter K-line chart framework. Indicators, drawing tools, styles and gestures are all replaceable.';

const config: Config = {
  title: 'FlexiKline',
  tagline,
  favicon: 'img/favicon.png',
  future: {
    v4: true,
  },

  // Locales have different baseUrls; a fixed namespace gives them one localStorage key, so the
  // color mode is shared when switching language.
  storage: {namespace: 'flexikline'},

  url: 'https://flexikline.github.io',
  baseUrl: '/',
  trailingSlash: false,

  organizationName: 'FlexiKline',
  projectName: 'FlexiKline.github.io',

  onBrokenLinks: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh-Hans'],
    localeConfigs: {
      en: {label: 'English'},
      'zh-Hans': {label: '简体中文'},
    },
  },

  headTags: [
    {
      tagName: 'link',
      attributes: {rel: 'apple-touch-icon', href: '/img/apple-touch-icon.png'},
    },
    {tagName: 'meta', attributes: {property: 'og:type', content: 'website'}},
    {tagName: 'meta', attributes: {property: 'og:site_name', content: 'FlexiKline'}},
    {tagName: 'meta', attributes: {name: 'twitter:card', content: 'summary_large_image'}},
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        language: ['en', 'zh'],
        indexBlog: false,
        docsRouteBasePath: '/docs',
      },
    ],
  ],

  themeConfig: {
    image: 'img/og-cover.png',
    colorMode: {
      defaultMode: 'dark',
      respectPrefersColorScheme: false,
    },
    navbar: {
      title: 'FlexiKline',
      logo: {alt: 'FlexiKline logo', src: 'img/logo.png'},
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docs',
          position: 'left',
          label: 'Docs',
        },
        {to: '/examples', label: 'Examples', position: 'left'},
        {
          type: 'dropdown',
          label: 'API',
          position: 'left',
          items: [
            {label: 'flexi_kline', href: 'https://pub.dev/documentation/flexi_kline/latest/'},
            {label: 'flexi_painting', href: 'https://pub.dev/documentation/flexi_painting/latest/'},
            {
              label: 'flexi_kline_indicators',
              href: 'https://pub.dev/documentation/flexi_kline_indicators/latest/',
            },
            {
              label: 'flexi_kline_draw_tools',
              href: 'https://pub.dev/documentation/flexi_kline_draw_tools/latest/',
            },
          ],
        },
        {to: '/pro', label: 'Pro', position: 'left'},
        {to: '/changelog', label: 'Changelog', position: 'left'},
        {to: '/sponsor', label: 'Sponsor', position: 'left'},
        {type: 'localeDropdown', position: 'right'},
        {
          href: 'https://github.com/FlexiKline/FlexiKline',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {label: 'Getting Started', to: '/docs/getting-started'},
            {label: 'Examples', to: '/examples'},
            {label: 'FAQ', to: '/docs/faq'},
          ],
        },
        {
          title: 'Community',
          items: [
            {label: 'GitHub Issues', href: 'https://github.com/FlexiKline/FlexiKline/issues'},
          ],
        },
        {
          title: 'More',
          items: [
            {label: 'Changelog', to: '/changelog'},
            {label: 'Sponsor', to: '/sponsor'},
            {label: 'GitHub', href: 'https://github.com/FlexiKline/FlexiKline'},
            {label: 'pub.dev', href: 'https://pub.dev/packages/flexi_kline'},
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} FlexiKline. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['dart', 'yaml'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
