import Link from 'next/link';

const Header = () => {
  return (
    <div className="flex gap-2 mb-5">
      <Link href="/">Home</Link>
      <Link href="/nutrition">Nutrition</Link>
    </div>
  );
};

export default Header;
