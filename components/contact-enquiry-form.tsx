'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';

import { contactLinks, enquiryTopics } from '@/lib/site';

const fieldClass = 'mt-1.5 min-w-0 w-full rounded-lg border border-[#87978e] bg-white px-3 py-2.5 text-base font-normal text-ink placeholder:text-muted focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/30';

export function ContactEnquiryForm() {
  const params = useSearchParams();
  const requestedTopic = params.get('topic') ?? '';
  const defaultTopic = Object.hasOwn(enquiryTopics, requestedTopic) ? requestedTopic : 'project';
  return <EnquiryFields key={defaultTopic} defaultTopic={defaultTopic} />;
}

function EnquiryFields({ defaultTopic }: { defaultTopic: string }) {
  const [draft, setDraft] = useState<string>();

  function composeEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? '').trim();
    const topic = value('topic') as keyof typeof enquiryTopics;
    const details = [
      `Name: ${value('name')}`,
      `Email: ${value('email')}`,
      ...(value('organisation') ? [`Organisation: ${value('organisation')}`] : []),
      '',
      value('message'),
    ].join('\r\n');
    const href = `${contactLinks.email}?subject=${encodeURIComponent('Website enquiry: ' + enquiryTopics[topic])}&body=${encodeURIComponent(details)}`;

    setDraft(href);
    window.location.assign(href);
  }

  return (
    <>
      <form className="mt-5 grid gap-4" onSubmit={composeEnquiry} onChange={() => setDraft(undefined)}>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-semibold text-ink">
            Full Name
            <input className={fieldClass} name="name" placeholder="Your name" autoComplete="name" maxLength={100} required />
          </label>
          <label className="text-sm font-semibold text-ink">
            Email Address
            <input className={fieldClass} name="email" placeholder="you@example.com" type="email" autoComplete="email" maxLength={254} required />
          </label>
        </div>
        <label className="text-sm font-semibold text-ink">
          Organisation <span className="font-normal text-muted">(optional)</span>
          <input className={fieldClass} name="organisation" placeholder="Company or institution" autoComplete="organization" maxLength={120} />
        </label>
        <label className="text-sm font-semibold text-ink">
          Enquiry Topic
          <select className={fieldClass} name="topic" defaultValue={defaultTopic}>
            {Object.entries(enquiryTopics).map(([key, label]) => <option key={key} value={key}>{key === 'assessment' ? 'AI Readiness Assessment' : label}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold text-ink">
          What Would You Like to Discuss?
          <textarea className={fieldClass + ' min-h-32'} name="message" placeholder="Briefly describe your requirements" aria-describedby="enquiry-help" maxLength={600} required />
        </label>
        <p id="enquiry-help" className="text-sm leading-6 text-muted">
          Keep it brief and leave out confidential information. The form prepares a draft for you to review and send in your email app. Read our <Link href="/privacy" className="font-semibold text-forest underline">Privacy Notice</Link>.
        </p>
        <button type="submit" className="w-fit rounded-md bg-forest px-4 py-3 text-sm font-semibold text-white hover:bg-forest-deep">
          Open Email Draft
        </button>
      </form>
      <div className="mt-3 text-sm leading-6 text-muted" role="status" aria-live="polite">
        {draft ? <p>If your email app did not open, <a href={draft} className="font-semibold text-forest underline">open the draft again</a> or email Skymouse directly.</p> : null}
      </div>
    </>
  );
}
