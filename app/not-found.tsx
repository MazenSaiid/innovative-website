import Link from 'next/link';
import Icon from '@/components/Icon';
import Shapes from '@/components/Shapes';

export default function NotFound() {
  return (
    <section className="page-hero nf">
      <Shapes variant="c" />
      <div className="wrap center">
        <p className="eyebrow eyebrow-light">Error 404</p>
        <h1>This page could not be found</h1>
        <p className="lead lead-light">The page may have moved. Let&apos;s get you back on track.</p>
        <div className="btn-row center">
          <Link href="/" className="btn btn-aqua"><span>Go to Our Story</span><Icon name="arrow" /></Link>
          <Link href="/services" className="btn btn-glass"><span>View services</span></Link>
        </div>
      </div>
    </section>
  );
}
