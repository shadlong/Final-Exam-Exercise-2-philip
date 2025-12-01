import React from 'react';
import BooksClient from './BooksClient';

interface Book {
  id: number;
  title: string;
  price: number;
  brand: string;
  category: string;
}

interface ApiResponse {
  products: Book[];
  total: number;
  skip: number;
  limit: number;
}

async function fetchBooks(): Promise<Book[]> {
  const response = await fetch('https://dummyjson.com/products');
  const data: ApiResponse = await response.json();
  return data.products;
}

async function fetchCategories(): Promise<string[]> {
  const response = await fetch('https://dummyjson.com/products/categories');
  const data: string[] = await response.json();
  return data;
}

export default async function BooksPage() {
  const books = await fetchBooks();
  const categories = await fetchCategories();

  return <BooksClient initialBooks={books} categories={categories} />;
}
