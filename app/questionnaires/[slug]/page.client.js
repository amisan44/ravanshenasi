'use client'

import QuestionnairePageClient from '@/components/questionnaires/QuestionnairePageClient'

export default function PageClientWrapper({ questionnaire }) {
  return <QuestionnairePageClient questionnaire={questionnaire} />
}
