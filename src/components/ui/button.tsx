import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
  {
    variants: {
      variant: {
        primary: "bg-blue-600 text-white hover:bg-blue-700 shadow",
        default: "bg-blue-600 text-white hover:bg-blue-700 shadow",
        outline: "border border-gray-300 bg-white text-gray-800 hover:bg-gray-100",
        ghost: "bg-transparent text-gray-700 hover:bg-gray-100",
        link: "bg-transparent text-blue-600 underline-offset-4 hover:underline",
        destructive: "bg-red-600 text-white hover:bg-red-700 shadow",
        secondary: "bg-gray-200 text-gray-900 hover:bg-gray-300",
        success: "bg-green-600 text-white hover:bg-green-700 shadow",
        warning: "bg-yellow-500 text-white hover:bg-yellow-600 shadow",
        info: "bg-sky-500 text-white hover:bg-sky-600 shadow",
        purple: "bg-purple-600 text-white hover:bg-purple-700 shadow",
        black: "bg-black text-white hover:bg-gray-800 shadow",
        gradient: "bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:opacity-90 shadow",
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
