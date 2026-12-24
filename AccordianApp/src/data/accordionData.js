export const accordionItemsData = [
  {
    id: 'react-fundamentals',
    category: 'Core Concept',
    title: 'How does the Accordion manage open and closed states?',
    content:
      'The Accordion component uses the React useState hook to store an array of currently expanded item IDs. When operating in single-open mode, toggling a section replaces the array with just that section’s ID. In multi-open mode, IDs are added or removed independently without affecting other open sections.',
  },
  {
    id: 'smooth-animation',
    category: 'CSS Architecture',
    title: 'How are the smooth expand-and-collapse animations achieved?',
    content:
      'Instead of animating hardcoded max-height values (which can cause choppy timing), the panel uses CSS Grid row transitions (grid-template-rows: 0fr to 1fr). This allows the browser to smoothly animate any dynamic content height at 60fps with zero JavaScript height calculations.',
  },
  {
    id: 'accessibility',
    category: 'A11y',
    title: 'What accessibility features are built into this component?',
    content:
      'Each header uses a native semantic <button> wrapped inside an <h3> element, with aria-expanded and aria-controls attributes linked to its corresponding content region (role="region" and aria-labelledby). Users can also navigate between items effortlessly using Arrow Up, Arrow Down, Home, and End keys.',
  },
  {
    id: 'reusability',
    category: 'Architecture',
    title: 'Can I reuse this component with custom titles and JSX content?',
    content:
      'Yes. Both <Accordion /> and <AccordionItem /> are completely decoupled and controlled via props. You can pass plain strings, formatted lists, links, or even nested React components directly into the content property of each item.',
  },
  {
    id: 'mui-icons',
    category: 'UI Design',
    title: 'Which icons are used to indicate section states?',
    content:
      'The interface uses Material UI Icons (@mui/icons-material). You can switch between a rotating ExpandMore chevron or classic Add/Remove plus-minus indicators via the iconVariant prop on the Accordion component.',
  },
];