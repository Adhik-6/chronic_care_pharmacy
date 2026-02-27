'use client';

import React, { useState } from 'react';
import { Prescription } from '@/types';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { pharmacyService } from '@/services/pharmacyService';
import { CheckCircle, AlertCircle, Pill, User, Clock } from 'lucide-react';
import toast from 'react-hot-toast';

interface DispenseModalProps {
    prescription: Prescription | null;
    onClose: () => void;
    onDispensed: (id: string) => void;
}

export default function DispenseModal({ prescription, onClose, onDispensed }: DispenseModalProps) {
    const [isLoading, setIsLoading] = useState(false);

    const handleDispense = async () => {
        if (!prescription) return;
        setIsLoading(true);
        try {
            await pharmacyService.dispensePrescription(prescription._id);
            toast.success(`Prescription for ${prescription.patientName} dispensed successfully!`, {
                icon: '✅',
                style: { borderLeft: '4px solid #22c55e', fontWeight: 500 },
            });
            onDispensed(prescription._id);
        } catch {
            toast.error('Failed to dispense prescription. Please try again.', {
                icon: '❌',
                style: { borderLeft: '4px solid #ef4444' },
            });
        } finally {
            setIsLoading(false);
        }
    };

    if (!prescription) return null;

    return (
        <Modal
            isOpen={!!prescription}
            onClose={onClose}
            title="Confirm Dispense"
            size="md"
            footer={
                <>
                    <Button variant="secondary" onClick={onClose} disabled={isLoading}>
                        Cancel
                    </Button>
                    <Button variant="primary" onClick={handleDispense} isLoading={isLoading}>
                        {isLoading ? 'Dispensing…' : 'Confirm Dispense'}
                    </Button>
                </>
            }
        >
            <div className="space-y-4">
                {/* Warning banner */}
                <div className="flex gap-3 p-3.5 bg-amber-50 border border-amber-200 rounded-lg">
                    <AlertCircle size={18} className="text-amber-500 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-amber-700 font-medium">
                        Please verify the patient&apos;s identity before dispensing.
                    </p>
                </div>

                {/* Patient Info */}
                <div className="grid grid-cols-2 gap-3">
                    <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                            <User size={11} /> Patient
                        </p>
                        <p className="text-sm font-semibold text-gray-900">{prescription.patientName}</p>
                        <p className="text-xs font-mono text-medical-blue mt-0.5">{prescription.patientUniqueId}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                            <Clock size={11} /> Date
                        </p>
                        <p className="text-sm font-semibold text-gray-900">
                            {new Date(prescription.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                        </p>
                        <div className="mt-0.5">
                            <Badge status={prescription.status} />
                        </div>
                    </div>
                </div>

                {/* Medicines */}
                <div>
                    <p className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-1.5">
                        <Pill size={14} className="text-medical-blue" /> Medicines ({prescription.medicines.length})
                    </p>
                    <div className="space-y-2">
                        {prescription.medicines.map((med, i) => (
                            <div key={i} className="flex items-start gap-3 p-3 bg-blue-50/50 border border-blue-100 rounded-lg">
                                <CheckCircle size={14} className="text-medical-blue mt-0.5 flex-shrink-0" />
                                <div>
                                    <p className="text-sm font-medium text-gray-900">{med.name}</p>
                                    <p className="text-xs text-gray-500">{med.dosage} · {med.frequency} · {med.duration}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {prescription.notes && (
                    <div className="p-3 bg-gray-50 rounded-lg">
                        <p className="text-xs text-gray-500 mb-1">Doctor&apos;s Notes</p>
                        <p className="text-sm text-gray-700">{prescription.notes}</p>
                    </div>
                )}
            </div>
        </Modal>
    );
}
