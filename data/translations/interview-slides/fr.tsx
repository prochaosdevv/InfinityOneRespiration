import type { InterviewSlidesOverrides } from '@/components/interview-slides'

const fr: InterviewSlidesOverrides = {
  watchCta: 'Cliquez ici pour regarder',
  mercola: {
    label: 'Le Dr Mercola interviewe le Dr Litchfield',
    heading: 'Le Dr Mercola interviewe le Dr Litchfield',
    intro:
      "Choisissez et regardez de courts extraits du Dr Litchfield interviewé par le Dr Mercola. Cliquez sur le nom d'un extrait pour le regarder.",
    clips: [
      { title: 'Le Dr Mercola présente le Dr Litchfield', duration: '58 s' },
      { title: 'Dr Mercola : le CO₂ est essentiel à une bonne santé', duration: '58 s' },
      { title: 'Dr Mercola : le CO₂ est un chaînon manquant essentiel', duration: '1 min 43 s' },
      { title: 'Dr Mercola : la technologie CapnoLearning', duration: '42 s' },
      { title: 'Dr Litchfield : les déclencheurs des habitudes respiratoires', duration: '2 min 20 s' },
      { title: 'Le Dr Mercola et le Dr Litchfield parlent du CapnoTrainer', duration: '3 min 05 s' },
      { title: 'Le Dr Litchfield explique les mauvaises interprétations des symptômes', duration: '24 s' },
      { title: 'Le Dr Litchfield et le Dr Mercola discutent du rôle de la confiance dans la respiration', duration: '2 min 06 s' },
      { title: 'Dr Mercola : le CapnoTrainer et ma mauvaise habitude respiratoire', duration: '1 min 24 s' },
      {
        title: 'Dr Litchfield : explications mécaniques et comportementales des résultats des techniques respiratoires',
        duration: '58 s',
      },
      { title: 'Le Dr Mercola et le Dr Litchfield discutent de la respiration Buteyko', duration: '6 min 18 s' },
      { title: "Dr Mercola : l'hypocapnie est un problème très sérieux", duration: '24 s' },
      { title: "Dr Mercola présente l'analyse comportementale de la respiration", duration: '1 min 36 s' },
      { title: "Le Dr Litchfield décrit l'analyse comportementale de la respiration", duration: '6 min 32 s' },
      { title: "Dr Litchfield : la physiologie est un système d'apprentissage", duration: '1 min 11 s' },
    ],
  },
  sandyAbrams: {
    label: 'Sandy Abrams interviewe le Dr Litchfield',
    title: 'Sandy Abrams interviewe le Dr Litchfield',
    description:
      'Un entretien avec Peter Litchfield et Sandy Abrams sur les idées reçues, les mythes et la pseudoscience liés à la respiration.',
  },
  deniseCampbell: {
    label: 'Le Dr Litchfield interviewe Denise Campbell',
    title: 'Le Dr Litchfield interviewe Denise Campbell',
    description:
      "Un entretien avec Peter Litchfield et Denise Campbell portant sur une analyse du comportement respiratoire de deux clients.",
  },
}

export default fr
