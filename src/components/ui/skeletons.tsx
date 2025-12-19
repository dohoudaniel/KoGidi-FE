import { Card, CardContent, CardHeader } from '@/components/ui/card';

export const DashboardCardSkeleton = () => (
    <Card>
        <CardContent className="p-3 sm:p-4">
            <div className="flex flex-col items-center justify-center space-y-2 animate-pulse">
                <div className="h-8 w-8 bg-gray-200 rounded-full" />
                <div className="h-6 w-16 bg-gray-200 rounded" />
                <div className="h-4 w-24 bg-gray-200 rounded" />
            </div>
        </CardContent>
    </Card>
);

export const CourseCardSkeleton = () => (
    <Card className="overflow-hidden">
        <div className="h-48 bg-gray-200 animate-pulse" />
        <CardHeader>
            <div className="space-y-2">
                <div className="h-5 bg-gray-200 rounded animate-pulse" />
                <div className="h-4 w-2/3 bg-gray-200 rounded animate-pulse" />
            </div>
        </CardHeader>
        <CardContent className="space-y-3">
            <div className="h-4 w-full bg-gray-200 rounded animate-pulse" />
            <div className="h-4 w-4/5 bg-gray-200 rounded animate-pulse" />
            <div className="flex gap-2">
                <div className="h-6 w-16 bg-gray-200 rounded-full animate-pulse" />
                <div className="h-6 w-16 bg-gray-200 rounded-full animate-pulse" />
            </div>
        </CardContent>
    </Card>
);

export const AssignmentListSkeleton = () => (
    <div className="space-y-3">
        {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center justify-between p-4 border rounded-lg animate-pulse">
                <div className="flex-1 space-y-2">
                    <div className="h-4 w-3/4 bg-gray-200 rounded" />
                    <div className="h-3 w-1/2 bg-gray-200 rounded" />
                </div>
                <div className="h-6 w-20 bg-gray-200 rounded" />
            </div>
        ))}
    </div>
);

export const ProgressListSkeleton = () => (
    <div className="space-y-4">
        {[1, 2, 3].map((i) => (
            <div key={i} className="space-y-2 animate-pulse">
                <div className="flex justify-between">
                    <div className="h-4 w-1/3 bg-gray-200 rounded" />
                    <div className="h-4 w-12 bg-gray-200 rounded" />
                </div>
                <div className="h-2 w-full bg-gray-200 rounded-full" />
                <div className="flex justify-between">
                    <div className="h-3 w-20 bg-gray-200 rounded" />
                    <div className="h-3 w-16 bg-gray-200 rounded" />
                </div>
            </div>
        ))}
    </div>
);

export const ProfileSkeleton = () => (
    <div className="space-y-6 animate-pulse">
        <div className="flex items-center space-x-4">
            <div className="h-20 w-20 bg-gray-200 rounded-full" />
            <div className="space-y-2">
                <div className="h-6 w-32 bg-gray-200 rounded" />
                <div className="h-4 w-48 bg-gray-200 rounded" />
            </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
                <div key={i} className="space-y-2">
                    <div className="h-4 w-24 bg-gray-200 rounded" />
                    <div className="h-10 w-full bg-gray-200 rounded" />
                </div>
            ))}
        </div>
    </div>
);

export const TableSkeleton = ({ rows = 5, columns = 4 }: { rows?: number; columns?: number }) => (
    <div className="space-y-2">
        <div className="grid gap-4 animate-pulse" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
            {/* Header */}
            {Array.from({ length: columns }).map((_, i) => (
                <div key={`header-${i}`} className="h-4 bg-gray-300 rounded" />
            ))}
        </div>
        {/* Rows */}
        {Array.from({ length: rows }).map((_, rowIdx) => (
            <div key={`row-${rowIdx}`} className="grid gap-4 animate-pulse" style={{ gridTemplateColumns: `repeat(${columns}, 1fr)` }}>
                {Array.from({ length: columns }).map((_, colIdx) => (
                    <div key={`cell-${rowIdx}-${colIdx}`} className="h-4 bg-gray-200 rounded" />
                ))}
            </div>
        ))}
    </div>
);

export const AchievementsSkeleton = () => (
    <div className="flex flex-wrap gap-2">
        {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded animate-pulse">
                <div className="h-8 w-8 bg-gray-200 rounded-full" />
                <div className="space-y-1">
                    <div className="h-3 w-20 bg-gray-200 rounded" />
                    <div className="h-2 w-16 bg-gray-200 rounded" />
                </div>
            </div>
        ))}
    </div>
);

export const DashboardSkeleton = () => (
    <div className="container mx-auto py-8 px-4 space-y-8">
        {/* Header */}
        <div className="space-y-2 animate-pulse">
            <div className="h-8 w-64 bg-gray-200 rounded" />
            <div className="h-4 w-96 bg-gray-200 rounded" />
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
                <DashboardCardSkeleton key={i} />
            ))}
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
                <Card>
                    <CardHeader>
                        <div className="h-6 w-32 bg-gray-200 rounded animate-pulse" />
                    </CardHeader>
                    <CardContent>
                        <ProgressListSkeleton />
                    </CardContent>
                </Card>
            </div>
            <div>
                <Card>
                    <CardHeader>
                        <div className="h-6 w-32 bg-gray-200 rounded animate-pulse" />
                    </CardHeader>
                    <CardContent>
                        <AssignmentListSkeleton />
                    </CardContent>
                </Card>
            </div>
        </div>
    </div>
);
