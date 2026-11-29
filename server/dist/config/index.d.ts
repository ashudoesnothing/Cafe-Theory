export declare const config: {
    nodeEnv: string;
    isProduction: boolean;
    port: number;
    jwtSecret: string;
    jwtExpiresIn: string;
    clientUrl: string;
    allowedOrigins: string[];
    cookieName: string;
    adminCookieName: string;
};
export declare const authCookieBaseOptions: {
    httpOnly: boolean;
    secure: boolean;
    sameSite: "none" | "lax";
    path: string;
};
export declare const authCookieOptions: {
    maxAge: number;
    httpOnly: boolean;
    secure: boolean;
    sameSite: "none" | "lax";
    path: string;
};
//# sourceMappingURL=index.d.ts.map