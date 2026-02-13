import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

const DEFAULT_STYLE = {
    fgColor: '#000000',
    bgColor: '#ffffff',
    size: 256,
    level: 'M', // L, M, Q, H
    includeMargin: true,
    imageSettings: {
        src: '',
        height: 24,
        width: 24,
        excavate: true,
    },
    caption: '',
    captionColor: '#000000',
};

const DEFAULT_DATA = {
    url: 'https://example.com',
    text: 'Hello World',
    email: { address: '', subject: '', body: '' },
    phone: '',
    sms: { phone: '', message: '' },
    whatsapp: { phone: '', message: '' },
    wifi: { ssid: '', password: '', encryption: 'WPA/WPA2', hidden: false },
};

export const useQRCode = () => {
    const [searchParams, setSearchParams] = useSearchParams();

    // State for the QR Code configuration
    const [qrType, setQrType] = useState('url');
    const [qrData, setQrData] = useState(DEFAULT_DATA.url);
    const [qrStyle, setQrStyle] = useState(DEFAULT_STYLE);

    // History state
    const [history, setHistory] = useState([]);

    // Load state from URL on mount
    useEffect(() => {
        const q = searchParams.get('q');
        if (q) {
            try {
                const decoded = JSON.parse(atob(q));
                if (decoded.type) setQrType(decoded.type);
                if (decoded.data) setQrData(decoded.data);
                if (decoded.style) setQrStyle({ ...DEFAULT_STYLE, ...decoded.style });
            } catch (e) {
                console.error("Failed to parse URL params", e);
                // Fallback or clear params?
            }
        }
    }, []);

    // Sync state to URL 
    const updateUrl = () => {
        // Create a sanitized copy of state to avoid URL bloat (431 Error)
        // We cannot store large base64 images in the URL query param.
        const sanitizedStyle = {
            ...qrStyle,
            imageSettings: {
                ...qrStyle.imageSettings,
                src: '' // Exclude the actual image data from URL
            }
        };

        const stateToSave = {
            type: qrType,
            data: qrData,
            style: sanitizedStyle
        };

        try {
            const stringified = btoa(JSON.stringify(stateToSave));
            setSearchParams({ q: stringified });
        } catch (e) {
            console.warn("State too large to save to URL", e);
        }
    };

    // Helper to get actual value string for the QR library based on type
    const getQRValue = () => {
        switch (qrType) {
            case 'url':
                return qrData; // Assumes qrData is string for URL
            case 'text':
                return qrData;
            case 'email':
                const { address, subject, body } = typeof qrData === 'object' ? qrData : DEFAULT_DATA.email;
                return `mailto:${address}?subject=${encodeURIComponent(subject || '')}&body=${encodeURIComponent(body || '')}`;
            case 'phone':
                return `tel:${qrData}`;
            case 'sms':
                const smsData = typeof qrData === 'object' ? qrData : DEFAULT_DATA.sms;
                return `smsto:${smsData.phone}:${smsData.message}`;
            case 'whatsapp':
                const waData = typeof qrData === 'object' ? qrData : DEFAULT_DATA.whatsapp;
                return `https://wa.me/${waData.phone}?text=${encodeURIComponent(waData.message)}`;
            case 'wifi':
                const wifi = typeof qrData === 'object' ? qrData : DEFAULT_DATA.wifi;
                return `WIFI:S:${wifi.ssid};T:${wifi.encryption};P:${wifi.password};H:${wifi.hidden};;`;
            default:
                return typeof qrData === 'string' ? qrData : JSON.stringify(qrData);
        }
    };

    const saveToHistory = () => {
        const newEntry = {
            id: Date.now(),
            type: qrType,
            data: qrData,
            style: qrStyle,
            createdAt: new Date().toISOString(),
            value: getQRValue()
        };
        const updatedHistory = [newEntry, ...history].slice(0, 50); // Keep last 50
        setHistory(updatedHistory);
        localStorage.setItem('qr_history', JSON.stringify(updatedHistory));
    };

    useEffect(() => {
        const saved = localStorage.getItem('qr_history');
        if (saved) {
            try {
                setHistory(JSON.parse(saved));
            } catch (e) {
                console.error("Failed to load history", e);
            }
        }
    }, []);

    return {
        qrType, setQrType,
        qrData, setQrData,
        qrStyle, setQrStyle,
        getQRValue,
        updateUrl,
        history,
        saveToHistory,
        setHistory // in case we want to delete/clear
    };
};
