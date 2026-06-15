// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Pipeline Board - RecoverLoop Console
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { ArrowUpDown, BadgeHelp, Ban, Bell, CheckCircle2, CircleHelp, CircleUserRound, Clock, Ellipsis, FileText, ListFilter, Plus, Search, Server, Settings, TriangleAlert } from "lucide-react";


export type PipelineBoardRecoverloopConsoleActionId = "create-feedback-1" | "notifications-2" | "account-circle-3" | "filter-4" | "sort-5" | "more-horiz-6" | "add-action-7" | "more-horiz-8" | "add-action-9" | "more-horiz-10" | "add-action-11" | "more-horiz-12" | "add-action-13" | "more-horiz-14" | "add-action-15" | "feedback-operations-1" | "pipeline-board-2" | "settings-3" | "help-4" | "documentation-5" | "live-6" | "recovering-7" | "last-synced-2m-ago-8" | "bridge-status-healthy-9";

export interface PipelineBoardRecoverloopConsoleProps {
  actions?: Partial<Record<PipelineBoardRecoverloopConsoleActionId, () => void>>;

}

export function PipelineBoardRecoverloopConsole({ actions }: PipelineBoardRecoverloopConsoleProps) {
  return (
    <>
      {/* SideNavBar */}
      <nav className="hidden md:flex flex-col w-[240px] h-screen border-r border-outline-variant bg-surface-container-lowest py-lg px-md shrink-0">
      <div className="mb-xl px-sm">
      <h1 className="font-headline-sm text-headline-sm font-semibold text-primary">RecoverLoop</h1>
      <p className="font-label-md text-label-md text-on-surface-variant mt-xs">Console v1.0</p>
      </div>
      <ul className="flex flex-col gap-sm flex-grow">
      <li>
      <a className="flex items-center gap-md px-md py-sm rounded text-secondary hover:bg-surface-container-high transition-colors cursor-pointer active:opacity-80" href="#" data-action-id="feedback-operations-1" onClick={(event) => { event.preventDefault(); actions?.["feedback-operations-1"]?.(); }}>
      <BadgeHelp className="font-label-md text-label-md" aria-hidden={true} focusable="false" />
      <span className="font-body-md text-body-md">Feedback Operations</span>
      </a>
      </li>
      <li>
      <a className="flex items-center gap-md px-md py-sm rounded bg-secondary-container text-on-secondary-container cursor-pointer active:opacity-80" href="#" data-action-id="pipeline-board-2" onClick={(event) => { event.preventDefault(); actions?.["pipeline-board-2"]?.(); }}>
      <Server className="font-label-md text-label-md" aria-hidden={true} focusable="false" />
      <span className="font-body-md text-body-md">Pipeline Board</span>
      </a>
      </li>
      <li>
      <a className="flex items-center gap-md px-md py-sm rounded text-secondary hover:bg-surface-container-high transition-colors cursor-pointer active:opacity-80" href="#" data-action-id="settings-3" onClick={(event) => { event.preventDefault(); actions?.["settings-3"]?.(); }}>
      <Settings className="font-label-md text-label-md" aria-hidden={true} focusable="false" />
      <span className="font-body-md text-body-md">Settings</span>
      </a>
      </li>
      </ul>
      <div className="mt-auto border-t border-outline-variant pt-md">
      <ul className="flex flex-col gap-sm">
      <li>
      <a className="flex items-center gap-md px-md py-sm rounded text-secondary hover:bg-surface-container-high transition-colors cursor-pointer active:opacity-80" href="#" data-action-id="help-4" onClick={(event) => { event.preventDefault(); actions?.["help-4"]?.(); }}>
      <CircleHelp className="font-label-md text-label-md" aria-hidden={true} focusable="false" />
      <span className="font-body-md text-body-md">Help</span>
      </a>
      </li>
      <li>
      <a className="flex items-center gap-md px-md py-sm rounded text-secondary hover:bg-surface-container-high transition-colors cursor-pointer active:opacity-80" href="#" data-action-id="documentation-5" onClick={(event) => { event.preventDefault(); actions?.["documentation-5"]?.(); }}>
      <FileText className="font-label-md text-label-md" aria-hidden={true} focusable="false" />
      <span className="font-body-md text-body-md">Documentation</span>
      </a>
      </li>
      </ul>
      <div className="mt-md px-sm flex items-center gap-md">
      <img alt="User profile" className="w-8 h-8 rounded-full border border-outline-variant" data-alt="A small circular profile picture of a professional male user, clean lighting, corporate style, high quality, neutral background, suitable for a web application avatar." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVlemeHSaci3DcLlbpvPElQYAJ2JUaj_lsSuBK7eDV4UAOnVIDTwDHDeGAld9Q26ZBS3ukJdpQdDMUIHwyh05rMVldRRj-tqfFvD3y5oFon0LtAin1jnQoqtLuZFKx7RM-MtGr3c2PYlaiCyPGvw1C71iVc07aI3McnjXF6wIjaVcJYlyqrsGbVXvzjFiD8NUQze1inW2f6eFmIcnFwCxjgxCcvKhKLdKLNkMX-vU9VxwAisrkB5En-FGpWa0hllYdOWfGCwm-lg4" />
      </div>
      </div>
      </nav>
      {/* Main Content Area */}
      <div className="flex-grow flex flex-col min-w-0 overflow-hidden">
      {/* TopNavBar */}
      <header className="flex justify-between items-center px-lg h-16 w-full border-b border-outline-variant bg-surface-container-lowest sticky top-0 z-50 shrink-0">
      <div className="flex items-center gap-lg">
      <h2 className="font-headline-sm text-headline-sm font-bold text-primary md:hidden">RecoverLoop Console</h2>
      <nav className="hidden md:flex gap-lg h-full">
      <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-opacity flex items-center h-full" href="#" data-action-id="live-6" onClick={(event) => { event.preventDefault(); actions?.["live-6"]?.(); }}>Live</a>
      <a className="font-body-sm text-body-sm text-primary font-bold border-b-2 border-primary pb-1 flex items-center h-full mt-1" href="#" data-action-id="recovering-7" onClick={(event) => { event.preventDefault(); actions?.["recovering-7"]?.(); }}>Recovering</a>
      </nav>
      </div>
      <div className="flex items-center gap-md">
      <div className="relative hidden sm:block">
      <Search className="absolute left-2 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]" aria-hidden={true} focusable="false" />
      <input className="pl-xl pr-sm py-xs border border-outline-variant rounded bg-surface-container-low font-body-sm text-body-sm text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary w-64" placeholder="Search Records..." type="text" />
      </div>
      <button className="bg-primary text-on-primary font-label-md text-label-md px-md py-xs rounded hover:opacity-90 transition-opacity" type="button" data-action-id="create-feedback-1" onClick={actions?.["create-feedback-1"]}>Create Feedback</button>
      <div className="flex items-center gap-sm text-on-surface-variant">
      <button className="hover:text-primary transition-opacity p-xs rounded" type="button" aria-label="Notifications" data-action-id="notifications-2" onClick={actions?.["notifications-2"]}><Bell aria-hidden={true} focusable="false" /></button>
      <button className="hover:text-primary transition-opacity p-xs rounded" type="button" aria-label="Account Circle" data-action-id="account-circle-3" onClick={actions?.["account-circle-3"]}><CircleUserRound aria-hidden={true} focusable="false" /></button>
      </div>
      </div>
      </header>
      {/* Board Area */}
      <main className="flex-grow overflow-x-auto overflow-y-hidden custom-scrollbar bg-surface p-lg">
      {/* Controls Row */}
      <div className="flex justify-between items-center mb-md">
      <h3 className="font-headline-md text-headline-md text-on-surface">Pipeline Board</h3>
      <div className="flex gap-sm">
      <button className="border border-outline-variant text-secondary font-label-md text-label-md px-sm py-xs rounded hover:bg-surface-container-high transition-colors flex items-center gap-xs" type="button" data-action-id="filter-4" onClick={actions?.["filter-4"]}>
      <ListFilter className="text-[16px]" aria-hidden={true} focusable="false" /> Filter
                          </button>
      <button className="border border-outline-variant text-secondary font-label-md text-label-md px-sm py-xs rounded hover:bg-surface-container-high transition-colors flex items-center gap-xs" type="button" data-action-id="sort-5" onClick={actions?.["sort-5"]}>
      <ArrowUpDown className="text-[16px]" aria-hidden={true} focusable="false" /> Sort
                          </button>
      </div>
      </div>
      {/* Kanban Lanes */}
      <div className="flex gap-lg h-[calc(100%-48px)] pb-sm">
      {/* Lane: Review */}
      <div className="flex flex-col w-[320px] shrink-0 bg-surface-container-lowest border border-outline-variant rounded-lg flex-grow-0 h-full">
      <div className="p-sm border-b border-outline-variant bg-surface-container-low rounded-t-lg flex justify-between items-center">
      <div className="flex items-center gap-xs">
      <h4 className="font-label-md text-label-md text-on-surface font-semibold uppercase tracking-wide">Review</h4>
      <span className="bg-surface-container-highest text-on-surface-variant font-code text-code px-xs rounded-sm ml-xs">3</span>
      </div>
      <button className="text-on-surface-variant hover:text-primary" type="button" aria-label="More Horiz" data-action-id="more-horiz-6" onClick={actions?.["more-horiz-6"]}><Ellipsis className="text-[18px]" aria-hidden={true} focusable="false" /></button>
      </div>
      <div className="flex-grow p-sm overflow-y-auto custom-scrollbar flex flex-col gap-sm">
      {/* Card 1 (Standard) */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded p-sm hover:bg-surface-container-high transition-colors cursor-grab group">
      <div className="flex justify-between items-start mb-xs">
      <span className="font-code text-code text-secondary">FB-1042</span>
      <span className="font-label-md text-label-md text-secondary flex items-center gap-xs"><Clock className="text-[14px]" aria-hidden={true} focusable="false" /> 2h ago</span>
      </div>
      <p className="font-body-md text-body-md text-on-surface mb-md">Payment gateway timeout during checkout flow.</p>
      <div className="flex justify-between items-end mt-auto">
      <div className="flex gap-xs">
      <span className="px-xs py-[2px] bg-secondary-container text-on-secondary-container rounded-sm font-label-md text-[10px] uppercase">Billing</span>
      </div>
      <img alt="Owner" className="w-6 h-6 rounded-full border border-outline-variant" data-alt="Small circular portrait of a professional woman, neutral corporate background, clear lighting, suitable for a user avatar in a web app." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDzsaqvIr0TNhLS-OOPXODPpOcv3QaydkcLk_HODYU0b-GXQ-OigqCFJjuoSqx4_ZDNDNX3CJ9G6sGsNR9HF5kmXdx1JWaOiC9PL9Hjm2c8R0w1nSqT2iDnSXOT0rbHyLnWbA5k1I50psBQ_ULVnz52hFlb8UMYmHJcwKlAt1BjwlApktsxh-5hvOCOxdWJuL4cSx4E4xEAB5Wpg9G7YDygr276Esh4xUAc-D9w7UBQlW5o9J_3QIB6HXjWXUjhzENIb-_XehZ1GHo" />
      </div>
      </div>
      {/* Card 2 (Aged) */}
      <div className="bg-surface-container-lowest border border-tertiary-fixed-dim rounded p-sm hover:bg-surface-container-high transition-colors cursor-grab group">
      <div className="flex justify-between items-start mb-xs">
      <span className="font-code text-code text-secondary">FB-1038</span>
      <span className="font-label-md text-label-md text-tertiary flex items-center gap-xs font-semibold"><TriangleAlert className="text-[14px]" aria-hidden={true} focusable="false" /> 18h ago</span>
      </div>
      <p className="font-body-md text-body-md text-on-surface mb-md">Mobile navigation menu fails to close on iOS Safari.</p>
      <div className="flex justify-between items-end mt-auto">
      <div className="flex gap-xs">
      <span className="px-xs py-[2px] bg-surface-variant text-on-surface-variant rounded-sm font-label-md text-[10px] uppercase">UI/UX</span>
      </div>
      <div className="w-6 h-6 rounded-full bg-surface-variant flex items-center justify-center border border-outline-variant text-on-surface-variant font-label-md text-[10px]">Unassigned</div>
      </div>
      </div>
      </div>
      <div className="p-xs border-t border-outline-variant">
      <button className="w-full py-xs font-label-md text-label-md text-secondary hover:text-primary hover:bg-surface-container-low rounded transition-colors flex items-center justify-center gap-xs" type="button" data-action-id="add-action-7" onClick={actions?.["add-action-7"]}>
      <Plus className="text-[16px]" aria-hidden={true} focusable="false" /> Add Action
                              </button>
      </div>
      </div>
      {/* Lane: Retry */}
      <div className="flex flex-col w-[320px] shrink-0 bg-surface-container-lowest border border-outline-variant rounded-lg flex-grow-0 h-full">
      <div className="p-sm border-b border-outline-variant bg-surface-container-low rounded-t-lg flex justify-between items-center">
      <div className="flex items-center gap-xs">
      <h4 className="font-label-md text-label-md text-on-surface font-semibold uppercase tracking-wide">Retry</h4>
      <span className="bg-surface-container-highest text-on-surface-variant font-code text-code px-xs rounded-sm ml-xs">1</span>
      </div>
      <button className="text-on-surface-variant hover:text-primary" type="button" aria-label="More Horiz" data-action-id="more-horiz-8" onClick={actions?.["more-horiz-8"]}><Ellipsis className="text-[18px]" aria-hidden={true} focusable="false" /></button>
      </div>
      <div className="flex-grow p-sm overflow-y-auto custom-scrollbar flex flex-col gap-sm">
      {/* Card 3 (Blocker) */}
      <div className="bg-surface-container-lowest border-l-4 border-l-error border-y border-r border-outline-variant rounded p-sm hover:bg-surface-container-high transition-colors cursor-grab group shadow-[0_2px_8px_rgba(186,26,26,0.1)]">
      <div className="flex justify-between items-start mb-xs">
      <span className="font-code text-code text-secondary">FB-1045</span>
      <Ban className="text-error text-[18px]" aria-hidden={true} focusable="false" />
      </div>
      <p className="font-body-md text-body-md text-on-surface mb-md">Data sync failing across regional clusters. Requires DB admin intervention.</p>
      <div className="flex justify-between items-end mt-auto">
      <div className="flex gap-xs">
      <span className="px-xs py-[2px] bg-error-container text-on-error-container rounded-sm font-label-md text-[10px] uppercase">Critical</span>
      </div>
      <img alt="Owner" className="w-6 h-6 rounded-full border border-outline-variant" data-alt="Small circular portrait of a professional man, neutral corporate background, clear lighting, suitable for a user avatar in a web app." src="https://lh3.googleusercontent.com/aida-public/AB6AXuA1F1hbHp6h2DQQ62tKR4U2X8qg-TuGIqI_ltBEyYmte_H5_ZLlxWO7I4SH7jaLL7BBRFRSvTmUbkOWzSrerI7eUkyRvzxkgpTu2N0Qs0FkjBIJJXBtTlGdKQL9Xy3nACNCqUHmM_2iucYCg-a59JRC3LtZFdUqmjN9OIFL6xRFX2ILRQaytHu39V1fEGWRy5hfcY60KAgr2Qdle64okLS7MczHtZWCW7UJlz66czrC07oClVBRzadme-LI-9Ykpm0SBLKlIN5r1EU" />
      </div>
      </div>
      </div>
      <div className="p-xs border-t border-outline-variant">
      <button className="w-full py-xs font-label-md text-label-md text-secondary hover:text-primary hover:bg-surface-container-low rounded transition-colors flex items-center justify-center gap-xs" type="button" data-action-id="add-action-9" onClick={actions?.["add-action-9"]}>
      <Plus className="text-[16px]" aria-hidden={true} focusable="false" /> Add Action
                              </button>
      </div>
      </div>
      {/* Lane: Supervisor */}
      <div className="flex flex-col w-[320px] shrink-0 bg-surface-container-lowest border border-outline-variant rounded-lg flex-grow-0 h-full">
      <div className="p-sm border-b border-outline-variant bg-surface-container-low rounded-t-lg flex justify-between items-center">
      <div className="flex items-center gap-xs">
      <h4 className="font-label-md text-label-md text-on-surface font-semibold uppercase tracking-wide">Supervisor</h4>
      <span className="bg-surface-container-highest text-on-surface-variant font-code text-code px-xs rounded-sm ml-xs">0</span>
      </div>
      <button className="text-on-surface-variant hover:text-primary" type="button" aria-label="More Horiz" data-action-id="more-horiz-10" onClick={actions?.["more-horiz-10"]}><Ellipsis className="text-[18px]" aria-hidden={true} focusable="false" /></button>
      </div>
      <div className="flex-grow p-sm flex items-center justify-center border-2 border-dashed border-outline-variant m-sm rounded bg-surface-container-lowest opacity-50">
      <span className="font-body-sm text-body-sm text-on-surface-variant">Drop items here</span>
      </div>
      <div className="p-xs border-t border-outline-variant">
      <button className="w-full py-xs font-label-md text-label-md text-secondary hover:text-primary hover:bg-surface-container-low rounded transition-colors flex items-center justify-center gap-xs" type="button" data-action-id="add-action-11" onClick={actions?.["add-action-11"]}>
      <Plus className="text-[16px]" aria-hidden={true} focusable="false" /> Add Action
                              </button>
      </div>
      </div>
      {/* Lane: Gate */}
      <div className="flex flex-col w-[320px] shrink-0 bg-surface-container-lowest border border-outline-variant rounded-lg flex-grow-0 h-full">
      <div className="p-sm border-b border-outline-variant bg-surface-container-low rounded-t-lg flex justify-between items-center">
      <div className="flex items-center gap-xs">
      <h4 className="font-label-md text-label-md text-on-surface font-semibold uppercase tracking-wide">Gate</h4>
      <span className="bg-surface-container-highest text-on-surface-variant font-code text-code px-xs rounded-sm ml-xs">2</span>
      </div>
      <button className="text-on-surface-variant hover:text-primary" type="button" aria-label="More Horiz" data-action-id="more-horiz-12" onClick={actions?.["more-horiz-12"]}><Ellipsis className="text-[18px]" aria-hidden={true} focusable="false" /></button>
      </div>
      <div className="flex-grow p-sm overflow-y-auto custom-scrollbar flex flex-col gap-sm">
      {/* Card 4 */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded p-sm hover:bg-surface-container-high transition-colors cursor-grab group">
      <div className="flex justify-between items-start mb-xs">
      <span className="font-code text-code text-secondary">FB-1030</span>
      <span className="font-label-md text-label-md text-secondary flex items-center gap-xs"><Clock className="text-[14px]" aria-hidden={true} focusable="false" /> 1d ago</span>
      </div>
      <p className="font-body-md text-body-md text-on-surface mb-md">User reporting missing data from monthly export CSV.</p>
      <div className="flex justify-between items-end mt-auto">
      <div className="flex gap-xs">
      <span className="px-xs py-[2px] bg-secondary-container text-on-secondary-container rounded-sm font-label-md text-[10px] uppercase">Data</span>
      </div>
      <img alt="Owner" className="w-6 h-6 rounded-full border border-outline-variant" data-alt="Small circular portrait of a professional woman, neutral corporate background, clear lighting, suitable for a user avatar in a web app." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCx3bcDBfQmWZ3ddScAonr8LX61gLoPHdy7Rx3jcHo8hNBqZntsmNUVrcw084b8UU30OTk6tOvyOiDzA6jSDvJZy5jep6dwSMEhWu9v8_MzoQ8oQAB7p6J-E4u3vZ0X_eA6wDgExAMpzRgWo2Bw4-qwX3OyyMPL5Vh_Bc391UxRqL5je5D92OWuhBM2vtSZchCXz4QfmeNOyNjpbIniTXUZ4hR_ttuu3bGfUr0VJnCwNXHGTHz5bH2rmWwgLLUKhVwWVukVaK5uGLE" />
      </div>
      </div>
      </div>
      <div className="p-xs border-t border-outline-variant">
      <button className="w-full py-xs font-label-md text-label-md text-secondary hover:text-primary hover:bg-surface-container-low rounded transition-colors flex items-center justify-center gap-xs" type="button" data-action-id="add-action-13" onClick={actions?.["add-action-13"]}>
      <Plus className="text-[16px]" aria-hidden={true} focusable="false" /> Add Action
                              </button>
      </div>
      </div>
      {/* Lane: Final */}
      <div className="flex flex-col w-[320px] shrink-0 bg-surface-container-lowest border border-outline-variant rounded-lg flex-grow-0 h-full">
      <div className="p-sm border-b border-outline-variant bg-surface-container-low rounded-t-lg flex justify-between items-center">
      <div className="flex items-center gap-xs">
      <h4 className="font-label-md text-label-md text-on-surface font-semibold uppercase tracking-wide">Final</h4>
      <span className="bg-surface-container-highest text-on-surface-variant font-code text-code px-xs rounded-sm ml-xs">1</span>
      </div>
      <button className="text-on-surface-variant hover:text-primary" type="button" aria-label="More Horiz" data-action-id="more-horiz-14" onClick={actions?.["more-horiz-14"]}><Ellipsis className="text-[18px]" aria-hidden={true} focusable="false" /></button>
      </div>
      <div className="flex-grow p-sm overflow-y-auto custom-scrollbar flex flex-col gap-sm">
      {/* Card 5 (Done) */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded p-sm opacity-70 hover:opacity-100 transition-opacity cursor-grab">
      <div className="flex justify-between items-start mb-xs">
      <span className="font-code text-code text-secondary line-through">FB-1025</span>
      <CheckCircle2 className="text-[#10b981] text-[18px]" aria-hidden={true} focusable="false" />
      </div>
      <p className="font-body-md text-body-md text-on-surface mb-md">Typo in onboarding welcome email template.</p>
      <div className="flex justify-between items-end mt-auto">
      <div className="flex gap-xs">
      <span className="px-xs py-[2px] bg-surface-variant text-on-surface-variant rounded-sm font-label-md text-[10px] uppercase">Content</span>
      </div>
      </div>
      </div>
      </div>
      <div className="p-xs border-t border-outline-variant">
      <button className="w-full py-xs font-label-md text-label-md text-secondary hover:text-primary hover:bg-surface-container-low rounded transition-colors flex items-center justify-center gap-xs" type="button" data-action-id="add-action-15" onClick={actions?.["add-action-15"]}>
      <Plus className="text-[16px]" aria-hidden={true} focusable="false" /> Add Action
                              </button>
      </div>
      </div>
      </div>
      </main>
      {/* Footer */}
      <footer className="flex justify-between items-center w-full py-xs px-lg border-t border-outline-variant bg-surface-container-low shrink-0 h-10">
      <span className="font-label-md text-label-md text-secondary">© 2024 RecoverLoop Console</span>
      <div className="flex gap-md">
      <a className="font-label-md text-label-md text-on-surface-variant hover:underline opacity-100" href="#" data-action-id="last-synced-2m-ago-8" onClick={(event) => { event.preventDefault(); actions?.["last-synced-2m-ago-8"]?.(); }}>Last Synced: 2m ago</a>
      <a className="font-label-md text-label-md text-on-surface-variant hover:underline opacity-100 flex items-center gap-xs" href="#" data-action-id="bridge-status-healthy-9" onClick={(event) => { event.preventDefault(); actions?.["bridge-status-healthy-9"]?.(); }}>Bridge Status: Healthy <span className="w-2 h-2 rounded-full bg-[#10b981] inline-block"></span></a>
      </div>
      </footer>
      </div>
    </>
  );
}
