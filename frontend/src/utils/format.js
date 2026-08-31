export const money = n => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n||0);
export const shortDate = d => new Intl.DateTimeFormat('en-IN',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'}).format(new Date(d));
export const compact = n => new Intl.NumberFormat('en-IN',{notation:'compact',maximumFractionDigits:1}).format(n||0);
