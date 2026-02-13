/**
 * Format a price number with thousands separators and appropriate decimals
 */
export function formatPrice(price: number | null | undefined): string {
    if (price === null || price === undefined) return '--';
    return price.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
}

/**
 * Format a number to a more readable compact form (e.g. 1.5K, 2.3M)
 */
export function formatCompactNumber(num: number): string {
    if (num === null || num === undefined) return '--';
    if (num >= 1_000_000_000) return (num / 1_000_000_000).toFixed(2) + 'B';
    if (num >= 1_000_000) return (num / 1_000_000).toFixed(2) + 'M';
    if (num >= 1_000) return (num / 1_000).toFixed(2) + 'K';
    return num.toFixed(2);
}

/**
 * Format a number with specified decimal places
 */
export function formatNumber(num: number, decimals: number = 2): string {
    if (num === null || num === undefined) return '--';
    return num.toLocaleString('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
    });
}
