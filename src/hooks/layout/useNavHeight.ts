import { useEffect, useState } from "react";
import { getNavBarInfo } from "@/business/actions/util";

export type NavBarInfo = {
  statusBarHeight: number;
  navBarHeight: number;
  menuButtonTop: number;
  totalHeight: number;
  menuButtonBottom: number;
};

export function useNavBarInfo(): NavBarInfo {
  const [navInfo, setNavInfo] = useState<NavBarInfo>({
    statusBarHeight: 20,
    navBarHeight: 44,
    menuButtonTop: 32,
    totalHeight: 0,
    menuButtonBottom: 0,
  });

  useEffect(() => {
    const info = getNavBarInfo();
    setNavInfo(info);
  }, []);

  return navInfo;
}