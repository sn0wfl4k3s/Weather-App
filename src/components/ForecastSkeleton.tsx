import Skeleton from "react-loading-skeleton";

const ForecastSkeleton = () => {
    return (
        <div className="grid grid-cols-4 md:grid-cols-7 gap-3 mt-4">
            {[...Array(7)].map((_, i) => (
                <div key={i} className="flex flex-col items-center p-4 rounded-2xl border border-gray-300">
                    <Skeleton width="60px" height={12} />
                    <div className="text-3xl mb-3 mt-3">
                        <Skeleton circle width={40} height={40} />
                    </div>
                    <Skeleton width="70px" height={12} />
                </div>
            ))}
        </div>
    );
};

export default ForecastSkeleton;
