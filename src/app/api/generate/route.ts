import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'
const openai = new OpenAI({ apiKey: process.env.DEEPSEEK_API_KEY || 'sk-48987c1a1dc246ecb1b52a01647e8b16', baseURL: process.env.DEEPSEEK_BASE_URL || 'https://api.deepseek.com/v1' })
export async function POST(request: NextRequest) {
  try {
    const { campaignType, trigger, numEmails, offer } = await request.json()
    if (!trigger) return NextResponse.json({ error: 'Trigger required' }, { status: 400 })
    const completion = await openai.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'system', content: 'You are an expert email marketing copywriter. Generate complete email automation sequences with subject lines, preview text, body copy, CTA buttons, and timing schedules. Include A/B testing suggestions for each email.' },
        { role: 'user', content: `Generate a ${campaignType} email sequence.\n\nCampaign Type: ${campaignType}\nSubscriber Trigger/Event: ${trigger}\nNumber of Emails: ${numEmails}\nOffer/Promotion: ${offer || 'None'}\n\nFor each email provide:\n- Email number and timing delay (e.g., Day 0, Day 2, Day 5)\n- Subject line (and 1-2 alternatives for A/B testing)\n- Preview text\n- Full body copy\n- CTA button text\n- What to test (subject line variant, CTA color, send time)` }],
      temperature: 0.7, max_tokens: 3000,
    })
    const response = completion.choices[0]?.message?.content
    if (!response) return NextResponse.json({ error: 'No response' }, { status: 500 })
    return NextResponse.json({ output: response })
  } catch (error) { return NextResponse.json({ error: 'Failed' }, { status: 500 }) }
}
