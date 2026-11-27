import catalogue from './israelEquipment.json'
import { createEquipmentSections } from './indiaEquipment.js'

export const ISRAEL_EQUIPMENT_SECTIONS = createEquipmentSections(catalogue)
