import type { LocalizedString } from '../types'

export type SeasonId = 'winter' | 'spring' | 'summer' | 'autumn'

export type SeasonGuide = {
  id: SeasonId
  months: number[]
  title: LocalizedString
  lead: LocalizedString
  focus: LocalizedString[]
}

export const seasonGuides: SeasonGuide[] = [
  {
    id: 'winter',
    months: [12, 1, 2],
    title: {
      en: 'Cool rest',
      ru: 'Прохладный покой',
    },
    lead: {
      en: 'Growth slows. Water sparingly and keep bright light without heat stress.',
      ru: 'Рост замедляется. Поливайте редко и держите яркий свет без перегрева.',
    },
    focus: [
      {
        en: 'Let mixes dry thoroughly between waterings',
        ru: 'Давайте смеси полностью просыхать между поливами',
      },
      {
        en: 'Watch for etiolation on the darkest weeks',
        ru: 'Следите за вытягиванием в самые тёмные недели',
      },
      {
        en: 'Hold fertiliser until spring growth resumes',
        ru: 'Отложите подкормку до весеннего роста',
      },
    ],
  },
  {
    id: 'spring',
    months: [3, 4, 5],
    title: {
      en: 'Soft restart',
      ru: 'Мягкий старт',
    },
    lead: {
      en: 'Days lengthen. Resume careful watering and plan cuttings or repots.',
      ru: 'Дни длиннее. Верните аккуратный полив и планируйте черенки или пересадку.',
    },
    focus: [
      {
        en: 'Increase water only as new growth appears',
        ru: 'Увеличивайте полив только с появлением нового роста',
      },
      {
        en: 'Best window for cuttings and light repotting',
        ru: 'Лучшее окно для черенкования и лёгкой пересадки',
      },
      {
        en: 'Reintroduce dilute feeding after active tips show',
        ru: 'Верните слабую подкормку после появления активных точек роста',
      },
    ],
  },
  {
    id: 'summer',
    months: [6, 7, 8],
    title: {
      en: 'Bright growth',
      ru: 'Яркий рост',
    },
    lead: {
      en: 'Strong light and faster dry-down. Protect thin leaves from glass burn.',
      ru: 'Сильный свет и быстрое просыхание. Берегите тонкие листья от ожога через стекло.',
    },
    focus: [
      {
        en: 'Water more often, still only when dry',
        ru: 'Поливайте чаще, но только по сухому',
      },
      {
        en: 'Shade midday glare on east or south glass',
        ru: 'Притеняйте полуденный блик на восточном или южном стекле',
      },
      {
        en: 'Record bloom and new offsets while active',
        ru: 'Фиксируйте цветение и новые отводки в активный период',
      },
    ],
  },
  {
    id: 'autumn',
    months: [9, 10, 11],
    title: {
      en: 'Measured taper',
      ru: 'Сдержанный спад',
    },
    lead: {
      en: 'Temperatures fall. Ease watering and prepare plants for shorter days.',
      ru: 'Температура падает. Сокращайте полив и готовьте растения к короткому дню.',
    },
    focus: [
      {
        en: 'Lengthen dry intervals as nights cool',
        ru: 'Удлиняйте паузы между поливами с похолоданием ночей',
      },
      {
        en: 'Stop late heavy feeding',
        ru: 'Прекратите поздние обильные подкормки',
      },
      {
        en: 'Note which forms colour up in cooler light',
        ru: 'Отмечайте, какие формы окрашиваются при более прохладном свете',
      },
    ],
  },
]

export function getCurrentSeasonGuide(date = new Date()): SeasonGuide {
  const month = date.getMonth() + 1
  return (
    seasonGuides.find((guide) => guide.months.includes(month)) ??
    seasonGuides[0]
  )
}
