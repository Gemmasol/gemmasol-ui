/** Escudos as people read them: "2900" → "2 900 CVE", with non-breaking spaces so the amount never wraps. */
export function formatCve(amount: number): string {
  return `${String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} CVE`;
}
