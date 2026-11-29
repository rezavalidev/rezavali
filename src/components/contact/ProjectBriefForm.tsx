'use client'

import { Send } from 'lucide-react'
import { type FormEvent, useState } from 'react'

const projectTypes = [
  'Telegram Mini App',
  'Bot & TON Integration',
  'Portfolio Website',
  'Other',
]

export default function ProjectBriefForm() {
  const [projectType, setProjectType] = useState(projectTypes[0])
  const [name, setName] = useState('')
  const [contact, setContact] = useState('')
  const [details, setDetails] = useState('')

  const submitInquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const subject = encodeURIComponent(`Project Inquiry: ${projectType}`)
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Telegram / Email: ${contact}`,
        `Project type: ${projectType}`,
        '',
        'Project goals & timeline:',
        details,
      ].join('\n'),
    )

    window.location.href = `mailto:hello@rezavali.dev?subject=${subject}&body=${body}`
  }

  return (
    <div className="bg-light-surface-container-lowest border-light-outline-variant flex flex-col gap-6 rounded-[24px] border p-6 lg:col-span-7 lg:p-8">
      <div className="flex flex-col gap-1">
        <h2 className="font-headline text-light-on-surface text-2xl leading-[30px] font-semibold">
          Project Brief
        </h2>
        <p className="text-light-on-surface-variant text-[15px] leading-6">
          Share a few details and I&apos;ll reply with timeline and scope
          options.
        </p>
      </div>

      <form className="flex flex-col gap-4" onSubmit={submitInquiry}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="client-name"
              className="text-light-on-surface text-sm font-semibold"
            >
              Your Name
            </label>
            <input
              id="client-name"
              type="text"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Alexei Morozov"
              className="bg-light-surface text-light-on-surface border-light-outline-variant focus:border-light-primary focus:ring-light-primary w-full rounded-xl border px-3.5 py-2.5 text-[15px] outline-none focus:ring-1"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="client-contact"
              className="text-light-on-surface text-sm font-semibold"
            >
              Telegram @Handle or Email
            </label>
            <input
              id="client-contact"
              type="text"
              required
              value={contact}
              onChange={(event) => setContact(event.target.value)}
              placeholder="@alexei or alexei@studio.io"
              className="bg-light-surface text-light-on-surface border-light-outline-variant focus:border-light-primary focus:ring-light-primary w-full rounded-xl border px-3.5 py-2.5 text-[15px] outline-none focus:ring-1"
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="text-light-on-surface text-sm font-semibold">
            What are we building?
          </span>
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Project type"
          >
            {projectTypes.map((type) => {
              const active = projectType === type
              return (
                <button
                  key={type}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setProjectType(type)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-low border-light-outline-variant text-light-on-surface border'
                  }`}
                >
                  {type}
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="project-details"
            className="text-light-on-surface text-sm font-semibold"
          >
            Project Goals &amp; Timeline
          </label>
          <textarea
            id="project-details"
            rows={5}
            required
            value={details}
            onChange={(event) => setDetails(event.target.value)}
            placeholder="Describe your idea, key features (e.g., TON Connect, bilingual EN/FA, Payload CMS), and target launch window..."
            className="bg-light-surface text-light-on-surface border-light-outline-variant focus:border-light-primary focus:ring-light-primary w-full resize-y rounded-xl border px-3.5 py-2.5 text-[15px] leading-6 outline-none focus:ring-1"
          />
        </div>

        <button
          type="submit"
          className="from-light-primary via-light-primary-container to-telegram-accent text-light-on-primary mt-1 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r px-8 py-3.5 text-sm font-semibold transition-opacity hover:opacity-95"
        >
          <Send className="size-4" aria-hidden="true" />
          Send Project Inquiry
        </button>
      </form>
    </div>
  )
}
