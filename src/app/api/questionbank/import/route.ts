import { NextResponse } from 'next/server'
import type { QuestionItemLMS } from '@/data/schemas'

/**
 * POST /api/questionbank/import
 * Body: QuestionItemLMS[]
 * Returns: { question_ids: string[] }
 * LMS 문제은행 자동 등록 (Design Agent finding → QuestionItem 변환 후 호출)
 */
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const items = Array.isArray(body) ? body : body.items as QuestionItemLMS[]
    if (!items?.length) {
      return NextResponse.json(
        { error: 'Missing or empty items array' },
        { status: 400 }
      )
    }
    const question_ids = items.map((q) => q.question_id)
    return NextResponse.json({ question_ids, count: question_ids.length })
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : 'Import failed' },
      { status: 500 }
    )
  }
}
