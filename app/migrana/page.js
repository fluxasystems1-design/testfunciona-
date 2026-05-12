'use client'

import TestEngine from '@/components/test/TestEngine'
import '@/styles/migrana.css'
import { testData } from '@/lib/tests/migrana'

export default function MigranaPage() {
  return <TestEngine data={testData} />
}
