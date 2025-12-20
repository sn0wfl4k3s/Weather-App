import Skeleton from "react-loading-skeleton";

const HeaderSkeleton = () => {
    return (
        <div className="flex justify-between items-start">
            <div className="flex-1">
                <h1 className="text-xl md:text-2xl font-semibold text-gray-800">
                    <Skeleton width="200px" height={24} />
                </h1>
                <div className="mt-2">
                    <Skeleton width={180} height={14} />
                </div>
                <div className="flex items-center mt-6 gap-4">
                    <Skeleton circle width={80} height={80} />
                    <div className="flex items-start">
                        <Skeleton width={120} height={80} />
                        <div className="flex flex-col mt-4 ml-1">
                            <Skeleton width={40} height={30} />
                        </div>
                    </div>
                </div>
            </div>

            <div className="text-right text-sm md:text-base text-gray-500 space-y-3">
                <div><Skeleton width={150} height={16} /></div>
                <div><Skeleton width={150} height={16} /></div>
                <div><Skeleton width={150} height={16} /></div>
            </div>
        </div>
    );
};

export default HeaderSkeleton;
