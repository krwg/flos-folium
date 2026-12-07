import type { JournalEntry } from '../types'

export const journalEntries: JournalEntry[] = [
  {
    id: 'journal-001',
    slug: 'december-arrivals',
    date: '2026-12-05',
    title: {
      en: 'Two arrivals on the same day',
      ru: 'Два поступления в один день',
    },
    excerpt: {
      en: 'Graptopetalum paraguayense and Huernia schneideriana entered the collection.',
      ru: 'В коллекцию поступили пятнистолепестник парагвайский и гуэрния Шнайдера.',
    },
    body: {
      en: 'F&F-005 and F&F-006 were both recorded on 5 December 2026, extending the windowsill row with a pale rosette succulent and a stapeliad for autumn flowering interest.',
      ru: 'F&F-005 и F&F-006 зафиксированы 5 декабря 2026: ряд на подоконнике дополнили бледная розеточная суккулентная форма и стапелиад с осенним цветением.',
    },
    specimenId: 'ff-005',
    featured: true,
  },
  {
    id: 'journal-002',
    slug: 'watch-chain-arrives',
    date: '2026-11-30',
    title: {
      en: 'Watch chain arrives',
      ru: 'Появилась толстянка плауновидная',
    },
    excerpt: {
      en: 'Crassula muscosa added to the windowsill row.',
      ru: 'Crassula muscosa добавлена в ряд на подоконнике.',
    },
    body: {
      en: 'F&F-004 brings a fine chain-like texture beside broader leaf and stem forms already present on the sill.',
      ru: 'F&F-004 добавляет тонкую цепочечную фактуру рядом с уже стоящими на подоконнике более крупными формами.',
    },
    specimenId: 'ff-004',
  },
  {
    id: 'journal-003',
    slug: 'kalanchoe-and-echinopsis',
    date: '2026-09-10',
    title: {
      en: 'September arrivals',
      ru: 'Сентябрьские поступления',
    },
    excerpt: {
      en: 'Echinopsis oxygona and Kalanchoe daigremontiana joined earlier in September.',
      ru: 'В начале сентября коллекцию дополнили эхинопсис и каланхое Дегремона.',
    },
    body: {
      en: 'Recorded acquisition dates: Echinopsis oxygona on 5 September 2026, Kalanchoe daigremontiana on 10 September 2026.',
      ru: 'Зафиксированные даты: эхинопсис острогранный 5 сентября 2026, каланхое Дегремона 10 сентября 2026.',
    },
    specimenId: 'ff-003',
  },
]
