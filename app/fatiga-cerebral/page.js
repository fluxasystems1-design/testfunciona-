'use client'

import TestEngine from '@/components/test/TestEngine'
import '@/styles/fatiga-cerebral.css'
import { testData } from '@/lib/tests/fatiga-cerebral'

export default function FatigaCerebralPage() {
  return <TestEngine data={testData} />
}
