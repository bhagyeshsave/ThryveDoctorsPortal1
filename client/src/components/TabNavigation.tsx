import { Search, FileText, User } from "lucide-react";
import type { TabType } from "@shared/schema";

interface TabNavigationProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export function TabNavigation({ activeTab, onTabChange }: TabNavigationProps) {
  const tabs = [
    { id: "patient-access" as TabType, label: "Patient Access", icon: Search },
    { id: "prescriptions" as TabType, label: "Prescriptions", icon: FileText },
    { id: "profile" as TabType, label: "Profile", icon: User },
  ];

  return (
    <div className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto">
        <nav className="flex" data-testid="tab-navigation">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                data-testid={`tab-${tab.id}`}
                className={`flex-1 flex items-center justify-center gap-2 py-4 px-6 font-medium transition-all duration-200 border-b-2 ${
                  isActive
                    ? "text-primary border-primary bg-primary/5"
                    : "text-muted-foreground border-transparent hover:text-foreground hover:bg-muted/50"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
