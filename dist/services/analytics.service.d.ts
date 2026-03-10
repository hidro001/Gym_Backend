export declare function getDashboardStats(): Promise<{
    totalMembers: number;
    totalTrainers: number;
    totalBookings: number;
    totalRevenue: any;
    bookingsByStatus: {
        [k: string]: number;
    };
    recentPayments: (import("mongoose").FlattenMaps<import("../models").IPayment> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    })[];
}>;
//# sourceMappingURL=analytics.service.d.ts.map