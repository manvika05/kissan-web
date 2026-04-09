const calculateDeliveryCost = ({ distance, quantity = 1, unit = 'quintal' }) => {
  const dist = Number(distance || 0);
  const qty = Number(quantity || 1);
  const base = Number(process.env.DELIVERY_BASE || 50);
  const perKm = Number(process.env.DELIVERY_PER_KM || 12);
  const weightFactor = unit === 'quintal' ? qty * 1.5 : qty * 0.2;
  const cost = base + (dist * perKm) + weightFactor;

  return { cost };
};

module.exports = { calculateDeliveryCost };
