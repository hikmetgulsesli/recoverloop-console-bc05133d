// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Feedback Editor - RecoverLoop Console
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Wire interactive controls through the typed actions prop
// 4. Replace placeholder data with props/state

import { ArrowLeft, BadgeHelp, CircleAlert, Code, Save } from "lucide-react";


export type FeedbackEditorRecoverloopConsoleActionId = "go-back-1" | "cancel-edit-2" | "save-record-3" | "format-bold-4" | "format-italic-5" | "code-6" | "format-list-bulleted-7";

export interface FeedbackEditorRecoverloopConsoleProps {
  actions?: Partial<Record<FeedbackEditorRecoverloopConsoleActionId, () => void>>;

}

export function FeedbackEditorRecoverloopConsole({ actions }: FeedbackEditorRecoverloopConsoleProps) {
  return (
    <>
      {/* TopNavBar (Linear intent - Close/Back implies temporary departure, but keeping generic header for editor context) */}
      <header className="bg-surface-container-lowest h-16 w-full border-b border-outline-variant flex justify-between items-center px-lg sticky top-0 z-50">
      <div className="flex items-center gap-md">
      <button aria-label="Go back" className="text-on-surface-variant hover:text-primary transition-opacity flex items-center justify-center rounded-full w-8 h-8 hover:bg-surface-container-low" type="button" data-action-id="go-back-1" onClick={actions?.["go-back-1"]}>
      <ArrowLeft  style={{fontVariationSettings: "'FILL' 0"}} aria-hidden={true} focusable="false" />
      </button>
      <div>
      <h1 className="font-headline-sm text-headline-sm font-bold text-primary">RecoverLoop Console</h1>
      <p className="font-label-md text-label-md text-on-surface-variant">Editing Feedback Record #FR-9021</p>
      </div>
      </div>
      <div className="flex items-center gap-md">
      <span className="font-label-md text-label-md text-on-surface-variant flex items-center gap-xs">
      <span className="w-2 h-2 rounded-full bg-outline-variant inline-block"></span> Unsaved Changes
                  </span>
      <div className="flex gap-sm">
      <button className="px-md py-sm rounded border border-outline text-secondary font-label-md text-label-md hover:bg-surface-container-high transition-colors" type="button" data-action-id="cancel-edit-2" onClick={actions?.["cancel-edit-2"]}>
                          Cancel Edit
                      </button>
      <button className="px-md py-sm rounded bg-primary text-on-primary font-label-md text-label-md hover:bg-surface-tint transition-colors flex items-center gap-xs" type="button" data-action-id="save-record-3" onClick={actions?.["save-record-3"]}>
      <Save  style={{fontVariationSettings: "'FILL' 1"}} className="text-[16px]" aria-hidden={true} focusable="false" />
                          Save Record
                      </button>
      </div>
      </div>
      </header>
      {/* Main Content Canvas */}
      <main className="flex-grow flex flex-col md:flex-row w-full max-w-[1600px] mx-auto">
      {/* Editor Left Pane */}
      <section className="flex-grow p-lg flex flex-col gap-lg border-r border-outline-variant bg-surface-container-lowest">
      <div className="pb-md border-b border-outline-variant">
      <h2 className="font-headline-md text-headline-md text-on-surface mb-xs">Feedback Editor</h2>
      <p className="font-body-sm text-body-sm text-on-surface-variant">Modify the feedback parameters and context before re-injecting into the pipeline.</p>
      </div>
      <form className="flex flex-col gap-lg max-w-3xl">
      {/* Story Title */}
      <div className="flex flex-col gap-xs">
      <label className="font-label-md text-label-md text-on-surface flex items-center gap-xs" htmlFor="story-title">
                              Story Title <span className="text-error">*</span>
      </label>
      <input className="w-full px-md py-sm border border-outline-variant rounded bg-surface-container-lowest text-on-surface font-body-md focus:border-primary focus:ring-1 focus:ring-primary transition-shadow outline-none" id="story-title" required={true} type="text" defaultValue="Database Connection Timeout during Spike" />
      </div>
      {/* PR Reference (with validation error simulation) */}
      <div className="flex flex-col gap-xs">
      <label className="font-label-md text-label-md text-on-surface flex items-center gap-xs" htmlFor="pr-ref">
                              PR Reference
                          </label>
      <div className="relative">
      <BadgeHelp className="absolute left-md top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]" aria-hidden={true} focusable="false" />
      <input className="w-full pl-xl pr-md py-sm border border-error rounded bg-surface-container-lowest text-on-surface font-body-md focus:border-error focus:ring-1 focus:ring-error transition-shadow outline-none" id="pr-ref" type="text" defaultValue="github.com/recoverloop/core/pull/invalid-format" />
      </div>
      <p className="font-body-sm text-body-sm text-error flex items-center gap-xs mt-xs">
      <CircleAlert className="text-[14px]" aria-hidden={true} focusable="false" />
                              Invalid PR URL format. Expected: https://github.com/org/repo/pull/123
                          </p>
      </div>
      {/* Retry Logic Policy & Environment */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
      <div className="flex flex-col gap-xs">
      <label className="font-label-md text-label-md text-on-surface flex items-center gap-xs" htmlFor="retry-policy">
                                  Retry Logic Policy <span className="text-error">*</span>
      </label>
      <select className="w-full px-md py-sm border border-outline-variant rounded bg-surface-container-lowest text-on-surface font-body-md focus:border-primary focus:ring-1 focus:ring-primary outline-none appearance-none cursor-pointer" id="retry-policy">
      <option value="exponential">Exponential Backoff (Default)</option>
      <option selected={true} value="linear">Linear Retry (5m intervals)</option>
      <option value="immediate">Immediate (No delay)</option>
      <option value="manual">Manual Intervention</option>
      </select>
      </div>
      <div className="flex flex-col gap-xs">
      <label className="font-label-md text-label-md text-on-surface flex items-center gap-xs" htmlFor="environment">
                                  Target Environment
                              </label>
      <select className="w-full px-md py-sm border border-outline-variant rounded bg-surface-container-lowest text-on-surface font-body-md focus:border-primary focus:ring-1 focus:ring-primary outline-none appearance-none cursor-pointer" disabled={true} id="environment">
      <option selected={true} value="production">Production (US-East)</option>
      </select>
      </div>
      </div>
      {/* Notes (Markdown) */}
      <div className="flex flex-col gap-xs flex-grow h-full min-h-[300px]">
      <div className="flex justify-between items-center">
      <label className="font-label-md text-label-md text-on-surface flex items-center gap-xs" htmlFor="notes">
                                  Technical Notes
                              </label>
      <span className="font-label-md text-label-md text-on-surface-variant bg-surface-container-low px-2 py-1 rounded">Markdown Supported</span>
      </div>
      <div className="border border-outline-variant rounded bg-surface-container-lowest flex flex-col h-full">
      <div className="flex items-center gap-sm px-md py-xs border-b border-outline-variant bg-surface-container-low">
      <button className="text-on-surface-variant hover:text-primary p-1 rounded hover:bg-surface-container-highest transition-colors" type="button" aria-label="Format Bold" data-action-id="format-bold-4" onClick={actions?.["format-bold-4"]}><BadgeHelp className="text-[18px]" aria-hidden={true} focusable="false" /></button>
      <button className="text-on-surface-variant hover:text-primary p-1 rounded hover:bg-surface-container-highest transition-colors" type="button" aria-label="Format Italic" data-action-id="format-italic-5" onClick={actions?.["format-italic-5"]}><BadgeHelp className="text-[18px]" aria-hidden={true} focusable="false" /></button>
      <button className="text-on-surface-variant hover:text-primary p-1 rounded hover:bg-surface-container-highest transition-colors" type="button" aria-label="Code" data-action-id="code-6" onClick={actions?.["code-6"]}><Code className="text-[18px]" aria-hidden={true} focusable="false" /></button>
      <div className="w-[1px] h-4 bg-outline-variant mx-xs"></div>
      <button className="text-on-surface-variant hover:text-primary p-1 rounded hover:bg-surface-container-highest transition-colors" type="button" aria-label="Format List Bulleted" data-action-id="format-list-bulleted-7" onClick={actions?.["format-list-bulleted-7"]}><BadgeHelp className="text-[18px]" aria-hidden={true} focusable="false" /></button>
      </div>
      <textarea className="w-full p-md font-code text-code text-on-surface bg-transparent resize-none outline-none h-full markdown-scroll focus:ring-0 border-none" id="notes" placeholder="Add technical context, stack traces, or recovery instructions here...">The connection pool exhausted during the 14:00 UTC spike. 
      
      We need to adjust the retry logic to linear to prevent overwhelming the DB on recovery. 
      Previous exponential backoff resulted in a thundering herd problem.</textarea></div></div></form></section></main>
    </>
  );
}
