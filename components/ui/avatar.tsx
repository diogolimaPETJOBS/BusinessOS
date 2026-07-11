import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/**
 * Circular icon/initials chip — e.g. a brand icon (lucide-react) on a soft
 * pastel background, or a solid dark circle for high-contrast icons. Not a
 * user-photo avatar (no image src / load-fallback handling); pass an icon
 * or short text as `children`.
 */
const avatarVariants = cva(
  "inline-flex shrink-0 items-center justify-center rounded-full font-medium [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-muted text-foreground",
        rose: "bg-rose-soft text-foreground",
        indigo: "bg-indigo-soft text-foreground",
        sky: "bg-sky-soft text-foreground",
        amber: "bg-amber-soft text-foreground",
        dark: "bg-primary text-primary-foreground",
      },
      size: {
        sm: "h-8 w-8 text-xs [&_svg]:size-3.5",
        md: "h-10 w-10 text-sm [&_svg]:size-4",
        lg: "h-12 w-12 text-base [&_svg]:size-5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  }
)

export interface AvatarProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof avatarVariants> {}

const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  ({ className, variant, size, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(avatarVariants({ variant, size, className }))}
      {...props}
    />
  )
)
Avatar.displayName = "Avatar"

export { Avatar, avatarVariants }
