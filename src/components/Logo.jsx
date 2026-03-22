import { Link } from 'react-router-dom';

/**
 * Reusable site logo.
 * size: 'sm' | 'md' | 'lg'
 * onClick: optional handler (e.g. close mobile menu)
 */
export default function Logo({ size = 'md', onClick }) {
  const heights = { sm: 'h-7', md: 'h-9', lg: 'h-12' };

  return (
    <Link to="/" onClick={onClick} className="flex items-center">
      <img
        src="/logo.webp"
        alt="Instructo Edutech"
        className={`${heights[size]} w-auto object-contain`}
      />
    </Link>
  );
}
