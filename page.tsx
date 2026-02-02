"use client"

import * as React from "react"
import { Copy, RotateCcw, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { ToolLayout } from "@/components/tool-layout"
import { getToolById } from "@/lib/tools-data"

interface TextStats {
  characters: number
  charactersNoSpaces: number
  words: number
  sentences: number
  paragraphs: number
  readingTime: string
  speakingTime: string
}

function analyzeText(text: string): TextStats {
  const trimmedText = text.trim()

  if (!trimmedText) {
    return {
      characters: 0,
      charactersNoSpaces: 0,
      words: 0,
      sentences: 0,
      paragraphs: 0,
      readingTime: "0 sec",
      speakingTime: "0 sec",
    }
  }

  const characters = text.length
  const charactersNoSpaces = text.replace(/\s/g, "").length
  const words = trimmedText.split(/\s+/).filter((word) => word.length > 0).length
  const sentences = trimmedText
    .split(/[.!?]+/)
    .filter((s) => s.trim().length > 0).length
  const paragraphs = trimmedText
    .split(/\n\n+/)
    .filter((p) => p.trim().length > 0).length

  // Average reading speed: 200-250 words per minute
  const readingMinutes = words / 225
  const readingTime =
    readingMinutes < 1
      ? `${Math.ceil(readingMinutes * 60)} sec`
      : `${Math.ceil(readingMinutes)} min`

  // Average speaking speed: 125-150 words per minute
  const speakingMinutes = words / 137
  const speakingTime =
    speakingMinutes < 1
      ? `${Math.ceil(speakingMinutes * 60)} sec`
      : `${Math.ceil(speakingMinutes)} min`

  return {
    characters,
    charactersNoSpaces,
    words,
    sentences,
    paragraphs,
    readingTime,
    speakingTime,
  }
}

export default function WordCounterPage() {
  const tool = getToolById("word-counter")!
  const [text, setText] = React.useState("")
  const [copied, setCopied] = React.useState(false)

  const stats = analyzeText(text)

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const clearText = () => {
    setText("")
  }

  const statItems = [
    { label: "Words", value: stats.words },
    { label: "Characters", value: stats.characters },
    { label: "Characters (no spaces)", value: stats.charactersNoSpaces },
    { label: "Sentences", value: stats.sentences },
    { label: "Paragraphs", value: stats.paragraphs },
    { label: "Reading Time", value: stats.readingTime },
    { label: "Speaking Time", value: stats.speakingTime },
  ]

  return (
    <ToolLayout tool={tool}>
      <div className="space-y-6">
        {/* Text Input */}
        <div>
          <Textarea
            placeholder="Type or paste your text here..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="min-h-[200px] resize-y text-base leading-relaxed"
          />
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-3">
          <Button
            variant="outline"
            onClick={copyToClipboard}
            disabled={!text}
            className="gap-2 bg-transparent"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy Text
              </>
            )}
          </Button>
          <Button
            variant="ghost"
            onClick={clearText}
            disabled={!text}
            className="gap-2 text-muted-foreground"
          >
            <RotateCcw className="h-4 w-4" />
            Clear
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {statItems.map((item) => (
            <div
              key={item.label}
              className="p-4 rounded-xl bg-muted/50 text-center"
            >
              <p className="text-2xl font-bold text-foreground">{item.value}</p>
              <p className="text-sm text-muted-foreground mt-1">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </ToolLayout>
  )
}
