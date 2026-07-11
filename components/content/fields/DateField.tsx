"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

interface DateFieldProps {
  label: string
  /** ISO date string, e.g. "2026-07-11". */
  value: string
  onChange: (value: string) => void
  error?: string
  placeholder?: string
  id?: string
  className?: string
}

/** Wraps ui/input (type="date") + ui/label with a spot for a validation error message. */
export function DateField({
  label,
  value,
  onChange,
  error,
  placeholder,
  id,
  className,
}: DateFieldProps) {
  const inputId = id ?? React.useId()

  return (
    <div className={cn("space-y-1.5", className)}>
      <Label htmlFor={inputId}>{label}</Label>
      <Input
        id={inputId}
        type="date"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        className={cn(error && "border-destructive focus-visible:ring-destructive")}
      />
      {error ? <p className="text-xs text-destructive">{error}</p> : null}
    </div>
  )
}
