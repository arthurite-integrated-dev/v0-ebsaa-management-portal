/**
 * EBSAA AI Chatbot Configuration Guide
 * 
 * This file provides examples for integrating with Bedrock or Gemini
 * Replace the mock responses in /app/api/chat/route.ts with your actual implementation
 */

// ============================================
// OPTION 1: AWS Bedrock Integration
// ============================================

export const bedrockConfig = {
  region: process.env.AWS_REGION || 'us-east-1',
  modelId: 'anthropic.claude-3-sonnet-20240229-v1:0', // or other supported models
  endpoint: process.env.BEDROCK_ENDPOINT,
}

// Example implementation for Bedrock in /app/api/chat/route.ts:
/*
import { BedrockRuntime } from '@aws-sdk/client-bedrock-runtime'

const client = new BedrockRuntime({ region: bedrockConfig.region })

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { message, context } = body

  const response = await client.invokeMessage({
    modelId: bedrockConfig.modelId,
    messages: [
      {
        role: 'user',
        content: [{ type: 'text', text: message }],
      },
    ],
    system: systemPrompt,
  })

  const textContent = response.content.find((block) => block.type === 'text')
  
  return NextResponse.json({
    response: textContent?.text || 'Unable to generate response',
    timestamp: new Date().toISOString(),
  })
}
*/

// ============================================
// OPTION 2: Google Gemini Integration
// ============================================

export const geminiConfig = {
  apiKey: process.env.GEMINI_API_KEY,
  model: 'gemini-pro',
  endpoint: 'https://generativelanguage.googleapis.com/v1beta/models',
}

// Example implementation for Gemini in /app/api/chat/route.ts:
/*
import { GoogleGenerativeAI } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(geminiConfig.apiKey)
const model = genAI.getGenerativeModel({ model: geminiConfig.model })

export async function POST(request: NextRequest) {
  const body = await request.json()
  const { message, context } = body

  const chat = model.startChat({
    history: [
      {
        role: 'user',
        parts: [{ text: message }],
      },
    ],
  })

  const result = await chat.sendMessage(message)
  const response = await result.response
  
  return NextResponse.json({
    response: response.text(),
    timestamp: new Date().toISOString(),
  })
}
*/

// ============================================
// OPTION 3: OpenAI Integration
// ============================================

export const openaiConfig = {
  apiKey: process.env.OPENAI_API_KEY,
  model: 'gpt-4-turbo',
  endpoint: 'https://api.openai.com/v1/chat/completions',
}

// Example implementation for OpenAI in /app/api/chat/route.ts:
/*
export async function POST(request: NextRequest) {
  const body = await request.json()
  const { message, context } = body

  const response = await fetch(openaiConfig.endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${openaiConfig.apiKey}`,
    },
    body: JSON.stringify({
      model: openaiConfig.model,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: message },
      ],
      temperature: 0.7,
      max_tokens: 500,
    }),
  })

  const data = await response.json()
  
  return NextResponse.json({
    response: data.choices[0].message.content,
    timestamp: new Date().toISOString(),
  })
}
*/

// ============================================
// Integration Steps
// ============================================

/*
1. Choose your AI provider (Bedrock, Gemini, or OpenAI)

2. Install required dependencies:
   - For Bedrock: npm install @aws-sdk/client-bedrock-runtime
   - For Gemini: npm install @google/generative-ai
   - For OpenAI: npm install openai

3. Set up environment variables in your .env.local or Vercel project settings:
   - For Bedrock:
     AWS_REGION=us-east-1
     AWS_ACCESS_KEY_ID=your_key
     AWS_SECRET_ACCESS_KEY=your_secret
     BEDROCK_ENDPOINT=your_endpoint
   
   - For Gemini:
     GEMINI_API_KEY=your_api_key
   
   - For OpenAI:
     OPENAI_API_KEY=your_api_key

4. Replace the mock response in /app/api/chat/route.ts with the appropriate implementation

5. Test the chatbot by opening a dashboard page and clicking the message icon in the bottom right

6. The chatbot will now use your configured AI provider for responses

Features available to your AI:
- Financial data (revenue, structures, agencies)
- FAQ database (permits, billing, compliance)
- Context-aware responses based on user role
- Real-time data insights and analysis
*/

// ============================================
// Mock Data Structure (for reference)
// ============================================

export interface FinancialData {
  totalRevenue: number
  monthlyRevenue: Array<{ month: string; revenue: number }>
  revenueByType: Record<string, number>
  activeStructures: number
  occupiedStructures: number
  availableStructures: number
  topAgencies: Array<{ name: string; revenue: number; structures: number }>
}

export interface FAQItem {
  category: string
  questions: Array<{
    q: string
    a: string
  }>
}
