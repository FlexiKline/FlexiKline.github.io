import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docs: [
    {
      type: 'category',
      label: 'Getting Started',
      collapsible: false,
      items: ['intro', 'getting-started'],
    },
    {
      type: 'category',
      label: 'Guides',
      collapsible: false,
      items: ['data', 'indicators', 'draw-tools', 'configuration'],
    },
    {
      type: 'category',
      label: 'Help',
      collapsible: false,
      items: ['faq'],
    },
  ],
};

export default sidebars;
