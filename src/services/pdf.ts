export interface PDFExportService {
    exportToPDF(elementId: string, filename?: string): Promise<void>;
    downloadPDF(content: string, filename: string): Promise<void>;
}

class PDFExportServiceImpl implements PDFExportService {
    async exportToPDF(elementId: string, filename: string = 'resume.pdf'): Promise<void> {
        try {
            // Use the browser's print functionality for PDF export
            // This is a simple implementation that works across browsers
            const printWindow = window.open('', '_blank');
            if (!printWindow) {
                throw new Error('Unable to open print window. Please check your popup blocker.');
            }

            const element = document.getElementById(elementId);
            if (!element) {
                throw new Error(`Element with ID '${elementId}' not found`);
            }

            // Get all stylesheets from the current document
            const stylesheets = Array.from(document.styleSheets)
                .map(sheet => {
                    try {
                        return Array.from(sheet.cssRules)
                            .map(rule => rule.cssText)
                            .join('\n');
                    } catch (e) {
                        // Handle cross-origin stylesheets
                        return '';
                    }
                })
                .join('\n');

            // Create the print document
            printWindow.document.write(`
                <!DOCTYPE html>
                <html>
                <head>
                    <title>${filename}</title>
                    <style>
                        ${stylesheets}
                        @media print {
                            body { margin: 0; }
                            .no-print { display: none !important; }
                        }
                        @page {
                            margin: 0.5in;
                            size: letter;
                        }
                    </style>
                </head>
                <body>
                    ${element.outerHTML}
                </body>
                </html>
            `);

            printWindow.document.close();

            // Wait for content to load, then print
            printWindow.onload = () => {
                printWindow.focus();
                printWindow.print();
                printWindow.close();
            };

        } catch (error) {
            throw new Error(`PDF export failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }

    async downloadPDF(content: string, filename: string): Promise<void> {
        try {
            // Create a temporary window for PDF generation
            const printWindow = window.open('', '_blank');
            if (!printWindow) {
                throw new Error('Unable to open print window. Please check your popup blocker.');
            }

            printWindow.document.write(`
                <!DOCTYPE html>
                <html>
                <head>
                    <title>${filename}</title>
                    <style>
                        body { 
                            font-family: Arial, sans-serif; 
                            margin: 0; 
                            padding: 20px;
                        }
                        @media print {
                            body { margin: 0; }
                        }
                        @page {
                            margin: 0.5in;
                            size: letter;
                        }
                    </style>
                </head>
                <body>
                    ${content}
                </body>
                </html>
            `);

            printWindow.document.close();

            printWindow.onload = () => {
                printWindow.focus();
                printWindow.print();
                printWindow.close();
            };

        } catch (error) {
            throw new Error(`PDF download failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    }
}

export const pdfService = new PDFExportServiceImpl();