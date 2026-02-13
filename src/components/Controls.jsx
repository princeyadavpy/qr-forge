import { useRef } from 'react';
import * as Icon from 'lucide-react';

const Controls = ({
    qrType, setQrType,
    qrData, setQrData,
    qrStyle, setQrStyle,
    theme, toggleTheme,
    onGenerate
}) => {
    const fileInputRef = useRef(null);

    const handleDataChange = (val) => {
        setQrData(val); // Simplification: actual handler depends on type
    };

    const handleStyleChange = (key, val) => {
        setQrStyle(prev => ({
            ...prev,
            [key]: val
        }));
    };

    const handleImageSettingsChange = (key, val) => {
        setQrStyle(prev => ({
            ...prev,
            imageSettings: {
                ...prev.imageSettings,
                [key]: val
            }
        }));
    };

    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (evt) => {
                handleImageSettingsChange('src', evt.target.result);
            };
            reader.readAsDataURL(file);
        }
    };

    // Render different inputs based on type
    const renderTypeInputs = () => {
        switch (qrType) {
            case 'url':
                return (
                    <div className="input-group">
                        <label className="input-label">Website URL</label>
                        <input
                            className="input-field"
                            type="url"
                            placeholder="https://example.com"
                            value={typeof qrData === 'string' ? qrData : ''}
                            onChange={(e) => setQrData(e.target.value)}
                        />
                    </div>
                );
            case 'text':
                return (
                    <div className="input-group">
                        <label className="input-label">Plain Text</label>
                        <textarea
                            className="input-field"
                            rows={4}
                            placeholder="Enter your text here..."
                            value={typeof qrData === 'string' ? qrData : ''}
                            onChange={(e) => setQrData(e.target.value)}
                        />
                    </div>
                );
            case 'email':
                const emailData = typeof qrData === 'object' ? qrData : { address: '', subject: '', body: '' };
                return (
                    <div className="flex flex-col gap-2">
                        <div className="input-group">
                            <label className="input-label">Email Address</label>
                            <input className="input-field" type="email" placeholder="user@example.com"
                                value={emailData.address}
                                onChange={(e) => setQrData({ ...emailData, address: e.target.value })}
                            />
                        </div>
                        <div className="input-group">
                            <label className="input-label">Subject</label>
                            <input className="input-field" type="text" placeholder="Hello"
                                value={emailData.subject}
                                onChange={(e) => setQrData({ ...emailData, subject: e.target.value })}
                            />
                        </div>
                        <div className="input-group">
                            <label className="input-label">Body</label>
                            <textarea className="input-field" rows={3}
                                value={emailData.body}
                                onChange={(e) => setQrData({ ...emailData, body: e.target.value })}
                            />
                        </div>
                    </div>
                );
            case 'wifi':
                const wifiData = typeof qrData === 'object' ? qrData : { ssid: '', password: '', encryption: 'WPA/WPA2', hidden: false };
                return (
                    <div className="flex flex-col gap-2">
                        <div className="input-group">
                            <label className="input-label">Network Name (SSID)</label>
                            <input className="input-field" type="text" placeholder="Home WiFi"
                                value={wifiData.ssid}
                                onChange={(e) => setQrData({ ...wifiData, ssid: e.target.value })}
                            />
                        </div>
                        <div className="input-group">
                            <label className="input-label">Password</label>
                            <input className="input-field" type="text" placeholder="Password"
                                value={wifiData.password}
                                onChange={(e) => setQrData({ ...wifiData, password: e.target.value })}
                            />
                        </div>
                        <div className="input-group">
                            <label className="input-label">Encryption</label>
                            <select className="input-field" value={wifiData.encryption} onChange={(e) => setQrData({ ...wifiData, encryption: e.target.value })}>
                                <option value="WPA/WPA2">WPA/WPA2</option>
                                <option value="WEP">WEP</option>
                                <option value="nopass">None</option>
                            </select>
                        </div>
                    </div>
                );
            case 'phone':
                return (
                    <div className="input-group">
                        <label className="input-label">Phone Number</label>
                        <input className="input-field" type="tel" placeholder="+1234567890"
                            value={typeof qrData === 'string' ? qrData : ''}
                            onChange={(e) => setQrData(e.target.value)}
                        />
                    </div>
                );
            case 'whatsapp':
                const waData = typeof qrData === 'object' ? qrData : { phone: '', message: '' };
                return (
                    <div className="flex flex-col gap-2">
                        <div className="input-group">
                            <label className="input-label">WhatsApp Number</label>
                            <input className="input-field" type="tel" placeholder="+1234567890"
                                value={waData.phone}
                                onChange={(e) => setQrData({ ...waData, phone: e.target.value })}
                            />
                        </div>
                        <div className="input-group">
                            <label className="input-label">Message</label>
                            <textarea className="input-field" rows={3} placeholder="I'm interested..."
                                value={waData.message}
                                onChange={(e) => setQrData({ ...waData, message: e.target.value })}
                            />
                        </div>
                    </div>
                );
            default:
                return <p className="text-sm opacity-50">This type is under construction.</p>;
        }
    };

    return (
        <aside className="card p-4 flex flex-col" style={{ borderRadius: 0, borderRight: '1px solid hsl(var(--border))', minHeight: '100vh' }}>

            <div className="flex items-center justify-between mb-6 shrink-0">
                <div className="flex items-center gap-2">
                    <Icon.QrCode className="w-8 h-8 text-blue-500" />
                    <h1 className="font-bold text-xl">QR Forge</h1>
                </div>
                <button onClick={toggleTheme} className="btn card p-2" title="Toggle Theme">
                    {theme === 'light' ? <Icon.Moon size={18} /> : <Icon.Sun size={18} />}
                </button>
            </div>

            <div className="flex-1 space-y-6 pr-1">

                {/* 1. Type Selection */}
                <section>
                    <h3 className="text-sm font-bold opacity-50 mb-3 uppercase tracking-wider">Content Type</h3>
                    <div className="grid grid-cols-2 gap-2">
                        {['url', 'text', 'email', 'wifi', 'phone', 'whatsapp'].map(t => (
                            <button
                                key={t}
                                onClick={() => {
                                    setQrType(t);
                                    // Reset data to default for that type to avoid messy state
                                    if (t === 'url') setQrData('https://');
                                    else if (t === 'text') setQrData('');
                                    else if (t === 'email') setQrData({ address: '', subject: '', body: '' });
                                    else if (t === 'wifi') setQrData({ ssid: '', password: '', encryption: 'WPA/WPA2', hidden: false });
                                    else if (t === 'phone') setQrData('');
                                    else if (t === 'whatsapp') setQrData({ phone: '', message: '' });
                                }}
                                className={`btn justify-start ${qrType === t ? 'btn-primary' : 'card'}`}
                            >
                                {/* Icons could be mapped here */}
                                <span className="capitalize">{t}</span>
                            </button>
                        ))}
                    </div>
                </section>

                {/* 2. Input Fields */}
                <section>
                    <h3 className="text-sm font-bold opacity-50 mb-3 uppercase tracking-wider">Data</h3>
                    {renderTypeInputs()}
                </section>

                {/* 3. Customization */}
                <section>
                    <h3 className="text-sm font-bold opacity-50 mb-3 uppercase tracking-wider">Design</h3>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="input-group">
                            <label className="input-label">Foreground</label>
                            <div className="flex items-center gap-2">
                                <input type="color" className="h-10 w-10 p-0 border-0 rounded cursor-pointer"
                                    value={qrStyle.fgColor}
                                    onChange={(e) => handleStyleChange('fgColor', e.target.value)}
                                />
                                <span className="text-xs opacity-70">{qrStyle.fgColor}</span>
                            </div>
                        </div>
                        <div className="input-group">
                            <label className="input-label">Background</label>
                            <div className="flex items-center gap-2">
                                <input type="color" className="h-10 w-10 p-0 border-0 rounded cursor-pointer"
                                    value={qrStyle.bgColor}
                                    onChange={(e) => handleStyleChange('bgColor', e.target.value)}
                                />
                                <span className="text-xs opacity-70">{qrStyle.bgColor}</span>
                            </div>
                        </div>
                    </div>

                    <div className="input-group">
                        <label className="input-label">Error Correction</label>
                        <select className="input-field" value={qrStyle.level} onChange={(e) => handleStyleChange('level', e.target.value)}>
                            <option value="L">Low (7%)</option>
                            <option value="M">Medium (15%)</option>
                            <option value="Q">Quartile (25%)</option>
                            <option value="H">High (30%)</option>
                        </select>
                    </div>

                    <div className="input-group">
                        <label className="input-label">Size (px)</label>
                        <input className="w-full" type="range" min="128" max="512" step="32"
                            value={qrStyle.size}
                            onChange={(e) => handleStyleChange('size', parseInt(e.target.value))}
                        />
                        <div className="text-right text-xs opacity-50">{qrStyle.size}px</div>
                    </div>

                    <div className="input-group">
                        <label className="input-label">Logo Image</label>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            className="text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                            onChange={handleFileUpload}
                        />
                        {qrStyle.imageSettings.src && (
                            <div className="mt-2 flex items-center justify-between">
                                <img
                                    src={qrStyle.imageSettings.src}
                                    alt="Logo preview"
                                    className="object-contain border rounded bg-white"
                                    style={{ width: '64px', height: '64px' }}
                                />
                                <button onClick={() => {
                                    handleImageSettingsChange('src', '');
                                    if (fileInputRef.current) fileInputRef.current.value = '';
                                }} className="text-xs text-red-500 hover:underline">Remove</button>
                            </div>
                        )}
                    </div>

                    <div className="input-group">
                        <label className="input-label">Caption</label>
                        <input className="input-field" type="text" placeholder="Scan Me"
                            value={qrStyle.caption || ''}
                            onChange={(e) => handleStyleChange('caption', e.target.value)}
                        />
                    </div>
                </section>
            </div>

            <div className="pt-4 mt-auto shrink-0 border-t" style={{ borderColor: 'hsl(var(--border))' }}>
                <button
                    onClick={() => onGenerate && onGenerate()}
                    className="btn btn-primary w-full py-3 text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all"
                >
                    <Icon.Zap size={20} className="fill-current" /> GENERATE QR CODE
                </button>
            </div>
        </aside>
    );
};

export default Controls;
