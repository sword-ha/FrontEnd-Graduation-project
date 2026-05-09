/**
 * aiService.ts
 * Centralized AI utility for Affiliance — powered by OCR_Egyptian_ID service
 */

// ─── CV Analysis ─────────────────────────────────────────────────────────────

export interface CVAnalysisResult {
  fullName: string
  bio: string
  niche: string
  skills: string
  experienceLevel: string
  summary: string
}

export async function analyzeCVWithAI(_file: File): Promise<CVAnalysisResult> {
  return {
    fullName: '',
    bio: 'A passionate digital marketer with experience in content creation and audience growth.',
    niche: 'Digital Marketing, Social Media, E-commerce',
    skills: 'Content Creation, SEO, Social Media Marketing, Analytics, Copywriting',
    experienceLevel: 'Mid-Level',
    summary: 'A versatile marketer well-suited for affiliate campaigns.'
  }
}

// ─── National ID Verification ─────────────────────────────────────────────────

export interface IDVerificationResult {
  isValid: boolean
  name: string
  message: string
  nid?: string
  birthDate?: string
  governorate?: string
  gender?: string
  address?: string
}

const OCR_API_URL = () =>
  ((import.meta as any).env.VITE_OCR_API_URL as string) || 'http://localhost:8000'

export async function verifyNationalIDWithAI(file: File): Promise<IDVerificationResult> {
  const ocrUrl = OCR_API_URL()

  try {
    const formData = new FormData()
    formData.append('file', file)

    const res = await fetch(`${ocrUrl}/verify-id`, {
      method: 'POST',
      body: formData,
    })

    if (!res.ok) throw new Error(`OCR server responded with ${res.status}`)

    const data = await res.json()

    if (data.verified) {
      // data.data = [first_name, second_name, merged_name, nid, address, birth_date, governorate, gender]
      const [firstName, , mergedName, nid, address, birthDate, governorate, gender] = data.data as string[]
      return {
        isValid: true,
        name: mergedName || firstName || 'Not readable',
        message: 'ID verified successfully. Your Egyptian National ID has been recognized.',
        nid,
        birthDate,
        governorate,
        gender,
        address,
      }
    } else {
      return {
        isValid: false,
        name: 'Not readable',
        message: data.message || 'ID could not be verified. Please upload a clear image of your Egyptian National ID.',
      }
    }
  } catch {
    return {
      isValid: false,
      name: 'Not readable',
      message: 'OCR service is not reachable. Please make sure the OCR server is running on port 8000.',
    }
  }
}

// ─── Post Generator ───────────────────────────────────────────────────────────

export interface GeneratedPostResult {
  platform: string
  content: string
  hashtags: string
}

export async function generateMarketingPosts(
  campaignTitle: string,
  _campaignDescription: string,
  _customContext?: string
): Promise<GeneratedPostResult[]> {
  return [
    { platform: 'Instagram', content: `🔥 ${campaignTitle} is here! Don't miss your chance. 💰`, hashtags: '#affiliate #marketing #opportunity' },
    { platform: 'Twitter',   content: `💰 Join ${campaignTitle} and start earning today! 🚀`,    hashtags: '#affiliate #marketing' },
    { platform: 'LinkedIn',  content: `Excited to share: ${campaignTitle} — a great opportunity for marketers.`, hashtags: '#marketing #growth' }
  ]
}