export declare function getAllProducts(params: {
    search?: string;
    category?: string;
    featured?: boolean;
}): Promise<({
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
})[]>;
export declare function getFeaturedProducts(): Promise<{
    isBestSeller: boolean;
    category: {
        id: string;
        name: string;
        createdAt: Date;
        slug: string;
        description: string | null;
        image: string | null;
        sortOrder: number;
    };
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
}[]>;
export declare function getProductById(id: string): Promise<{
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
}>;
export declare function getAllCategories(): Promise<({
    _count: {
        products: number;
    };
} & {
    id: string;
    name: string;
    createdAt: Date;
    slug: string;
    description: string | null;
    image: string | null;
    sortOrder: number;
})[]>;
//# sourceMappingURL=productService.d.ts.map