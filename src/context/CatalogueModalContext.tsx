"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

interface CatalogueModalContextType {
  isOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}

const CatalogueModalContext = createContext<CatalogueModalContextType | undefined>(undefined);

export function CatalogueModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  return (
    <CatalogueModalContext.Provider value={{ isOpen, openModal, closeModal }}>
      {children}
    </CatalogueModalContext.Provider>
  );
}

export function useCatalogueModal() {
  const context = useContext(CatalogueModalContext);
  if (!context) {
    throw new Error("useCatalogueModal must be used within a CatalogueModalProvider");
  }
  return context;
}
