"use client";

import React from "react";
import { WHAT_WE_DO_MENU_CONFIG } from "@/data/navigationMenus";
import { SplitMegaMenu } from "./SplitMegaMenu";

interface WhatWeDoMegaMenuProps {
  onItemClick: () => void;
}

export function WhatWeDoMegaMenu({ onItemClick }: WhatWeDoMegaMenuProps) {
  return <SplitMegaMenu config={WHAT_WE_DO_MENU_CONFIG} onItemClick={onItemClick} />;
}
