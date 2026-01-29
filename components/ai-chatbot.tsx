'use client'

import React, { useState, useRef, useEffect } from 'react'
import { useChat } from '@/context/chat-context'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  ChevronDown,
  ChevronUp,
  Send,
  X,
  MessageCircle,
  Loader2,
} from 'lucide-react'

export function AIChatsbot() {
  const { messages, isMinimized, isOpen, addMessage, toggleMinimize, toggleOpen, clearMessages } = useChat()
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    // Add user message
    addMessage({
      role: 'user',
      content: input,
    })

    setInput('')
    setIsLoading(true)

    try {
      // Replace with your Bedrock or Gemini endpoint
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: input,
          context: 'EBSAA Portal - Ask questions about permits, revenue, financials, compliance, or FAQs',
        }),
      })

      if (!response.ok) throw new Error('Failed to get response')

      const data = await response.json()
      addMessage({
        role: 'assistant',
        content: data.response,
      })
    } catch (error) {
      addMessage({
        role: 'assistant',
        content: 'Sorry, I encountered an error. Please check your AI endpoint configuration and try again.',
      })
      console.error('[v0] Chat error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  if (!isOpen) {
    return (
      <button
        onClick={toggleOpen}
        className="fixed bottom-6 right-6 bg-primary hover:bg-primary/90 text-primary-foreground p-4 rounded-full shadow-lg hover:shadow-xl transition-all z-40 flex items-center justify-center"
        aria-label="Open AI Assistant"
      >
        <MessageCircle className="w-6 h-6" />
      </button>
    )
  }

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 bg-card border border-border rounded-lg shadow-xl w-[calc(100vw-2rem)] sm:w-full sm:max-w-sm h-96 flex flex-col z-40 overflow-hidden">
      {/* Header */}
      <div className="bg-primary text-primary-foreground px-3 sm:px-4 py-2 sm:py-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <MessageCircle className="w-4 sm:w-5 h-4 sm:h-5 flex-shrink-0" />
          <h3 className="font-semibold text-sm sm:text-base truncate">EBSAA Assistant</h3>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleMinimize}
            className="h-8 w-8 text-primary-foreground hover:bg-primary/80"
          >
            {isMinimized ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleOpen}
            className="h-8 w-8 text-primary-foreground hover:bg-primary/80"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-3">
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <MessageCircle className="w-8 sm:w-12 h-8 sm:h-12 text-muted-foreground mb-2 opacity-50" />
                <p className="text-xs sm:text-sm text-muted-foreground">Hi! I'm your EBSAA Assistant.</p>
                <p className="text-xs text-muted-foreground mt-2">
                  Ask me about permits, revenue, compliance, or FAQs.
                </p>
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] sm:max-w-xs px-2 sm:px-3 py-1 sm:py-2 rounded-lg text-xs sm:text-sm break-words ${
                      msg.role === 'user'
                        ? 'bg-primary text-primary-foreground rounded-br-none'
                        : 'bg-muted text-foreground rounded-bl-none'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))
            )}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-muted text-foreground px-2 sm:px-3 py-1 sm:py-2 rounded-lg rounded-bl-none flex items-center gap-2">
                  <Loader2 className="w-3 sm:w-4 h-3 sm:h-4 animate-spin flex-shrink-0" />
                  <span className="text-xs sm:text-sm">Thinking...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <form onSubmit={handleSendMessage} className="border-t border-border p-2 sm:p-3 shrink-0">
            <div className="flex gap-1 sm:gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question..."
                disabled={isLoading}
                className="flex-1 text-sm"
              />
              <Button
                type="submit"
                disabled={isLoading || !input.trim()}
                size="icon"
                className="shrink-0"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </form>

          {/* Footer with Clear Button */}
          <div className="border-t border-border px-3 py-2 shrink-0">
            <Button
              variant="ghost"
              size="sm"
              onClick={clearMessages}
              className="w-full text-xs h-8"
            >
              Clear Chat History
            </Button>
          </div>
        </>
      )}
    </div>
  )
}
