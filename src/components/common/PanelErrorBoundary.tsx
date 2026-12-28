"use client";

import React from "react";
import { AlertTriangle, RotateCcw, Compass } from "lucide-react";

interface PanelErrorBoundaryProps {
  /** Human-readable module name displayed in the isolated fallback card */
  panelName: string;
  /** When this key changes (e.g. tab switch or chart change), any captured error resets automatically */
  resetKey?: string | number;
  /** Optional secondary recovery callback (e.g. switch back to overview or 2D fallback) */
  onFallbackAction?: () => void;
  fallbackActionLabel?: string;
  children: React.ReactNode;
}

interface PanelErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

/**
 * GENSHU Panel-Level ErrorBoundary
 * Isolates runtime/WebGL/rendering failures inside a single panel so the rest
 * of the 10-system studio stays responsive and recoverable with one click.
 */
export class PanelErrorBoundary extends React.Component<
  PanelErrorBoundaryProps,
  PanelErrorBoundaryState
> {
  constructor(props: PanelErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: "" };
  }

  static getDerivedStateFromError(error: Error): PanelErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || "面板渲染過程發生非預期異常",
    };
  }

  componentDidUpdate(prevProps: PanelErrorBoundaryProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false, errorMessage: "" });
    }
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    if (process.env.NODE_ENV !== "production") {
      console.error(`[PanelErrorBoundary:${this.props.panelName}]`, error, info.componentStack);
    }
  }

  private handleRetry = () => {
    this.setState({ hasError: false, errorMessage: "" });
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div
        role="alert"
        className="surface-card rounded-2xl border border-[var(--border-strong)] p-5 sm:p-6 my-3"
      >
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl surface-elevated border border-[var(--border-strong)] flex items-center justify-center shrink-0 text-[var(--accent-brand)]">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div className="min-w-0 flex-1 space-y-2">
            <div>
              <span className="pill-brand text-[length:var(--type-meta)] mb-1.5 inline-flex">
                單頁容錯隔離
              </span>
              <h3 className="font-serif-editorial font-bold text-base text-[var(--text-main)]">
                「{this.props.panelName}」暫時發生渲染異常
              </h3>
              <p className="text-[13px] sm:text-sm text-[var(--text-secondary)] leading-[1.8] mt-1">
                其他命盤與功能模組不受影響，你的排盤資料皆完整保留。可先嘗試重新載入本面板，或切換至其他分頁繼續瀏覽。
              </p>
            </div>

            {this.state.errorMessage && (
              <div className="reading-well rounded-xl px-3.5 py-2 text-[length:var(--type-meta)] font-mono text-[var(--text-muted)] break-all">
                {this.state.errorMessage}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={this.handleRetry}
                className="btn-imperial inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                重新載入此模組
              </button>
              {this.props.onFallbackAction && (
                <button
                  type="button"
                  onClick={() => {
                    this.handleRetry();
                    this.props.onFallbackAction?.();
                  }}
                  className="surface-elevated border border-[var(--border-strong)] hover:border-[var(--accent-brand)] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-[var(--text-main)] cursor-pointer transition-colors"
                >
                  <Compass className="w-3.5 h-3.5 text-[var(--accent-brand)]" />
                  {this.props.fallbackActionLabel || "回到命盤總覽"}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }
}
