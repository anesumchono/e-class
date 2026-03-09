"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Eye, Download, AlertCircle } from "lucide-react"

interface PDFViewerProps {
  fileUrl: string
  fileName: string
  allowDownload?: boolean
  studentName?: string
}

export function PDFViewer({ fileUrl, fileName, allowDownload = false, studentName }: PDFViewerProps) {
  const [isViewing, setIsViewing] = useState(false)

  const handleView = () => {
    setIsViewing(true)
  }

  const handleDownload = () => {
    const link = document.createElement('a')
    link.href = fileUrl
    link.download = fileName
    link.click()
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>{fileName}</span>
          <div className="flex gap-2">
            <Button onClick={handleView} variant="outline" size="sm">
              <Eye className="w-4 h-4 mr-2" />
              View
            </Button>
            {allowDownload && (
              <Button onClick={handleDownload} size="sm">
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
            )}
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {!allowDownload && (
          <div className="flex items-center gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg mb-4">
            <AlertCircle className="w-5 h-5 text-amber-600" />
            <p className="text-sm text-amber-800">
              This document is for viewing only. Downloads are disabled.
            </p>
          </div>
        )}
        
        {isViewing ? (
          <div className="relative">
            {studentName && (
              <div className="absolute top-2 right-2 bg-black/50 text-white px-3 py-1 rounded text-xs z-10">
                Viewing as: {studentName}
              </div>
            )}
            <iframe
              src={`${fileUrl}#toolbar=0&navpanes=0&scrollbar=0`}
              className="w-full h-[600px] border rounded"
              title={fileName}
              onContextMenu={(e) => !allowDownload && e.preventDefault()}
            />
            {!allowDownload && (
              <div 
                className="absolute inset-0 pointer-events-none"
                style={{ userSelect: 'none' }}
              />
            )}
          </div>
        ) : (
          <div className="flex items-center justify-center h-[400px] bg-muted rounded">
            <div className="text-center">
              <Eye className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">Click "View" to open the document</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
