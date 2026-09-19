import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2",
  {
    variants: {
      variant: {
        primary: "bg-primary-600 text-white hover:bg-primary-700 shadow-md shadow-primary-600/20",
        default: "bg-primary-600 text-white hover:bg-primary-700 shadow-md shadow-primary-600/20",
        outline: "border border-gray-200 bg-white text-ink hover:bg-gray-50 hover:border-gray-300",
        ghost: "bg-transparent text-ink hover:bg-gray-100",
        link: "bg-transparent text-primary-600 underline-offset-4 hover:underline",
        destructive: "bg-red-600 text-white hover:bg-red-700 shadow",
        secondary: "bg-gray-100 text-ink hover:bg-gray-200",
        success: "bg-green-600 text-white hover:bg-green-700 shadow",
        warning: "bg-yellow-500 text-white hover:bg-yellow-600 shadow",
        info: "bg-sky-500 text-white hover:bg-sky-600 shadow",
        purple: "bg-purple-600 text-white hover:bg-purple-700 shadow",
        black: "bg-black text-white hover:bg-gray-800 shadow",
        gradient: "bg-brand-gradient bg-[length:200%_auto] hover:bg-[position:100%_0] text-white shadow-lg shadow-primary-600/25",
        custom: "",
      },
      size: {
        sm: "h-8 px-3 text-sm",
        md: "h-10 px-5 text-base",
        lg: "h-12 px-7 text-lg",
        xl: "h-14 px-8 text-xl",
        icon: "size-10",
      },
      rounded: {
        none: "rounded-none",
        sm: "rounded-sm",
        md: "rounded-md",
        lg: "rounded-lg",
        xl: "rounded-xl",
        full: "rounded-full",
      },
      fontSize: {
        12: "text-[12px]",
        14: "text-[14px]",
        15: "text-[15px]",
        16: "text-[16px]",
        18: "text-[18px]",
        20: "text-[20px]",
        24: "text-[24px]",
      },
      fontWeight: {
        normal: "font-normal",
        medium: "font-medium",
        semibold: "font-semibold",
        bold: "font-bold",
        extrabold: "font-extrabold",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
      rounded: "md",
      fontSize: 16,
      fontWeight: "medium",
    },
  }
)


function Button({
  className,
  variant,
  size,
  rounded,
  fontSize,
  fontWeight,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button"
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, rounded, fontSize, fontWeight }), className)}
      {...props}
    />
  )
}


export { Button, buttonVariants }
