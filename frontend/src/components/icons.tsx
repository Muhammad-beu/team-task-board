import type { TaskStatus } from '../types'

// Stroke icons from the design. They take their color from the surrounding text.

interface IconProps {
  size?: number
  strokeWidth?: number
}

function Svg({ size = 18, strokeWidth = 2, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

export const PlusIcon = (p: IconProps) => <Svg {...p}><path d="M12 5v14M5 12h14" /></Svg>
export const CloseIcon = (p: IconProps) => <Svg {...p}><path d="M6 6l12 12M18 6L6 18" /></Svg>
export const ChevronLeftIcon = (p: IconProps) => <Svg {...p}><path d="M15 18l-6-6 6-6" /></Svg>
export const ChevronRightIcon = (p: IconProps) => <Svg {...p}><path d="M9 18l6-6-6-6" /></Svg>
export const ArrowRightIcon = (p: IconProps) => <Svg {...p}><path d="M5 12h14M13 6l6 6-6 6" /></Svg>
export const CheckIcon = (p: IconProps) => <Svg {...p}><path d="M5 12l4 4 10-10" /></Svg>
export const AlertIcon = (p: IconProps) => <Svg {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v6M12 16.5v.5" /></Svg>
export const MoveIcon = (p: IconProps) => (
  <Svg {...p}><path d="M5 9l-3 3 3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M2 12h20M12 2v20" /></Svg>
)
export const TrashIcon = (p: IconProps) => (
  <Svg {...p}><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3" /></Svg>
)
export const LeafIcon = (p: IconProps) => (
  <Svg {...p}><path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z" /><path d="M5 19l8-8" /></Svg>
)

/** To Do: a seed. */
export const SeedIcon = (p: IconProps) => (
  <Svg {...p}><path d="M12 4c4 3 5.5 7 4.5 10a4.6 4.6 0 0 1-9 0C6.5 11 8 7 12 4z" /><path d="M12 10v6" /></Svg>
)

/** In Progress: a sprout. */
export const SproutIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 21v-9" />
    <path d="M12 12C12 8 9 6 5 6c0 4 3 6 7 6z" />
    <path d="M12 11c0-3 2.5-5 6.5-5 0 3-2.5 5-6.5 5z" />
  </Svg>
)

/** Done: a flower. */
export const FlowerIcon = (p: IconProps) => (
  <Svg {...p}>
    <path d="M12 21v-8" />
    <circle cx="12" cy="5.6" r="2.4" />
    <circle cx="15.6" cy="8.2" r="2.4" />
    <circle cx="14.2" cy="12.2" r="2.4" />
    <circle cx="9.8" cy="12.2" r="2.4" />
    <circle cx="8.4" cy="8.2" r="2.4" />
  </Svg>
)

export function ColumnIcon({ status, ...p }: IconProps & { status: TaskStatus }) {
  if (status === 'TODO') return <SeedIcon strokeWidth={1.8} {...p} />
  if (status === 'IN_PROGRESS') return <SproutIcon strokeWidth={1.8} {...p} />
  return <FlowerIcon strokeWidth={1.7} {...p} />
}

export function EmptyPlantIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 38c6-2 26-2 32 0" />
      <path d="M24 37V24" />
      <path d="M24 25c0-6-4-9-10-9 0 6 4 9 10 9z" />
      <path d="M24 23c0-5 3.5-8 9-8 0 5-3.5 8-9 8z" />
    </svg>
  )
}
