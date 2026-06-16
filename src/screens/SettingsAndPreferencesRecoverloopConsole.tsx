// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Settings and Preferences - RecoverLoop Console
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { BadgeHelp, Bell, Braces, CheckCircle2, CircleHelp, CircleUserRound, FileText, Info, Pencil, Plus, RefreshCw, Rows3, Server, Settings, Trash2, X } from "lucide-react";


export type SettingsAndPreferencesRecoverloopConsoleActionId = "create-feedback-1" | "notifications-2" | "account-circle-3" | "close-4" | "copy-5" | "copy-6" | "rotate-7" | "new-filter-8" | "edit-9" | "delete-10" | "edit-11" | "delete-12" | "edit-13" | "delete-14" | "reset-to-defaults-15" | "save-preferences-16" | "feedback-operations-1" | "pipeline-board-2" | "settings-3" | "help-4" | "documentation-5" | "live-6" | "recovering-7" | "last-synced-2m-ago-8" | "bridge-status-healthy-9";

export interface SettingsAndPreferencesRecoverloopConsoleProps {
  actions?: Partial<Record<SettingsAndPreferencesRecoverloopConsoleActionId, () => void>>;

}

export function SettingsAndPreferencesRecoverloopConsole({ actions }: SettingsAndPreferencesRecoverloopConsoleProps) {
  return (
    <>
      {/* SideNavBar */}
      <nav className="bg-surface-container-lowest w-[240px] h-screen border-r border-outline-variant flex flex-col py-lg px-md shrink-0">
      {/* Header */}
      <div className="mb-lg px-sm">
      <h1 className="font-headline-sm text-headline-sm font-semibold text-primary">RecoverLoop</h1>
      <p className="font-body-sm text-body-sm text-secondary">Console v1.0</p>
      </div>
      {/* Main Tabs */}
      <div className="flex-1 flex flex-col gap-xs">
      <a className="flex items-center gap-sm px-sm py-sm rounded-DEFAULT text-secondary hover:bg-surface-container-high transition-colors cursor-pointer active:opacity-80" href="#" data-action-id="feedback-operations-1" onClick={(event) => { event.preventDefault(); actions?.["feedback-operations-1"]?.(); }}>
      <BadgeHelp className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-body-md text-body-md">Feedback Operations</span>
      </a>
      <a className="flex items-center gap-sm px-sm py-sm rounded-DEFAULT text-secondary hover:bg-surface-container-high transition-colors cursor-pointer active:opacity-80" href="#" data-action-id="pipeline-board-2" onClick={(event) => { event.preventDefault(); actions?.["pipeline-board-2"]?.(); }}>
      <Server className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-body-md text-body-md">Pipeline Board</span>
      </a>
      <a className="flex items-center gap-sm px-sm py-sm rounded-DEFAULT bg-secondary-container text-on-secondary-container cursor-pointer active:opacity-80" href="#" data-action-id="settings-3" onClick={(event) => { event.preventDefault(); actions?.["settings-3"]?.(); }}>
      <Settings className="text-[20px] fill-icon" aria-hidden={true} focusable="false" />
      <span className="font-body-md text-body-md font-medium">Settings</span>
      </a>
      </div>
      {/* Footer Tabs */}
      <div className="mt-auto border-t border-outline-variant pt-sm flex flex-col gap-xs">
      <a className="flex items-center gap-sm px-sm py-sm rounded-DEFAULT text-secondary hover:bg-surface-container-high transition-colors cursor-pointer active:opacity-80" href="#" data-action-id="help-4" onClick={(event) => { event.preventDefault(); actions?.["help-4"]?.(); }}>
      <CircleHelp className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-body-md text-body-md">Help</span>
      </a>
      <a className="flex items-center gap-sm px-sm py-sm rounded-DEFAULT text-secondary hover:bg-surface-container-high transition-colors cursor-pointer active:opacity-80" href="#" data-action-id="documentation-5" onClick={(event) => { event.preventDefault(); actions?.["documentation-5"]?.(); }}>
      <FileText className="text-[20px]" aria-hidden={true} focusable="false" />
      <span className="font-body-md text-body-md">Documentation</span>
      </a>
      </div>
      </nav>
      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
      {/* TopNavBar */}
      <header className="bg-surface-container-lowest h-16 w-full border-b border-outline-variant flex justify-between items-center px-lg sticky top-0 z-50 shrink-0">
      {/* Left: Brand/Nav */}
      <div className="flex items-center gap-xl h-full">
      <span className="font-headline-sm text-headline-sm font-bold text-primary">RecoverLoop Console</span>
      <div className="h-full flex items-center gap-lg hidden md:flex">
      <a className="h-full flex items-center text-on-surface-variant hover:text-primary transition-colors duration-200 font-body-sm text-body-sm" href="#" data-action-id="live-6" onClick={(event) => { event.preventDefault(); actions?.["live-6"]?.(); }}>Live</a>
      <a className="h-full flex items-center text-on-surface-variant hover:text-primary transition-colors duration-200 font-body-sm text-body-sm" href="#" data-action-id="recovering-7" onClick={(event) => { event.preventDefault(); actions?.["recovering-7"]?.(); }}>Recovering</a>
      </div>
      </div>
      {/* Right: Actions */}
      <div className="flex items-center gap-md">
      <button className="bg-primary text-on-primary font-label-md text-label-md px-md py-sm rounded-DEFAULT hover:opacity-90 transition-opacity" type="button" data-action-id="create-feedback-1" onClick={actions?.["create-feedback-1"]}>
                          Create Feedback
                      </button>
      <div className="flex items-center gap-sm border-l border-outline-variant pl-md">
      <button className="text-secondary hover:bg-surface-container-high p-sm rounded-full transition-colors flex items-center justify-center" type="button" aria-label="Notifications" data-action-id="notifications-2" onClick={actions?.["notifications-2"]}>
      <Bell className="text-[20px]" aria-hidden={true} focusable="false" />
      </button>
      <button className="text-secondary hover:bg-surface-container-high p-sm rounded-full transition-colors flex items-center justify-center" type="button" aria-label="Account Circle" data-action-id="account-circle-3" onClick={actions?.["account-circle-3"]}>
      <CircleUserRound className="text-[20px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      </div>
      </header>
      {/* Scrollable Canvas */}
      <main className="flex-1 overflow-y-auto w-full bg-background flex flex-col">
      <div className="p-lg max-w-6xl mx-auto w-full flex-1 flex flex-col gap-lg pb-xl pt-xl">
      {/* Page Header & Success Notification */}
      <div className="flex flex-col gap-md">
      <div>
      <h2 className="font-headline-lg text-headline-lg text-on-surface">Settings and Preferences</h2>
      <p className="font-body-md text-body-md text-on-surface-variant mt-xs">Workflow configuration page.</p>
      </div>
      {/* Preferences Saved Banner (Simulated Active State) */}
      <div className="bg-primary-container text-on-primary-container p-md rounded-lg flex items-center justify-between border border-primary/20 shadow-sm">
      <div className="flex items-center gap-md">
      <CheckCircle2 className="fill-icon text-on-primary-container" aria-hidden={true} focusable="false" />
      <span className="font-body-md text-body-md font-medium">Preferences Saved successfully. Bridge connection verified.</span>
      </div>
      <button className="text-on-primary-container hover:bg-white/20 p-xs rounded-DEFAULT transition-colors" type="button" aria-label="Close" data-action-id="close-4" onClick={actions?.["close-4"]}>
      <X className="text-[16px]" aria-hidden={true} focusable="false" />
      </button>
      </div>
      </div>
      {/* Settings Bento Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
      {/* Left Column (Wider for complex data) */}
      <div className="lg:col-span-8 flex flex-col gap-lg">
      {/* API Bridge Credentials Card */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden">
      <div className="px-lg py-md border-b border-outline-variant bg-surface-container-low flex justify-between items-center">
      <div>
      <h3 className="font-headline-sm text-headline-sm text-on-surface">API Bridge Credentials</h3>
      <p className="font-body-sm text-body-sm text-on-surface-variant">Manage connection keys for automated data ingestion.</p>
      </div>
      <Braces className="text-secondary" aria-hidden={true} focusable="false" />
      </div>
      <div className="p-lg flex flex-col gap-md">
      <div className="flex flex-col gap-xs">
      <label className="font-label-md text-label-md text-on-surface-variant">Production Endpoint URL</label>
      <div className="flex items-center gap-sm">
      <input className="flex-1 bg-surface-container border border-outline-variant rounded-DEFAULT px-md py-sm font-code text-code text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors" readOnly={true} type="text" value="https://api.recoverloop.io/v1/bridge/ingest" />
      <button className="shrink-0 bg-surface text-secondary border border-outline-variant hover:bg-surface-container-high px-md py-sm rounded-DEFAULT transition-colors flex items-center gap-xs" type="button" data-action-id="copy-5" onClick={actions?.["copy-5"]}>
      <BadgeHelp className="text-[16px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Copy</span>
      </button>
      </div>
      </div>
      <div className="flex flex-col gap-xs">
      <label className="font-label-md text-label-md text-on-surface-variant">Authentication Bearer Token</label>
      <div className="flex items-center gap-sm">
      <input className="flex-1 bg-surface-container border border-outline-variant rounded-DEFAULT px-md py-sm font-code text-code text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors" readOnly={true} type="password" value="sk_live_1234567890abcdefghijklmnopqrstuvwxyz" />
      <button className="shrink-0 bg-surface text-secondary border border-outline-variant hover:bg-surface-container-high px-md py-sm rounded-DEFAULT transition-colors flex items-center gap-xs" type="button" data-action-id="copy-6" onClick={actions?.["copy-6"]}>
      <BadgeHelp className="text-[16px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Copy</span>
      </button>
      <button className="shrink-0 bg-surface text-error border border-error/20 hover:bg-error-container px-md py-sm rounded-DEFAULT transition-colors flex items-center gap-xs" type="button" data-action-id="rotate-7" onClick={actions?.["rotate-7"]}>
      <RefreshCw className="text-[16px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">Rotate</span>
      </button>
      </div>
      <p className="font-body-sm text-body-sm text-secondary mt-xs">Rotating your token will immediately invalidate the current connection.</p>
      </div>
      </div>
      </section>
      {/* Saved Filters Card */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden">
      <div className="px-lg py-md border-b border-outline-variant bg-surface-container-low flex justify-between items-center">
      <div>
      <h3 className="font-headline-sm text-headline-sm text-on-surface">Saved Filters</h3>
      <p className="font-body-sm text-body-sm text-on-surface-variant">Quick access to common data cuts across operations.</p>
      </div>
      <button className="text-primary hover:bg-primary/10 p-sm rounded-DEFAULT transition-colors flex items-center gap-xs" type="button" data-action-id="new-filter-8" onClick={actions?.["new-filter-8"]}>
      <Plus className="text-[18px]" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md">New Filter</span>
      </button>
      </div>
      <div className="flex flex-col">
      {/* Table Header (Dense) */}
      <div className="grid grid-cols-12 gap-sm px-lg py-sm bg-surface-container-highest border-b border-outline-variant">
      <div className="col-span-4 font-label-md text-label-md text-on-surface-variant">Filter Name</div>
      <div className="col-span-6 font-label-md text-label-md text-on-surface-variant">Query Definition</div>
      <div className="col-span-2 font-label-md text-label-md text-on-surface-variant text-right">Actions</div>
      </div>
      {/* Rows */}
      <div className="grid grid-cols-12 gap-sm px-lg py-sm border-b border-outline-variant items-center hover:bg-surface-container transition-colors group">
      <div className="col-span-4 font-body-sm text-body-sm text-on-surface font-medium">Critical Errors L24h</div>
      <div className="col-span-6 font-code text-code text-secondary truncate">status="error" severity&gt;7 time&gt;now-24h</div>
      <div className="col-span-2 flex justify-end gap-sm opacity-0 group-hover:opacity-100 transition-opacity">
      <button className="text-secondary hover:text-primary" type="button" aria-label="Edit" data-action-id="edit-9" onClick={actions?.["edit-9"]}><Pencil className="text-[16px]" aria-hidden={true} focusable="false" /></button>
      <button className="text-secondary hover:text-error" type="button" aria-label="Delete" data-action-id="delete-10" onClick={actions?.["delete-10"]}><Trash2 className="text-[16px]" aria-hidden={true} focusable="false" /></button>
      </div>
      </div>
      <div className="grid grid-cols-12 gap-sm px-lg py-sm border-b border-outline-variant items-center hover:bg-surface-container transition-colors group">
      <div className="col-span-4 font-body-sm text-body-sm text-on-surface font-medium">Stalled Recovery Loops</div>
      <div className="col-span-6 font-code text-code text-secondary truncate">type="loop" state="stalled" retries&gt;3</div>
      <div className="col-span-2 flex justify-end gap-sm opacity-0 group-hover:opacity-100 transition-opacity">
      <button className="text-secondary hover:text-primary" type="button" aria-label="Edit" data-action-id="edit-11" onClick={actions?.["edit-11"]}><Pencil className="text-[16px]" aria-hidden={true} focusable="false" /></button>
      <button className="text-secondary hover:text-error" type="button" aria-label="Delete" data-action-id="delete-12" onClick={actions?.["delete-12"]}><Trash2 className="text-[16px]" aria-hidden={true} focusable="false" /></button>
      </div>
      </div>
      <div className="grid grid-cols-12 gap-sm px-lg py-sm items-center hover:bg-surface-container transition-colors group">
      <div className="col-span-4 font-body-sm text-body-sm text-on-surface font-medium">APAC Region Outages</div>
      <div className="col-span-6 font-code text-code text-secondary truncate">region="apac" event_type="outage" active=true</div>
      <div className="col-span-2 flex justify-end gap-sm opacity-0 group-hover:opacity-100 transition-opacity">
      <button className="text-secondary hover:text-primary" type="button" aria-label="Edit" data-action-id="edit-13" onClick={actions?.["edit-13"]}><Pencil className="text-[16px]" aria-hidden={true} focusable="false" /></button>
      <button className="text-secondary hover:text-error" type="button" aria-label="Delete" data-action-id="delete-14" onClick={actions?.["delete-14"]}><Trash2 className="text-[16px]" aria-hidden={true} focusable="false" /></button>
      </div>
      </div>
      </div>
      </section>
      </div>
      {/* Right Column (Narrower for toggles/prefs) */}
      <div className="lg:col-span-4 flex flex-col gap-lg">
      {/* Global Preferences Card */}
      <section className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden">
      <div className="px-lg py-md border-b border-outline-variant bg-surface-container-low">
      <h3 className="font-headline-sm text-headline-sm text-on-surface">Display &amp; Workspace</h3>
      </div>
      <div className="p-lg flex flex-col gap-xl">
      {/* Default Dashboard View */}
      <div className="flex flex-col gap-sm">
      <div>
      <label className="font-label-md text-label-md text-on-surface font-semibold">Default Dashboard View</label>
      <p className="font-body-sm text-body-sm text-on-surface-variant mt-xs">Select which perspective loads on login.</p>
      </div>
      <div className="flex flex-col gap-xs mt-sm border border-outline-variant rounded-lg overflow-hidden bg-surface-container-low p-xs">
      <label className="flex items-center gap-md p-sm hover:bg-surface-container-lowest rounded-DEFAULT cursor-pointer transition-colors">
      <input defaultChecked={true} className="text-primary focus:ring-primary h-4 w-4 border-outline-variant bg-surface-container-lowest" name="dashboard_view" type="radio" defaultValue="operational" />
      <div className="flex flex-col">
      <span className="font-body-sm text-body-sm text-on-surface font-medium">Operational Topology</span>
      <span className="font-body-sm text-body-sm text-secondary text-[11px]">System-wide node map</span>
      </div>
      </label>
      <label className="flex items-center gap-md p-sm hover:bg-surface-container-lowest rounded-DEFAULT cursor-pointer transition-colors">
      <input className="text-primary focus:ring-primary h-4 w-4 border-outline-variant bg-surface-container-lowest" name="dashboard_view" type="radio" defaultValue="pipeline" />
      <div className="flex flex-col">
      <span className="font-body-sm text-body-sm text-on-surface font-medium">Active Pipeline Board</span>
      <span className="font-body-sm text-body-sm text-secondary text-[11px]">Kanban style issue tracking</span>
      </div>
      </label>
      <label className="flex items-center gap-md p-sm hover:bg-surface-container-lowest rounded-DEFAULT cursor-pointer transition-colors">
      <input className="text-primary focus:ring-primary h-4 w-4 border-outline-variant bg-surface-container-lowest" name="dashboard_view" type="radio" defaultValue="metrics" />
      <div className="flex flex-col">
      <span className="font-body-sm text-body-sm text-on-surface font-medium">Executive Metrics</span>
      <span className="font-body-sm text-body-sm text-secondary text-[11px]">High-level charts and SLOs</span>
      </div>
      </label>
      </div>
      </div>
      <div className="border-t border-outline-variant"></div>
      {/* Notification Preferences (Density) */}
      <div className="flex flex-col gap-sm">
      <div>
      <label className="font-label-md text-label-md text-on-surface font-semibold">Data Density Level</label>
      <p className="font-body-sm text-body-sm text-on-surface-variant mt-xs">Affects tables, lists, and log outputs.</p>
      </div>
      <div className="flex items-center gap-md mt-sm">
      <label className="flex-1 flex flex-col items-center justify-center p-md border-2 border-primary bg-primary/5 rounded-lg cursor-pointer transition-colors relative">
      <input defaultChecked={true} className="sr-only" name="density" type="radio" defaultValue="compact" />
      <BadgeHelp className="text-[24px] text-primary mb-xs" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md text-primary font-semibold">Compact</span>
      <div className="absolute top-2 right-2 h-2 w-2 bg-primary rounded-full"></div>
      </label>
      <label className="flex-1 flex flex-col items-center justify-center p-md border-2 border-outline-variant hover:border-outline bg-surface-container-lowest rounded-lg cursor-pointer transition-colors">
      <input className="sr-only" name="density" type="radio" defaultValue="cozy" />
      <Rows3 className="text-[24px] text-secondary mb-xs" aria-hidden={true} focusable="false" />
      <span className="font-label-md text-label-md text-secondary">Cozy</span>
      </label>
      </div>
      </div>
      </div>
      </section>
      </div>
      </div>
      {/* Action Bar (Sticky or bottom of content) */}
      <div className="mt-auto pt-lg border-t border-outline-variant flex justify-end gap-md items-center bg-background">
      <span className="font-body-sm text-body-sm text-secondary mr-auto flex items-center gap-xs">
      <Info className="text-[16px]" aria-hidden={true} focusable="false" />
                              Unsaved changes will be lost if you leave this page.
                          </span>
      <button className="bg-transparent text-secondary border border-outline border-opacity-20 hover:bg-surface-container-high font-label-md text-label-md px-lg py-sm rounded-DEFAULT transition-colors" type="button" data-action-id="reset-to-defaults-15" onClick={actions?.["reset-to-defaults-15"]}>
                              Reset to Defaults
                          </button>
      <button className="bg-primary text-on-primary font-label-md text-label-md px-lg py-sm rounded-DEFAULT hover:opacity-90 transition-opacity shadow-sm" type="button" data-action-id="save-preferences-16" onClick={actions?.["save-preferences-16"]}>
                              Save Preferences
                          </button>
      </div>
      </div>
      {/* Footer */}
      <footer className="bg-surface-container-low w-full py-xs px-lg border-t border-outline-variant flex justify-between items-center shrink-0 mt-auto">
      <span className="font-label-md text-label-md text-secondary">© 2024 RecoverLoop Console</span>
      <div className="flex items-center gap-lg">
      <a className="font-label-md text-label-md text-on-surface-variant hover:underline opacity-100" href="#" data-action-id="last-synced-2m-ago-8" onClick={(event) => { event.preventDefault(); actions?.["last-synced-2m-ago-8"]?.(); }}>Last Synced: 2m ago</a>
      <a className="font-label-md text-label-md text-on-surface-variant hover:underline opacity-100 flex items-center gap-xs" href="#" data-action-id="bridge-status-healthy-9" onClick={(event) => { event.preventDefault(); actions?.["bridge-status-healthy-9"]?.(); }}>
      <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                              Bridge Status: Healthy
                          </a>
      </div>
      </footer>
      </main>
      </div>
    </>
  );
}
