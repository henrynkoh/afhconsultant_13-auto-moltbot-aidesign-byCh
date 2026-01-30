import { NextResponse } from 'next/server'

/**
 * POST /api/analytics/attempt
 * Body: { user_id?, question_id, correct: boolean, tags?: string[] }
 * 취약 태그 업데이트용 시험 결과 로그 (Design Agent 재학습/Remediation 연동)
 */
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { user_id, question_id, correct, tags } = body || {}
    if (!question_id || typeof correct !== 'boolean') {
      return NextResponse.json(
        { error: 'question_id and correct required' },
        { status: 400 }
      )
    }
    // In production: persist to DB and update weak tags for remediation
    return NextResponse.json({
      received: true,
      question_id,
      correct,
      tags: tags || [],
    })
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : 'Attempt log failed' },
      { status: 500 }
    )
  }
}
