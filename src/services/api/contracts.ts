/**
 * LUXIANO Backend API Contracts
 * Prepared for future integration with the NestJS modular monolith + PostgreSQL + Prisma.
 * Frontend currently operates on isolated demo datasets (`isDemoData: true`).
 */

export interface ApiEnvelope<T> {
  data: T;
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    source: "demo" | "nestjs-api";
  };
}

export interface ProductFilterQuery {
  search?: string;
  category?: string;
  collection?: string;
  sizes?: string[];
  colors?: string[];
  minPriceEgp?: number;
  maxPriceEgp?: number;
  inStockOnly?: boolean;
  sort?: "featured" | "newest" | "price-asc" | "price-desc";
}

export interface CreateOrderDraftPayload {
  customer: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  };
  shippingAddress: {
    governorate: string;
    city: string;
    streetAddress: string;
    building?: string;
    notes?: string;
  };
  shippingMethodId: string;
  paymentMethod: "cod" | "online_card_pending";
  discountCode?: string;
  items: Array<{
    productId: string;
    colorId: string;
    size: string;
    quantity: number;
  }>;
}

export const NESTJS_API_MODULES = [
  { module: "AuthModule", basePath: "/api/v1/auth", endpoints: ["POST /login", "POST /register", "POST /refresh", "POST /forgot-password"] },
  { module: "UsersModule", basePath: "/api/v1/users", endpoints: ["GET /me", "PATCH /me", "GET /me/addresses", "POST /me/addresses"] },
  { module: "ProductsModule", basePath: "/api/v1/products", endpoints: ["GET /", "GET /:slug", "GET /:slug/related"] },
  { module: "CategoriesModule", basePath: "/api/v1/categories", endpoints: ["GET /", "GET /:slug"] },
  { module: "CollectionsModule", basePath: "/api/v1/collections", endpoints: ["GET /", "GET /:slug"] },
  { module: "InventoryModule", basePath: "/api/v1/inventory", endpoints: ["GET /sku/:sku", "POST /reserve"] },
  { module: "CartModule", basePath: "/api/v1/cart", endpoints: ["GET /", "POST /items", "PATCH /items/:id", "DELETE /items/:id"] },
  { module: "OrdersModule", basePath: "/api/v1/orders", endpoints: ["POST /", "GET /", "GET /:id", "GET /track/:orderNumber"] },
  { module: "PaymentsModule", basePath: "/api/v1/payments", endpoints: ["POST /intents", "POST /webhooks/:provider"] },
  { module: "ShippingModule", basePath: "/api/v1/shipping", endpoints: ["GET /rates", "GET /governorates"] },
  { module: "DiscountsModule", basePath: "/api/v1/discounts", endpoints: ["POST /validate"] },
  { module: "ContentModule", basePath: "/api/v1/content", endpoints: ["GET /campaigns", "GET /lookbooks", "GET /journal", "GET /site-config"] },
] as const;
