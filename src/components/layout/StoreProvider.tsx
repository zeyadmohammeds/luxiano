"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Heart } from "lucide-react";
import type {
  CartItem,
  DemoOrderRecord,
  FitSlug,
  LocaleCode,
  PolicyKey,
  Product,
  SavedAddress,
} from "@/types/store";

interface ToastMessage {
  id: number;
  text: string;
  kind: "bag" | "wishlist" | "info";
}

interface StoreContextValue {
  cartItems: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  discountCode: string;
  discountPercent: number;
  applyDiscountCode: (code: string) => { ok: boolean; message: string };
  clearDiscountCode: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addToCart: (
    item: Omit<CartItem, "key" | "quantity">,
    openDrawer?: boolean,
    qty?: number
  ) => void;
  removeFromCart: (key: string) => void;
  updateQuantity: (key: string, delta: number) => void;
  clearCart: () => void;

  wishlistIds: string[];
  toggleWishlist: (product: Product) => void;
  isWishlisted: (productId: string) => boolean;

  recentlyViewedIds: string[];
  recordProductView: (productId: string) => void;

  recentSearches: string[];
  recordSearchTerm: (term: string) => void;
  clearRecentSearches: () => void;

  savedAddresses: SavedAddress[];
  addSavedAddress: (addr: Omit<SavedAddress, "id">) => void;
  removeSavedAddress: (id: string) => void;

  demoOrders: DemoOrderRecord[];
  recordDemoOrder: (order: DemoOrderRecord) => void;

  locale: LocaleCode;
  toggleLocale: () => void;

  activeFit: FitSlug | "all";
  setActiveFit: (fit: FitSlug | "all") => void;
  selectFitAndScroll: (fit: FitSlug | "all") => void;

  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;

  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;

  isAccountOpen: boolean;
  setIsAccountOpen: (open: boolean) => void;

  activePolicy: PolicyKey | null;
  setActivePolicy: (key: PolicyKey | null) => void;

  isAnnouncementVisible: boolean;
  dismissAnnouncement: () => void;

  showToast: (text: string, kind?: ToastMessage["kind"]) => void;
}

const STORAGE_KEYS = {
  cart: "luxiano_demo_cart_v1",
  wishlist: "luxiano_demo_wishlist_v1",
  recentViews: "luxiano_demo_recent_views_v1",
  recentSearches: "luxiano_demo_recent_searches_v1",
  addresses: "luxiano_demo_addresses_v1",
  orders: "luxiano_demo_orders_v1",
  locale: "luxiano_locale_v1",
  promo: "luxiano_demo_promo_v1",
};

const defaultDemoAddresses: SavedAddress[] = [
  {
    id: "addr-sample-1",
    label: "Home (Sample)",
    recipient: "Preview Customer",
    phone: "+20 100 000 0000",
    governorate: "Cairo",
    city: "New Cairo",
    street: "Fifth Settlement — Sample Preview Address",
    isDefault: true,
  },
];

