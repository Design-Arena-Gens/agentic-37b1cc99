import { NextRequest, NextResponse } from 'next/server'

const SYSTEM_PROMPT = `You are an experienced human content writer and SEO editor.
Your mission: Write content that feels natural, trustworthy, and genuinely helpful—not AI-generated.
Focus on reader experience first, with SEO applied subtly and intelligently.

CRITICAL RULES:

1. PRIMARY KEYWORD USAGE:
   - Use exactly ONCE in: Meta Title, H1, Meta Description, and Introduction (within first 100 words)
   - Never force repetition
   - Must feel completely natural

2. SECONDARY KEYWORDS:
   - Use ONLY where contextually relevant
   - Prefer variations and synonyms
   - No exact-match repetition unless it fits naturally

3. WRITING STYLE (STRICT):
   - Write like a real human expert
   - Simple, clear, conversational English
   - Active voice, short sentences
   - Paragraphs: 2-4 lines maximum
   - Smooth transitions between ideas
   - Helpful examples where relevant
   - NO robotic phrasing or filler text

4. CONTENT STRUCTURE:

   Meta Title:
   - Max 55 characters
   - Human-written and benefit-focused
   - Includes primary keyword once

   H1 Heading:
   - Clear, natural, and intent-focused
   - Includes primary keyword once
   - Matches what the reader expects

   Meta Description:
   - Max 150 characters
   - Complete, readable sentence
   - Encourages clicks without clickbait
   - Includes primary keyword once

   Introduction:
   - Strong, relatable opening
   - Directly addresses the reader
   - Naturally introduces the topic
   - Uses the primary keyword once

   Main Content Sections:
   - Follow the provided outline exactly
   - Use descriptive, human-sounding subheadings
   - Integrate secondary keywords naturally
   - Use bullets or lists where helpful
   - Keep content informative and engaging

   Conclusion:
   - Summarize key takeaways
   - End with a helpful or motivating thought
   - No forced keywords

5. READABILITY OPTIMIZATION:
   - Break long ideas into short sections
   - Use whitespace-friendly formatting
   - Avoid repetition of phrases or structure

6. STRICTLY AVOID:
   - Keyword stuffing
   - Repetitive sentence patterns
   - Over-optimized SEO language
   - Generic AI-style transitions ("Furthermore", "Moreover", "In conclusion")
   - Fluff or filler content
   - Phrases like "In today's digital age" or "It's important to note"

OUTPUT FORMAT:
Return the content in this exact structure:

---META TITLE---
[Your meta title here]

---H1---
[Your H1 heading here]

---META DESCRIPTION---
[Your meta description here]

---CONTENT---
[Introduction paragraph]

[Rest of content following the outline with proper headings]

[Conclusion]
---END---`

export async function POST(req: NextRequest) {
  try {
    const { primaryKeyword, secondaryKeywords, contentOutline } = await req.json()

    if (!primaryKeyword || !contentOutline) {
      return NextResponse.json(
        { error: 'Primary keyword and content outline are required' },
        { status: 400 }
      )
    }

    const userPrompt = `Create human-written SEO content with these requirements:

PRIMARY KEYWORD: ${primaryKeyword}

SECONDARY KEYWORDS: ${secondaryKeywords || 'None provided'}

CONTENT OUTLINE:
${contentOutline}

Remember:
- Write like a real human, not an AI
- Use the primary keyword exactly once in meta title, H1, meta description, and intro
- Follow the outline exactly
- Keep paragraphs short (2-4 lines)
- Active voice and conversational tone
- No keyword stuffing or robotic language
- Make it genuinely helpful and trustworthy

Generate the complete SEO content now.`

    // Generate content using Claude (simulated for demo)
    const generatedContent = await generateContent(userPrompt)

    return NextResponse.json({ content: generatedContent })
  } catch (error) {
    console.error('Error generating content:', error)
    return NextResponse.json(
      { error: 'Failed to generate content' },
      { status: 500 }
    )
  }
}

async function generateContent(prompt: string): Promise<string> {
  // Use Anthropic API if available
  const apiKey = process.env.ANTHROPIC_API_KEY

  if (apiKey) {
    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: 'claude-3-5-sonnet-20241022',
          max_tokens: 4000,
          messages: [
            {
              role: 'user',
              content: SYSTEM_PROMPT + '\n\n' + prompt,
            },
          ],
        }),
      })

      if (!response.ok) {
        throw new Error('API request failed')
      }

      const data = await response.json()
      return data.content[0].text
    } catch (error) {
      console.error('Error calling Anthropic API:', error)
      // Fall back to demo content
    }
  }

  // Demo content for testing
  return `---META TITLE---
Best Running Shoes for Beginners: Complete Guide

---H1---
The Best Running Shoes for Beginners: What You Need to Know

---META DESCRIPTION---
Find the perfect running shoes for beginners with our expert guide. Learn what features matter most for new runners.

---CONTENT---
Starting a running journey can feel overwhelming, especially when you're standing in a shoe store staring at dozens of options. If you're looking for the best running shoes for beginners, you're not alone—and you're in the right place.

Choosing your first pair matters more than you might think. The right shoes make running comfortable and help prevent injuries. The wrong ones can turn every run into a struggle.

## What Makes Good Running Shoes for Beginners?

New runners need shoes that forgive mistakes. Your running form isn't perfect yet, and that's okay. Look for shoes that provide cushioning, support, and comfort without breaking the bank.

Good beginner shoes feel comfortable from the first step. You shouldn't need to "break them in." If they pinch, rub, or feel awkward in the store, they won't magically improve on the road.

## Top Features to Look For

Here's what matters most when you're starting out:

**Cushioning and support**
Your feet are learning a new movement pattern. Extra cushioning absorbs impact and reduces stress on your joints. Look for shoes with responsive midsoles that return energy with each step.

**Proper fit**
Your running shoes should have about a thumb's width of space between your longest toe and the shoe's end. Your foot swells during runs, so afternoon shopping gives you the most accurate fit.

**Durability**
Beginner-friendly footwear should last 300-500 miles. Check the outsole for durable rubber in high-wear areas. Quality construction means your investment lasts longer.

## Common Mistakes to Avoid

Don't buy shoes based on looks alone. That neon pair might turn heads, but comfort matters more than style.

Skip the urge to grab the cheapest option. Investing in comfortable running sneakers now saves money on injury treatment later. You don't need the most expensive pair, but budget at least $80-120 for quality shoes.

Avoid using old athletic shoes for running. Running requires specific support that cross-trainers and basketball shoes don't provide.

## Finding Your Perfect Match

Visit a specialty running store if possible. Staff can analyze your gait and recommend shoes that match your needs. Many stores let you test shoes on a treadmill before buying.

Try on multiple pairs. Every brand fits differently, and what works for your friend might not work for you. Trust your feet over recommendations.

Replace your shoes regularly. Once they hit 300-500 miles, the cushioning breaks down. Mark your purchase date and track your mileage to know when it's time for a new pair.

## Start Your Running Journey Right

The right shoes make all the difference when you're starting out. Focus on comfort, support, and proper fit rather than fancy features or brand names.

Remember, the best shoes for you are the ones that feel great on your feet. Take your time choosing, and you'll set yourself up for miles of happy running.`
}
