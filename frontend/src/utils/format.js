// Indian digit grouping: 118000 -> ₹1,18,000
export const rupee = (n) => '₹' + Number(n || 0).toLocaleString('en-IN');

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
