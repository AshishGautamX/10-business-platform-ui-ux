import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "../../lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-[14px] text-[15px] font-semibold ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-pace-primary text-white hover:bg-pace-primary-strong",
        secondary: "bg-pace-primary-soft text-pace-ink hover:bg-[#ffd3c7]",
        ghost: "hover:bg-[#f4e9dd] text-pace-ink",
        destructive: "bg-red-600 text-white hover:bg-red-700",
        outline: "border border-pace-border bg-pace-surface hover:bg-[#f8efe5] text-pace-ink",
      },
      size: {
        default: "h-[52px] px-6 py-2 w-full",
        sm: "h-9 rounded-md px-3 w-auto",
        lg: "h-14 rounded-xl px-8 w-full text-lg",
        icon: "h-10 w-10 p-0 rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
