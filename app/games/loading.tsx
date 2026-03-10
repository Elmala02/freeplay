import { Button } from "@/components/ui/Button";

export default function GamesLoading() {
  return (
    <div className="p-8 space-y-8">
      <div className="h-10 w-64 bg-gray-800 animate-pulse rounded-lg" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {Array.from({ length: 12 }).map((_, index) => (
          <div
            key={index}
            className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden shadow-lg flex flex-col"
          >
            <div className="aspect-video bg-gray-800 animate-pulse" />
            <div className="p-4 space-y-3">
              <div className="h-5 w-3/4 bg-gray-800 animate-pulse rounded" />
              <div className="h-4 w-1/2 bg-gray-800 animate-pulse rounded" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}