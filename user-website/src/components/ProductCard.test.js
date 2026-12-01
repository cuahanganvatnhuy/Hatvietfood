import { render, screen } from '@testing-library/react';
import ProductCard from './ProductCard.js';

const product = {
  id: 'product-1',
  name: 'Hạt điều rang muối',
  price: 50000,
  stock: 5
};

test('hides the add-to-cart button for view-only products', () => {
  render(
    <ProductCard
      product={{ ...product, isPurchasable: false }}
      onOpen={jest.fn()}
      onAdd={jest.fn()}
    />
  );

  expect(screen.getByText('Chỉ xem · chưa mở bán')).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'Thêm Hạt điều rang muối vào giỏ hàng' })).not.toBeInTheDocument();
});

test('keeps the add-to-cart button for legacy products without a purchase flag', () => {
  render(<ProductCard product={product} onOpen={jest.fn()} onAdd={jest.fn()} />);

  expect(screen.getByRole('button', { name: 'Thêm Hạt điều rang muối vào giỏ hàng' })).toBeInTheDocument();
});
