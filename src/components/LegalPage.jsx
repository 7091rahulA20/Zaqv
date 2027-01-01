import { ArrowLeft } from 'lucide-react'

const legalContent = {
  privacy: {
    eyebrow: 'Trust & Transparency',
    title: 'Privacy Policy',
    intro:
      'This Privacy Policy explains how RSAGENCY Tools handles information when you browse our online tools directory.',
    sections: [
      {
        heading: '1. Directory & External Tools',
        body: 'RSAGENCY Tools is a curated directory that links to third-party online tools. When you click "Open Tool", you leave our website and interact directly with that external tool under its own privacy policy and terms.',
      },
      {
        heading: '2. Search & Local Browser State',
        body: 'The search bar and category filters run locally in your browser to filter the tools listed on this site. We do not store or index private personal documents, resumes, or generated files.',
      },
      {
        heading: '3. Contact Form Data',
        body: 'If a contact submission endpoint is configured on the Contact Us page, the name, email, subject, and message you submit are used solely to respond to your inquiry.',
      },
      {
        heading: '4. Analytics & Search Console',
        body: 'If Google Analytics 4 is enabled via environment configuration, aggregated usage metrics (such as page views) may be collected without exposing private user documents.',
      },
    ],
  },
  terms: {
    eyebrow: 'Platform Guidelines',
    title: 'Terms and Conditions',
    intro:
      'By accessing and using RSAGENCY Tools, you agree to the following straightforward terms.',
    sections: [
      {
        heading: '1. Purpose of the Platform',
        body: 'RSAGENCY Tools provides an organized directory and informational guides for online productivity, design, AI writing, marketing, and developer tools.',
      },
      {
        heading: '2. Third-Party Links & Services',
        body: 'Each listed tool links to an independent external website. RSAGENCY Tools does not own, operate, or control third-party tools and is not responsible for their availability, pricing, or terms of service.',
      },
      {
        heading: '3. Acceptable Use',
        body: 'You agree to use this website lawfully and not attempt to disrupt site availability, scrape private endpoints, or misuse the contact form.',
      },
      {
        heading: '4. Updates to These Terms',
        body: 'We may update these terms as the platform evolves. Continued use of the website constitutes acceptance of the current terms.',
      },
    ],
  },
}

export default function LegalPage({ type = 'privacy', onNavigatePath }) {
  const content = legalContent[type] || legalContent.privacy

  return (
    <article className="relative z-10 mx-auto max-w-4xl px-5 pb-16 pt-6 sm:px-8 sm:pb-20 sm:pt-10">
      <a
        href="/"
        onClick={(e) => {
          e.preventDefault()
          onNavigatePath('/')
        }}
        className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#063D2D] transition-colors hover:text-[#D99B16]"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Back to Home</span>
      </a>

      <div className="rounded-[28px] border border-[#DCD2B9] bg-[#FFFDF6] p-6 shadow-card sm:p-10">
        <p className="font-hand text-2xl font-bold text-[#D99B16]">
          {content.eyebrow}
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#063D2D] sm:text-4xl">
          {content.title}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#69675C] sm:text-base">
          {content.intro}
        </p>

        <div className="mt-8 space-y-6 border-t border-[#DCD2B9]/70 pt-6">
          {content.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-lg font-bold text-[#17251F]">
                {section.heading}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#69675C]">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </div>
    </article>
  )
}
