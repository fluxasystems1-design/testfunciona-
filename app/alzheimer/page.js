'use client'

import TestEngine from '@/components/test/TestEngine'
import '@/styles/alzheimer.css'
import { testData } from '@/lib/tests/alzheimer'

export default function AlzheimerPage() {
  return <TestEngine data={testData} />
}
