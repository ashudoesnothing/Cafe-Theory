export interface SafeCustomer {
    id: string;
    name: string;
    email: string;
    role: string;
    phone: string | null;
    avatar: string | null;
    createdAt: Date;
    updatedAt: Date;
}
export declare function generateToken(customer: {
    id: string;
    email: string;
    role?: string;
}): string;
export declare function registerCustomer(input: {
    name: string;
    email: string;
    password: string;
    phone?: string;
}): Promise<{
    customer: SafeCustomer;
    token: string;
}>;
export declare function loginCustomer(input: {
    email: string;
    password: string;
}): Promise<{
    customer: SafeCustomer;
    token: string;
}>;
export declare function loginAdmin(input: {
    email: string;
    password: string;
}): Promise<{
    admin: SafeCustomer;
    token: string;
}>;
export declare function getCurrentCustomer(customerId: string): Promise<SafeCustomer>;
//# sourceMappingURL=authService.d.ts.map