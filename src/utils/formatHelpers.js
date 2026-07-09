export const VALID_PAYMENT_METHODS = ['EFECTIVO', 'TARJETA', 'TRANSFERENCIA'];

export const normalizePaymentMethod = (metodoPago) => {
  if (metodoPago === null || metodoPago === undefined) return 'EFECTIVO';

  const cleaned = String(metodoPago).trim().toUpperCase();

  if (VALID_PAYMENT_METHODS.includes(cleaned)) return cleaned;
  if (cleaned.includes('EFECT')) return 'EFECTIVO';
  if (cleaned.includes('TARJET') || cleaned.includes('CARD')) return 'TARJETA';
  if (cleaned.includes('TRANSF') || cleaned.includes('TRANSFER')) return 'TRANSFERENCIA';

  return 'EFECTIVO';
};

export const formatProductCategories = (categories) => {
  if (!Array.isArray(categories) || categories.length === 0) return 'N/A';
  const names = categories
    .map((category) => category?.nombre?.trim())
    .filter(Boolean);
  return names.length > 0 ? names.join(', ') : 'N/A';
};

export const formatAdministradorNombre = (administrador) => {
  if (!administrador) return 'N/A';
  const nombre = String(administrador.nombre || '').trim();
  const apellido = String(administrador.apellido || '').trim();
  const fullName = [nombre, apellido].filter(Boolean).join(' ').trim();
  return fullName || 'N/A';
};

export const formatCurrency = (val) => {
  const number = Number(val);
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
  }).format(Number.isFinite(number) ? number : 0);
};

export const formatDate = (val) => {
  if (!val) return 'N/A';

  if (Array.isArray(val)) {
    const [year, month, day, hour, minute] = val;
    if (hour !== undefined && minute !== undefined) {
      return `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}/${year} ${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
    }
    return `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}/${year}`;
  }

  try {
    return new Date(val).toLocaleString('es-CO');
  } catch (e) {
    return String(val);
  }
};
