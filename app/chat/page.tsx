"use client"

import type React from "react"

import { Header } from "@/components/layout/header"
import { BottomNav } from "@/components/layout/bottom-nav"
import { useRef, useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Send, Bot, User, Sparkles } from "lucide-react"
import { CHATBOT_QUICK_REPLIES } from "@/lib/constants"
import { cn } from "@/lib/utils"
import { useChat } from "@ai-sdk/react"

export default function ChatPage() {
  const { messages, sendMessage, status } = useChat({
    api: "/api/chat",
    initialMessages: [
      {
        id: "welcome",
        role: "assistant",
        parts: [
          {
            type: "text",
            text: "Kushe! Aw di bodi? 👋 I'm SaloneVoice, your civic assistant. I can help you find government services, verify news, get emergency contacts, or learn about civic programs. How can I help you today?",
          },
        ],
      },
    ],
  })

  const [input, setInput] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || status === "in_progress") return

    sendMessage({ text: input })
    setInput("")
  }

  const handleQuickReply = (text: string) => {
    sendMessage({ text })
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full">
        {/* Chat Header */}
        <div className="border-b bg-gradient-to-r from-primary/10 to-secondary/10 p-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-primary text-primary-foreground">
              <Bot className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <h1 className="font-bold text-lg">SaloneVoice</h1>
              <p className="text-sm text-muted-foreground flex items-center gap-2">
                <span className="inline-block h-2 w-2 rounded-full bg-success animate-pulse"></span>
                Online • AI-Powered Assistant
              </p>
            </div>
            <Badge variant="secondary" className="hidden sm:flex">
              <Sparkles className="h-3 w-3 mr-1" />
              AI Assistant
            </Badge>
          </div>
        </div>

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 mb-16 md:mb-0">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn("flex gap-3", message.role === "user" ? "justify-end" : "justify-start")}
            >
              {message.role === "assistant" && (
                <div className="p-2 rounded-full bg-primary/10 text-primary h-8 w-8 flex-shrink-0">
                  <Bot className="h-4 w-4" />
                </div>
              )}

              <div
                className={cn(
                  "max-w-[85%] sm:max-w-[70%] rounded-2xl px-4 py-3",
                  message.role === "user"
                    ? "bg-primary text-primary-foreground rounded-br-sm"
                    : "bg-muted text-foreground rounded-bl-sm",
                )}
              >
                {message.parts.map((part, index) => {
                  if (part.type === "text") {
                    return (
                      <p key={index} className="text-sm leading-relaxed whitespace-pre-wrap">
                        {part.text}
                      </p>
                    )
                  }
                  return null
                })}
                <span className="text-xs opacity-70 mt-1 block">
                  {new Date(message.createdAt || new Date()).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>

              {message.role === "user" && (
                <div className="p-2 rounded-full bg-secondary/10 text-secondary h-8 w-8 flex-shrink-0">
                  <User className="h-4 w-4" />
                </div>
              )}
            </div>
          ))}

          {status === "in_progress" && (
            <div className="flex gap-3 justify-start">
              <div className="p-2 rounded-full bg-primary/10 text-primary h-8 w-8 flex-shrink-0">
                <Bot className="h-4 w-4" />
              </div>
              <div className="bg-muted rounded-2xl rounded-bl-sm px-4 py-3">
                <div className="flex gap-1">
                  <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce [animation-delay:-0.3s]"></span>
                  <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce [animation-delay:-0.15s]"></span>
                  <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce"></span>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Replies */}
        {messages.length <= 2 && (
          <div className="px-4 pb-4">
            <p className="text-xs text-muted-foreground mb-2">Quick actions:</p>
            <div className="flex flex-wrap gap-2">
              {CHATBOT_QUICK_REPLIES.map((reply) => (
                <Button
                  key={reply.id}
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickReply(reply.text)}
                  className="text-xs"
                  disabled={status === "in_progress"}
                >
                  {reply.text}
                </Button>
              ))}
            </div>
          </div>
        )}

        {/* Input Area */}
        <Card className="sticky bottom-16 md:bottom-0 m-4 border-t shadow-lg">
          <form onSubmit={handleSubmit} className="flex gap-2 p-4">
            <Input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message... (English or Krio)"
              className="flex-1"
              disabled={status === "in_progress"}
            />
            <Button type="submit" size="icon" disabled={!input.trim() || status === "in_progress"}>
              <Send className="h-4 w-4" />
              <span className="sr-only">Send message</span>
            </Button>
          </form>
        </Card>
      </div>

      <BottomNav />
    </div>
  )
}
