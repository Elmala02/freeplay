export default function GameDetailLoading() {
  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8 animate-pulse">
      {/* Skeleton Título */}
      <div className="h-12 bg-gray-800 rounded-xl w-2/3" />

      {/* Skeleton Imagen Principal */}
      <div className="aspect-video w-full bg-gray-900 border border-gray-800 rounded-2xl" />

      {/* Skeleton Badges */}
      <div className="flex gap-3">
        <div className="h-6 w-20 bg-gray-800 rounded-full" />
        <div className="h-6 w-24 bg-gray-800 rounded-full" />
        <div className="h-6 w-28 bg-gray-800 rounded-full" />
      </div>

      {/* Skeleton Descripción */}
      <div className="space-y-4">
        <div className="h-4 bg-gray-800 rounded w-full" />
        <div className="h-4 bg-gray-800 rounded w-full" />
        <div className="h-4 bg-gray-800 rounded w-5/6" />
      </div>

      {/* Skeleton Requisitos */}
      <div className="mt-12 p-6 bg-gray-900/30 rounded-2xl border border-gray-800/50 space-y-4">
        <div className="h-6 bg-gray-800 rounded w-1/4 mb-4" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="h-10 bg-gray-800/50 rounded-lg" />
          <div className="h-10 bg-gray-800/50 rounded-lg" />
          <div className="h-10 bg-gray-800/50 rounded-lg" />
          <div className="h-10 bg-gray-800/50 rounded-lg" />
        </div>
      </div>
    </div>
  );
}