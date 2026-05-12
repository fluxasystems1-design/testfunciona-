'use client'

import TestEngine from '@/components/test/TestEngine'
import '@/styles/magnesio.css'
import { testData } from '@/lib/tests/magnesio'

export default function MagnesioPage() {
  return <TestEngine data={testData} />
}
