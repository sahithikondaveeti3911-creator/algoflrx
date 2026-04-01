import React, { useEffect, useRef, useState } from 'react'
import QrScanner from 'qr-scanner'

interface QRCodeScannerProps {
    onScan: (data: string) => void
    onError?: (error: string) => void
    isOpen: boolean
    onClose: () => void
}

const QRCodeScanner: React.FC<QRCodeScannerProps> = ({ onScan, onError, isOpen, onClose }) => {
    const videoRef = useRef<HTMLVideoElement>(null)
    const scannerRef = useRef<QrScanner | null>(null)
    const [isScanning, setIsScanning] = useState(false)
    const [hasCamera, setHasCamera] = useState(true)

    useEffect(() => {
        if (!isOpen) return

        const initScanner = async () => {
            try {
                // Check if device has camera
                const cameras = await QrScanner.listCameras(true)
                if (cameras.length === 0) {
                    setHasCamera(false)
                    onError?.('No camera found on this device')
                    return
                }

                if (videoRef.current && !scannerRef.current) {
                    const qrScanner = new QrScanner(
                        videoRef.current,
                        (result) => {
                            // Extract URL from the QR code
                            const qrData = result.data
                            onScan(qrData)
                            // Optionally close scanner after successful scan
                            handleClose()
                        },
                        {
                            onDecodeError: (error) => {
                                // Silently ignore decode errors
                            },
                            maxScansPerSecond: 5,
                            preferredCamera: 'environment',
                        },
                    )

                    scannerRef.current = qrScanner
                    await qrScanner.start()
                    setIsScanning(true)
                }
            } catch (error) {
                const errorMsg = error instanceof Error ? error.message : 'Failed to initialize QR scanner'
                onError?.(errorMsg)
                setHasCamera(false)
            }
        }

        initScanner()

        return () => {
            if (scannerRef.current) {
                scannerRef.current.stop()
                scannerRef.current.destroy()
                scannerRef.current = null
                setIsScanning(false)
            }
        }
    }, [isOpen, onScan, onError])

    const handleClose = () => {
        if (scannerRef.current) {
            scannerRef.current.stop()
            scannerRef.current.destroy()
            scannerRef.current = null
            setIsScanning(false)
        }
        onClose()
    }

    if (!isOpen) return null

    return (
        <dialog
            id="qr_scanner_modal"
            className={`modal ${isOpen ? 'modal-open' : ''}`}
            style={{ display: isOpen ? 'block' : 'none' }}
        >
            <form method="dialog" className="modal-box max-w-md">
                <h3 className="font-bold text-xl mb-4">Scan Wallet QR Code</h3>

                {!hasCamera ? (
                    <div className="alert alert-error mb-4">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="stroke-current shrink-0 h-6 w-6"
                            fill="none"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l-2-2m0 0l-2-2m2 2l2-2m-2 2l-2 2m8-8l2 2m0 0l2-2m-2 2l2 2m-2-2l-2-2" />
                        </svg>
                        <span>Camera not available on this device</span>
                    </div>
                ) : (
                    <div>
                        <video
                            ref={videoRef}
                            style={{
                                width: '100%',
                                maxHeight: '400px',
                                borderRadius: '8px',
                                marginBottom: '16px',
                                backgroundColor: '#000',
                            }}
                        />
                        <div className="text-center mb-4">
                            <p className="text-sm text-gray-500">Point your camera at a QR code</p>
                        </div>
                    </div>
                )}

                <div className="modal-action">
                    <button className="btn" onClick={handleClose}>
                        Close
                    </button>
                </div>
            </form>
        </dialog>
    )
}

export default QRCodeScanner
