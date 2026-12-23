export const priceRanges = [
  { id: "0-10", label: "$0 - $10", min: 0, max: 10 },
  { id: "10-20", label: "$10 - $20", min: 10, max: 20 },
  { id: "20-30", label: "$20 - $30", min: 20, max: 30 },
  { id: "30-up", label: "$30+", min: 30, max: undefined },
];

export const sortOptions = [
  { id: "newest", label: "Newest", sortBy: "publishedYear", sortOrder: "desc" },
  {
    id: "category",
    label: "Category",
    sortBy: "categoryName",
    sortOrder: "asc",
  },
  {
    id: "price-asc",
    label: "Price: Low to High",
    sortBy: "price",
    sortOrder: "asc",
  },
  {
    id: "price-desc",
    label: "Price: High to Low",
    sortBy: "price",
    sortOrder: "desc",
  },
  { id: "title", label: "Title A-Z", sortBy: "title", sortOrder: "asc" },
] as const;
