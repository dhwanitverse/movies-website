export default function BrowseLoading() {
  return (
    <div className="min-h-screen bg-[#141414]">
      {/* Navbar skeleton */}
      <div className="fixed top-0 left-0 right-0 z-50 flex h-[68px] items-center px-[60px]">
        <div className="h-6 w-36 rounded skeleton" />
        <div className="ml-12 flex gap-5">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-4 w-16 rounded skeleton" />
          ))}
        </div>
      </div>

      {/* Hero skeleton */}
      <div className="relative h-[85vh] w-full">
        <div className="skeleton absolute inset-0" />
        <div className="absolute bottom-[25%] left-[60px] space-y-4">
          <div className="h-16 w-[400px] rounded skeleton" />
          <div className="h-5 w-[500px] rounded skeleton" />
          <div className="h-5 w-[400px] rounded skeleton" />
          <div className="mt-6 flex gap-4">
            <div className="h-12 w-32 rounded skeleton" />
            <div className="h-12 w-40 rounded skeleton" />
          </div>
        </div>
      </div>

      {/* Row skeletons */}
      <div className="-mt-24 space-y-12 px-[60px] pb-20">
        {Array.from({ length: 3 }).map((_, ri) => (
          <div key={ri}>
            <div className="mb-3 h-5 w-48 rounded skeleton" />
            <div className="flex gap-1">
              {Array.from({ length: 7 }).map((_, ci) => (
                <div
                  key={ci}
                  className="skeleton shrink-0"
                  style={{ width: "180px", aspectRatio: "2/3" }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