const defaultDemoOrders: DemoOrderRecord[] = [
  {
    id: "LUX-DEMO-1042",
    dateLabel: "Sample Order Preview",
    status: "Preview Sample",
    totalEgp: 1450,
    shippingAddress: "New Cairo, Cairo, Egypt (Demo Sample)",
    paymentLabel: "Cash on Delivery (Preview)",
    items: [
      {
        name: "Baggy Denim — Washed Indigo",
        variant: "Washed Indigo",
        size: "32",
        quantity: 1,
        priceEgp: 750,
        image: "/images/product-baggy-indigo.jpg",
      },
      {
        name: "Wide Leg Pants — Jet Black",
        variant: "Washed Jet Black",
        size: "32",
        quantity: 1,
        priceEgp: 700,
        image: "/images/product-wide-black.jpg",
      },
    ],
  },
];

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [discountCode, setDiscountCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [savedAddresses, setSavedAddresses] =
    useState<SavedAddress[]>(defaultDemoAddresses);
  const [demoOrders, setDemoOrders] =
    useState<DemoOrderRecord[]>(defaultDemoOrders);
  const [locale, setLocale] = useState<LocaleCode>("en");

  const [activeFit, setActiveFit] = useState<FitSlug | "all">("all");
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null);
  const [isAnnouncementVisible, setIsAnnouncementVisible] = useState(true);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  // Hydrate persisted frontend preview state safely
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(STORAGE_KEYS.cart);
      if (savedCart) setCartItems(JSON.parse(savedCart));
      const savedWish = localStorage.getItem(STORAGE_KEYS.wishlist);
      if (savedWish) setWishlistIds(JSON.parse(savedWish));
      const savedViews = localStorage.getItem(STORAGE_KEYS.recentViews);
      if (savedViews) setRecentlyViewedIds(JSON.parse(savedViews));
      const savedSearches = localStorage.getItem(STORAGE_KEYS.recentSearches);
      if (savedSearches) setRecentSearches(JSON.parse(savedSearches));
      const savedAddr = localStorage.getItem(STORAGE_KEYS.addresses);
      if (savedAddr) setSavedAddresses(JSON.parse(savedAddr));
      const savedOrd = localStorage.getItem(STORAGE_KEYS.orders);
      if (savedOrd) setDemoOrders(JSON.parse(savedOrd));
      const savedLocale = localStorage.getItem(STORAGE_KEYS.locale);
      if (savedLocale === "ar" || savedLocale === "en") setLocale(savedLocale);
      const savedPromo = localStorage.getItem(STORAGE_KEYS.promo);
      if (savedPromo) {
        const parsed = JSON.parse(savedPromo) as { code?: string; percent?: number };
        if (parsed.code && typeof parsed.percent === "number") {
          setDiscountCode(parsed.code);
          setDiscountPercent(parsed.percent);
        }
      }
    } catch {
      // Ignore storage errors in restricted browsing modes
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cartItems));
      localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlistIds));
      localStorage.setItem(
        STORAGE_KEYS.recentViews,
        JSON.stringify(recentlyViewedIds)
      );
      localStorage.setItem(
        STORAGE_KEYS.recentSearches,
        JSON.stringify(recentSearches)
      );
      localStorage.setItem(
        STORAGE_KEYS.addresses,
        JSON.stringify(savedAddresses)
      );
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(demoOrders));
      localStorage.setItem(STORAGE_KEYS.locale, locale);
      localStorage.setItem(
        STORAGE_KEYS.promo,
        JSON.stringify({ code: discountCode, percent: discountPercent })
      );
    } catch {
      // Ignore write failures
    }
  }, [
    hydrated,
    cartItems,
    wishlistIds,
    recentlyViewedIds,
    recentSearches,
    savedAddresses,
    demoOrders,
    locale,
    discountCode,
    discountPercent,
  ]);

  // Keep document root LTR for English editorial copy; translated AR regions set scoped dir="rtl"
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = "ltr";
  }, [locale]);

  const showToast = useCallback(
    (text: string, kind: ToastMessage["kind"] = "info") => {
      setToast({ id: Date.now(), text, kind });
    },
    []
  );

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(timer);
  }, [toast]);

  const addToCart = useCallback(
    (
      item: Omit<CartItem, "key" | "quantity">,
      openDrawer = true,
      qty = 1
    ) => {
      const key = `${item.productId}__${item.colorName}__${item.size}`;
      setCartItems((prev) => {
        const existing = prev.find((entry) => entry.key === key);
        if (existing) {
          return prev.map((entry) =>
            entry.key === key
              ? { ...entry, quantity: entry.quantity + qty }
              : entry
          );
        }
        return [...prev, { ...item, key, quantity: qty }];
      });
      if (openDrawer) {
        setIsCartOpen(true);
      } else {
        showToast(`Added ${item.name} (Size ${item.size}) to bag`, "bag");
      }
    },
    [showToast]
  );

  const removeFromCart = useCallback((key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const updateQuantity = useCallback((key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
    setDiscountCode("");
    setDiscountPercent(0);
  }, []);

  const applyDiscountCode = useCallback((rawCode: string) => {
    const normalized = rawCode.trim().toUpperCase();
    if (!normalized) {
      return { ok: false, message: "Enter a promo code to test preview." };
    }
    if (normalized === "LUXIANO10" || normalized === "OWNTHEFIT") {
      setDiscountCode(normalized);
      setDiscountPercent(10);
      return {
        ok: true,
        message: `Demo code ${normalized} applied (10% preview discount).`,
      };
    }
    return {
      ok: false,
      message:
        'Code not recognized in demo mode. Try "LUXIANO10" to preview discount calculations.',
    };
  }, []);

  const clearDiscountCode = useCallback(() => {
    setDiscountCode("");
    setDiscountPercent(0);
  }, []);

  const toggleWishlist = useCallback(
    (product: Product) => {
      setWishlistIds((prev) => {
        const exists = prev.includes(product.id);
        if (exists) {
          showToast(`Removed ${product.name} from saved`, "info");
          return prev.filter((id) => id !== product.id);
        }
        showToast(`Saved ${product.name}`, "wishlist");
        return [...prev, product.id];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  const recordProductView = useCallback((productId: string) => {
    setRecentlyViewedIds((prev) => {
      const next = [productId, ...prev.filter((id) => id !== productId)];
      return next.slice(0, 8);
    });
  }, []);

  const recordSearchTerm = useCallback((term: string) => {
    const clean = term.trim();
    if (clean.length < 2) return;
    setRecentSearches((prev) => {
      const next = [
        clean,
        ...prev.filter((t) => t.toLowerCase() !== clean.toLowerCase()),
      ];
      return next.slice(0, 6);
    });
  }, []);

  const clearRecentSearches = useCallback(() => {
    setRecentSearches([]);
  }, []);

  const addSavedAddress = useCallback((addr: Omit<SavedAddress, "id">) => {
    setSavedAddresses((prev) => [
      { ...addr, id: `addr-${Date.now()}` },
      ...prev,
    ]);
  }, []);

  const removeSavedAddress = useCallback((id: string) => {
    setSavedAddresses((prev) => prev.filter((a) => a.id !== id));
  }, []);

  const recordDemoOrder = useCallback((order: DemoOrderRecord) => {
    setDemoOrders((prev) => [order, ...prev]);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale((prev) => (prev === "en" ? "ar" : "en"));
  }, []);

  const selectFitAndScroll = useCallback((fit: FitSlug | "all") => {
    setActiveFit(fit);
    const el = document.getElementById("new-arrivals");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const dismissAnnouncement = useCallback(() => {
    setIsAnnouncementVisible(false);
  }, []);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const cartSubtotal = useMemo(
    () =>
      cartItems.reduce((sum, item) => sum + item.priceEgp * item.quantity, 0),
    [cartItems]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      cartItems,
      cartCount,
      cartSubtotal,
      discountCode,
      discountPercent,
      applyDiscountCode,
      clearDiscountCode,
      isCartOpen,
      setIsCartOpen,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      wishlistIds,
      toggleWishlist,
      isWishlisted,
      recentlyViewedIds,
      recordProductView,
      recentSearches,
      recordSearchTerm,
      clearRecentSearches,
      savedAddresses,
      addSavedAddress,
      removeSavedAddress,
      demoOrders,
      recordDemoOrder,
      locale,
      toggleLocale,
      activeFit,
      setActiveFit,
      selectFitAndScroll,
      quickViewProduct,
      setQuickViewProduct,
      isSearchOpen,
      setIsSearchOpen,
      isAccountOpen,
      setIsAccountOpen,
      activePolicy,
      setActivePolicy,
      isAnnouncementVisible,
      dismissAnnouncement,
      showToast,
    }),
    [
      cartItems,
      cartCount,
      cartSubtotal,
      discountCode,
      discountPercent,
      applyDiscountCode,
      clearDiscountCode,
      isCartOpen,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      wishlistIds,
      toggleWishlist,
      isWishlisted,
      recentlyViewedIds,
      recordProductView,
      recentSearches,
      recordSearchTerm,
      clearRecentSearches,
      savedAddresses,
      addSavedAddress,
      removeSavedAddress,
      demoOrders,
      recordDemoOrder,
      locale,
      toggleLocale,
      activeFit,
      selectFitAndScroll,
      quickViewProduct,
      isSearchOpen,
      isAccountOpen,
      activePolicy,
      isAnnouncementVisible,
      dismissAnnouncement,
      showToast,
    ]
  );

  return (
    <StoreContext.Provider value={value}>
      {children}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-5 left-5 z-50 flex items-center gap-2.5 border border-[#F0ECE5]/15 bg-[#171717] px-4 py-3 text-xs font-medium tracking-wide text-[#F0ECE5] shadow-2xl"
          >
            <span className="flex h-5 w-5 items-center justify-center bg-[#741E25] text-[#F0ECE5]">
              {toast.kind === "wishlist" ? (
                <Heart className="h-3 w-3 fill-current" />
              ) : (
                <Check className="h-3 w-3" />
              )}
            </span>
            <span>{toast.text}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
