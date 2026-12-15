export interface Book {
  id: number;
  title: string;
  authorId: number;
  authorName: string;
  isbn: string;
  publishedYear: number;
  categoryId: number;
  categoryName: string;
  description: string;
  coverImageUrl: string;
  price: number;
}
