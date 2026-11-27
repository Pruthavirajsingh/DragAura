import catalogue from './indiaEquipment.json'

const CATEGORY_NAMES = {
  'Air defence': 'Air Defense',
  'Air and missile defence': 'Air Defense',
  'Missile systems': 'Missile Systems',
  Vessels: 'Naval Systems',
  'Naval vessels': 'Naval Systems',
  'Naval platforms': 'Naval Systems',
}

export function createEquipmentSections(records) {
const usedSlugs = new Set()
return records.reduce((sections, record) => {
  const category = CATEGORY_NAMES[record.equipment_category] || record.equipment_category
  const baseSlug = record.equipment_name.normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
  const slug = usedSlugs.has(baseSlug) ? `${baseSlug}-${record.equipment_id.toLowerCase()}` : baseSlug
  usedSlugs.add(slug)
  ;(sections[category] ||= []).push({ ...record, name: record.equipment_name, slug })
  return sections
}, {})
}

export const INDIA_EQUIPMENT_SECTIONS = createEquipmentSections(catalogue)
