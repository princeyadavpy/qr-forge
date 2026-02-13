import { useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import * as Icon from 'lucide-react';
import { toPng } from 'html-to-image';
import jsPDF from 'jspdf';

const QRCodePreview = ({ value, style, onShare, onSave }) => {
    const qrRef = useRef(null);

    const downloadPNG = () => {
        if (qrRef.current === null) return;

        // We target the SVG element or a container wrapper
        // qrcode.react renders an SVG. html-to-image works well on DOM nodes.
        // However, saving SVG directly is also possible.
        // Let's use html-to-image on the container to include background/padding if we add it.

        toPng(qrRef.current, { cacheBust: true, backgroundColor: style.bgColor })
            .then((dataUrl) => {
                const link = document.createElement('a');
                link.download = 'qrcode.png';
                link.href = dataUrl;
                link.click();
            })
            .catch((err) => {
                console.error('Failed to generate PNG', err);
            });
    };

    const downloadSVG = () => {
        // Simple way: get the SVG markup state
        const svg = qrRef.current.querySelector('svg');
        if (!svg) return;
        const svgData = new XMLSerializer().serializeToString(svg);
        const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'qrcode.svg';
        link.click();
    };

    const downloadPDF = () => {
        if (qrRef.current === null) return;
        toPng(qrRef.current, { cacheBust: true, backgroundColor: style.bgColor })
            .then((dataUrl) => {
                const pdf = new jsPDF();
                const imgProps = pdf.getImageProperties(dataUrl);
                const pdfWidth = pdf.internal.pageSize.getWidth();
                const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

                // Center it
                const x = (pdf.internal.pageSize.getWidth() - 100) / 2;
                const y = 50;

                pdf.addImage(dataUrl, 'PNG', x, y, 100, 100 * (imgProps.height / imgProps.width));
                pdf.save('qrcode.pdf');
            });
    };

    return (
        <div className="flex flex-col items-center gap-6 w-full max-w-md">
            <div
                ref={qrRef}
                className="p-8 bg-white rounded-xl shadow-2xl flex flex-col items-center justify-center border border-gray-100"
                style={{ backgroundColor: style.bgColor }}
            >
                <QRCodeSVG
                    value={value}
                    size={style.size}
                    fgColor={style.fgColor}
                    bgColor={style.bgColor}
                    level={style.level}
                    includeMargin={false}
                    imageSettings={style.imageSettings.src ? {
                        src: style.imageSettings.src,
                        x: undefined,
                        y: undefined,
                        height: style.imageSettings.height,
                        width: style.imageSettings.width,
                        excavate: style.imageSettings.excavate,
                    } : undefined}
                />
                {style.caption && (
                    <div className="mt-4 font-bold text-center" style={{ color: style.fgColor, maxWidth: style.size }}>
                        {style.caption}
                    </div>
                )}
            </div>

            <div className="flex gap-2 flex-wrap justify-center">
                <button onClick={downloadPNG} className="btn btn-primary">
                    <Icon.Download size={18} /> PNG
                </button>
                <button onClick={downloadSVG} className="btn card hover:bg-gray-100">
                    <Icon.FileImage size={18} /> SVG
                </button>
                <button onClick={downloadPDF} className="btn card hover:bg-gray-100">
                    <Icon.FileText size={18} /> PDF
                </button>
                <button onClick={onShare} className="btn card hover:bg-gray-100" title="Copy Link">
                    <Icon.Share2 size={18} />
                </button>
                <button onClick={onSave} className="btn card hover:bg-gray-100" title="Save to History">
                    <Icon.Save size={18} />
                </button>
            </div>
        </div>
    );
};

export default QRCodePreview;
