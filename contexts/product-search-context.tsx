"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Product } from "@/lib/product";

type ProductSearchContextValue = {
  /** When non-null, product grid renders this list instead of the default catalog fetch. */
  searchResults: Product[] | null;
  setSearchResults: (products: Product[] | null) => void;
};

const ProductSearchContext = createContext<ProductSearchContextValue | null>(
  null
);

export function ProductSearchProvider({ children }: { children: ReactNode }) {
  const [searchResults, setSearchResults] = useState<Product[] | null>(null);

  const value = useMemo(
    () =>
      ({
        searchResults,
        setSearchResults,
      }) satisfies ProductSearchContextValue,
    [searchResults]
  );

  return (
    <ProductSearchContext.Provider value={value}>
      {children}
    </ProductSearchContext.Provider>
  );
}

export function useProductSearch(): ProductSearchContextValue {
  const ctx = useContext(ProductSearchContext);
  if (!ctx) {
    throw new Error(
      "useProductSearch must be used within ProductSearchProvider"
    );
  }
  return ctx;
}
