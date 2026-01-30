'use client'

import { useState, useMemo } from 'react'
import { questions } from '@/data/questions'

const N = 10 // questions per quiz run

export default function QuizPage() {
  const [started, setStarted] = useState(false)
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [showResult, setShowResult] = useState(false)

  const subset = useMemo(() => {
    const shuffled = [...questions].sort(() => Math.random() - 0.5)
    return shuffled.slice(0, N)
  }, [started])

  const handleStart = () => {
    setStarted(true)
    setCurrent(0)
    setAnswers({})
    setShowResult(false)
  }

  const handleAnswer = (choice: string) => {
    setAnswers((prev) => ({ ...prev, [current]: choice }))
    if (current < subset.length - 1) setCurrent((c) => c + 1)
    else setShowResult(true)
  }

  const score = showResult
    ? subset.filter((q, i) => answers[i] === q.correct_answer).length
    : 0

  if (!started) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">Practice Quiz</h1>
        <p className="text-slate-600">
          {N} random questions from the Top 100. Practice mode: after each question you can advance; at the end you see score and explanations.
        </p>
        <button
          type="button"
          onClick={handleStart}
          className="btn-primary"
        >
          Start quiz
        </button>
      </div>
    )
  }

  if (showResult) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">Quiz result</h1>
        <p className="text-lg text-slate-700">
          Score: {score} / {subset.length} ({Math.round((score / subset.length) * 100)}%)
        </p>
        <ul className="space-y-4">
          {subset.map((q, i) => (
            <li key={q.question_id} className="card">
              <p className="font-medium text-slate-800">{q.stem}</p>
              <p className="mt-2 text-sm text-slate-600">
                Your answer: {answers[i] ?? '—'} | Correct: {q.correct_answer}
              </p>
              <p className="mt-1 text-sm text-green-700">{q.explanation}</p>
            </li>
          ))}
        </ul>
        <button type="button" onClick={handleStart} className="btn-primary">
          Try again
        </button>
      </div>
    )
  }

  const q = subset[current]
  return (
    <div className="space-y-6">
      <h1 className="text-xl font-bold text-slate-900">Practice Quiz</h1>
      <p className="text-sm text-slate-600">
        Question {current + 1} of {subset.length}
      </p>
      <div className="card">
        <p className="font-medium text-slate-800">{q.stem}</p>
        <ul className="mt-4 space-y-2">
          {q.choices.map((c) => (
            <li key={c}>
              <button
                type="button"
                onClick={() => handleAnswer(c.slice(0, 1))}
                className="w-full rounded border border-slate-200 bg-white px-4 py-2 text-left text-sm hover:bg-slate-50"
              >
                {c}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
