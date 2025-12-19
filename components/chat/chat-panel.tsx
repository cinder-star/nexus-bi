"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Send, Plus, Clock, MessageSquare, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"
import type { Message, ConversationHistory } from "@/lib/ai-tools"
import { ChatMessage } from "./chat-message"

interface ChatPanelProps {
  messages: Message[]
  onSendMessage: (content: string) => void
  isLoading: boolean
  conversations: ConversationHistory[]
  activeConversationId: string | null
  onNewConversation: () => void
  onSelectConversation: (id: string) => void
}

const suggestedQueries = [
  "Show pipeline by stage and expected close this quarter",
  "Win rate by segment and sales rep",
  "Top accounts by closed-won revenue",
  "Product mix for closed-won deals",
]

export function ChatPanel({
  messages,
  onSendMessage,
  isLoading,
  conversations,
  activeConversationId,
  onNewConversation,
  onSelectConversation,
}: ChatPanelProps) {
  const [input, setInput] = useState("")
  const bottomRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return
    onSendMessage(input.trim())
    setInput("")
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  const handleSuggestionClick = (query: string) => {
    onSendMessage(query)
  }

  return (
    <div className="flex w-[420px] min-h-0 flex-col border-r border-border bg-sidebar">
      {/* History Section */}
      <div className="border-b border-border p-3">
        <div className="mb-2 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            <Clock className="h-3 w-3" />
            History
          </div>
          <Button variant="ghost" size="sm" className="h-7 gap-1 px-2 text-xs" onClick={onNewConversation}>
            <Plus className="h-3 w-3" />
            New
          </Button>
        </div>
        <div className="space-y-1">
          {conversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => onSelectConversation(conv.id)}
              className={cn(
                "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm transition-colors hover:bg-accent",
                activeConversationId === conv.id && "bg-accent",
              )}
            >
              <MessageSquare className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="flex-1 truncate">{conv.title}</span>
              <span className="text-xs text-muted-foreground">
                {conv.updatedAt.toLocaleDateString(undefined, { month: "short", day: "numeric" })}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 min-h-0">
        <div className="flex flex-col gap-4 p-4">
          {messages.map((message) => (
            <ChatMessage key={message.id} message={message} />
          ))}
          {isLoading && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="flex gap-1">
                <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.3s]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.15s]" />
                <span className="h-2 w-2 animate-bounce rounded-full bg-muted-foreground" />
              </div>
              <span>Analyzing data...</span>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
      </ScrollArea>

      {/* Suggestions */}
      {messages.length <= 1 && (
        <div className="border-t border-border p-3">
          <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            <Sparkles className="h-3 w-3" />
            Suggested
          </div>
          <div className="flex flex-wrap gap-2">
            {suggestedQueries.map((query) => (
              <button
                key={query}
                onClick={() => handleSuggestionClick(query)}
                className="rounded-full border border-border bg-background px-3 py-1.5 text-xs text-foreground transition-colors hover:bg-accent"
              >
                {query}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="border-t border-border p-3">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <Textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about your data..."
            className="min-h-[44px] max-h-[120px] resize-none bg-background"
            rows={1}
          />
          <Button
            type="submit"
            size="icon"
            disabled={!input.trim()}
            className="h-[44px] w-[44px] shrink-0"
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
        <p className="mt-2 text-center text-xs text-muted-foreground">
          Connected to <span className="font-medium">sales_crm</span> database
        </p>
      </div>
    </div>
  )
}
