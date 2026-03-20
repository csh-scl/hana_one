import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'secondary' | 'success' | 'outline';
}

function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-colors",
        variant === 'default' && "bg-hana-500 text-white",
        variant === 'secondary' && "bg-slate-100 text-slate-700",
        variant === 'success' && "bg-emerald-100 text-emerald-700",
        variant === 'outline' && "border border-hana-300 text-hana-600",
        className
      )}
      {...props}
    />
  )
}

export { Badge }
