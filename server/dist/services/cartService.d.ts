export declare function getCart(customerId: string): Promise<{
    items: ({
        product: {
            category: {
                id: string;
                name: string;
                createdAt: Date;
                slug: string;
                description: string | null;
                image: string | null;
                sortOrder: number;
            };
        } & {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            description: string | null;
            image: string | null;
            price: number;
            costPrice: number | null;
            isDemoCost: boolean;
            categoryId: string;
            isAvailable: boolean;
            isFeatured: boolean;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        customerId: string;
        productId: string;
        quantity: number;
    })[];
    subtotal: number;
    tax: number;
    total: number;
    itemCount: number;
}>;
export declare function addCartItem(customerId: string, productId: string, quantity: number): Promise<{
    items: ({
        product: {
            category: {
                id: string;
                name: string;
                createdAt: Date;
                slug: string;
                description: string | null;
                image: string | null;
                sortOrder: number;
            };
        } & {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            description: string | null;
            image: string | null;
            price: number;
            costPrice: number | null;
            isDemoCost: boolean;
            categoryId: string;
            isAvailable: boolean;
            isFeatured: boolean;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        customerId: string;
        productId: string;
        quantity: number;
    })[];
    subtotal: number;
    tax: number;
    total: number;
    itemCount: number;
}>;
export declare function updateCartItem(customerId: string, itemId: string, quantity: number): Promise<{
    items: ({
        product: {
            category: {
                id: string;
                name: string;
                createdAt: Date;
                slug: string;
                description: string | null;
                image: string | null;
                sortOrder: number;
            };
        } & {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            description: string | null;
            image: string | null;
            price: number;
            costPrice: number | null;
            isDemoCost: boolean;
            categoryId: string;
            isAvailable: boolean;
            isFeatured: boolean;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        customerId: string;
        productId: string;
        quantity: number;
    })[];
    subtotal: number;
    tax: number;
    total: number;
    itemCount: number;
}>;
export declare function removeCartItem(customerId: string, itemId: string): Promise<{
    items: ({
        product: {
            category: {
                id: string;
                name: string;
                createdAt: Date;
                slug: string;
                description: string | null;
                image: string | null;
                sortOrder: number;
            };
        } & {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            description: string | null;
            image: string | null;
            price: number;
            costPrice: number | null;
            isDemoCost: boolean;
            categoryId: string;
            isAvailable: boolean;
            isFeatured: boolean;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        customerId: string;
        productId: string;
        quantity: number;
    })[];
    subtotal: number;
    tax: number;
    total: number;
    itemCount: number;
}>;
export declare function clearCart(customerId: string): Promise<void>;
//# sourceMappingURL=cartService.d.ts.map