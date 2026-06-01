import { ChatSession, Message } from '../types'

const STORAGE_KEY = 'chatbot_sessions'

export function saveChatSession(session: ChatSession): void {
  const sessions = getAllSessions()
  const existingIndex = sessions.findIndex((s) => s.id === session.id)

  if (existingIndex >= 0) {
    sessions[existingIndex] = session
  } else {
    sessions.push(session)
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions))
}

export function getAllSessions(): ChatSession[] {
  const stored = localStorage.getItem(STORAGE_KEY)
  return stored ? JSON.parse(stored) : []
}

export function getSession(id: string): ChatSession | null {
  const sessions = getAllSessions()
  return sessions.find((s) => s.id === id) || null
}

export function deleteSession(id: string): void {
  const sessions = getAllSessions()
  const filtered = sessions.filter((s) => s.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
}

export function createNewSession(): ChatSession {
  return {
    id: Date.now().toString(),
    title: 'New Chat',
    messages: [],
    createdAt: Date.now(),
    updatedAt: Date.now(),
  }
}