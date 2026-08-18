import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(186,118,58,0.16),transparent_28%),radial-gradient(circle_at_bottom,rgba(250,248,179,0.08),transparent_24%)]" />
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)', backgroundSize: '52px 52px' }} />
      <div className="text-center max-w-lg relative z-10 glass-strong rounded-[2rem] px-8 sm:px-12 py-12 border border-white/10">
        <div className="text-6xl sm:text-7xl font-black gradient-text mb-4">404</div>
        <h1 className="text-2xl sm:text-3xl font-bold mb-3 font-display">This page could not be found</h1>
        <p className="text-gray-400 mb-8 leading-relaxed">
          The page you are trying to open does not exist or the URL is incorrect.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="gfc-gradient-bg text-black px-6 py-3 rounded-xl font-bold inline-flex items-center justify-center">
            Go Home
          </Link>
          <Link href="/products" className="btn-secondary px-6 py-3 inline-flex items-center justify-center">
            Browse Products
          </Link>
        </div>
      </div>
    </div>
  );
}