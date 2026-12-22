// For an id from the address, bound to an input: it comes as text, and a route without it passes
// undefined, which stays undefined. Angular's numberAttribute would make it NaN.
export function toOptionalNumber(value: string | undefined): number | undefined {
  return value === undefined ? undefined : Number(value);
}
