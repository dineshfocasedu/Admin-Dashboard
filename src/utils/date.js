// Shared date formatting so every screen shows the month by name (e.g. 18 Sep 2026)
// instead of an ambiguous numeric month (9/18/2026 vs 18/9/2026).
// Built by hand rather than toLocaleDateString so the output is identical in every
// browser/locale — day-first order with a consistent 3-letter month.

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const pad = (n) => String(n).padStart(2, '0');

const toDate = (value) => {
    if (!value) return null;
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? null : date;
};

// 18 Sep 2026
export const formatDate = (value, fallback = 'N/A') => {
    const date = toDate(value);
    if (!date) return fallback;
    return `${pad(date.getDate())} ${MONTHS[date.getMonth()]} ${date.getFullYear()}`;
};

// 18 Sep 2026, 03:35 PM
export const formatDateTime = (value, fallback = 'N/A') => {
    const date = toDate(value);
    if (!date) return fallback;
    const hours = date.getHours();
    const hour12 = hours % 12 || 12;
    const meridiem = hours < 12 ? 'AM' : 'PM';
    return `${formatDate(date)}, ${pad(hour12)}:${pad(date.getMinutes())} ${meridiem}`;
};
