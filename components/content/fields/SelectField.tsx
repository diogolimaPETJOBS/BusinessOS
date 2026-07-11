"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

interface SelectFieldOption {
  value: string
  label: string
}

interface SelectFieldProps {
  label: string
  value: string
  onChange: (value: string) => void
  options: SelectFieldOption[]
  error?: string
  placeholder?: string
  id?: string
  className?: string
}

/** Wraps ui/select + ui/label with a spot for a validation error message. */
export function SelectField({
  label,
  value,
  onChange,
  options,
  error,
  placeholder,
  id,
  className,
}: SelectFieldProps) {
  const inputId = id ?? React.useId()

  return (
    <div className={cn("space-y-1.5", className)}>
      <Label htmlFor={inputId}>{label}</Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger
          id={inputId}
          aria-invalid={!!error}
          className={cn(error && "border-destructive focus:ring-destructive")}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {error ? <p className="text-xs text-destructive">{error}</p> : null}
    </div>
  )
}
