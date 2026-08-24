/* eslint-disable @next/next/no-img-element */

import { fireEvent, render, screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import HomePage from './page';

vi.mock('next/image', () => ({
  default: ({ alt, src }: { alt: string; src: string }) => <img alt={alt} src={src} />,
}));

vi.mock('next/link', () => ({
  default: ({ children, href }: { children: React.ReactNode; href: string }) => <a href={href}>{children}</a>,
}));

vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
    p: ({ children }: { children: React.ReactNode }) => <p>{children}</p>,
    h1: ({ children }: { children: React.ReactNode }) => <h1>{children}</h1>,
  },
  useScroll: () => ({ scrollYProgress: 0 }),
  useTransform: () => 0,
}));

vi.mock('@/components/animations/FadeIn', () => ({
  FadeInUp: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  StaggerContainer: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  StaggerItem: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

vi.mock('@/components/product/ProductCard', () => ({
  ProductCard: () => <div />,
}));

test('uses local accessory-led promotional assets in the Hero and Brand Story', () => {
  render(<HomePage />);

  expect(screen.getByAltText('Organized metal-detecting field accessory kit')).toHaveAttribute(
    'src',
    '/images/home/field-kit-hero.png',
  );
  expect(screen.getByAltText('Durable field accessories ready at a woodland trailhead')).toHaveAttribute(
    'src',
    '/images/home/field-kit-story.png',
  );
});

test('uses a transparent email handoff for newsletter enrollment', () => {
  render(<HomePage />);

  fireEvent.change(screen.getByLabelText('Email address'), { target: { value: 'hunter@example.com' } });
  fireEvent.click(screen.getByRole('button', { name: 'Subscribe' }));

  expect(screen.getByRole('status')).toHaveTextContent('Your email app is ready');
  expect(screen.getByRole('link', { name: 'Open email app' })).toHaveAttribute(
    'href',
    expect.stringContaining('mailto:support@vinylvaultle.com'),
  );
});

test('does not present unpublished Field Guide previews as links', () => {
  render(<HomePage />);

  expect(screen.queryByText('Read More')).not.toBeInTheDocument();
});
