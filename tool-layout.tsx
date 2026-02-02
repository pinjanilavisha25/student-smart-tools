import React from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Tool } from "@/lib/tools-data"

interface ToolLayoutProps {
  tool: Tool
  children: React.ReactNode
}

export function ToolLayout({ tool, children }: ToolLayoutProps) {
  const Icon = tool.icon

  return (
    <div className="py-8 sm:py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Back button */}
        <Link href="/tools">
          <Button variant="ghost" size="sm" className="gap-2 -ml-2 mb-6">
            <ArrowLeft className="h-4 w-4" />
            Back to Tools
          </Button>
        </Link>

        {/* Header */}
        <div className="flex items-start gap-4 mb-8">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary flex-shrink-0">
            <Icon className="h-7 w-7" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
              {tool.name}
            </h1>
            <p className="mt-1 text-muted-foreground">
              {tool.description}
            </p>
          </div>
        </div>

        {/* Tool Content */}
        <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
          {children}
        </div>

        {/* Description */}
        <div className="mt-8 p-6 rounded-xl bg-muted/50">
          <h2 className="text-lg font-semibold text-foreground">
            About this tool
          </h2>
          <p className="mt-2 text-muted-foreground leading-relaxed">
            {tool.longDescription}
          </p>
        </div>
      </div>
    </div>
  )
}
