import { useEffect, useState } from 'react';
import { ArrowUpRight, Award, Download, Eye, FileText, X } from 'lucide-react';
import { resolveAssetUrl } from '../utils/assets';
import {
  type CertificateCategory,
  type CertificateEntry,
  getPublishedCertificates,
} from '../utils/certificates';

type ShowcaseFilter = 'all' | CertificateCategory;

const CATEGORY_FILTERS: { value: ShowcaseFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'Certificate', label: 'Certificates' },
  { value: 'Lab Report', label: 'Lab Reports' },
  { value: 'Coursework', label: 'Coursework' },
];

function isPdfPath(path: string): boolean {
  return path.toLowerCase().split('?')[0].endsWith('.pdf');
}

function DocumentPreviewModal({
  entry,
  onClose,
}: {
  entry: CertificateEntry | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!entry) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [entry, onClose]);

  if (!entry || !entry.filePath) {
    return null;
  }

  const assetUrl = resolveAssetUrl(entry.filePath);
  const fileName = entry.filePath.split('/').pop() ?? `${entry.slug}.pdf`;
  const pdf = isPdfPath(entry.filePath);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 sm:p-6 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      onClick={onClose}
    >
      <div
        className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-5 py-3.5">
          <div className="min-w-0">
            <h3
              id="certificate-modal-title"
              className="font-display text-base sm:text-lg font-semibold text-[var(--text-primary)] truncate"
            >
              {entry.title}
            </h3>
            <p className="text-xs text-[var(--text-muted)]">
              {[entry.issuer, entry.formattedDate].filter(Boolean).join(' · ')}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={assetUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] whitespace-nowrap transition-colors duration-150 hover:bg-[var(--bg-subtle)]"
            >
              <span>Open Tab</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={assetUrl}
              download={fileName}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-3.5 py-1.5 text-xs font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[var(--accent-primary-hover)]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close document preview"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--bg-subtle)] cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-[var(--bg-subtle)] p-3 sm:p-4 flex items-center justify-center">
          {pdf ? (
            <iframe
              src={assetUrl}
              title={entry.title}
              className="h-full w-full rounded-xl border border-[var(--border-hairline)] bg-white"
            />
          ) : (
            <img
              src={assetUrl}
              alt={entry.title}
              className="max-h-full max-w-full rounded-xl border border-[var(--border-hairline)] object-contain bg-[var(--bg-surface)]"
            />
          )}
        </div>
      </div>
    </div>
  );
}

export function CertificatesShowcase({ standalone = false }: { standalone?: boolean }) {
  const entries = getPublishedCertificates();
  const [activeFilter, setActiveFilter] = useState<ShowcaseFilter>('all');
  const [previewEntry, setPreviewEntry] = useState<CertificateEntry | null>(null);

  const visibleEntries =
    activeFilter === 'all'
      ? entries
      : entries.filter((entry) => entry.category === activeFilter);

  const presentCategories = new Set(entries.map((entry) => entry.category));
  const availableFilters = CATEGORY_FILTERS.filter(
    (option) => option.value === 'all' || presentCategories.has(option.value)
  );

  return (
    <>
      <section
        aria-labelledby="certificates-showcase-heading"
        className={`${standalone ? '' : 'border-t border-[var(--border-hairline)] pt-12 '}space-y-8`}
      >
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2 max-w-2xl">
            <h2
              id="certificates-showcase-heading"
              className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]"
            >
              Certificates &amp; Lab Showcase
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-muted)]">
              Verified competition certificates, departmental lab records, and documented hardware coursework.
            </p>
          </div>

          {entries.length > 0 && availableFilters.length > 2 && (
            <div
              role="group"
              aria-label="Filter certificates and lab records"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1 self-start"
            >
              {availableFilters.map((option) => {
                const selected = activeFilter === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setActiveFilter(option.value)}
                    aria-pressed={selected}
                    className={`min-h-9 rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                      selected
                        ? 'bg-[var(--bg-tab-active)] text-[var(--text-primary)] shadow-xs'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {entries.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3.5">
              <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-muted)]">
                <Award className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <p className="text-sm sm:text-base font-medium text-[var(--text-primary)]">
                  Certificates &amp; lab documents archive
                </p>
                <p className="text-sm text-[var(--text-muted)]">
                  Competition certificates, internship credentials, and lab reports will be published here with direct document previews as they are archived.
                </p>
              </div>
            </div>
          </div>
        ) : visibleEntries.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2">
            {visibleEntries.map((entry) => {
              const assetUrl = entry.filePath ? resolveAssetUrl(entry.filePath) : null;
              const downloadName = entry.filePath?.split('/').pop() ?? `${entry.slug}.pdf`;

              return (
                <article
                  key={entry.slug}
                  className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4 transition-colors duration-150 hover:border-[var(--border-strong)]"
                >
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-[var(--text-muted)] font-mono tabular-nums">
                      <span className="font-sans font-medium text-[var(--accent-text)]">
                        {entry.category}
                      </span>
                      {entry.formattedDate && <span>{entry.formattedDate}</span>}
                    </div>

                    <h3 className="font-display text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                      {entry.title}
                    </h3>

                    {entry.issuer && (
                      <p className="text-xs font-medium text-[var(--text-muted)]">
                        {entry.issuer}
                        {entry.credentialId ? ` · ID: ${entry.credentialId}` : ''}
                      </p>
                    )}

                    {entry.summary && (
                      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                        {entry.summary}
                      </p>
                    )}
                  </div>

                  <div className="pt-4 border-t border-[var(--border-hairline)] space-y-3">
                    {entry.skills.length > 0 && (
                      <p className="font-mono text-xs text-[var(--text-muted)]">
                        {entry.skills.join(' · ')}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-3">
                      {assetUrl && (
                        <>
                          <button
                            type="button"
                            onClick={() => setPreviewEntry(entry)}
                            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-[var(--accent-primary)] px-3.5 py-1.5 text-xs font-medium text-white whitespace-nowrap transition-colors duration-150 hover:bg-[var(--accent-primary-hover)] cursor-pointer"
                          >
                            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Preview</span>
                          </button>

                          <a
                            href={assetUrl}
                            download={downloadName}
                            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] whitespace-nowrap transition-colors duration-150 hover:bg-[var(--bg-subtle)]"
                          >
                            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Download</span>
                          </a>
                        </>
                      )}

                      {entry.verifyUrl && (
                        <a
                          href={entry.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-9 items-center gap-1 text-xs font-medium text-[var(--accent-text)] whitespace-nowrap hover:text-[var(--accent-text-hover)]"
                        >
                          <span>Verify</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-8 space-y-3">
            <p className="text-sm font-medium text-[var(--text-primary)]">
              No items match this category.
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className="inline-flex min-h-9 items-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] cursor-pointer"
            >
              Show all
            </button>
          </div>
        )}
      </section>

      <DocumentPreviewModal
        entry={previewEntry}
        onClose={() => setPreviewEntry(null)}
      />
    </>
  );
}
