import catalogue from './pakistanEquipment.json'
import { createEquipmentSections } from './indiaEquipment.js'

export const PAKISTAN_EQUIPMENT_SECTIONS = createEquipmentSections(catalogue)
