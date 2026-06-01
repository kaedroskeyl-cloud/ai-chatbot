declare global {
  interface Window {
    webkitSpeechRecognition: any
    SpeechRecognition: any
  }
}

interface SpeechRecognitionEvent {
  results: SpeechRecognitionResultList
}

export function startVoiceRecognition(): Promise<string> {
  return new Promise((resolve, reject) => {
    const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition

    if (!SpeechRecognition) {
      reject(new Error('Speech Recognition not supported in your browser'))
      return
    }

    const recognition = new SpeechRecognition()
    recognition.continuous = false
    recognition.interimResults = false
    recognition.lang = 'en-US'

    recognition.onstart = () => {
      console.log('Listening...')
    }

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const transcript = event.results[0][0].transcript
      resolve(transcript)
    }

    recognition.onerror = (event: any) => {
      reject(new Error(`Speech recognition error: ${event.error}`))
    }

    recognition.start()
  })
}