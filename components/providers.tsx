"use client";

import type { ReactNode } from "react";
import { ProductSearchProvider } from "@/contexts/product-search-context";

export function Providers({ children }: { children: ReactNode }) {
  return <ProductSearchProvider>{children}</ProductSearchProvider>;
}
