import { Tabs, type TabsProps } from "@patternfly/react-core";
import { createContext, useContext } from "react";

const NestedTabsContext = createContext(false);

// TabsProps declares a DOM ref, but Tabs expects a ref to the component.
export type AdminTabsProps = Omit<TabsProps, "ref" | "isSubtab">;

export const AdminTabs = ({
  usePageInsets = true,
  tabListAriaLabel,
  ...props
}: AdminTabsProps) => {
  const isSubtab = useContext(NestedTabsContext);

  return (
    <NestedTabsContext.Provider value={true}>
      {/* Keep the tab strip and panels together in the page section. */}
      <div>
        <Tabs
          {...props}
          isSubtab={isSubtab}
          usePageInsets={usePageInsets}
          tabListAriaLabel={tabListAriaLabel ?? props["aria-label"]}
        />
      </div>
    </NestedTabsContext.Provider>
  );
};
