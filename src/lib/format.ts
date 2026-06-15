/**
 * Format a number as an INR price string.
 * e.g. 128 → "₹128.00", 8 → "₹8.00"
 */
export function formatPrice(amount: number): string {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        minimumFractionDigits: 2,
    }).format(amount);
}
