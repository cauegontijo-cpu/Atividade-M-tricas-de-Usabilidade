export function calculateSUS(answers) {
  const adjustedSum = answers.reduce((sum, value, i) => {
    const adjusted = i % 2 === 0 ? value - 1 : 5 - value;
    return sum + adjusted;
  }, 0);
  return adjustedSum * 2.5;
}

export function interpretSUS(score) {
  if (score >= 90) return { label: 'Excelente', color: '0E6655' };
  if (score >= 80) return { label: 'Bom',       color: '1E8449' };
  if (score >= 70) return { label: 'Regular',   color: 'F0A500' };
  if (score >= 51) return { label: 'OK',        color: 'E67E22' };
  return             { label: 'Ruim',           color: 'C0392B' };
}
