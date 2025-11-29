/**
 * Currency formatter for Vietnamese Dong (VND)
 */

/**
 * Format number as VND currency
 * @param amount - Số tiền cần format
 * @returns Chuỗi đã format theo VND
 */
export function formatVND(amount: number): string {
    if (amount === 0) return '0 ₫';

    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
}

/**
 * Format số tiền không có currency symbol
 * @param amount - Số tiền
 * @returns Chuỗi số có dấu phân cách
 */
export function formatNumber(amount: number): string {
    return new Intl.NumberFormat('vi-VN').format(amount);
}

/**
 * Parse VND string về number
 * @param vndString - Chuỗi VND (ví dụ: "1.000 ₫")
 * @returns Số number
 */
export function parseVND(vndString: string): number {
    // Loại bỏ ký tự và khoảng trắng
    const cleanString = vndString.replace(/[^\d]/g, '').replace(/\s/g, '');

    if (!cleanString || cleanString === '') {
        return 0;
    }

    return parseInt(cleanString, 10);
}

/**
 * Định dạng các option cho currency
 */
export interface CurrencyOptions {
    symbol?: string;
    code?: string;
    position?: 'before' | 'after';
}

/**
 * Cấu hình currency mặc định cho VND
 */
export const VND_CONFIG: CurrencyOptions = {
    symbol: '₫',
    code: 'VND',
    position: 'after',
};

// Export types cho TypeScript
export type Currency = 'VND' | 'USD' | 'EUR';

/**
 * Mapping currency codes
 */
export const CURRENCY_CODES = {
    VND: 'vi-VN',
    USD: 'en-US',
    EUR: 'de-DE',
} as const;