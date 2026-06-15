// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Feedback Operations - RecoverLoop Console
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { BadgeHelp, Bell, Check, CircleHelp, CircleUserRound, ClipboardList, Clock, Download, ExternalLink, FileText, ListFilter, Menu, Pencil, Plus, RefreshCw, Search, Server, Settings, Terminal, TrendingUp, TriangleAlert, X } from "lucide-react";


export type FeedbackOperationsRecoverloopConsoleActionId = "menu-1" | "create-feedback-2" | "notifications-3" | "account-circle-4" | "clear-all-5" | "close-6" | "filter-7" | "export-8" | "edit-9" | "edit-10" | "retry-load-11" | "edit-12" | "close-13" | "halt-recovery-14" | "manual-override-15" | "feedback-operations-1" | "pipeline-board-2" | "settings-3" | "help-4" | "documentation-5" | "live-6" | "recovering-7" | "last-synced-2m-ago-8" | "bridge-status-healthy-9";

export interface FeedbackOperationsRecoverloopConsoleProps {
  actions?: Partial<Record<FeedbackOperationsRecoverloopConsoleActionId, () => void>>;

}

export function FeedbackOperationsRecoverloopConsole({ actions }: FeedbackOperationsRecoverloopConsoleProps) {
  return (
    <>
      {/* SideNavBar (Shared Component) */}
      <aside className="w-[240px] h-screen border-r border-outline-variant bg-surface-container-lowest flex flex-col py-lg px-md shrink-0 hidden md:flex z-10">
      <div className="mb-xl flex items-center gap-3">
      <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-headline-sm text-headline-sm">
                      R
                  </div>
      <div>
      <h1 className="font-headline-sm text-headline-sm font-semibold text-primary">RecoverLoop</h1>
      <p className="font-body-sm text-body-sm text-on-surface-variant">Console v1.0</p>
      </div>
      </div>
      <nav className="flex-1 flex flex-col gap-2">
      {/* Active Tab */}
      <a className="bg-secondary-container text-on-secondary-container flex items-center gap-3 px-3 py-2 rounded transition-colors cursor-pointer active:opacity-80" href="#" data-action-id="feedback-operations-1" onClick={(event) => { event.preventDefault(); actions?.["feedback-operations-1"]?.(); }}>
      <BadgeHelp className="text-[20px]" aria-hidden={true} focusable="false" />
      <span>Feedback Operations</span>
      </a>
      {/* Inactive Tabs */}
      <a className="text-secondary hover:bg-surface-container-high flex items-center gap-3 px-3 py-2 rounded transition-colors cursor-pointer active:opacity-80" href="#" data-action-id="pipeline-board-2" onClick={(event) => { event.preventDefault(); actions?.["pipeline-board-2"]?.(); }}>
      <Server className="text-[20px]" aria-hidden={true} focusable="false" />
      <span>Pipeline Board</span>
      </a>
      <a className="text-secondary hover:bg-surface-container-high flex items-center gap-3 px-3 py-2 rounded transition-colors cursor-pointer active:opacity-80" href="#" data-action-id="settings-3" onClick={(event) => { event.preventDefault(); actions?.["settings-3"]?.(); }}>
      <Settings className="text-[20px]" aria-hidden={true} focusable="false" />
      <span>Settings</span>
      </a>
      </nav>
      <div className="mt-auto flex flex-col gap-2 border-t border-outline-variant pt-md">
      <a className="text-secondary hover:bg-surface-container-high flex items-center gap-3 px-3 py-2 rounded transition-colors cursor-pointer active:opacity-80" href="#" data-action-id="help-4" onClick={(event) => { event.preventDefault(); actions?.["help-4"]?.(); }}>
      <CircleHelp className="text-[20px]" aria-hidden={true} focusable="false" />
      <span>Help</span>
      </a>
      <a className="text-secondary hover:bg-surface-container-high flex items-center gap-3 px-3 py-2 rounded transition-colors cursor-pointer active:opacity-80" href="#" data-action-id="documentation-5" onClick={(event) => { event.preventDefault(); actions?.["documentation-5"]?.(); }}>
      <FileText className="text-[20px]" aria-hidden={true} focusable="false" />
      <span>Documentation</span>
      </a>
      </div>
      </aside>
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
      {/* TopNavBar (Shared Component) */}
      <header className="h-16 w-full border-b border-outline-variant bg-surface-container-lowest flex justify-between items-center px-lg sticky top-0 z-50 shrink-0">
      <div className="flex items-center gap-6">
      {/* Mobile Menu Trigger */}
      <button className="md:hidden text-on-surface-variant p-2 -ml-2 rounded hover:bg-surface-container-high transition-colors" type="button" aria-label="Menu" data-action-id="menu-1" onClick={actions?.["menu-1"]}>
      <Menu aria-hidden={true} focusable="false" />
      </button>
      <div className="font-headline-sm text-headline-sm font-bold text-primary hidden md:block">RecoverLoop Console</div>
      <nav className="hidden md:flex gap-6 h-16 items-center">
      <a className="text-primary font-bold border-b-2 border-primary pb-1 h-full flex items-center transition-colors duration-200" href="#" data-action-id="live-6" onClick={(event) => { event.preventDefault(); actions?.["live-6"]?.(); }}>Live</a>
      <a className="text-on-surface-variant hover:text-primary transition-opacity h-full flex items-center" href="#" data-action-id="recovering-7" onClick={(event) => { event.preventDefault(); actions?.["recovering-7"]?.(); }}>Recovering</a>
      </nav>
      </div>
      <div className="flex items-center gap-4">
      {/* Search */}
      <div className="relative hidden sm:block">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]" aria-hidden={true} focusable="false" />
      <input className="w-64 pl-9 pr-3 py-1.5 bg-surface border border-outline-variant rounded focus:border-primary focus:ring-1 focus:ring-primary outline-none font-body-sm text-body-sm transition-shadow" placeholder="Search operations..." type="text" />
      </div>
      <button className="bg-primary text-on-primary px-4 py-1.5 rounded font-label-md text-label-md hover:bg-primary-container transition-colors shadow-sm flex items-center gap-2" type="button" data-action-id="create-feedback-2" onClick={actions?.["create-feedback-2"]}>
      <Plus className="text-[16px]" aria-hidden={true} focusable="false" />
                          Create Feedback
                      </button>
      <div className="flex items-center gap-2 border-l border-outline-variant pl-4 ml-2">
      <button className="text-on-surface-variant hover:text-primary transition-colors w-8 h-8 flex items-center justify-center rounded hover:bg-surface-container-low" type="button" aria-label="Notifications" data-action-id="notifications-3" onClick={actions?.["notifications-3"]}>
      <Bell aria-hidden={true} focusable="false" />
      </button>
      <button className="text-on-surface-variant hover:text-primary transition-colors w-8 h-8 flex items-center justify-center rounded hover:bg-surface-container-low" type="button" aria-label="Account Circle" data-action-id="account-circle-4" onClick={actions?.["account-circle-4"]}>
      <CircleUserRound aria-hidden={true} focusable="false" />
      </button>
      </div>
      </div>
      </header>
      {/* Main Dashboard Content */}
      <main className="flex-1 overflow-auto bg-surface flex flex-col relative">
      <div className="flex-1 p-lg max-w-[1600px] w-full mx-auto flex flex-col gap-lg">
      {/* Metrics Header */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 shrink-0">
      {/* Metric Card 1 */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-md flex flex-col gap-2 relative overflow-hidden group hover:bg-surface-container-low transition-colors cursor-default">
      <div className="flex justify-between items-start">
      <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Total PRs Monitored</span>
      <BadgeHelp className="text-outline text-[18px]" aria-hidden={true} focusable="false" />
      </div>
      <div className="font-headline-lg text-headline-lg text-on-surface">1,248</div>
      <div className="flex items-center gap-1 mt-1">
      <TrendingUp className="text-primary text-[14px]" aria-hidden={true} focusable="false" />
      <span className="font-body-sm text-body-sm text-primary">+12% this week</span>
      </div>
      </div>
      {/* Metric Card 2 */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-md flex flex-col gap-2 relative overflow-hidden group hover:bg-surface-container-low transition-colors cursor-default">
      <div className="flex justify-between items-start">
      <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Pending Recovery</span>
      <ClipboardList className="text-outline text-[18px]" aria-hidden={true} focusable="false" />
      </div>
      <div className="font-headline-lg text-headline-lg text-on-surface">42</div>
      <div className="flex items-center gap-1 mt-1">
      <TriangleAlert className="text-error text-[14px]" aria-hidden={true} focusable="false" />
      <span className="font-body-sm text-body-sm text-error">5 critical</span>
      </div>
      <div className="absolute bottom-0 left-0 h-1 bg-surface-container w-full">
      <div className="h-full bg-error w-[15%]"></div>
      </div>
      </div>
      {/* Metric Card 3 */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-md flex flex-col gap-2 relative overflow-hidden group hover:bg-surface-container-low transition-colors cursor-default">
      <div className="flex justify-between items-start">
      <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Stale Comments</span>
      <BadgeHelp className="text-outline text-[18px]" aria-hidden={true} focusable="false" />
      </div>
      <div className="font-headline-lg text-headline-lg text-on-surface">18</div>
      <div className="flex items-center gap-1 mt-1">
      <span className="font-body-sm text-body-sm text-on-surface-variant">Needs attention</span>
      </div>
      </div>
      {/* Metric Card 4 */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-md flex flex-col gap-2 relative overflow-hidden group hover:bg-surface-container-low transition-colors cursor-default">
      <div className="flex justify-between items-start">
      <span className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">Gate Success Rate</span>
      <BadgeHelp className="text-outline text-[18px]" aria-hidden={true} focusable="false" />
      </div>
      <div className="font-headline-lg text-headline-lg text-on-surface">94.2%</div>
      <div className="flex items-center gap-1 mt-1">
      <span className="font-body-sm text-body-sm text-secondary">Last 30 days</span>
      </div>
      <div className="absolute bottom-0 left-0 h-1 bg-surface-container w-full">
      <div className="h-full bg-primary w-[94%]"></div>
      </div>
      </div>
      </div>
      {/* Main Data Section (Filters + Table) */}
      <div className="flex-1 flex gap-lg min-h-0">
      {/* Filters Sidebar */}
      <div className="w-64 bg-surface-container-lowest border border-outline-variant rounded-lg flex flex-col overflow-hidden shrink-0 hidden lg:flex">
      <div className="p-md border-b border-outline-variant flex justify-between items-center bg-surface-container-low">
      <h2 className="font-headline-sm text-headline-sm text-on-surface">Filters</h2>
      <button className="text-primary hover:underline font-label-md text-label-md" type="button" data-action-id="clear-all-5" onClick={actions?.["clear-all-5"]}>Clear All</button>
      </div>
      <div className="p-md flex-1 overflow-y-auto flex flex-col gap-6">
      {/* Filter Group 1 */}
      <div className="flex flex-col gap-2">
      <label className="font-label-md text-label-md text-on-surface-variant uppercase">Status</label>
      <div className="flex flex-col gap-2">
      <label className="flex items-center gap-2 cursor-pointer group">
      <input defaultChecked={true} className="w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary bg-surface group-hover:border-primary transition-colors" type="checkbox" />
      <span className="font-body-sm text-body-sm text-on-surface group-hover:text-primary transition-colors">Active Recovery</span>
      </label>
      <label className="flex items-center gap-2 cursor-pointer group">
      <input defaultChecked={true} className="w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary bg-surface group-hover:border-primary transition-colors" type="checkbox" />
      <span className="font-body-sm text-body-sm text-on-surface group-hover:text-primary transition-colors">Pending Review</span>
      </label>
      <label className="flex items-center gap-2 cursor-pointer group">
      <input className="w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary bg-surface group-hover:border-primary transition-colors" type="checkbox" />
      <span className="font-body-sm text-body-sm text-on-surface group-hover:text-primary transition-colors">Resolved</span>
      </label>
      <label className="flex items-center gap-2 cursor-pointer group">
      <input className="w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary bg-surface group-hover:border-primary transition-colors" type="checkbox" />
      <span className="font-body-sm text-body-sm text-on-surface group-hover:text-primary transition-colors">Failed</span>
      </label>
      </div>
      </div>
      {/* Filter Group 2 */}
      <div className="flex flex-col gap-2">
      <label className="font-label-md text-label-md text-on-surface-variant uppercase">Pipeline Stage</label>
      <select className="w-full bg-surface border border-outline-variant rounded px-3 py-1.5 font-body-sm text-body-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none">
      <option>All Stages</option>
      <option>Build</option>
      <option>Integration Tests</option>
      <option>E2E Tests</option>
      <option>Deployment Gate</option>
      </select>
      </div>
      {/* Filter Group 3 */}
      <div className="flex flex-col gap-2">
      <label className="font-label-md text-label-md text-on-surface-variant uppercase">Ownership</label>
      <div className="relative">
      <Search className="absolute left-2 top-1/2 -translate-y-1/2 text-on-surface-variant text-[16px]" aria-hidden={true} focusable="false" />
      <input className="w-full pl-8 pr-2 py-1.5 bg-surface border border-outline-variant rounded focus:border-primary focus:ring-1 focus:ring-primary outline-none font-body-sm text-body-sm" placeholder="Filter by team..." type="text" />
      </div>
      <div className="flex flex-wrap gap-2 mt-2">
      <span className="bg-surface-container-high text-on-surface px-2 py-1 rounded font-body-sm text-body-sm flex items-center gap-1">
                                              Platform <button className="hover:text-error" type="button" aria-label="Close" data-action-id="close-6" onClick={actions?.["close-6"]}><X className="text-[14px]" aria-hidden={true} focusable="false" /></button>
      </span>
      </div>
      </div>
      </div>
      </div>
      {/* Data Table Area */}
      <div className="flex-1 bg-surface-container-lowest border border-outline-variant rounded-lg flex flex-col overflow-hidden min-w-0">
      {/* Table Toolbar */}
      <div className="p-3 border-b border-outline-variant bg-surface-container-lowest flex justify-between items-center shrink-0">
      <div className="flex items-center gap-3">
      <span className="font-label-md text-label-md text-on-surface-variant">Showing 1-15 of 42 records</span>
      </div>
      <div className="flex items-center gap-2">
      <button className="text-secondary hover:bg-surface-container-low px-2 py-1 rounded font-body-sm text-body-sm border border-outline-variant transition-colors flex items-center gap-1" type="button" data-action-id="filter-7" onClick={actions?.["filter-7"]}>
      <ListFilter className="text-[16px]" aria-hidden={true} focusable="false" />
      <span className="lg:hidden">Filter</span>
      </button>
      <button className="text-secondary hover:bg-surface-container-low px-2 py-1 rounded font-body-sm text-body-sm border border-outline-variant transition-colors flex items-center gap-1" type="button" data-action-id="export-8" onClick={actions?.["export-8"]}>
      <Download className="text-[16px]" aria-hidden={true} focusable="false" />
                                          Export
                                      </button>
      </div>
      </div>
      {/* Table */}
      <div className="flex-1 overflow-auto relative">
      <table className="w-full text-left border-collapse min-w-[800px]">
      <thead className="sticky top-0 bg-surface-container-low shadow-[0_1px_0_theme('colors.outline-variant')] z-10">
      <tr>
      <th className="p-3 font-label-md text-label-md text-on-surface-variant font-medium">Record ID</th>
      <th className="p-3 font-label-md text-label-md text-on-surface-variant font-medium">Source</th>
      <th className="p-3 font-label-md text-label-md text-on-surface-variant font-medium">Status</th>
      <th className="p-3 font-label-md text-label-md text-on-surface-variant font-medium">Supervisor Outcome</th>
      <th className="p-3 font-label-md text-label-md text-on-surface-variant font-medium">Last Updated</th>
      <th className="p-3 font-label-md text-label-md text-on-surface-variant font-medium text-right">Actions</th>
      </tr>
      </thead>
      <tbody className="font-body-sm text-body-sm divide-y divide-outline-variant">
      {/* Row 1 (Active/Selected) */}
      <tr className="hover:bg-surface-container-low transition-colors cursor-pointer bg-secondary-container/30 border-l-2 border-l-primary group">
      <td className="p-3 font-code text-primary">FB-8921</td>
      <td className="p-3">
      <div className="flex items-center gap-2">
      <BadgeHelp className="text-[16px] text-on-surface-variant" aria-hidden={true} focusable="false" />
                                                      PR #4029
                                                  </div>
      </td>
      <td className="p-3">
      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-[#ffdbcc] text-[#7e3000] border border-[#ffb695]/30">
                                                      Active Recovery
                                                  </span>
      </td>
      <td className="p-3">
      <div className="flex items-center gap-2">
      <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
      <span className="text-on-surface">Processing Patch</span>
      </div>
      </td>
      <td className="p-3 text-on-surface-variant">2m ago</td>
      <td className="p-3 text-right">
      <button className="text-secondary hover:text-primary p-1 rounded hover:bg-surface-container-high transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100" type="button" aria-label="Edit" data-action-id="edit-9" onClick={actions?.["edit-9"]}>
      <Pencil className="text-[18px]" aria-hidden={true} focusable="false" />
      </button>
      </td>
      </tr>
      {/* Row 2 */}
      <tr className="hover:bg-surface-container-low transition-colors cursor-pointer group">
      <td className="p-3 font-code text-secondary">FB-8920</td>
      <td className="p-3">
      <div className="flex items-center gap-2">
      <Terminal className="text-[16px] text-on-surface-variant" aria-hidden={true} focusable="false" />
                                                      CLI Run `test-suite`
                                                  </div>
      </td>
      <td className="p-3">
      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-surface-container-high text-on-surface-variant border border-outline-variant/50">
                                                      Pending Review
                                                  </span>
      </td>
      <td className="p-3">
      <div className="flex items-center gap-2">
      <div className="w-2 h-2 rounded-full bg-secondary"></div>
      <span className="text-on-surface-variant">Awaiting Approval</span>
      </div>
      </td>
      <td className="p-3 text-on-surface-variant">15m ago</td>
      <td className="p-3 text-right">
      <button className="text-secondary hover:text-primary p-1 rounded hover:bg-surface-container-high transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100" type="button" aria-label="Edit" data-action-id="edit-10" onClick={actions?.["edit-10"]}>
      <Pencil className="text-[18px]" aria-hidden={true} focusable="false" />
      </button>
      </td>
      </tr>
      {/* Row 3 (Failed state demo) */}
      <tr className="hover:bg-surface-container-low transition-colors cursor-pointer group">
      <td className="p-3 font-code text-secondary">FB-8919</td>
      <td className="p-3">
      <div className="flex items-center gap-2">
      <Clock className="text-[16px] text-on-surface-variant" aria-hidden={true} focusable="false" />
                                                      Cron `nightly-build`
                                                  </div>
      </td>
      <td className="p-3">
      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-error-container text-on-error-container border border-error/20">
                                                      Failed
                                                  </span>
      </td>
      <td className="p-3">
      <div className="flex items-center gap-2">
      <div className="w-2 h-2 rounded-full bg-error"></div>
      <span className="text-error">Timeout Exceeded</span>
      </div>
      </td>
      <td className="p-3 text-on-surface-variant">1h ago</td>
      <td className="p-3 text-right flex items-center justify-end gap-2">
      <button className="text-xs font-medium text-secondary hover:text-on-surface border border-outline-variant rounded px-2 py-1 hover:bg-surface-container-high transition-colors" type="button" data-action-id="retry-load-11" onClick={actions?.["retry-load-11"]}>
                                                      Retry Load
                                                  </button>
      </td>
      </tr>
      {/* Row 4 */}
      <tr className="hover:bg-surface-container-low transition-colors cursor-pointer group">
      <td className="p-3 font-code text-secondary">FB-8918</td>
      <td className="p-3">
      <div className="flex items-center gap-2">
      <BadgeHelp className="text-[16px] text-on-surface-variant" aria-hidden={true} focusable="false" />
                                                      PR #4028
                                                  </div>
      </td>
      <td className="p-3">
      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-[#d3e4fe] text-[#0b1c30] border border-[#b7c8e1]/50">
                                                      Resolved
                                                  </span>
      </td>
      <td className="p-3">
      <div className="flex items-center gap-2">
      <div className="w-2 h-2 rounded-full bg-[#505f76]"></div>
      <span className="text-on-surface-variant">Auto-merged Patch</span>
      </div>
      </td>
      <td className="p-3 text-on-surface-variant">3h ago</td>
      <td className="p-3 text-right">
      <button className="text-secondary hover:text-primary p-1 rounded hover:bg-surface-container-high transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100" type="button" aria-label="Edit" data-action-id="edit-12" onClick={actions?.["edit-12"]}>
      <Pencil className="text-[18px]" aria-hidden={true} focusable="false" />
      </button>
      </td>
      </tr>
      </tbody>
      </table>
      </div>
      </div>
      {/* Slide-over Preview Pane (Right side) */}
      <div className="w-80 bg-surface-container-lowest border border-outline-variant rounded-lg flex flex-col overflow-hidden shrink-0 hidden xl:flex shadow-[0_0_15px_rgba(0,0,0,0.03)] relative z-20">
      <div className="p-md border-b border-outline-variant flex justify-between items-start bg-surface-container-low">
      <div>
      <h3 className="font-headline-sm text-headline-sm text-on-surface flex items-center gap-2">
      <span className="font-code text-primary">FB-8921</span>
      <ExternalLink className="text-[18px] text-on-surface-variant" aria-hidden={true} focusable="false" />
      </h3>
      <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">PR #4029 - Gateway Service</p>
      </div>
      <button className="text-secondary hover:bg-surface-container-high p-1 rounded transition-colors" type="button" aria-label="Close" data-action-id="close-13" onClick={actions?.["close-13"]}>
      <X aria-hidden={true} focusable="false" />
      </button>
      </div>
      <div className="flex-1 overflow-y-auto p-md flex flex-col gap-6">
      {/* Status Banner */}
      <div className="bg-[#ffdbcc]/30 border border-[#ffdbcc] rounded p-3 flex items-start gap-3">
      <RefreshCw className="text-[#7e3000] mt-0.5" aria-hidden={true} focusable="false" />
      <div>
      <h4 className="font-label-md text-label-md text-[#7e3000] uppercase">Active Recovery</h4>
      <p className="font-body-sm text-body-sm text-[#7e3000] mt-1">Generating syntax patch for config.yaml parsing error.</p>
      </div>
      </div>
      {/* Timeline */}
      <div className="flex flex-col gap-0">
      <h4 className="font-label-md text-label-md text-on-surface-variant uppercase mb-4">Recovery Timeline</h4>
      {/* Timeline Item 1 */}
      <div className="flex gap-4 relative pb-6">
      <div className="absolute left-[11px] top-[24px] bottom-0 w-px bg-outline-variant"></div>
      <div className="w-6 h-6 rounded-full bg-surface-container-high border border-outline-variant flex items-center justify-center shrink-0 z-10 mt-1">
      <Check className="text-[14px] text-secondary" aria-hidden={true} focusable="false" />
      </div>
      <div>
      <p className="font-body-sm text-body-sm font-medium text-on-surface">Failure Detected</p>
      <p className="font-label-md text-label-md text-on-surface-variant">10:42 AM - Gate `e2e-suite` failed</p>
      </div>
      </div>
      {/* Timeline Item 2 */}
      <div className="flex gap-4 relative pb-6">
      <div className="absolute left-[11px] top-[24px] bottom-0 w-px bg-outline-variant"></div>
      <div className="w-6 h-6 rounded-full bg-surface-container-high border border-outline-variant flex items-center justify-center shrink-0 z-10 mt-1">
      <Check className="text-[14px] text-secondary" aria-hidden={true} focusable="false" />
      </div>
      <div>
      <p className="font-body-sm text-body-sm font-medium text-on-surface">Supervisor Analysis</p>
      <p className="font-label-md text-label-md text-on-surface-variant">10:43 AM - Identified root cause: missing var</p>
      </div>
      </div>
      {/* Timeline Item 3 (Current) */}
      <div className="flex gap-4 relative">
      <div className="w-6 h-6 rounded-full bg-primary-container border border-primary flex items-center justify-center shrink-0 z-10 mt-1 ring-4 ring-primary/10">
      <div className="w-2 h-2 rounded-full bg-on-primary animate-pulse"></div>
      </div>
      <div>
      <p className="font-body-sm text-body-sm font-medium text-primary">Patch Generation</p>
      <p className="font-label-md text-label-md text-on-surface-variant">10:44 AM - In progress...</p>
      <div className="mt-2 bg-surface border border-outline-variant rounded p-2 font-code text-body-sm text-secondary">
      <span className="text-primary">Attempt 1:</span> Adjusting indents in config.yaml
                                              </div>
      </div>
      </div>
      </div>
      </div>
      <div className="p-md border-t border-outline-variant bg-surface-container-lowest flex gap-2">
      <button className="flex-1 bg-surface-container-high text-on-surface border border-outline-variant hover:bg-surface-container-highest py-1.5 rounded font-label-md text-label-md transition-colors" type="button" data-action-id="halt-recovery-14" onClick={actions?.["halt-recovery-14"]}>
                                      Halt Recovery
                                  </button>
      <button className="flex-1 bg-primary text-on-primary hover:bg-primary-container py-1.5 rounded font-label-md text-label-md transition-colors shadow-sm" type="button" data-action-id="manual-override-15" onClick={actions?.["manual-override-15"]}>
                                      Manual Override
                                  </button>
      </div>
      </div>
      </div>
      </div>
      {/* Footer (Shared Component) */}
      <footer className="w-full py-xs px-lg border-t border-outline-variant bg-surface-container-low flex justify-between items-center shrink-0 mt-auto">
      <span className="font-label-md text-label-md text-secondary">© 2024 RecoverLoop Console</span>
      <div className="flex gap-4">
      <a className="font-label-md text-label-md text-on-surface-variant hover:underline opacity-100" href="#" data-action-id="last-synced-2m-ago-8" onClick={(event) => { event.preventDefault(); actions?.["last-synced-2m-ago-8"]?.(); }}>Last Synced: 2m ago</a>
      <a className="font-label-md text-label-md text-on-surface-variant hover:underline opacity-100 flex items-center gap-1" href="#" data-action-id="bridge-status-healthy-9" onClick={(event) => { event.preventDefault(); actions?.["bridge-status-healthy-9"]?.(); }}>
      <span className="w-2 h-2 rounded-full bg-[#3525cd]"></span>
                              Bridge Status: Healthy
                          </a>
      </div>
      </footer>
      </main>
      </div>
    </>
  );
}
