import { PATHS } from '@/data/paths';
import PathView from '@/components/PathView';

export function generateStaticParams() {
  return PATHS.map(p => ({ path: p.id }));
}

export default async function PathPage({ params }: { params: Promise<{ path: string }> }) {
  const { path } = await params;
  return <PathView pathId={path} />;
}
