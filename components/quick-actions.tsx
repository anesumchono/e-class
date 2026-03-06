"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LucideIcon } from "lucide-react"

interface QuickAction {
  label: string
  description: string
  href: string
  icon: LucideIcon
  variant?: "default" | "outline" | "secondary"
}

interface QuickActionsProps {
  title?: string
  actions: QuickAction[]
}

export function QuickActions({ title = "Quick Actions", actions }: QuickActionsProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>Common tasks and shortcuts</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {actions.map((action) => (
            <Button
              key={action.href}
              variant={action.variant || "outline"}
              className="h-auto py-4 px-4 justify-start"
              asChild
            >
              <Link href={action.href}>
                <div className="flex items-start gap-3 w-full">
                  <action.icon className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <div className="text-left">
                    <div className="font-medium">{action.label}</div>
                    <div className="text-xs text-muted-foreground font-normal mt-0.5">
                      {action.description}
                    </div>
                  </div>
                </div>
              </Link>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
