"use client"

import Image from "next/image"
import { useState, type ReactNode } from "react"
import { ZoomIn } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog"

export function getDocumentImagePath(diplomaText: string): string {
  return /диплом/i.test(diplomaText)
    ? "./images/diploma.webp"
    : "./images/cert.webp"
}

function getDocumentLabel(diplomaText: string): string {
  return /диплом/i.test(diplomaText) ? "Диплом" : "Сертификат"
}

type CertificatePreviewDialogProps = {
  diploma: string
  children: ReactNode
}

export function CertificatePreviewDialog({
  diploma,
  children,
}: CertificatePreviewDialogProps) {
  const [open, setOpen] = useState(false)
  const src = getDocumentImagePath(diploma)
  const label = getDocumentLabel(diploma)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="group w-full text-left rounded-md -mx-1 px-1 py-0.5 transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
        aria-label={`Открыть ${label.toLowerCase()}: ${diploma}`}
      >
        {children}
      </button>

      <DialogContent
        className="max-w-[min(52rem,calc(100vw-1rem))] gap-0 overflow-hidden border-border/60 bg-background p-0 shadow-2xl sm:max-w-3xl"
        showCloseButton
      >
        <DialogTitle className="sr-only">
          {label}: {diploma}
        </DialogTitle>

        <div className="border-b border-border bg-secondary/40 px-4 py-3 sm:px-6">
          <p className="font-serif text-base font-medium text-foreground sm:text-lg">
            {label}
          </p>
          <p className="mt-1 text-sm text-muted-foreground leading-snug">
            {diploma}
          </p>
        </div>

        <div className="flex items-center justify-center bg-muted/30 p-3 sm:p-6">
          <div className="relative w-full max-h-[min(78vh,52rem)] overflow-hidden rounded-md bg-background shadow-inner ring-1 ring-border/50">
            <Image
              src={src}
              alt={`${label} — ${diploma}`}
              width={1200}
              height={1600}
              className="mx-auto h-auto w-full max-h-[min(78vh,52rem)] object-contain"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 48rem"
              priority={open}
            />
          </div>
        </div>

        <p className="px-4 pb-4 text-center text-xs text-muted-foreground sm:pb-5">
          Нажмите вне окна или Esc, чтобы закрыть
        </p>
      </DialogContent>
    </Dialog>
  )
}

export function CertificatePreviewTrigger({
  diploma,
}: {
  diploma: string
}) {
  const label = getDocumentLabel(diploma)

  return (
    <>
      <span className="flex-1 min-w-0 text-muted-foreground text-sm leading-snug break-words group-hover:text-foreground transition-colors">
        {diploma}
      </span>
      <span className="ml-auto shrink-0 inline-flex items-center gap-1 text-[11px] uppercase tracking-wider text-primary/80 opacity-70 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
        <ZoomIn className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">{label}</span>
      </span>
    </>
  )
}
