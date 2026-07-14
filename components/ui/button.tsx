import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
const buttonVariants = cva("inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 disabled:pointer-events-none disabled:opacity-50", {
  variants: { variant: { default: "bg-white text-black hover:bg-zinc-200 shadow-[0_0_35px_rgba(255,255,255,.12)]", outline: "border border-white/15 bg-white/[.04] text-white hover:bg-white/[.09]", ghost: "text-zinc-300 hover:text-white hover:bg-white/[.06]" }, size: { default: "h-11 px-5", lg: "h-13 px-7 text-base", sm: "h-9 px-4" } },
  defaultVariants: { variant: "default", size: "default" }
});
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> { asChild?: boolean }
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, asChild=false, ...props }, ref) => { const Comp = asChild ? Slot : "button"; return <Comp className={cn(buttonVariants({variant,size,className}))} ref={ref} {...props}/> });
Button.displayName="Button";
