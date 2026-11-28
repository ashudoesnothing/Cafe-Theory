export declare function createOrder(customerId: string, input: {
    orderType: 'dine-in' | 'takeaway';
    paymentMethod: 'cash' | 'card' | 'upi';
    customerName: string;
    customerEmail: string;
    customerPhone?: string;
}): Promise<{
    items: {
        id: string;
        productId: string | null;
        quantity: number;
        subtotal: number;
        orderId: string;
        productName: string;
        unitPrice: number;
        unitCost: number | null;
        costSubtotal: number | null;
    }[];
    statusHistory: {
        id: string;
        createdAt: Date;
        status: string;
        orderId: string;
        note: string | null;
    }[];
} & {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    customerId: string;
    orderNumber: string;
    subtotal: number;
    tax: number;
    total: number;
    orderType: string;
    paymentMethod: string;
    paymentStatus: string;
    status: string;
    customerName: string | null;
    customerEmail: string | null;
    customerPhone: string | null;
}>;
export declare function getCustomerOrders(customerId: string): Promise<({
    items: {
        id: string;
        productId: string | null;
        quantity: number;
        subtotal: number;
        orderId: string;
        productName: string;
        unitPrice: number;
        unitCost: number | null;
        costSubtotal: number | null;
    }[];
    statusHistory: {
        id: string;
        createdAt: Date;
        status: string;
        orderId: string;
        note: string | null;
    }[];
} & {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    customerId: string;
    orderNumber: string;
    subtotal: number;
    tax: number;
    total: number;
    orderType: string;
    paymentMethod: string;
    paymentStatus: string;
    status: string;
    customerName: string | null;
    customerEmail: string | null;
    customerPhone: string | null;
})[]>;
export declare function getOrderById(customerId: string, orderId: string): Promise<{
    items: {
        id: string;
        productId: string | null;
        quantity: number;
        subtotal: number;
        orderId: string;
        productName: string;
        unitPrice: number;
        unitCost: number | null;
        costSubtotal: number | null;
    }[];
    statusHistory: {
        id: string;
        createdAt: Date;
        status: string;
        orderId: string;
        note: string | null;
    }[];
} & {
    id: string;
    createdAt: Date;
    updatedAt: Date;
    customerId: string;
    orderNumber: string;
    subtotal: number;
    tax: number;
    total: number;
    orderType: string;
    paymentMethod: string;
    paymentStatus: string;
    status: string;
    customerName: string | null;
    customerEmail: string | null;
    customerPhone: string | null;
}>;
export declare function reorderToCart(customerId: string, orderId: string): Promise<{
    added: number;
    unavailable: string[];
}>;
//# sourceMappingURL=orderService.d.ts.map