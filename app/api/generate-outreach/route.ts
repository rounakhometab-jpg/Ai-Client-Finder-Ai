import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';
import { DEVELOPERS, BUSINESS_EMAIL } from '@/lib/constants';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      businessName,
      category,
      location,
      websiteStatus,
      rating,
      specialNotes,
      developerKey = 'vikram',
      format = 'whatsapp', // 'whatsapp' | 'email'
    } = body;

    const dev = DEVELOPERS[developerKey as 'vikram' | 'rounak'] || DEVELOPERS.vikram;

    const apiKey = process.env.GEMINI_API_KEY;

    // Try generating with Gemini AI if key exists
    if (apiKey && apiKey !== 'MY_GEMINI_API_KEY') {
      try {
        const ai = new GoogleGenAI({ apiKey });

        const prompt = `You are ${dev.name}, a professional freelance web developer.
Generate a highly personalized, compelling, respectful, and high-converting outreach message to a local business owner.

Business Info:
- Name: ${businessName || 'Business Owner'}
- Category: ${category || 'Local Business'}
- Location: ${location || 'Local Area'}
- Website Status: ${websiteStatus === 'NOT_DETECTED' ? 'Website not detected in listing data' : 'Has a website'}
- Rating: ${rating ? `${rating} stars` : 'Reputable business'}
- Special Notes: ${specialNotes || 'None'}

Developer Info:
- Name: ${dev.name}
- Role: Web Developer
- WhatsApp: ${dev.whatsapp}
- Email: ${dev.email}

Format requested: ${format.toUpperCase()} (Keep it structured for ${format === 'whatsapp' ? 'WhatsApp chat with appropriate emojis and bullet points' : 'Professional Business Email with Subject line and Body'}).

IMPORTANT CONSTRAINTS:
1. Do NOT make false claims or guarantee specific rankings.
2. If website is not detected, frame it gently: "I noticed that a website was not detected in available business listing information."
3. Keep tone respectful, modern, and value-focused. Offer a free design demo or quick consultation.
4. If format is email, return JSON format: { "subject": "...", "body": "..." }.
5. If format is whatsapp, return JSON format: { "message": "..." }.`;

        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: prompt,
        });

        const text = response.text || '';

        // Attempt to parse JSON if model output JSON, else fallback format
        try {
          const jsonMatch = text.match(/\{[\s\S]*\}/);
          if (jsonMatch) {
            const parsed = JSON.parse(jsonMatch[0]);
            return NextResponse.json({ success: true, isAiGenerated: true, ...parsed });
          }
        } catch {
          // Fallback if not pure JSON
        }

        if (format === 'email') {
          return NextResponse.json({
            success: true,
            isAiGenerated: true,
            subject: `Website Opportunity for ${businessName}`,
            body: text,
          });
        } else {
          return NextResponse.json({
            success: true,
            isAiGenerated: true,
            message: text,
          });
        }
      } catch (err) {
        console.error('Gemini API generation failed, using template generator:', err);
      }
    }

    // High quality local template generator if Gemini API key is missing or failed
    if (format === 'email') {
      const subject = `Website Opportunity for ${businessName || 'Your Business'}`;
      const body = `Hello ${businessName || 'Team'},\n\n` +
        `I’m ${dev.name}, a freelance web developer.\n\n` +
        `I came across your business, ${businessName || 'your company'}, located in ${location || 'your city'} and wanted to reach out regarding a possible website for your business.\n\n` +
        `I create modern, responsive and mobile-friendly websites designed to improve online presence and bring in more customers.\n\n` +
        `I noticed that a website was not detected in the available business listing information.\n\n` +
        `If you're interested, I’d be happy to create a quick website concept/demo for ${businessName || 'your business'}.\n\n` +
        `Regards,\n` +
        `${dev.name}\n` +
        `WhatsApp: ${dev.whatsapp}\n` +
        `Email: ${BUSINESS_EMAIL}`;

      return NextResponse.json({
        success: true,
        isAiGenerated: false,
        subject,
        body,
      });
    } else {
      const message = `Hello ${dev.name} 👋\n\n` +
        `I came across your AI Client Finder while looking for website development services.\n\n` +
        `I’m interested in creating a professional website for my business, ${businessName || 'my business'}, in ${location || 'my area'}.\n\n` +
        `Could you please share some details about your website development services, pricing and available packages?\n\n` +
        `Thank you! 😊`;

      return NextResponse.json({
        success: true,
        isAiGenerated: false,
        message,
      });
    }
  } catch (error) {
    console.error('Error in outreach generator:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to generate outreach message' },
      { status: 500 }
    );
  }
}
