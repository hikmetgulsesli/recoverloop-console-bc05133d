// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Empty and Error Recovery - RecoverLoop Console
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { BadgeHelp, Bell, CircleHelp, CircleUserRound, Clock, Database, FileText, Info, Menu, Network, RefreshCw, Search, Server, Settings } from "lucide-react";


export type EmptyAndErrorRecoveryRecoverloopConsoleActionId = "menu-1" | "notifications-2" | "account-circle-3" | "create-feedback-4" | "retry-load-5" | "create-first-feedback-6" | "live-1" | "recovering-2" | "bridge-status-logs-3";

export interface EmptyAndErrorRecoveryRecoverloopConsoleProps {
  actions?: Partial<Record<EmptyAndErrorRecoveryRecoverloopConsoleActionId, () => void>>;

}

export function EmptyAndErrorRecoveryRecoverloopConsole({ actions }: EmptyAndErrorRecoveryRecoverloopConsoleProps) {
  return (
    <>
      {/* SideNavBar (Shared Component) */}
      <aside className="w-[240px] h-screen border-r border-outline-variant bg-surface-container-lowest dark:bg-surface-dim flex flex-col h-full py-lg px-md flex-shrink-0 z-40">
      {/* Header */}
      <div className="flex items-center gap-md px-sm mb-xl">
      <div className="w-8 h-8 rounded bg-primary-container flex items-center justify-center text-on-primary-container">
      <Network className="text-[18px]" aria-hidden={true} focusable="false" />
      </div>
      <div>
      <h2 className="font-headline-sm text-headline-sm font-semibold text-primary dark:text-primary-fixed">RecoverLoop</h2>
      <p className="font-label-md text-label-md text-secondary">Console v1.0</p>
      </div>
      </div>
      {/* Navigation Tabs */}
      <nav className="flex-1 flex flex-col gap-sm">
      {/* Active Tab: Feedback Operations (assumed context for empty/error state related to feedback) */}
      <div className="flex items-center gap-md px-md py-sm rounded-lg bg-secondary-container text-on-secondary-container dark:bg-secondary dark:text-on-secondary cursor-pointer active:opacity-80">
      <BadgeHelp aria-hidden={true} focusable="false" />
      <span className="font-body-md text-body-md font-medium">Feedback Operations</span>
      </div>
      {/* Inactive Tabs */}
      <div className="flex items-center gap-md px-md py-sm rounded-lg text-secondary dark:text-secondary-fixed-dim hover:bg-surface-container-high transition-colors cursor-pointer active:opacity-80">
      <Server aria-hidden={true} focusable="false" />
      <span className="font-body-md text-body-md">Pipeline Board</span>
      </div>
      <div className="flex items-center gap-md px-md py-sm rounded-lg text-secondary dark:text-secondary-fixed-dim hover:bg-surface-container-high transition-colors cursor-pointer active:opacity-80">
      <Settings aria-hidden={true} focusable="false" />
      <span className="font-body-md text-body-md">Settings</span>
      </div>
      </nav>
      {/* Footer Tabs */}
      <div className="mt-auto border-t border-outline-variant pt-md flex flex-col gap-sm">
      <div className="flex items-center gap-md px-md py-sm rounded-lg text-secondary dark:text-secondary-fixed-dim hover:bg-surface-container-high transition-colors cursor-pointer active:opacity-80">
      <CircleHelp aria-hidden={true} focusable="false" />
      <span className="font-body-md text-body-md">Help</span>
      </div>
      <div className="flex items-center gap-md px-md py-sm rounded-lg text-secondary dark:text-secondary-fixed-dim hover:bg-surface-container-high transition-colors cursor-pointer active:opacity-80">
      <FileText aria-hidden={true} focusable="false" />
      <span className="font-body-md text-body-md">Documentation</span>
      </div>
      </div>
      </aside>
      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col min-w-0">
      {/* TopNavBar (Shared Component) */}
      <header className="h-16 w-full border-b border-outline-variant bg-surface-container-lowest dark:bg-surface-dim flex justify-between items-center px-lg sticky top-0 z-50">
      {/* Left Side: Context & Nav */}
      <div className="flex items-center gap-xl h-full">
      {/* Mobile Menu Button (hidden on desktop, just placeholder structure) */}
      <button className="md:hidden text-on-surface-variant" type="button" aria-label="Menu" data-action-id="menu-1" onClick={actions?.["menu-1"]}>
      <Menu aria-hidden={true} focusable="false" />
      </button>
      <h1 className="font-headline-sm text-headline-sm font-bold text-primary dark:text-primary-fixed hidden md:block">RecoverLoop Console</h1>
      <nav className="hidden md:flex items-center h-full gap-lg ml-md">
      {/* Active Link */}
      <a className="font-body-sm text-body-sm h-full flex items-center text-primary font-bold border-b-2 border-primary transition-colors duration-200" href="#" data-action-id="live-1" onClick={(event) => { event.preventDefault(); actions?.["live-1"]?.(); }}>
                              Live
                          </a>
      {/* Inactive Link */}
      <a className="font-body-sm text-body-sm h-full flex items-center text-on-surface-variant hover:text-primary transition-opacity duration-200" href="#" data-action-id="recovering-2" onClick={(event) => { event.preventDefault(); actions?.["recovering-2"]?.(); }}>
                              Recovering
                          </a>
      </nav>
      </div>
      {/* Right Side: Actions */}
      <div className="flex items-center gap-md">
      {/* Search Placeholder */}
      <div className="hidden lg:flex items-center bg-surface-container px-sm py-xs rounded border border-outline-variant">
      <Search className="text-on-surface-variant text-[18px]" aria-hidden={true} focusable="false" />
      <input className="bg-transparent border-none text-body-sm focus:ring-0 text-on-surface w-48" placeholder="Search operations..." type="text" />
      </div>
      <div className="flex items-center gap-sm border-r border-outline-variant pr-md mr-sm">
      <button className="w-8 h-8 flex items-center justify-center rounded text-on-surface-variant hover:bg-surface-container transition-colors" type="button" aria-label="Notifications" data-action-id="notifications-2" onClick={actions?.["notifications-2"]}>
      <Bell aria-hidden={true} focusable="false" />
      </button>
      <button className="w-8 h-8 flex items-center justify-center rounded text-on-surface-variant hover:bg-surface-container transition-colors" type="button" aria-label="Account Circle" data-action-id="account-circle-3" onClick={actions?.["account-circle-3"]}>
      <CircleUserRound aria-hidden={true} focusable="false" />
      </button>
      </div>
      <button className="bg-primary text-on-primary font-label-md text-label-md px-md py-sm rounded hover:bg-primary-container transition-colors shadow-sm" type="button" data-action-id="create-feedback-4" onClick={actions?.["create-feedback-4"]}>
                          Create Feedback
                      </button>
      </div>
      </header>
      {/* Main Canvas (Error State) */}
      <main className="flex-1 flex items-center justify-center p-xl bg-background overflow-y-auto relative">
      {/* Technical Grid Background Pattern (Subtle) */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{backgroundImage: "radial-gradient(var(--tw-colors-outline) 1px, transparent 1px)", backgroundSize: "24px 24px"}}></div>
      {/* Recovery Panel */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-xl max-w-[600px] w-full flex flex-col items-center text-center relative z-10 shadow-sm">
      {/* Icon Indicator */}
      <div className="w-20 h-20 rounded-full bg-error-container/20 border border-error/10 flex items-center justify-center mb-lg">
      <BadgeHelp className="text-[40px] text-error" aria-hidden={true} focusable="false" />
      </div>
      {/* Content */}
      <h2 className="font-headline-lg text-headline-lg text-on-surface mb-sm">API Bridge Disconnected</h2>
      <p className="font-body-md text-body-md text-on-surface-variant max-w-[420px] mb-xl">
                          We're unable to fetch live feedback data from the current active filter context. This is typically caused by a transient network disruption or a misconfigured target endpoint in your settings.
                      </p>
      {/* Status/Diagnostic Chips (Technical Edge) */}
      <div className="flex flex-wrap justify-center gap-sm mb-xl">
      <div className="flex items-center gap-xs px-sm py-xs bg-surface-container rounded border border-outline-variant">
      <Database className="text-[14px] text-secondary" aria-hidden={true} focusable="false" />
      <span className="font-code text-code text-secondary">Endpoint: prod-eus-01</span>
      </div>
      <div className="flex items-center gap-xs px-sm py-xs bg-surface-container rounded border border-outline-variant">
      <Clock className="text-[14px] text-error" aria-hidden={true} focusable="false" />
      <span className="font-code text-code text-error">Timeout: 3000ms</span>
      </div>
      </div>
      {/* Actions */}
      <div className="flex items-center gap-md w-full justify-center">
      <button className="bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md px-lg py-[10px] rounded transition-colors flex items-center gap-sm shadow-sm" type="button" data-action-id="retry-load-5" onClick={actions?.["retry-load-5"]}>
      <RefreshCw className="text-[18px]" aria-hidden={true} focusable="false" />
                              Retry Load
                          </button>
      <button className="bg-transparent border border-outline text-secondary hover:bg-surface-container-low font-label-md text-label-md px-lg py-[10px] rounded transition-colors" type="button" data-action-id="create-first-feedback-6" onClick={actions?.["create-first-feedback-6"]}>
                              Create First Feedback
                          </button>
      </div>
      {/* Guidance Footer */}
      <div className="mt-xl pt-lg border-t border-outline-variant w-full">
      <p className="font-body-sm text-body-sm text-secondary flex items-center justify-center gap-xs">
      <Info className="text-[16px]" aria-hidden={true} focusable="false" />
                              Check the <a className="text-primary hover:underline" href="#" data-action-id="bridge-status-logs-3" onClick={(event) => { event.preventDefault(); actions?.["bridge-status-logs-3"]?.(); }}>bridge status logs</a> or contact infrastructure ops if the issue persists.
                          </p>
      </div>
      </div>
      </main>
      {/* Footer (Shared Component) */}
      <footer className="w-full py-xs px-lg border-t border-outline-variant bg-surface-container-low dark:bg-surface-dim flex justify-between items-center z-40">
      <div className="font-label-md text-label-md text-secondary dark:text-secondary-fixed-dim">
                      © 2024 RecoverLoop Console
                  </div>
      <div className="flex items-center gap-lg font-label-md text-label-md text-secondary dark:text-secondary-fixed-dim opacity-100">
      <span className="hover:underline cursor-pointer">Last Synced: 2m ago</span>
      <div className="flex items-center gap-xs hover:underline cursor-pointer">
      <div className="w-2 h-2 rounded-full bg-error"></div> {/* Changed to error to reflect current state contextually, though normally healthy */}
                          Bridge Status: Disconnected
                      </div>
      </div>
      </footer>
      </div>
    </>
  );
}
