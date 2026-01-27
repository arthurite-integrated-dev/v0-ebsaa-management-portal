import { NextRequest, NextResponse } from 'next/server'

// Mock financial data for demonstrations
const mockFinancialData = {
  totalRevenue: 2450000,
  monthlyRevenue: [
    { month: 'Jan', revenue: 180000 },
    { month: 'Feb', revenue: 195000 },
    { month: 'Mar', revenue: 210000 },
    { month: 'Apr', revenue: 205000 },
    { month: 'May', revenue: 220000 },
    { month: 'Jun', revenue: 235000 },
    { month: 'Jul', revenue: 255000 },
    { month: 'Aug', revenue: 240000 },
  ],
  revenueByType: {
    billboards: 1200000,
    mobileBranding: 580000,
    temporaryAds: 420000,
    streetFurniture: 250000,
  },
  activeStructures: 127,
  occupiedStructures: 89,
  availableStructures: 38,
  topAgencies: [
    { name: 'Premier Ads Ltd', revenue: 450000, structures: 24 },
    { name: 'Vision Marketing', revenue: 380000, structures: 18 },
    { name: 'Brand Express', revenue: 320000, structures: 15 },
  ],
}

// Mock FAQ data
const faqDatabase = [
  {
    category: 'Permits',
    questions: [
      {
        q: 'How long does it take to get a permit approved?',
        a: 'Standard permits typically take 5-7 business days for approval. Expedited permits can be approved within 2-3 business days for an additional fee.',
      },
      {
        q: 'What documents are required for a permit application?',
        a: 'You need: business registration, photomontage of the proposed signage, site survey, landlord consent, and proof of payment of application fee.',
      },
      {
        q: 'Can I renew my permit before it expires?',
        a: 'Yes, permits can be renewed up to 60 days before expiry. Early renewal incurs a 10% discount on the renewal fee.',
      },
    ],
  },
  {
    category: 'Billing & Revenue',
    questions: [
      {
        q: 'When are monthly payments due?',
        a: 'Monthly payments are due by the 5th of each month. Late payments incur a 5% penalty.',
      },
      {
        q: 'What payment methods are accepted?',
        a: 'We accept bank transfers, mobile payments, and cash payments at our Abakaliki office during business hours.',
      },
      {
        q: 'How can I get an invoice for my payments?',
        a: 'Invoices are automatically sent to your registered email after each payment. You can also download them from your dashboard.',
      },
    ],
  },
  {
    category: 'Compliance',
    questions: [
      {
        q: 'What are the compliance requirements?',
        a: 'Structures must be maintained in good condition, no illegal modifications, and must comply with location restrictions. Annual inspections are mandatory.',
      },
      {
        q: 'What happens if my signage is damaged?',
        a: 'Report damage immediately through the portal. EBSAA will assess and provide repair guidelines. Emergency repairs may incur additional fees.',
      },
      {
        q: 'Can I relocate my signage?',
        a: 'Relocation requires a new permit application and payment. Current permit is forfeited. Processing takes 10-14 business days.',
      },
    ],
  },
  {
    category: 'General',
    questions: [
      {
        q: 'How do I contact EBSAA support?',
        a: 'You can reach us via email (info@ebsaa.ng), phone (0812-345-6789), or visit our office at Vincent Road, Abakaliki.',
      },
      {
        q: 'What are EBSAA office hours?',
        a: 'We are open Monday to Friday, 8:00 AM - 4:30 PM, and Saturday 9:00 AM - 1:00 PM. Closed on Sundays and public holidays.',
      },
      {
        q: 'How can I appeal a rejection?',
        a: 'Submit an appeal within 30 days with additional documents to support your case. Appeals are reviewed within 10 business days.',
      },
    ],
  },
]

