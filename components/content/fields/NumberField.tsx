"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"

interface NumberFieldProps {
  label: string
  value: number | ""
  onChange: (value: number | "") => void
  error?: string
  placeholder?: string
  id?: string
  min?: number
  max?: number
  step?: number
  className?: string
}

/** Wraps ui/input (type="number") + ui/label with a spot for a validation error message. */
export function NumberField({
  label,
  value,
  onChange,
  error,
  placeholder,
  id,
  min,
  max,
  step,
  className,
}: NumberFieldProps) {
  const inputId = id ?? React.useId()

  return (
    <div className={cn("space-y-1.5", className)}>
      <Label htmlFor={inputId}>{label}</Label>
      <Input
        id={inputId}
        type="number"
        value={value}
        placeholder={placeholder}
        min={min}
        max={max}
        step={step}
        onChange={(e) => {
          const raw = e.target.value
          onChange(raw === "" ? "" : Number(raw))
        }}
        aria-invalid={!!error}
        className={cn(error && "border-destructive focus-visible:ring-destructive")}
      />
      {error ? <p className="text-xs text-destructive">{error}</p> : null}
    </div>
  )
}
