import Skeleton from "react-loading-skeleton";

const WeatherDetailsSkeleton = () => {
    return (
        <div className="flex flex-col gap-8">
            {/* Tabs Section */}
            <div className="flex gap-8 border-b border-gray-100 pb-2">
                {[...Array(4)].map((_, i) => (
                    <div key={i}>
                        <Skeleton width={80} height={20} />
                    </div>
                ))}
            </div>

            {/* Content Section */}
            <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                <div className="text-center md:text-left">
                    <Skeleton width={120} height={60} />
                    <div className="mt-4">
                        <Skeleton width={100} height={24} />
                    </div>
                </div>
                <div className="flex-1 max-w-xl">
                    <Skeleton count={3} height={16} />
                </div>
            </div>

            {/* Gradient Bar Skeleton */}
            <div className="w-full">
                <Skeleton height={8} />
                <div className="flex justify-between mt-4">
                    {[...Array(5)].map((_, i) => (
                        <Skeleton key={i} width={30} height={12} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default WeatherDetailsSkeleton;
