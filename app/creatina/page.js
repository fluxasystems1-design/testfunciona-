'use client'

import TestEngine from '@/components/test/TestEngine'
import '@/styles/creatina.css'
import { testData } from '@/lib/tests/creatina'

export default function CreatinaPage() {
  return <TestEngine data={testData} />
}
