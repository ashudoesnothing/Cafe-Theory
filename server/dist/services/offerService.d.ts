export declare function getActiveOffers(): Promise<{
    id: string;
    name: string;
    createdAt: Date;
    productId: string | null;
    description: string | null;
    image: string | null;
    originalPrice: number;
    discountedPrice: number;
    isActive: boolean;
    validFrom: Date;
    validUntil: Date | null;
}[]>;
export declare function getOfferById(id: string): Promise<{
    id: string;
    name: string;
    createdAt: Date;
    productId: string | null;
    description: string | null;
    image: string | null;
    originalPrice: number;
    discountedPrice: number;
    isActive: boolean;
    validFrom: Date;
    validUntil: Date | null;
}>;
//# sourceMappingURL=offerService.d.ts.map