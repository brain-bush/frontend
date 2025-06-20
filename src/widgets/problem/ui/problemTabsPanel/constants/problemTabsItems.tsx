import { PROBLEM_TABS } from "@/entities/problem";
import { ProblemDescription } from "../../problemDescription";
import { ProblemSolutionsPanel } from "../../problemSolutionsPanel";
import { ProblemTabItemContainer } from "../ui";
import type { TabsProps } from "antd";

export const problemTabsItems: TabsProps["items"] = [
  {
    ...PROBLEM_TABS.DESCRIPTION,
    children: (
      <ProblemTabItemContainer>
        <ProblemDescription />
      </ProblemTabItemContainer>
    ),
  },
  {
    ...PROBLEM_TABS.SOLUTIONS,
    children: (
      <ProblemTabItemContainer>
        <ProblemSolutionsPanel />
      </ProblemTabItemContainer>
    ),
  },
];
