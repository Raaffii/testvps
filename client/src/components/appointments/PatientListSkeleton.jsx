import { Skeleton } from "@/components/ui/skeleton";

export const PatientListSkeleton = () => {
  return (
    <div className="space-y-2">
      {[...Array(3)].map((_, index) => (
        <div key={index} className="p-3 border-b last:border-b-0">
          <div className="flex justify-between items-start">
            <div className="space-y-2 flex-1">
              <div className="flex items-center gap-2">
                <Skeleton className="w-6 h-4" />
                <Skeleton className="w-32 h-4" />
              </div>
              <Skeleton className="w-full h-8" />
            </div>
            <div className="space-y-1 text-right ml-4">
              <Skeleton className="w-20 h-4" />
              <Skeleton className="w-5 h-5 ml-auto" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
