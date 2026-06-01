const HF_API_TOKEN = import.meta.env.VITE_HF_API_KEY

export async function generateImage(prompt: string): Promise<string> {
  if (!HF_API_TOKEN) {
    throw new Error('Hugging Face API key not configured')
  }

  try {
    const response = await fetch(
      'https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-2',
      {
        headers: { Authorization: `Bearer ${HF_API_TOKEN}` },
        method: 'POST',
        body: JSON.stringify({ inputs: prompt }),
      }
    )

    if (!response.ok) {
      throw new Error('Image generation failed')
    }

    const blob = await response.blob()
    return URL.createObjectURL(blob)
  } catch (error) {
    console.error('Image generation error:', error)
    throw error
  }
}