export function hasEquipmentDetail(value) {
  const text = value?.trim()
  return Boolean(text)
    && !/^(not assessed|unknown|n\/a|not specified)$/i.test(text)
    && !/verif|audit/i.test(text)
}