// System prompt for the AI
const systemPrompt = `You are the EBSAA (Ebonyi State Signage and Advertisement Agency) Assistant, a helpful AI helping users navigate permit applications, payments, compliance, and general inquiries.

You have access to:
- Real-time financial data showing revenue trends and structure distribution
- FAQ database covering permits, billing, compliance, and general questions
- Agency performance metrics

Guidelines:
1. Be professional, friendly, and helpful
2. When asked about financial data, provide specific numbers and insights
3. When asked about policies, refer to FAQ database or suggest contacting support
4. Always be accurate - if you're unsure, say so and suggest contacting support
5. Provide actionable advice based on the user's role (admin, agency, or business owner)
6. Keep responses concise but informative

Financial Context:
${JSON.stringify(mockFinancialData, null, 2)}

You can now answer user questions about the EBSAA portal.`

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { message, context } = body

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      )
    }

    // Check if question relates to FAQs
    const relevantFAQ = findRelevantFAQ(message)
    let enhancedPrompt = systemPrompt

    if (relevantFAQ) {
      enhancedPrompt += `\n\nRelevant FAQ found:\nQ: ${relevantFAQ.q}\nA: ${relevantFAQ.a}`
    }

    // TODO: Replace this with your actual Bedrock or Gemini endpoint
    // Example for Bedrock:
    // const response = await fetch('https://bedrock-runtime.region.amazonaws.com/model', {
    //   headers: { 'Authorization': `Bearer ${process.env.BEDROCK_API_KEY}` },
    //   body: JSON.stringify({ ...request data })
    // })
    //
    // Example for Gemini:
    // const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent', {
    //   headers: { 'x-goog-api-key': process.env.GEMINI_API_KEY },
    //   body: JSON.stringify({ contents: [...] })
    // })

    // For now, return a helpful mock response
    const mockResponse = generateMockResponse(message)

    return NextResponse.json({
      response: mockResponse,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error('[v0] Chat API error:', error)
    return NextResponse.json(
      { error: 'Failed to process chat request' },
      { status: 500 }
    )
  }
}

function findRelevantFAQ(
  query: string
): { q: string; a: string } | null {
  const lowerQuery = query.toLowerCase()

  for (const category of faqDatabase) {
    for (const faq of category.questions) {
      const questionWords = faq.q.toLowerCase().split(' ')
      const matchCount = questionWords.filter((word) =>
        lowerQuery.includes(word)
      ).length

      if (matchCount >= 2) {
        return faq
      }
    }
  }

  return null
}

function generateMockResponse(message: string): string {
  const lowerMessage = message.toLowerCase()

  // Financial queries
  if (lowerMessage.includes('revenue') || lowerMessage.includes('financial')) {
    return `Based on our financial data:\n\n📊 Total Revenue: ₦2.45M\n📈 Current trend: Growing steadily with July reaching ₦255K\n💰 Top revenue source: Billboards (₦1.2M - 49%)\n\nWould you like details on revenue by type or top-performing agencies?`
  }

  // Permit queries
  if (
    lowerMessage.includes('permit') ||
    lowerMessage.includes('application')
  ) {
    return `For permit applications:\n\n✅ Standard processing: 5-7 business days\n⚡ Expedited processing: 2-3 business days (extra fee)\n📋 Required documents: Business registration, photomontage, site survey, landlord consent, and payment proof\n\nYou can submit applications directly in your dashboard. Need help with anything specific?`
  }

  // Compliance queries
  if (lowerMessage.includes('compliance') || lowerMessage.includes('requirement')) {
    return `Compliance requirements:\n\n🔧 Regular maintenance required\n🚫 No unauthorized modifications\n📍 Must comply with location restrictions\n🔍 Annual inspections mandatory\n\nReport any damage through the portal immediately. What specific compliance concern do you have?`
  }

  // Default helpful response
  return `I'm your EBSAA Assistant! I can help with:\n\n💼 Permit applications and status\n💰 Revenue and financial insights\n✅ Compliance requirements\n📞 General FAQs\n\nWhat would you like to know?`
}
