import type { AboutCompanyContent } from '@/components/about-company-slides'

// TODO: translate. Only ids present here override the English base — see
// getAboutCompanySlides() in components/about-company-slides.tsx.
const ko: Partial<Record<string, AboutCompanyContent>> = {
  mission: {
    question: '회사의 사명',
    answer:
      '우리의 사명은 생리학, 심리학, 기술을 하나로 모아 좋은 호흡 습관과 나쁜 호흡 습관을 파악하고, 신체적·정신적 역량을 저해하는 나쁜 습관을 버리는 법을 배우며, 건강과 수행 능력을 증진하는 새로운 습관을 익힐 수 있도록 돕는 강력한 학습 도구를 만드는 것입니다.',
  },
  founded: {
    question: '우리 회사는 언제 설립되었나요?',
    answer:
      "Better Physiology, Ltd.는 2000년 5월 콜로라도주에서 설립되었습니다. 현재는 전 세계 52명의 주주가 소유한 비상장 와이오밍주 법인이며, 이들 모두 회사의 중요한 사명에 공감하고 있습니다.",
  },
  why: {
    question: '우리는 왜 이 회사를 설립했나요?',
    answer:
      '이 회사는 전 세계 수백만 명이 학습된 역기능적 호흡 습관으로 인해 깊고도 잘 이해되지 않는 증상과 결핍을 겪고 있다는 통계를 바탕으로 설립되었습니다. 안타깝게도 이러한 습관은 임상 전문가들에게조차 잘 발견되지 않으며, 그 영향은 다른 원인 탓으로 잘못 돌려지고, 해결책 또한 원인이 아닌 증상에 초점을 맞춘 처방적 접근에 그치는 경우가 많습니다.',
  },
  product: {
    question: '우리의 제품은 무엇인가요?',
    answer:
      '우리는 행동분석 원리를 바탕으로 역기능적 호흡 습관을 파악하고, 탐구하고, 버리며, 호흡을 최적화하는 새로운 습관을 배울 수 있도록 CapnoTrainer®와 그 최신 버전인 CapnoGO를 개발했습니다.',
  },
  customers: {
    question: '우리의 고객은 누구인가요?',
    answer:
      '사용자는 (1) 자신의 호흡 습관과 그것이 개인의 건강 및 수행 능력에 미치는 영향에 대해 배우고자 하는 사람들, (2) 건강, 인적 서비스, 퍼포먼스 트레이닝 등 다양한 분야의 전문가들, (3) 스포츠 클럽, 클리닉, 컨설팅 회사, 대기업, 경찰 등 응급 대응 기관, 피트니스 센터, 정부 기관, 병원, 군사 기관, 개인 병원, 학교, 대학, 요가 센터와 같은 기관들을 포함합니다.',
  },
  'customer-locations': {
    question: '우리의 고객은 어디에 있나요?',
    answer:
      '고객은 남극을 포함한 지구상의 모든 대륙을 아우르는 60개국 이상의 국가에 걸쳐 있으며, 건강, 인적 서비스, 퍼포먼스 트레이닝 등 폭넓은 전문 분야에 종사하고 있습니다.',
  },
  distributors: {
    question: '우리의 유통업체는 어디에 있나요?',
    answer:
      '유통업체는 아시아, 호주, 유럽, 북미, 남미에 위치해 있으며, 그중 일부는 호흡 행동분석 및 CapnoLearning®에 대한 교육과 전문 지식도 함께 제공합니다.',
  },
}

export default ko
