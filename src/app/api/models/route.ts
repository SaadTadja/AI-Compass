import { NextResponse } from 'next/server'
import { models } from '@/lib/data'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const provider = searchParams.get('provider')
    const sort = searchParams.get('sort')
    
    let result = [...models]

    if (provider) {
      result = result.filter(m => m.provider === provider)
    }

    if (sort === 'priceAsc') {
      result.sort((a, b) => a.pricePer1kPrompt - b.pricePer1kPrompt)
    } else if (sort === 'priceDesc') {
      result.sort((a, b) => b.pricePer1kPrompt - a.pricePer1kPrompt)
    } else if (sort === 'context') {
      result.sort((a, b) => b.contextLength - a.contextLength)
    }

    return NextResponse.json(result)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch models' }, { status: 500 })
  }
}
