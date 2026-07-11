"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

interface NavItem {
  label: string
  href: string
}

interface NavSection {
  label: string
  items: NavItem[]
}

/**
 * Sidebar navigation structure, matching spec §4's routing table and the
 * 4 top-level sections in their required order.
 */
const NAV_SECTIONS: NavSection[] = [
  {
    label: "Founder",
    items: [
      { label: "Objetivo", href: "/founder/objetivo" },
      { label: "Estilo de vida", href: "/founder/estilo-de-vida" },
    ],
  },
  {
    label: "Direção",
    items: [
      { label: "Mapa do Mercado", href: "/direcao/mapa-do-mercado" },
      { label: "Mapa de Problemas", href: "/direcao/mapa-de-problemas" },
      {
        label: "Perfil Ideal de Cliente",
        href: "/direcao/perfil-ideal-de-cliente",
      },
      { label: "Tese de Valor", href: "/direcao/tese-de-valor" },
      { label: "Oferta", href: "/direcao/oferta" },
    ],
  },
  {
    label: "Validação",
    items: [
      { label: "Oferta", href: "/validacao/oferta" },
      { label: "Primeiros clientes", href: "/validacao/primeiros-clientes" },
    ],
  },
  {
    label: "Caixa",
    items: [
      { label: "Fluxo de Caixa", href: "/caixa/fluxo-de-caixa" },
      { label: "ERP", href: "/caixa/erp" },
    ],
  },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar>
      <SidebarHeader>
        <Link
          href="/"
          className="flex items-center px-2 py-1.5 text-sm font-semibold tracking-tight"
        >
          BusinessOS
        </Link>
      </SidebarHeader>
      <SidebarContent>
        {NAV_SECTIONS.map((section) => (
          <SidebarGroup key={section.label}>
            <SidebarGroupLabel>{section.label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {section.items.map((item) => {
                  const isActive =
                    pathname === item.href ||
                    pathname?.startsWith(`${item.href}/`)

                  return (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton
                        asChild
                        isActive={isActive}
                        className={cn(
                          "rounded-md hover:bg-accent hover:text-accent-foreground"
                        )}
                      >
                        <Link href={item.href}>
                          <span>{item.label}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  )
}
