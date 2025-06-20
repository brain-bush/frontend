"use client";

import { TabBar } from "@/shared/ui";
import { problemTabsItems } from "./constants";
import { useProblemTabSearchParam } from "@/entities/problem";

export const ProblemTabsPanel = () => {
  const { activeTab, handleTabChange } = useProblemTabSearchParam();

  return (
    <TabBar
      activeKey={activeTab}
      onChange={handleTabChange}
      items={problemTabsItems}
    />
  );
};
