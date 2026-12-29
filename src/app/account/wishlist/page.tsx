"use client";

import { AccountShell } from "@/components/account/AccountShell";
import { WishlistClient } from "@/components/catalog/WishlistClient";

export default function AccountWishlistPage() {
  return (
    <AccountShell title="SAVED ITEMS.">
      <WishlistClient />
    </AccountShell>
  );
}
