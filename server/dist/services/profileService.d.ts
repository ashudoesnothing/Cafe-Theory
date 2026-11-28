export declare function getProfile(customerId: string): Promise<{
    id: string;
    email: string;
    name: string;
    phone: string | null;
    avatar: string | null;
    createdAt: Date;
    updatedAt: Date;
}>;
export declare function updateProfile(customerId: string, input: {
    name?: string;
    phone?: string;
}): Promise<{
    id: string;
    email: string;
    name: string;
    phone: string | null;
    avatar: string | null;
    createdAt: Date;
    updatedAt: Date;
}>;
export declare function changePassword(customerId: string, input: {
    currentPassword: string;
    newPassword: string;
}): Promise<void>;
//# sourceMappingURL=profileService.d.ts.map