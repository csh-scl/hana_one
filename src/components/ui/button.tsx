import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost' | 'secondary';
  size?: 'default' | 'sm' | 'lg';
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', ...props }, ref) => {
    return (
      <button
        className={cn(
          "inline-flex items-center justify-center font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hana-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
          variant === 'default' && "bg-hana-500 text-white hover:bg-hana-600 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-hana-500/25",
          variant === 'outline' && "border-2 border-hana-500 text-hana-500 hover:bg-hana-50",
          variant === 'ghost' && "text-hana-600 hover:bg-hana-50",
          variant === 'secondary' && "bg-slate-100 text-slate-700 hover:bg-slate-200",
          size === 'default' && "h-11 px-6 rounded-xl text-sm",
          size === 'sm' && "h-9 px-4 rounded-lg text-sm",
          size === 'lg' && "h-14 px-10 rounded-xl text-base",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
