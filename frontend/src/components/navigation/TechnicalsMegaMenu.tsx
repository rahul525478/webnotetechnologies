"use client";

import React from "react";
import { TECHNOLOGIES_MENU_CONFIG } from "@/data/navigationMenus";
import { SplitMegaMenu } from "./SplitMegaMenu";

interface TechnicalsMegaMenuProps {
  onItemClick: () => void;
}

export function TechnicalsMegaMenu({ onItemClick }: TechnicalsMegaMenuProps) {
  return <SplitMegaMenu config={TECHNOLOGIES_MENU_CONFIG} onItemClick={onItemClick} />;
}
