const HF_API_TOKEN = import.meta.env.VITE_HF_API_KEY

export async function getChatbotResponse(userMessage: string, conversationHistory: string[] = []): Promise<string> {
  if (!HF_API_TOKEN) {
    throw new Error('Hugging Face API key not configured. Please add VITE_HF_API_KEY to .env.local')
  }

  try {
    const response = await fetch(
      'https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.1',
      {
        headers: { Authorization: `Bearer ${HF_API_TOKEN}` },
        method: 'POST',
        body: JSON.stringify({
          inputs: `${conversationHistory.join('\n')}\nUser: ${userMessage}\nAssistant:`,
          parameters: {
            max_new_tokens: 256,
          },
        }),
      }
    )

    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(`API Error: ${response.statusText} - ${errorText}`)
    }

    const result = await response.json()
    const assistantMessage = result[0]?.generated_text?.split('Assistant:')?.pop()?.trim() || "I couldn't understand that."
    return assistantMessage
  } catch (error) {
    console.error('Chatbot error:', error)
    if (error instanceof Error && error.message.includes('API key')) {
      return 'API key not configured. Please check your .env.local file.'
    }
    return 'Sorry, I encountered an error. Please try again.'
  }
}