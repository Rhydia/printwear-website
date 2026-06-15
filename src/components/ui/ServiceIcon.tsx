import type { ReactNode } from 'react'

interface ServiceIconProps {
  name: string
  className?: string
}

const icons: Record<string, ReactNode> = {
  briefcase: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M20 7H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2zM16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"
    />
  ),
  megaphone: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M11 5L6 9H2v6h4l5 4V5zm8.5 3.5a4.5 4.5 0 010 7M15 3a9 9 0 010 18"
    />
  ),
  expand: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 4h-4m4 0l-5-5"
    />
  ),
  shirt: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M6 3l3 2h6l3-2 4 3-2 4v12H4V7L2 3l4 0z"
    />
  ),
  package: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"
    />
  ),
  palette: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 2C6.5 2 2 6.2 2 11.5S5.5 21 12 21c.8 0 1.5-.7 1.5-1.5 0-.4-.2-.8-.5-1.1-.3-.3-.5-.7-.5-1.1 0-1.1.9-2 2-2h1.5c3.3 0 6-2.7 6-6 0-4.8-4-8.5-8.5-8.5z"
    />
  ),
}

export default function ServiceIcon({ name, className = 'h-6 w-6' }: ServiceIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      className={className}
      aria-hidden="true"
    >
      {icons[name] ?? icons.palette}
    </svg>
  )
}
