import React, { useRef, useEffect, useId } from 'react';

export function Modal({ title, subtitle, width = 560, onClose, children }) {
    const ref = useRef(null);
    const contentRef = useRef(null);
    const titleId = useId();

    useEffect(() => {
        function handleClickOutside(e) {
            if (ref.current && !ref.current.contains(e.target)) {
                onClose();
            }
        }
        function handleKeyDown(e) {
            if (e.key === 'Escape') {
                onClose();
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [onClose]);

    useEffect(() => {
        const overflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        const primeiroCampo = contentRef.current?.querySelector('input, select, textarea, button');
        primeiroCampo?.focus();
        return () => {
            document.body.style.overflow = overflow;
        };
    }, []);

    return (
        <div
            className="fixed inset-0 flex items-center justify-center z-50 p-4"
            style={{ background: 'rgba(50,26,7,0.45)', backdropFilter: 'blur(2px)' }}
        >
            <div
                ref={ref}
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                className="flex flex-col rounded-2xl shadow-2xl w-full overflow-hidden"
                style={{ background: '#faf6f0', border: '1px solid #e9d0aa', maxWidth: width, maxHeight: '90vh' }}
            >
                <div className="flex items-start justify-between gap-4 px-6 py-5 border-b flex-shrink-0" style={{ borderColor: '#e9d0aa' }}>
                    <div>
                        <h2 id={titleId} className="font-display text-xl font-semibold italic" style={{ color: '#321a07' }}>
                            {title}
                        </h2>
                        {subtitle && (
                            <p className="text-xs mt-1" style={{ color: '#a96e2c' }}>
                                {subtitle}
                            </p>
                        )}
                    </div>
                    <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full text-lg cursor-pointer transition-colors flex-shrink-0" style={{ color: '#a96e2c', background: '#f5e9d6' }} aria-label="Fechar">
                        ×
                    </button>
                </div>
                <div ref={contentRef} className="px-6 py-6 overflow-y-auto min-h-0">{children}</div>
            </div>
        </div>
    );
}
