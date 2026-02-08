import Skeleton from '@/components/ui/Skeleton';

export default function Loading() {
  return (
    <div className="min-h-screen bg-black p-6 md:p-12">
      <div className="flex flex-col md:flex-row justify-between items-start mb-16 gap-8">
        <div className="h-20 w-64 bg-zinc-900 rounded-lg animate-pulse"></div>
        <div className="h-12 w-full max-w-md bg-zinc-900 rounded-full animate-pulse"></div>
      </div>
      
      <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6">
        {[...Array(12)].map((_, i) => (
          <Skeleton key={i} />
        ))}
      </div>
    </div>
  );
}