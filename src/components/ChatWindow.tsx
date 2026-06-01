import React, { useState, useEffect } from 'react'
import { Message, ChatSession } from '../types'
import { getChatbotResponse } from '../services/chatbot'
import { generateImage } from '../services/imageGeneration'
import { saveChatSession, createNewSession } from '../services/storage'
import MessageList from './MessageList'
import InputArea from './InputArea'
import '../styles/ChatWindow.css'

export default function ChatWindow() {
  const [currentSession, setCurrentSession] = useState<ChatSession>(createNewSession())
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    saveChatSession(currentSession)
  }, [currentSession])

  const handleSendMessage = async (text: string, voiceUsed: boolean = false) => {
    if (!text.trim()) return

    setError(null)

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: Date.now(),
    }

    setCurrentSession((prev) => ({
      ...prev,
      messages: [...prev.messages, userMessage],
    }))

    setLoading(true)

    try {
      // Check if user wants an image
      const imageKeywords = ['generate image', 'create image', 'draw', 'make a picture', 'generate a picture', 'create a picture']
      const wantsImage = imageKeywords.some((keyword) => text.toLowerCase().includes(keyword))

      let assistantContent = ''
      let imageUrl: string | undefined

      if (wantsImage) {
        assistantContent = 'Generating image...'
        const tempMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: assistantContent,
          timestamp: Date.now(),
        }
        setCurrentSession((prev) => ({
          ...prev,
          messages: [...prev.messages, tempMessage],
        }))

        imageUrl = await generateImage(text)
        assistantContent = 'Here\'s the image you requested:'
      } else {
        assistantContent = await getChatbotResponse(text)
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: assistantContent,
        imageUrl,
        timestamp: Date.now(),
      }

      setCurrentSession((prev) => {
        const newMessages = wantsImage
          ? prev.messages.slice(0, -1).concat(assistantMessage)
          : [...prev.messages, assistantMessage]

        return {
          ...prev,
          messages: newMessages,
          updatedAt: Date.now(),
        }
      })
    } catch (err) {
      console.error('Error:', err)
      const errorMessage = err instanceof Error ? err.message : 'Unknown error occurred'
      setError(errorMessage)

      const errorAssistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `Sorry, something went wrong: ${errorMessage}`,
        timestamp: Date.now(),
      }
      setCurrentSession((prev) => ({
        ...prev,
        messages: [...prev.messages, errorAssistantMessage],
      }))
    } finally {
      setLoading(false)
    }
  }

  const handleNewChat = () => {
    setCurrentSession(createNewSession())
    setError(null)
  }

  return (
    <div className="chat-window">
      <div className="chat-header">
        <h1>🤖 AI Chatbot</h1>
        <button onClick={handleNewChat} className="new-chat-btn">
          + New Chat
        </button>
      </div>
      {error && <div className="error-banner">{error}</div>}
      <MessageList messages={currentSession.messages} />
      <InputArea onSendMessage={handleSendMessage} loading={loading} />
    </div>
  )
}