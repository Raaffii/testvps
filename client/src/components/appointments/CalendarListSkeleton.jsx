import { Skeleton } from "../ui/skeleton";

// Calendar Skeleton Component
export const CalendarListSkeleton = () => {
  return (
    <div className="rounded-xl overflow-hidden border-2 border-blue-800/10">
      <div className="bg-gray-50 p-2">
        <div className="grid grid-cols-7 gap-1 mb-2">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div key={day} className="text-center py-2">
              <Skeleton className="h-4 w-8 mx-auto" />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {[...Array(35)].map((_, index) => (
            <div key={index} className="aspect-square p-1">
              <Skeleton className="w-full h-full rounded" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
