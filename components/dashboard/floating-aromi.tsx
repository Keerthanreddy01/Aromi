"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Heart,
  X,
  Send,
  Loader2,
  MessageCircle,
} from "lucide-react"
import { generateAromiReply } from "@/lib/aromi-assistant"
import { generateId } from "@/lib/utils"

interface FloatingAromiProps {
  profile?: {
    full_name?: string | null
    fitness_goal?: string | null
    activity_level?: string | null
    dietary_preference?: string | null
  } | null
}

type ChatMessage = { id: string; role: "user" | "assistant"; content: string }

export function FloatingAromi({ profile }: FloatingAromiProps) {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState("")
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])


  const handleSend = async () => {
    const prompt = input.trim()
    if (!prompt || isLoading) return

    const userMessage: ChatMessage = {
      id: generateId(),
      role: "user",
      content: prompt,
    }

    setMessages((current) => [...current, userMessage])
    setInput("")
    setIsLoading(true)

    const reply = generateAromiReply(prompt, { profile })
    await new Promise((resolve) => setTimeout(resolve, 500))

    setMessages((current) => [
      ...current,
      {
        id: generateId(),
        role: "assistant",
        content: reply,
      },
    ])
    setIsLoading(false)
  }

  return (
    <>
      {/* Floating Button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary shadow-lg transition-transform hover:scale-105 active:scale-95"
          aria-label="Open AroMi assistant"
        >
          <MessageCircle className="h-6 w-6 text-primary-foreground" />
        </button>
      )}

      {/* Chat Panel */}
      {open && (
        <div className="fixed bottom-6 right-6 z-50 flex h-[28rem] w-80 flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl sm:w-96">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border bg-primary px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-foreground/20">
                <Heart className="h-4 w-4 text-primary-foreground" />
              </div>
              <div>
                <p className="text-sm font-semibold text-primary-foreground">AroMi</p>
                <p className="text-xs text-primary-foreground/70">AI Health Coach</p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="rounded-md p-1 text-primary-foreground/70 hover:text-primary-foreground"
              aria-label="Close assistant"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages */}
          <ScrollArea className="flex-1 p-3" ref={scrollRef}>
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
                <p className="text-sm font-medium text-foreground">
                  {"Hi! I'm AroMi"}
                </p>
                <p className="mt-1 text-center text-xs text-muted-foreground">
                  Ask me anything about fitness or wellness
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {messages.map((message) => {
                  const isUser = message.role === "user"

                  return (
                    <div
                      key={message.id}
                      className={`flex gap-2 ${isUser ? "flex-row-reverse" : ""}`}
                    >
                      {!isUser && (
                        <Avatar className="h-6 w-6 shrink-0">
                          <AvatarFallback className="bg-primary/10 text-xs text-primary">
                            <Heart className="h-3 w-3" />
                          </AvatarFallback>
                        </Avatar>
                      )}
                      <div
                        className={`max-w-[80%] rounded-lg px-3 py-2 text-xs leading-relaxed ${
                          isUser
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-foreground"
                        }`}
                      >
                        <p className="whitespace-pre-wrap">{message.content}</p>
                      </div>
                    </div>
                  )
                })}

                {isLoading && messages[messages.length - 1]?.role === "user" && (
                    <div className="flex gap-2">
                      <Avatar className="h-6 w-6 shrink-0">
                        <AvatarFallback className="bg-primary/10 text-xs text-primary">
                          <Heart className="h-3 w-3" />
                        </AvatarFallback>
                      </Avatar>
                      <div className="rounded-lg bg-muted px-3 py-2">
                        <Loader2 className="h-3 w-3 animate-spin text-muted-foreground" />
                      </div>
                    </div>
                  )}
              </div>
            )}
          </ScrollArea>

          {/* Input */}
          <div className="border-t border-border p-3">
            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleSend()
              }}
              className="flex items-center gap-2"
            >
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask AroMi..."
                disabled={isLoading}
                className="h-9 flex-1 text-xs"
              />
              <Button
                type="submit"
                size="icon"
                className="h-9 w-9"
                disabled={!input.trim() || isLoading}
              >
                {isLoading ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Send className="h-3.5 w-3.5" />
                )}
                <span className="sr-only">Send</span>
              </Button>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
