"use client"

import { useState, useCallback } from "react"
import { ChatPanel } from "./chat/chat-panel"
import { VisualizationPanel } from "./visualization/visualization-panel"
import { Header } from "./layout/header"
import type { Message, ToolResult, ConversationHistory } from "@/lib/ai-tools"
import { getAIResponse } from "@/lib/ai-tools"

export function BIApp() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Welcome to **Nexus BI**. I'm connected to your sales CRM dataset and ready to help you analyze pipeline, win rates, product mix, and account health.",
      timestamp: new Date(),
    },
  ])
  const [currentVisualization, setCurrentVisualization] = useState<ToolResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [conversations, setConversations] = useState<ConversationHistory[]>([
    {
      id: "1",
      title: "Q4 Revenue Analysis",
      messages: [],
      createdAt: new Date(Date.now() - 86400000 * 2),
      updatedAt: new Date(Date.now() - 86400000 * 2),
    },
    {
      id: "2",
      title: "Customer Segmentation",
      messages: [],
      createdAt: new Date(Date.now() - 86400000 * 5),
      updatedAt: new Date(Date.now() - 86400000 * 5),
    },
    {
      id: "3",
      title: "Product Performance",
      messages: [],
      createdAt: new Date(Date.now() - 86400000 * 7),
      updatedAt: new Date(Date.now() - 86400000 * 7),
    },
  ])
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null)

  const handleSendMessage = useCallback(
    async (content: string) => {
      const userMessage: Message = {
        id: Date.now().toString(),
        role: "user",
        content,
        timestamp: new Date(),
      }

      const nextHistory = [...messages, userMessage]
      setMessages((prev) => [...prev, userMessage])
      setIsLoading(true)

      try {
        const { response, visualization } = await getAIResponse(content, nextHistory)

        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: response,
          visualization,
          timestamp: new Date(),
        }

        setMessages((prev) => [...prev, assistantMessage])

        if (visualization) {
          setCurrentVisualization(visualization)
        }
      } finally {
        setIsLoading(false)
      }
    },
    [messages],
  )

  const handleNewConversation = useCallback(() => {
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        content:
          "Welcome to **Nexus BI**. I'm connected to your sales CRM dataset and ready to help you analyze pipeline, win rates, product mix, and account health.",
        timestamp: new Date(),
      },
    ])
    setCurrentVisualization(null)
    setActiveConversationId(null)
  }, [])

  const handleSelectConversation = useCallback((id: string) => {
    setActiveConversationId(id)
    // In a real app, this would load the conversation messages
  }, [])

  return (
    <div className="flex h-screen min-h-0 flex-col bg-background">
      <Header />
      <div className="flex flex-1 min-h-0 overflow-hidden">
        <ChatPanel
          messages={messages}
          onSendMessage={handleSendMessage}
          isLoading={isLoading}
          conversations={conversations}
          activeConversationId={activeConversationId}
          onNewConversation={handleNewConversation}
          onSelectConversation={handleSelectConversation}
        />
        <VisualizationPanel visualization={currentVisualization} />
      </div>
    </div>
  )
}
