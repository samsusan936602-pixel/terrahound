import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { PaymentIcons } from './PaymentIcons';

const labels = ['Visa', 'Mastercard', 'American Express', 'PayPal', 'Apple Pay', 'Google Pay', 'Discover'];

test('renders each supported method as one accessible SVG payment mark', () => {
  render(<PaymentIcons />);

  expect(screen.getByRole('list', { name: 'Accepted payment methods' })).toBeInTheDocument();
  expect(screen.getAllByRole('listitem')).toHaveLength(labels.length);

  for (const label of labels) {
    expect(screen.getByLabelText(label).querySelector('svg')).toBeInTheDocument();
  }
});
