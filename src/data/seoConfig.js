export const SITE_URL =
  (import.meta.env.VITE_SITE_URL || 'https://zaqv.vercel.app').replace(/\/+$/, '')

export const SITE_NAME = 'ZAQV'

export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/after-redesign.svg`

export const pageSeo = {
  home: {
    path: '/',
    title: 'ZAQV — Free All-in-One Online Tools & Design Hub',
    description:
      'Explore ZAQV for curated online AI writing, design, marketing, productivity, and developer tools collected in one fast, easy-to-use web hub.',
    robots: 'index, follow',
  },
  tools: {
    path: '/tools',
    title: 'Explore Curated Online Tools Collection | ZAQV',
    description:
      'Browse and search ZAQV’s curated online tools across AI & Writing, Design, Marketing, Productivity, and Developer categories in one convenient place.',
    robots: 'index, follow',
  },
  about: {
    path: '/about',
    title: 'About ZAQV — All-in-One Online Tools Platform',
    description:
      'Learn about ZAQV and our mission to make everyday digital creation simple, useful, and accessible to students, professionals, and creators.',
    robots: 'index, follow',
  },
  contact: {
    path: '/contact',
    title: 'Contact ZAQV — Questions & Support | ZAQV Tools',
    description:
      'Have a question, suggestion, or need help using online tools on ZAQV? Get in touch with our team using the contact form.',
    robots: 'index, follow',
  },
  guides: {
    path: '/guides',
    title: 'Practical Online Tool Guides & Workflows | ZAQV',
    description:
      'Read practical, step-by-step ZAQV guides on choosing AI writing tools, preparing clean portrait and poster designs, and organizing daily work.',
    robots: 'index, follow',
  },
  privacy: {
    path: '/privacy-policy',
    title: 'Privacy Policy | ZAQV Online Tools Platform',
    description:
      'Read how ZAQV handles local browser search state, external tool links, contact inquiries, and optional analytics.',
    robots: 'index, follow',
  },
  terms: {
    path: '/terms',
    title: 'Terms and Conditions | ZAQV Online Tools Platform',
    description:
      'Review the terms and conditions for using the ZAQV all-in-one online tools directory and informational guides.',
    robots: 'index, follow',
  },
}

const toolDetailsMap = {
  chatgpt: {
    features: [
      'Draft emails, articles, resumes, and outlines quickly',
      'Brainstorm ideas and summarize long text',
      'Ask follow-up questions in a conversational interface',
    ],
    steps: [
      'Open ChatGPT using the launch button on this page.',
      'Enter your prompt, question, or writing task.',
      'Review and refine the generated response for your needs.',
    ],
    faqs: [
      {
        q: 'What can I use ChatGPT for?',
        a: 'You can use ChatGPT for drafting text, brainstorming ideas, summarizing information, and answering general questions.',
      },
      {
        q: 'Does ChatGPT run in the browser?',
        a: 'Yes, it works directly in your web browser without requiring local software installation.',
      },
    ],
    related: ['claude', 'grammarly', 'notion'],
  },
  claude: {
    features: [
      'Structured writing and document analysis',
      'Helpful for editing, summarizing, and ideation',
      'Clean web-based workspace for long-form tasks',
    ],
    steps: [
      'Launch Claude from the button above.',
      'Provide context or paste the text you want to work on.',
      'Iterate on the output until it fits your goal.',
    ],
    faqs: [
      {
        q: 'How is Claude helpful for everyday writing?',
        a: 'Claude helps organize thoughts, draft clear documents, and analyze text in a natural conversational flow.',
      },
    ],
    related: ['chatgpt', 'grammarly', 'deepL'],
  },
  grammarly: {
    features: [
      'Checks spelling, grammar, and punctuation',
      'Suggests clearer phrasing and tone adjustments',
      'Useful for resumes, cover letters, and emails',
    ],
    steps: [
      'Open Grammarly in a new tab.',
      'Paste or type your text into the editor.',
      'Review the highlighted suggestions and apply improvements.',
    ],
    faqs: [
      {
        q: 'Is Grammarly useful for job seekers?',
        a: 'Yes, it helps polish resumes, cover letters, and professional emails before sending.',
      },
    ],
    related: ['chatgpt', 'claude', 'deepL'],
  },
  deepL: {
    features: [
      'Translates text and documents across multiple languages',
      'Produces natural-sounding phrasing',
      'Supports quick copy-and-paste translation in the browser',
    ],
    steps: [
      'Open DeepL Translator.',
      'Select your source and target languages.',
      'Paste your text to view the translation immediately.',
    ],
    faqs: [
      {
        q: 'What does DeepL Translator do?',
        a: 'It translates written text and documents between supported languages with clear, natural phrasing.',
      },
    ],
    related: ['grammarly', 'chatgpt', 'notion'],
  },
  canva: {
    features: [
      'Design posters, resumes, social graphics, and presentations',
      'Browser-based drag-and-drop editor',
      'Ready-to-customize layouts and typography tools',
    ],
    steps: [
      'Open Canva using the tool link.',
      'Choose a template such as a poster, resume, or card layout.',
      'Customize text, colors, and images, then export your design.',
    ],
    faqs: [
      {
        q: 'Can I create posters and resumes with Canva?',
        a: 'Yes, Canva provides templates and editing tools for posters, resumes, social posts, and presentations.',
      },
    ],
    related: ['remove-bg', 'figma', 'unsplash'],
  },
  'remove-bg': {
    features: [
      'Automatically removes image backgrounds',
      'Useful for passport-size photos, ID cards, and product shots',
      'Fast browser workflow with downloadable output',
    ],
    steps: [
      'Open Remove.bg.',
      'Upload the photo whose background you want to remove.',
      'Download the transparent or clean-background image.',
    ],
    faqs: [
      {
        q: 'When should I use Remove.bg?',
        a: 'It is helpful when preparing clean portrait photos for ID cards, resumes, posters, or product graphics.',
      },
    ],
    related: ['canva', 'unsplash', 'figma'],
  },
  figma: {
    features: [
      'Design interfaces, wireframes, and vector graphics',
      'Real-time collaboration in the browser',
      'Component and layout tools for web and app design',
    ],
    steps: [
      'Open Figma in your browser.',
      'Create a new design file or open an existing project.',
      'Build layouts, share links, and export assets.',
    ],
    faqs: [
      {
        q: 'Who is Figma best suited for?',
        a: 'Designers, students, and teams creating UI layouts, prototypes, and vector graphics.',
      },
    ],
    related: ['canva', 'codepen', 'unsplash'],
  },
  unsplash: {
    features: [
      'Browse high-resolution photography by keyword',
      'Curated collections for posters, blogs, and presentations',
      'Quickly search and download images',
    ],
    steps: [
      'Open Unsplash.',
      'Search for a topic or visual style.',
      'Select and download the photo for your design project.',
    ],
    faqs: [
      {
        q: 'What can I find on Unsplash?',
        a: 'High-resolution photographs across nature, business, technology, and creative themes.',
      },
    ],
    related: ['canva', 'remove-bg', 'figma'],
  },
  'google-analytics': {
    features: [
      'Track website traffic and page views',
      'Understand visitor behavior and acquisition channels',
      'Measure campaign and content performance',
    ],
    steps: [
      'Open Google Analytics.',
      'Select your website property.',
      'Review traffic, engagement, and conversion reports.',
    ],
    faqs: [
      {
        q: 'What does Google Analytics help measure?',
        a: 'It helps website owners understand how visitors find and interact with their pages.',
      },
    ],
    related: ['bitly', 'mailchimp', 'buffer'],
  },
  mailchimp: {
    features: [
      'Create and send email newsletters and campaigns',
      'Manage subscriber lists and audience segments',
      'Track campaign open and click performance',
    ],
    steps: [
      'Open Mailchimp.',
      'Choose an email layout and add your content.',
      'Select your audience list and schedule or send.',
    ],
    faqs: [
      {
        q: 'Who uses Mailchimp?',
        a: 'Small businesses, creators, and teams communicating with subscribers via email.',
      },
    ],
    related: ['buffer', 'bitly', 'google-analytics'],
  },
  bitly: {
    features: [
      'Shorten long URLs into clean, shareable links',
      'View click insights for shared links',
      'Useful for social posts, posters, and campaigns',
    ],
    steps: [
      'Open Bitly.',
      'Paste your long destination URL.',
      'Copy and share the shortened link.',
    ],
    faqs: [
      {
        q: 'Why shorten links with Bitly?',
        a: 'Shorter links look cleaner on social posts, printed materials, and messages while providing click insights.',
      },
    ],
    related: ['buffer', 'mailchimp', 'google-analytics'],
  },
  buffer: {
    features: [
      'Plan and schedule social media posts in advance',
      'Manage multiple social channels from one place',
      'Keep publishing consistent across the week',
    ],
    steps: [
      'Open Buffer.',
      'Connect your social accounts and compose a post.',
      'Choose a publish time or add it to your queue.',
    ],
    faqs: [
      {
        q: 'What does Buffer help with?',
        a: 'It simplifies scheduling and publishing posts across social media channels.',
      },
    ],
    related: ['canva', 'bitly', 'mailchimp'],
  },
  notion: {
    features: [
      'Organize notes, docs, wikis, and task lists',
      'Flexible pages for personal or team workflows',
      'Accessible from browser and desktop',
    ],
    steps: [
      'Open Notion.',
      'Create a page or choose a workspace template.',
      'Add notes, checklists, or tables to organize your work.',
    ],
    faqs: [
      {
        q: 'What can I organize in Notion?',
        a: 'Study notes, project plans, personal checklists, and shared team documentation.',
      },
    ],
    related: ['todoist', 'loom', 'chatgpt'],
  },
  todoist: {
    features: [
      'Capture daily tasks and due dates quickly',
      'Organize to-dos into projects and priorities',
      'Keep personal and work tasks clear',
    ],
    steps: [
      'Open Todoist.',
      'Add your tasks with optional due dates.',
      'Check off completed items as you progress.',
    ],
    faqs: [
      {
        q: 'How does Todoist help productivity?',
        a: 'It keeps your daily tasks structured so you can focus on what needs to be done next.',
      },
    ],
    related: ['notion', 'loom', 'chatgpt'],
  },
  codepen: {
    features: [
      'Write and preview HTML, CSS, and JavaScript live',
      'Test front-end snippets and UI ideas quickly',
      'Share interactive code demos via URL',
    ],
    steps: [
      'Open CodePen.',
      'Start a new Pen with HTML, CSS, and JS panels.',
      'Preview your changes live and save or share.',
    ],
    faqs: [
      {
        q: 'Who uses CodePen?',
        a: 'Web developers, students, and designers prototyping front-end components and layouts.',
      },
    ],
    related: ['figma', 'notion', 'loom'],
  },
  loom: {
    features: [
      'Record quick screen and camera walkthroughs',
      'Share video explanations via a simple link',
      'Save time compared to long written instructions',
    ],
    steps: [
      'Open Loom.',
      'Choose screen, camera, or both and start recording.',
      'Stop recording and copy the shareable video link.',
    ],
    faqs: [
      {
        q: 'When is Loom useful?',
        a: 'When you want to explain a design, bug, or workflow visually in a short video.',
      },
    ],
    related: ['notion', 'todoist', 'figma'],
  },
}

export function getToolSeo(tool) {
  const details = toolDetailsMap[tool.id] || {
    features: [tool.description],
    steps: [
      `Open ${tool.name} using the launch button.`,
      'Follow the on-screen workflow in the tool.',
    ],
    faqs: [],
    related: [],
  }

  return {
    path: `/tools/${tool.id}`,
    title: `${tool.name} — ${tool.category} Online Tool | ${SITE_NAME}`,
    description: `${tool.description} Access ${tool.name} in the ${tool.category} category on ${SITE_NAME}.`,
    h1: tool.name,
    intro: `${tool.name} is part of our ${tool.category} collection on ${SITE_NAME}. ${tool.description}`,
    ...details,
  }
}
