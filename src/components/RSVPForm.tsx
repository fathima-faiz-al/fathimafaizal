import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { weddingData } from '../data/weddingData';
import { GoldDivider, CornerFlourish } from './IslamicOrnament';
import {
  Send,
  CheckCircle,
  Users,
  Phone,
  MessageSquare,
  AlertCircle,
  List,
  Download,
  Trash2,
  X
} from 'lucide-react';

export interface RSVPRecord {
  id: string;
  name: string;
  phone: string;
  guestCount: number;
  attending: 'attending' | 'not-attending';
  message: string;
  timestamp: string;
}

const STORAGE_KEY = 'wedding_invitation_rsvps';

export const RSVPForm: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [guestCount, setGuestCount] = useState(1);
  const [attending, setAttending] = useState<'attending' | 'not-attending'>('attending');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<RSVPRecord | null>(null);

  // Family admin guest list viewer state
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [rsvpRecords, setRsvpRecords] = useState<RSVPRecord[]>([]);

  // Load existing RSVPs from localStorage
  const loadRecords = () => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (data) {
        setRsvpRecords(JSON.parse(data));
      }
    } catch (e) {
      console.warn('Could not read RSVPs from localStorage:', e);
    }
  };

  useEffect(() => {
    loadRecords();
  }, []);

  const validate = (): boolean => {
    const errs: { [key: string]: string } = {};

    if (!name.trim()) {
      errs.name = 'Please provide your full name.';
    } else if (name.trim().length < 2) {
      errs.name = 'Name must be at least 2 characters long.';
    }

    if (attending === 'attending') {
      if (guestCount < 1 || guestCount > weddingData.rsvp.maxGuestsPerSubmission) {
        errs.guestCount = `Please select between 1 and ${weddingData.rsvp.maxGuestsPerSubmission} guests.`;
      }
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setIsSubmitting(true);

    const newRecord: RSVPRecord = {
      id: `rsvp_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      name: name.trim(),
      phone: phone.trim(),
      guestCount: attending === 'attending' ? Number(guestCount) : 0,
      attending,
      message: message.trim(),
      timestamp: new Date().toISOString(),
    };

    try {
      const existing: RSVPRecord[] = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      const updated = [newRecord, ...existing];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setRsvpRecords(updated);

      setTimeout(() => {
        setIsSubmitting(false);
        setSubmittedData(newRecord);

        // Confetti burst for joyful response
        if (attending === 'attending') {
          confetti({
            particleCount: 80,
            spread: 90,
            origin: { y: 0.7 },
            colors: ['#D4AF37', '#871627', '#F5E6B3', '#C5A059'],
          });
        }
      }, 600);
    } catch (error) {
      console.error('Failed to save RSVP:', error);
      setIsSubmitting(false);
      setErrors({ form: 'An error occurred while saving your RSVP. Please try again.' });
    }
  };

  const handleResetForm = () => {
    setName('');
    setPhone('');
    setGuestCount(1);
    setAttending('attending');
    setMessage('');
    setErrors({});
    setSubmittedData(null);
  };

  const handleExportCsv = () => {
    if (rsvpRecords.length === 0) return;

    const headers = ['ID', 'Name', 'Phone', 'Attendance', 'Guest Count', 'Personal Message', 'Submission Date'];
    const rows = rsvpRecords.map((r) => [
      `"${r.id}"`,
      `"${r.name.replace(/"/g, '""')}"`,
      `"${r.phone}"`,
      `"${r.attending}"`,
      r.guestCount,
      `"${r.message.replace(/"/g, '""')}"`,
      `"${new Date(r.timestamp).toLocaleString()}"`,
    ]);

    const csvContent = [headers.join(','), ...rows.map((row) => row.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `Wedding_RSVPs_Fatima_Zayan_${Date.now()}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const handleClearRecords = () => {
    if (window.confirm('Are you sure you want to clear all stored RSVP records from local storage?')) {
      localStorage.removeItem(STORAGE_KEY);
      setRsvpRecords([]);
    }
  };

  const totalAttendingGuests = rsvpRecords
    .filter((r) => r.attending === 'attending')
    .reduce((sum, r) => sum + r.guestCount, 0);

  return (
    <section
      id="rsvp"
      className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-ivory-100 via-ivory-50 to-ivory-100 text-stone-800 overflow-hidden"
    >
      <CornerFlourish position="top-left" className="absolute top-6 left-6 w-20 h-20 text-gold-500/40" />
      <CornerFlourish position="top-right" className="absolute top-6 right-6 w-20 h-20 text-gold-500/40" />

      <div className="max-w-4xl mx-auto">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs sm:text-sm font-cinzel tracking-[0.25em] text-burgundy-800 uppercase font-semibold">
            Celebrate With Us
          </p>
          <h2 className="font-cinzel text-3xl sm:text-4xl lg:text-5xl font-bold text-burgundy-950 mt-2">
            Confirm Your Attendance (RSVP)
          </h2>
          <p className="font-amiri text-lg sm:text-xl text-gold-700 mt-1">
            تَأْكِيدُ الحُضُورِ وَالدَّعْوَة
          </p>
          <GoldDivider className="my-4" />
          <p className="font-serif italic text-sm sm:text-base text-stone-600">
            Kindly confirm your presence by{' '}
            <span className="font-semibold text-burgundy-900 font-cinzel">{weddingData.rsvp.deadline}</span>{' '}
            to help our family prepare to welcome you with heartfelt hospitality.
          </p>
        </div>

        {/* Form Container */}
        <div className="relative rounded-3xl bg-white p-6 sm:p-10 shadow-2xl border-2 border-gold-400 max-w-2xl mx-auto">
          {submittedData ? (
            /* Submission Success State */
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-burgundy-50 border-2 border-gold-400 text-burgundy-800 flex items-center justify-center mx-auto shadow-gold-sm">
                <CheckCircle className="w-8 h-8 text-gold-600" />
              </div>

              <span className="inline-block text-xs font-cinzel tracking-widest uppercase text-gold-700 bg-gold-100 px-3 py-1 rounded-full border border-gold-300">
                Response Received
              </span>

              <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-burgundy-950">
                Jazakallahu Khairan, {submittedData.name}!
              </h3>

              <p className="font-amiri text-lg text-gold-700">
                شُكْرًا لَكُمْ عَلَى تَأْكِيدِ الحُضُور
              </p>

              <div className="bg-ivory-100/90 rounded-2xl p-4 border border-gold-300 text-sm font-serif text-stone-700 max-w-md mx-auto text-left space-y-1.5">
                <p>
                  <span className="font-semibold font-cinzel text-burgundy-900">Attendance: </span>
                  <span className={submittedData.attending === 'attending' ? 'text-green-700 font-medium' : 'text-stone-600'}>
                    {submittedData.attending === 'attending' ? 'Delightfully Attending' : 'Regretfully Unable to Attend'}
                  </span>
                </p>
                {submittedData.attending === 'attending' && (
                  <p>
                    <span className="font-semibold font-cinzel text-burgundy-900">Guest Count: </span>
                    {submittedData.guestCount} {submittedData.guestCount === 1 ? 'Guest' : 'Guests'}
                  </p>
                )}
                {submittedData.message && (
                  <p className="italic text-xs text-stone-600 pt-1">
                    "{submittedData.message}"
                  </p>
                )}
              </div>

              <p className="font-serif italic text-xs sm:text-sm text-stone-600 max-w-md mx-auto">
                "May Allah bless you and reward your warm intentions with goodness."
              </p>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleResetForm}
                  className="px-6 py-2.5 rounded-full bg-burgundy-900 hover:bg-burgundy-950 text-gold-200 font-cinzel text-xs font-semibold tracking-wider transition-colors cursor-pointer"
                >
                  Submit Another Response
                </button>
              </div>
            </div>
          ) : (
            /* Active RSVP Input Form */
            <form onSubmit={handleSubmit} className="space-y-6">
              {errors.form && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-300 text-red-800 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errors.form}</span>
                </div>
              )}

              {/* Guest Full Name */}
              <div>
                <label htmlFor="rsvp-name" className="block text-xs font-cinzel font-semibold tracking-wider text-burgundy-900 uppercase mb-1.5">
                  Your Full Name <span className="text-burgundy-600">*</span>
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors({ ...errors, name: '' });
                  }}
                  placeholder="e.g. Tariq & Family"
                  className={`w-full px-4 py-3 rounded-xl border ${
                    errors.name ? 'border-red-500 bg-red-50/50' : 'border-gold-300 bg-ivory-50/60 focus:border-gold-500'
                  } focus:outline-none focus:ring-2 focus:ring-gold-400/40 text-stone-900 text-sm font-serif transition-colors`}
                />
                {errors.name && (
                  <p className="text-red-600 text-xs mt-1 font-serif">{errors.name}</p>
                )}
              </div>

              {/* Phone Number (Optional) */}
              <div>
                <label htmlFor="rsvp-phone" className="block text-xs font-cinzel font-semibold tracking-wider text-burgundy-900 uppercase mb-1.5">
                  Phone Number (Optional)
                </label>
                <div className="relative">
                  <input
                    id="rsvp-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +91 98765 43210"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gold-300 bg-ivory-50/60 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-400/40 text-stone-900 text-sm font-serif transition-colors"
                  />
                  <Phone className="w-4 h-4 text-gold-600 absolute left-3.5 top-1/2 transform -translate-y-1/2" />
                </div>
              </div>

              {/* Attendance Choice */}
              <div>
                <span className="block text-xs font-cinzel font-semibold tracking-wider text-burgundy-900 uppercase mb-2">
                  Will You Be Attending? <span className="text-burgundy-600">*</span>
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label
                    className={`flex items-center gap-3 p-3.5 rounded-xl border-2 cursor-pointer transition-all ${
                      attending === 'attending'
                        ? 'border-gold-500 bg-gold-50/80 shadow-gold-sm text-burgundy-950 font-semibold'
                        : 'border-stone-200 hover:border-gold-300 text-stone-600'
                    }`}
                  >
                    <input
                      type="radio"
                      name="attending"
                      value="attending"
                      checked={attending === 'attending'}
                      onChange={() => setAttending('attending')}
                      className="accent-burgundy-800 w-4 h-4"
                    />
                    <span className="text-xs font-cinzel tracking-wider">
                      Joyfully Attending
                    </span>
                  </label>

                  <label
                    className={`flex items-center gap-3 p-3.5 rounded-xl border-2 cursor-pointer transition-all ${
                      attending === 'not-attending'
                        ? 'border-stone-400 bg-stone-100 text-stone-900 font-semibold'
                        : 'border-stone-200 hover:border-gold-300 text-stone-600'
                    }`}
                  >
                    <input
                      type="radio"
                      name="attending"
                      value="not-attending"
                      checked={attending === 'not-attending'}
                      onChange={() => setAttending('not-attending')}
                      className="accent-burgundy-800 w-4 h-4"
                    />
                    <span className="text-xs font-cinzel tracking-wider">
                      Regretfully Cannot Attend
                    </span>
                  </label>
                </div>
              </div>

              {/* Number of Guests (Only if attending) */}
              {attending === 'attending' && (
                <div>
                  <label htmlFor="rsvp-guests" className="block text-xs font-cinzel font-semibold tracking-wider text-burgundy-900 uppercase mb-1.5">
                    Number of Guests Attending (Including You)
                  </label>
                  <div className="relative">
                    <select
                      id="rsvp-guests"
                      value={guestCount}
                      onChange={(e) => setGuestCount(Number(e.target.value))}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-gold-300 bg-ivory-50/60 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-400/40 text-stone-900 text-sm font-serif appearance-none cursor-pointer"
                    >
                      {Array.from({ length: weddingData.rsvp.maxGuestsPerSubmission }, (_, i) => i + 1).map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? 'Guest (Self)' : `Guests`}
                        </option>
                      ))}
                    </select>
                    <Users className="w-4 h-4 text-gold-600 absolute left-3.5 top-1/2 transform -translate-y-1/2 pointer-events-none" />
                  </div>
                  {errors.guestCount && (
                    <p className="text-red-600 text-xs mt-1 font-serif">{errors.guestCount}</p>
                  )}
                </div>
              )}

              {/* Personal Dua / Message */}
              <div>
                <label htmlFor="rsvp-message" className="block text-xs font-cinzel font-semibold tracking-wider text-burgundy-900 uppercase mb-1.5">
                  Prayers & Warm Wishes for the Newlyweds (Optional)
                </label>
                <div className="relative">
                  <textarea
                    id="rsvp-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your Dua or congratulatory note..."
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gold-300 bg-ivory-50/60 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-400/40 text-stone-900 text-sm font-serif resize-none"
                  />
                  <MessageSquare className="w-4 h-4 text-gold-600 absolute left-3.5 top-3.5" />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                id="submit-rsvp-btn"
                className="w-full inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-gradient-to-r from-burgundy-900 via-burgundy-800 to-burgundy-900 hover:from-burgundy-800 hover:to-burgundy-950 text-gold-200 font-cinzel font-bold text-sm tracking-widest rounded-full border-2 border-gold-400 shadow-gold-md hover:shadow-gold-lg transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Recording Your RSVP...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-gold-400" />
                    <span>SEND RSVP CONFIRMATION</span>
                  </>
                )}
              </button>
            </form>
          )}

          {/* Family Contact Coordinates */}
          <div className="mt-8 pt-6 border-t border-gold-200/80 text-center">
            <p className="text-xs font-cinzel text-burgundy-900 font-semibold uppercase tracking-wider mb-2">
              For Questions or Travel Assistance:
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-serif text-stone-600">
              {weddingData.rsvp.contactPersons.map((contact) => (
                <div key={contact.name} className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-gold-600" />
                  <span className="font-semibold text-stone-800">{contact.name}</span>
                  <span className="text-stone-400">({contact.relationship}):</span>
                  <a href={`tel:${contact.phone}`} className="text-burgundy-800 hover:underline">
                    {contact.phone}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Family Guest List & Export Tool Trigger */}
        <div className="mt-8 text-center">
          <button
            onClick={() => {
              loadRecords();
              setShowAdminModal(true);
            }}
            id="view-guest-list-btn"
            className="inline-flex items-center gap-2 text-xs font-cinzel text-stone-600 hover:text-burgundy-900 bg-white border border-gold-300 px-4 py-2 rounded-full shadow-sm hover:shadow transition-all cursor-pointer"
          >
            <List className="w-3.5 h-3.5 text-gold-600" />
            <span>Family Guest List & Responses ({rsvpRecords.length} recorded)</span>
          </button>
        </div>
      </div>

      {/* Family Guest List Review Modal */}
      {showAdminModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[85vh] flex flex-col shadow-2xl border-2 border-gold-400 overflow-hidden">
            {/* Modal Header */}
            <div className="bg-burgundy-950 text-gold-200 px-6 py-4 flex items-center justify-between border-b border-gold-400">
              <div>
                <h3 className="font-cinzel text-lg font-bold text-gold-100">
                  Guest Responses & Attendance Overview
                </h3>
                <p className="text-xs font-serif text-stone-300">
                  Total Responses: {rsvpRecords.length} • Total Confirmed Guests: {totalAttendingGuests}
                </p>
              </div>
              <button
                onClick={() => setShowAdminModal(false)}
                className="p-1 rounded-full text-gold-300 hover:text-white hover:bg-burgundy-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body / Table */}
            <div className="p-6 overflow-y-auto flex-1">
              {rsvpRecords.length === 0 ? (
                <div className="text-center py-10 text-stone-500 font-serif">
                  <Users className="w-10 h-10 mx-auto text-stone-300 mb-2" />
                  <p>No RSVPs received yet. Submissions made via the form will appear here automatically.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {rsvpRecords.map((record) => (
                    <div
                      key={record.id}
                      className="p-3.5 rounded-xl border border-stone-200 bg-stone-50 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-stone-900 font-cinzel text-sm">
                            {record.name}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase ${
                              record.attending === 'attending'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-stone-200 text-stone-700'
                            }`}
                          >
                            {record.attending === 'attending' ? `${record.guestCount} Attending` : 'Declined'}
                          </span>
                        </div>
                        {record.phone && <p className="text-stone-500">Phone: {record.phone}</p>}
                        {record.message && (
                          <p className="italic text-stone-600 font-serif pt-1">"{record.message}"</p>
                        )}
                      </div>
                      <span className="text-[10px] text-stone-400 shrink-0">
                        {new Date(record.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Modal Actions Footer */}
            <div className="p-4 bg-stone-100 border-t border-stone-200 flex items-center justify-between gap-3">
              <button
                onClick={handleClearRecords}
                className="inline-flex items-center gap-1.5 text-xs text-red-700 hover:text-red-900 font-serif cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Reset Local Data</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleExportCsv}
                  disabled={rsvpRecords.length === 0}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-burgundy-900 hover:bg-burgundy-950 text-gold-200 font-cinzel text-xs font-semibold tracking-wider cursor-pointer disabled:opacity-50"
                >
                  <Download className="w-3.5 h-3.5 text-gold-400" />
                  <span>Export to Excel / CSV</span>
                </button>
                <button
                  onClick={() => setShowAdminModal(false)}
                  className="px-4 py-2 rounded-full bg-stone-300 hover:bg-stone-400 text-stone-800 font-cinzel text-xs font-semibold cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
