import {
  FaCcAmex,
  FaCcApplePay,
  FaCcDiscover,
  FaCcMastercard,
  FaCcPaypal,
  FaCcVisa,
} from 'react-icons/fa';
import { SiGooglepay } from 'react-icons/si';

const paymentMethods = [
  { label: 'Visa', Icon: FaCcVisa, className: 'text-[#1A1F71]' },
  { label: 'Mastercard', Icon: FaCcMastercard, className: 'text-[#EB001B]' },
  { label: 'American Express', Icon: FaCcAmex, className: 'text-[#1F72CD]' },
  { label: 'PayPal', Icon: FaCcPaypal, className: 'text-[#0070E0]' },
  { label: 'Apple Pay', Icon: FaCcApplePay, className: 'text-[#111111]' },
  { label: 'Google Pay', Icon: SiGooglepay, className: 'text-[#4285F4]' },
  { label: 'Discover', Icon: FaCcDiscover, className: 'text-[#F76B1C]' },
];

export function PaymentIcons() {
  return (
    <ul aria-label="Accepted payment methods" className="flex flex-wrap items-center gap-2">
      {paymentMethods.map(({ label, Icon, className }) => (
        <li
          key={label}
          aria-label={label}
          className="flex h-8 w-12 items-center justify-center rounded-md border border-white/15 bg-white px-1.5 shadow-sm"
        >
          <Icon aria-hidden="true" className={`h-5 w-auto ${className}`} />
        </li>
      ))}
    </ul>
  );
}
