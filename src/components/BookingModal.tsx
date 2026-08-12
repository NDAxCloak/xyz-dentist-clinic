import React, { useState, useEffect } from 'react';
import { X, Calendar as CalendarIcon, Clock, CheckCircle2, Sparkles, User, Mail, Phone, ShieldCheck, Ticket } from 'lucide-react';
import { PRACTICE_INFO, SERVICES_DATA } from '../data/dentistData';
import { BookingFormData, AppointmentTicketConfirmation } from '../types';
import { TicketCard } from './TicketCard';

interface BookingModalProps {
  isOpen: boolean;
  initialVisitType?: string;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  initialVisitType,
  onClose
}) => {
  const [step, setStep] = useState<'form' | 'confirmation'>('form');
  const [formData, setFormData] = useState<BookingFormData>({
    visitType: initialVisitType || 'New Patient Exam & Cleaning',
    preferredDate: '',
    preferredTimeOfDay: 'morning',
    fullName: '',
    email: '',
    phone: '',
    isNewPatient: true,
    insuranceProvider: '',
    notesOrAnxieties: ''
  });

  const [confirmationTicket, setConfirmationTicket] = useState<AppointmentTicketConfirmation | null>(null);

  useEffect(() => {
    if (initialVisitType) {
      setFormData(prev => ({ ...prev, visitType: initialVisitType }));
    }
  }, [initialVisitType]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Generate confirmation ticket stub details
    const randomTicketNum = `OL-TICK-${Math.floor(100000 + Math.random() * 900000)}`;
    const ticket: AppointmentTicketConfirmation = {
      ticketNumber: randomTicketNum,
      patientName: formData.fullName || 'Valued Patient',
      visitType: formData.visitType,
      date: formData.preferredDate || 'Upcoming Selected Date',
      timeOfDay: formData.preferredTimeOfDay === 'morning' ? 'Morning Window (8am - 12pm)' : 'Afternoon Window (1pm - 5pm)',
      doctorName: PRACTICE_INFO.doctorName,
      location: PRACTICE_INFO.address,
      qrCodeSeed: randomTicketNum
    };

    setConfirmationTicket(ticket);
    setStep('confirmation');
  };

  const handleReset = () => {
    setStep('form');
    setConfirmationTicket(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1D2B39]/70 backdrop-blur-sm animate-fadeIn">
      <div
        className="bg-[#F7F3EC] text-[#1D2B39] rounded-2xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border-2 border-[#1D2B39]/20 relative p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#1D2B39]/60 hover:text-[#1D2B39] bg-white hover:bg-black/5 rounded-full transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {step === 'form' ? (
          <div>
            {/* Form Header */}
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-[#E0A83E] text-[#1D2B39] text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-md">
                SOLO PRACTICE APPOINTMENT TICKET
              </span>
            </div>

            <h2 className="font-serif text-3xl font-bold text-[#1D2B39] mb-2">
              Reserve Your Time with Dr. Vance
            </h2>

            <p className="text-sm text-[#1D2B39]/75 mb-6">
              We reserve generous 60-minute blocks so you are never rushed. Select your preferred options below.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Visit Type Selector */}
              <div>
                <label className="block text-xs font-mono font-bold uppercase text-[#1D2B39] mb-1.5">
                  1. Select Visit Type
                </label>
                <select
                  value={formData.visitType}
                  onChange={(e) => setFormData({ ...formData, visitType: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-[#1D2B39]/20 rounded-xl text-sm font-medium text-[#1D2B39] focus:outline-none focus:border-[#E0A83E]"
                  required
                >
                  <option value="New Patient Exam & Cleaning">New Patient Exam & Cleaning (60 min)</option>
                  <option value="Routine Hygiene Checkup">Routine Hygiene Checkup (45 min)</option>
                  <option value="Same-Day Emergency Relief">Same-Day Emergency Relief (45 min)</option>
                  <option value="Whitening & Veneer Consultation">Whitening & Cosmetic Consult (30 min)</option>
                  <option value="Invisalign 3D Scan Evaluation">Invisalign 3D Scan Evaluation (30 min)</option>
                  <option value="Restorative Filling or Crown Check">Restorative Filling / Crown Check (60 min)</option>
                </select>
              </div>

              {/* Date & Time Window */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-[#1D2B39] mb-1.5">
                    2. Preferred Date
                  </label>
                  <input
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-[#1D2B39]/20 rounded-xl text-sm font-medium text-[#1D2B39] focus:outline-none focus:border-[#E0A83E]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-[#1D2B39] mb-1.5">
                    Time Window
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, preferredTimeOfDay: 'morning' })}
                      className={`px-3 py-3 rounded-xl border text-xs font-bold transition-all ${
                        formData.preferredTimeOfDay === 'morning'
                          ? 'bg-[#1D2B39] text-[#E0A83E] border-[#1D2B39]'
                          : 'bg-white text-[#1D2B39] border-[#1D2B39]/20'
                      }`}
                    >
                      Morning (8am–12pm)
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, preferredTimeOfDay: 'afternoon' })}
                      className={`px-3 py-3 rounded-xl border text-xs font-bold transition-all ${
                        formData.preferredTimeOfDay === 'afternoon'
                          ? 'bg-[#1D2B39] text-[#E0A83E] border-[#1D2B39]'
                          : 'bg-white text-[#1D2B39] border-[#1D2B39]/20'
                      }`}
                    >
                      Afternoon (1pm–5pm)
                    </button>
                  </div>
                </div>
              </div>

              {/* Patient Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-[#1D2B39] mb-1.5">
                    3. Your Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Sarah Connor"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-[#1D2B39]/20 rounded-xl text-sm font-medium text-[#1D2B39] focus:outline-none focus:border-[#E0A83E]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-[#1D2B39] mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="(555) 000-0000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-[#1D2B39]/20 rounded-xl text-sm font-medium text-[#1D2B39] focus:outline-none focus:border-[#E0A83E]"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-[#1D2B39] mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="sarah@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-[#1D2B39]/20 rounded-xl text-sm font-medium text-[#1D2B39] focus:outline-none focus:border-[#E0A83E]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-bold uppercase text-[#1D2B39] mb-1.5">
                    Dental Insurance Plan
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Delta Dental PPO / Self-Pay"
                    value={formData.insuranceProvider}
                    onChange={(e) => setFormData({ ...formData, insuranceProvider: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-[#1D2B39]/20 rounded-xl text-sm font-medium text-[#1D2B39] focus:outline-none focus:border-[#E0A83E]"
                  />
                </div>
              </div>

              {/* Special Comfort Notes / Anxiety */}
              <div>
                <label className="block text-xs font-mono font-bold uppercase text-[#1D2B39] mb-1.5">
                  Comfort Preferences or Anxiety Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Let Dr. Vance know if you have dental anxiety, sensitive teeth, or need warm blankets/headphones..."
                  value={formData.notesOrAnxieties}
                  onChange={(e) => setFormData({ ...formData, notesOrAnxieties: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-[#1D2B39]/20 rounded-xl text-sm font-medium text-[#1D2B39] focus:outline-none focus:border-[#E0A83E]"
                />
              </div>

              {/* Guarantee Note */}
              <div className="bg-[#7C9A82]/15 p-3 rounded-xl border border-[#7C9A82]/30 flex items-center gap-2.5 text-xs text-[#5F7A65] font-medium">
                <ShieldCheck className="w-4 h-4 text-[#7C9A82] shrink-0" />
                <span>Our promise: Dr. Vance will personally review your request and confirm your time within 2 hours.</span>
              </div>

              {/* Action */}
              <button
                type="submit"
                className="w-full bg-[#E0A83E] hover:bg-[#C8932C] text-[#1D2B39] font-bold text-base py-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 active:scale-98"
              >
                <Ticket className="w-5 h-5" />
                <span>Generate Appointment Ticket</span>
              </button>

            </form>
          </div>
        ) : (
          /* Confirmation Ticket View */
          <div className="text-center py-2 space-y-6">
            
            <div className="w-16 h-16 rounded-full bg-[#7C9A82]/20 text-[#5F7A65] flex items-center justify-center mx-auto mb-2">
              <CheckCircle2 className="w-10 h-10 text-[#7C9A82]" />
            </div>

            <h2 className="font-serif text-3xl font-bold text-[#1D2B39]">
              Appointment Reserved!
            </h2>

            <p className="text-sm text-[#1D2B39]/80 max-w-md mx-auto">
              Thank you, <strong className="text-[#1D2B39] font-bold">{confirmationTicket?.patientName}</strong>. Your appointment request ticket has been generated and sent to Dr. Vance's desk.
            </p>

            {/* Generated Perforated Ticket Stub Card */}
            <div className="text-left my-6 max-w-lg mx-auto">
              <TicketCard
                headerBadge="CONFIRMED ADMISSION TICKET"
                subHeader={confirmationTicket?.ticketNumber}
                variant="navy"
                parentBgColor="bg-[#F7F3EC]"
                className="shadow-xl"
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-start border-b border-white/10 pb-3">
                    <div>
                      <span className="text-[10px] font-mono uppercase text-[#E0A83E] font-bold block">Patient Name</span>
                      <span className="font-serif text-xl font-bold text-white">{confirmationTicket?.patientName}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] font-mono uppercase text-[#E0A83E] font-bold block">Doctor</span>
                      <span className="text-xs font-bold text-white">{confirmationTicket?.doctorName}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-[10px] font-mono uppercase text-[#F7F3EC]/60 block">Visit Reason</span>
                      <span className="font-bold text-[#F7F3EC]">{confirmationTicket?.visitType}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase text-[#F7F3EC]/60 block">Requested Window</span>
                      <span className="font-bold text-[#F7F3EC]">{confirmationTicket?.timeOfDay}</span>
                    </div>
                  </div>

                  <div className="border-t border-dashed border-white/20 pt-3 text-xs text-[#F7F3EC]/80">
                    <span className="text-[10px] font-mono uppercase text-[#E0A83E] block mb-0.5">Location</span>
                    <p className="font-medium">{confirmationTicket?.location}</p>
                  </div>
                </div>
              </TicketCard>
            </div>

            <p className="text-xs text-[#1D2B39]/60 font-mono">
              We have dispatched a confirmation SMS and digital medical intake form to <strong className="text-[#1D2B39]">{formData.email}</strong>.
            </p>

            <button
              onClick={handleReset}
              className="bg-[#1D2B39] text-[#F7F3EC] hover:bg-[#2A3D50] font-bold text-sm px-8 py-3 rounded-xl transition-all"
            >
              Done & Return to Website
            </button>

          </div>
        )}

      </div>
    </div>
  );
};
