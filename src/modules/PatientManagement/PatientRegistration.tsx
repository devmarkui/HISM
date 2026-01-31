import React, { useMemo, useState } from 'react';
import {
  CreditCard,
  Fingerprint,
  Pill,
  Printer,
  QrCode,
  Search,
  Scissors,
  Stethoscope,
  TestTube,
  Trash2,
  User,
  Wrench,
} from 'lucide-react';
import type { User as UserType } from '../../App';
import { canCreate } from '../../config/permissions';
import { generatePatientId } from './Registration/registrationUtils';

interface PatientRegistrationProps {
  user: UserType;
}

type ServiceLine = {
  id: string;
  category: string;
  name: string;
  description?: string;
  cost: number;
  qty: number;
  isLab: boolean;
};

type ServiceItem = {
  category: string;
  name: string;
  description?: string;
  cost: number;
  isLab: boolean;
  keywords: string[];
};

const serviceCategories = [
  { id: 'Consultation', label: 'Consultation', icon: Stethoscope },
  { id: 'Laboratory Tests', label: 'Laboratory Tests', icon: TestTube },
  { id: 'Pharmacy', label: 'Pharmacy', icon: Pill },
  { id: 'Procedures', label: 'Procedures', icon: Wrench },
  { id: 'Surgeries', label: 'Surgeries', icon: Scissors },
  { id: 'Other Services', label: 'Other Services', icon: CreditCard },
];

const baseServices: ServiceItem[] = [
  {
    category: 'Consultation',
    name: 'General Consultation',
    description: 'Initial assessment and vitals',
    cost: 25,
    isLab: false,
    keywords: ['consult', 'general', 'opd'],
  },
  {
    category: 'Consultation',
    name: 'Follow-up Consultation',
    description: 'Doctor follow-up',
    cost: 15,
    isLab: false,
    keywords: ['follow', 'review'],
  },
  {
    category: 'Laboratory Tests',
    name: 'CBC',
    description: 'Complete blood count',
    cost: 20,
    isLab: true,
    keywords: ['cbc', 'blood', 'count'],
  },
  {
    category: 'Laboratory Tests',
    name: 'Blood Sugar',
    description: 'FBS/Random sugar',
    cost: 12,
    isLab: true,
    keywords: ['sugar', 'glucose'],
  },
  {
    category: 'Laboratory Tests',
    name: 'LFT',
    description: 'Liver function',
    cost: 35,
    isLab: true,
    keywords: ['liver', 'lft'],
  },
  {
    category: 'Pharmacy',
    name: 'Medication Pack',
    description: 'Standard medication',
    cost: 45,
    isLab: false,
    keywords: ['pharmacy', 'medication'],
  },
  {
    category: 'Procedures',
    name: 'ECG',
    description: 'Electrocardiogram',
    cost: 18,
    isLab: false,
    keywords: ['ecg', 'heart'],
  },
  {
    category: 'Surgeries',
    name: 'Minor Procedure',
    description: 'Outpatient procedure',
    cost: 140,
    isLab: false,
    keywords: ['minor', 'procedure'],
  },
  {
    category: 'Other Services',
    name: 'Injection',
    description: 'Injection service',
    cost: 8,
    isLab: false,
    keywords: ['inject', 'shot'],
  },
];

const extraServices: ServiceItem[] = Array.from({ length: 36 }).map((_, index) => {
  const group = serviceCategories[index % serviceCategories.length].id;
  return {
    category: group,
    name: `${group} Service ${index + 1}`,
    description: 'Auto-generated service entry',
    cost: 10 + ((index * 7) % 45),
    isLab: group === 'Laboratory Tests',
    keywords: [group.toLowerCase(), `service${index + 1}`, 'general'],
  };
});

const serviceDataset = [...baseServices, ...extraServices];

function highlightMatch(text: string, query: string) {
  if (!query) return text;
  const lowerText = text.toLowerCase();
  const lowerQuery = query.toLowerCase();
  const index = lowerText.indexOf(lowerQuery);
  if (index === -1) return text;
  return (
    <>
      {text.slice(0, index)}
      <span className="bg-yellow-100 text-gray-900">
        {text.slice(index, index + query.length)}
      </span>
      {text.slice(index + query.length)}
    </>
  );
}

function PatientHeaderPanel({
  patientId,
  phone,
  setPhone,
  fullName,
  setFullName,
  age,
  setAge,
  gender,
  setGender,
  visitType,
  setVisitType,
  doctorId,
  setDoctorId,
  notes,
  setNotes,
}: {
  patientId: string;
  phone: string;
  setPhone: (value: string) => void;
  fullName: string;
  setFullName: (value: string) => void;
  age: string;
  setAge: (value: string) => void;
  gender: string;
  setGender: (value: string) => void;
  visitType: string;
  setVisitType: (value: string) => void;
  doctorId: string;
  setDoctorId: (value: string) => void;
  notes: string;
  setNotes: (value: string) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-4 text-sm">
      <div>
        <label className="text-xs font-medium text-gray-600">Patient ID</label>
        <input className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2" value={patientId} readOnly />
      </div>
      <div>
        <label className="text-xs font-medium text-gray-600">Phone</label>
        <input
          className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Phone number"
        />
      </div>
      <div className="col-span-2">
        <label className="text-xs font-medium text-gray-600">Search Patient</label>
        <input className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2" placeholder="ID / Barcode / QR / Phone / Name" />
        <div className="mt-2 flex flex-wrap gap-2">
          <button className="inline-flex items-center gap-1 rounded-lg bg-gray-100 px-3 py-1.5 text-xs hover:bg-gray-200">
            <Search className="h-3 w-3" />
            Scan Barcode
          </button>
          <button className="inline-flex items-center gap-1 rounded-lg bg-gray-100 px-3 py-1.5 text-xs hover:bg-gray-200">
            <QrCode className="h-3 w-3" />
            Scan QR
          </button>
          <button className="inline-flex items-center gap-1 rounded-lg bg-gray-100 px-3 py-1.5 text-xs hover:bg-gray-200">
            <Fingerprint className="h-3 w-3" />
            Fingerprint
          </button>
        </div>
      </div>
      <input className="rounded-lg border border-gray-300 px-3 py-2" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Full Name" />
      <input className="rounded-lg border border-gray-300 px-3 py-2" value={age} onChange={(e) => setAge(e.target.value)} placeholder="Age" />
      <select className="rounded-lg border border-gray-300 px-3 py-2" value={gender} onChange={(e) => setGender(e.target.value)}>
        <option value="male">Male</option>
        <option value="female">Female</option>
        <option value="other">Other</option>
      </select>
      <input className="rounded-lg border border-gray-300 px-3 py-2" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone" />
      <input className="col-span-2 rounded-lg border border-gray-300 px-3 py-2" placeholder="Address" />
      <input className="rounded-lg border border-gray-300 px-3 py-2" placeholder="NIC" />
      <select className="rounded-lg border border-gray-300 px-3 py-2" value={visitType} onChange={(e) => setVisitType(e.target.value)}>
        <option>OPD</option>
        <option>IPD</option>
        <option>Lab</option>
        <option>Pharmacy</option>
      </select>
      <select className="rounded-lg border border-gray-300 px-3 py-2" value={doctorId} onChange={(e) => setDoctorId(e.target.value)} disabled={visitType !== 'OPD'}>
        <option value="">Select Doctor</option>
        <option>Dr. Michael Chen</option>
        <option>Dr. Aisha Rahman</option>
        <option>Dr. Noah Silva</option>
      </select>
      <textarea className="col-span-2 h-20 rounded-lg border border-gray-300 px-3 py-2" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Notes" />
    </div>
  );
}

function ServiceCategoryDropdown({
  category,
  setCategory,
}: {
  category: string;
  setCategory: (value: string) => void;
}) {
  const current = serviceCategories.find((item) => item.id === category);
  const CurrentIcon = current?.icon || Stethoscope;

  return (
    <div className="flex items-center gap-2">
      <CurrentIcon className="h-4 w-4 text-blue-600" />
      <select
        className="w-full rounded-lg border px-3 py-2 text-sm"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        {serviceCategories.map((item) => (
          <option key={item.id} value={item.id}>
            {item.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function KeywordServiceSearch({
  category,
  query,
  setQuery,
  suggestions,
  onAdd,
}: {
  category: string;
  query: string;
  setQuery: (value: string) => void;
  suggestions: ServiceItem[];
  onAdd: (item: ServiceItem, qty: number) => void;
}) {
  const [highlightIndex, setHighlightIndex] = useState(0);
  const [qtyMap, setQtyMap] = useState<Record<string, number>>({});

  return (
    <div className="space-y-3">
      <input
        className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
        placeholder="Type service name or keyword..."
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setHighlightIndex(0);
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            setHighlightIndex((prev) => Math.min(prev + 1, suggestions.length - 1));
          }
          if (e.key === 'ArrowUp') {
            e.preventDefault();
            setHighlightIndex((prev) => Math.max(prev - 1, 0));
          }
          if (e.key === 'Enter' && suggestions.length > 0) {
            e.preventDefault();
            const selected = suggestions[highlightIndex] || suggestions[0];
            onAdd(selected, qtyMap[selected.name] || 1);
            setQuery('');
          }
        }}
      />
      {query && (
        <div className="space-y-2">
          {suggestions.length === 0 ? (
            <div className="rounded-lg border border-dashed px-3 py-3 text-center text-xs text-gray-500">
              No services found for "{query}" in {category}.
            </div>
          ) : (
            suggestions.map((item, index) => (
              <div
                key={item.name}
                className={`grid grid-cols-5 items-center gap-2 rounded-lg border px-3 py-2 text-xs ${index === highlightIndex ? 'border-blue-300 bg-blue-50' : ''}`}
              >
                <div className="col-span-2">
                  <div className="font-semibold text-gray-700">
                    {highlightMatch(item.name, query)}
                  </div>
                  {item.description && (
                    <div className="text-[11px] text-gray-500">{item.description}</div>
                  )}
                </div>
                <div className="text-right text-xs text-gray-500">${item.cost}</div>
                <input
                  type="number"
                  min={1}
                  className="rounded border px-2 py-1 text-xs"
                  value={qtyMap[item.name] || 1}
                  onChange={(e) =>
                    setQtyMap((prev) => ({
                      ...prev,
                      [item.name]: Number(e.target.value),
                    }))
                  }
                />
                <button
                  className="rounded bg-blue-600 px-2 py-1 text-xs text-white"
                  onClick={() => {
                    onAdd(item, qtyMap[item.name] || 1);
                    setQuery('');
                  }}
                >
                  Add
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

function BillCreationPanel({
  category,
  setCategory,
  query,
  setQuery,
  suggestions,
  onAdd,
}: {
  category: string;
  setCategory: (value: string) => void;
  query: string;
  setQuery: (value: string) => void;
  suggestions: ServiceItem[];
  onAdd: (item: ServiceItem, qty: number) => void;
}) {
  return (
    <div className="flex h-full flex-col">
      <ServiceCategoryDropdown category={category} setCategory={setCategory} />
      <div className="mt-4 flex-1">
        <KeywordServiceSearch
          category={category}
          query={query}
          setQuery={setQuery}
          suggestions={suggestions}
          onAdd={onAdd}
        />
      </div>
    </div>
  );
}

function BillSummaryPanel({
  items,
  onUpdateQty,
  onRemove,
  subtotal,
  discount,
  setDiscount,
  tax,
  setTax,
  grandTotal,
  paymentStatus,
  onProceedPayment,
}: {
  items: ServiceLine[];
  onUpdateQty: (id: string, qty: number) => void;
  onRemove: (id: string) => void;
  subtotal: number;
  discount: number;
  setDiscount: (value: number) => void;
  tax: number;
  setTax: (value: number) => void;
  grandTotal: number;
  paymentStatus: 'pending' | 'paid';
  onProceedPayment: () => void;
}) {
  return (
    <div className="flex h-full flex-col">
      <div className="grid grid-cols-12 gap-2 border-b pb-2 text-[11px] font-semibold text-gray-600">
        <div className="col-span-5">Service</div>
        <div className="col-span-2 text-center">Qty</div>
        <div className="col-span-2 text-right">Unit</div>
        <div className="col-span-2 text-right">Total</div>
        <div className="col-span-1 text-right"> </div>
      </div>
      <div className="mt-3 flex-1 space-y-2 overflow-y-auto">
        {items.length === 0 ? (
          <div className="rounded-lg border border-dashed border-gray-300 px-3 py-6 text-center text-xs text-gray-500">
            No items added yet.
          </div>
        ) : (
          items.map((item) => (
            <div
              key={item.id}
              className={`grid grid-cols-12 items-center gap-2 rounded-lg border px-2 py-2 text-xs ${paymentStatus === 'paid' ? 'border-green-300 bg-green-50' : 'border-gray-200'}`}
            >
              <div className="col-span-5">
                <div className="font-medium text-gray-700">{item.name}</div>
                <div className="text-[11px] text-gray-500">{item.category}</div>
              </div>
              <div className="col-span-2 text-center">
                <input
                  type="number"
                  min={1}
                  className="w-14 rounded border border-gray-300 px-2 py-1 text-center text-xs"
                  value={item.qty}
                  onChange={(e) => onUpdateQty(item.id, Number(e.target.value))}
                />
              </div>
              <div className="col-span-2 text-right text-gray-600">${item.cost}</div>
              <div className="col-span-2 text-right font-semibold text-gray-900">
                ${(item.cost * item.qty).toFixed(2)}
              </div>
              <div className="col-span-1 flex justify-end gap-1">
                {paymentStatus === 'paid' && item.isLab && (
                  <button className="rounded bg-green-600 px-2 py-1 text-[11px] text-white hover:bg-green-700">
                    <Printer className="h-3 w-3" />
                  </button>
                )}
                <button
                  className="rounded border border-gray-300 px-2 py-1 text-[11px] text-gray-500 hover:bg-gray-100"
                  onClick={() => onRemove(item.id)}
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
      <div className="mt-4 space-y-3 border-t pt-4 text-sm">
        <div className="flex items-center justify-between">
          <span className="font-medium text-gray-700">Subtotal</span>
          <span className="font-semibold text-gray-900">${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-medium text-gray-700">Discount</span>
          <input
            className="w-28 rounded border border-gray-300 px-3 py-1.5 text-right text-sm"
            type="number"
            value={discount}
            onChange={(e) => setDiscount(Number(e.target.value))}
          />
        </div>
        <div className="flex items-center justify-between">
          <span className="font-medium text-gray-700">Tax</span>
          <input
            className="w-28 rounded border border-gray-300 px-3 py-1.5 text-right text-sm"
            type="number"
            value={tax}
            onChange={(e) => setTax(Number(e.target.value))}
          />
        </div>
        <div className="flex items-center justify-between border-t pt-3 text-base font-bold">
          <span className="text-gray-900">Grand Total</span>
          <span className="text-blue-700">${grandTotal.toFixed(2)}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-gray-700">Payment Status</span>
          <span className={`font-semibold ${paymentStatus === 'paid' ? 'text-green-600' : 'text-red-600'}`}>
            {paymentStatus === 'paid' ? 'Paid' : 'Pending'}
          </span>
        </div>
      </div>
      <div className="mt-4">
        <button
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
          onClick={onProceedPayment}
        >
          Proceed to Payment
        </button>
      </div>
    </div>
  );
}

function PaymentModal({
  open,
  paymentMethod,
  setPaymentMethod,
  paymentAmount,
  setPaymentAmount,
  onConfirm,
  onClose,
}: {
  open: boolean;
  paymentMethod: 'cash' | 'card' | 'transfer';
  setPaymentMethod: (value: 'cash' | 'card' | 'transfer') => void;
  paymentAmount: number;
  setPaymentAmount: (value: number) => void;
  onConfirm: () => void;
  onClose: () => void;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-lg rounded-xl bg-white shadow-lg">
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-3">
          <h3 className="text-lg font-semibold text-gray-900">Payment Entry</h3>
          <button
            type="button"
            className="text-sm text-gray-500"
            onClick={onClose}
          >
            Close
          </button>
        </div>
        <div className="px-5 py-4 space-y-3 text-sm">
          <select
            className="w-full rounded-lg border px-3 py-2"
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value as 'cash' | 'card' | 'transfer')}
          >
            <option value="cash">Cash</option>
            <option value="card">Card</option>
            <option value="transfer">Transfer</option>
          </select>
          <input
            className="w-full rounded-lg border px-3 py-2"
            type="number"
            value={paymentAmount}
            onChange={(e) => setPaymentAmount(Number(e.target.value))}
          />
          <button
            type="button"
            className="w-full rounded-lg bg-blue-600 px-3 py-2 text-white"
            onClick={onConfirm}
          >
            Confirm Payment
          </button>
        </div>
      </div>
    </div>
  );
}

export default function PatientRegistration({ user }: PatientRegistrationProps) {
  const canCreatePatient = canCreate(user.role, 'patient-management');
  const [patientId] = useState(generatePatientId());
  const [fullName, setFullName] = useState('John Doe');
  const [phone, setPhone] = useState('0771234567');
  const [age, setAge] = useState('32');
  const [gender, setGender] = useState('male');
  const [visitType, setVisitType] = useState('OPD');
  const [doctorId, setDoctorId] = useState('');
  const [notes, setNotes] = useState('');
  const [services, setServices] = useState<ServiceLine[]>([]);
  const [selectedCategory, setSelectedCategory] = useState(serviceCategories[0].id);
  const [serviceQuery, setServiceQuery] = useState('');
  const [discount, setDiscount] = useState(0);
  const [tax, setTax] = useState(0);
  const [paymentStatus, setPaymentStatus] = useState<'pending' | 'paid'>('pending');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentAmount, setPaymentAmount] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | 'transfer'>('cash');

  if (!canCreatePatient) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-center">
          <p className="text-red-700">
            You do not have permission to register new patients.
          </p>
        </div>
      </div>
    );
  }

  const subtotal = useMemo(
    () => services.reduce((sum, item) => sum + item.cost * item.qty, 0),
    [services]
  );
  const grandTotal = Math.max(0, subtotal - discount + tax);

  const filteredSuggestions = useMemo(() => {
    if (!serviceQuery) return [];
    return serviceDataset
      .filter((item) => item.category === selectedCategory)
      .filter((item) => {
        const query = serviceQuery.toLowerCase();
        return (
          item.name.toLowerCase().includes(query) ||
          item.keywords.some((keyword) => keyword.includes(query))
        );
      })
      .slice(0, 8);
  }, [selectedCategory, serviceQuery]);

  const addServiceLine = (item: ServiceItem, qty: number) => {
    setServices((prev) => {
      const existing = prev.find((line) => line.name === item.name);
      if (existing) {
        return prev.map((line) =>
          line.name === item.name ? { ...line, qty: line.qty + qty } : line
        );
      }
      return [
        ...prev,
        {
          id: `s-${Date.now()}`,
          category: item.category,
          name: item.name,
          description: item.description,
          cost: item.cost,
          qty,
          isLab: item.isLab,
        },
      ];
    });
  };

  return (
    <div className="h-screen w-full overflow-hidden bg-gray-50 p-4">
      {/* TOP SECTION: Patient Identification & Registration */}
      <div className="mb-4 rounded-xl border-4 border-gray-900 bg-white p-6 shadow-lg">
        <h2 className="mb-4 text-center text-xl font-bold uppercase tracking-wide text-gray-900">
          Patient Identification and Patient Registration
        </h2>
        <PatientHeaderPanel
          patientId={patientId}
          phone={phone}
          setPhone={setPhone}
          fullName={fullName}
          setFullName={setFullName}
          age={age}
          setAge={setAge}
          gender={gender}
          setGender={setGender}
          visitType={visitType}
          setVisitType={setVisitType}
          doctorId={doctorId}
          setDoctorId={setDoctorId}
          notes={notes}
          setNotes={setNotes}
        />
      </div>

      {/* BOTTOM SECTION: Bill Creation & Bill Summary (Split Layout) */}
      <div className="grid h-[calc(100vh-280px)] grid-cols-2 gap-4 overflow-hidden">
        {/* LEFT: Bill Creation */}
        <div className="flex h-full flex-col overflow-hidden rounded-xl border-4 border-gray-900 bg-white p-6 shadow-lg">
          <h2 className="mb-4 text-center text-xl font-bold uppercase tracking-wide text-gray-900">
            Bill Creations
          </h2>
          <div className="flex-1 overflow-hidden">
            <BillCreationPanel
              category={selectedCategory}
              setCategory={(value) => {
                setSelectedCategory(value);
                setServiceQuery('');
              }}
              query={serviceQuery}
              setQuery={setServiceQuery}
              suggestions={filteredSuggestions}
              onAdd={addServiceLine}
            />
          </div>
        </div>

        {/* RIGHT: Bill Summary */}
        <div className="flex h-full flex-col overflow-hidden rounded-xl border-4 border-gray-900 bg-white p-6 shadow-lg">
          <h2 className="mb-4 text-center text-xl font-bold uppercase tracking-wide text-gray-900">
            Bill Summary
          </h2>
          <div className="mb-2 text-center text-sm font-semibold text-gray-700">
            Sub Total • Discount and Grand Total
          </div>
          <div className="flex-1 overflow-hidden">
            <BillSummaryPanel
              items={services}
              onUpdateQty={(id, qty) =>
                setServices((prev) =>
                  prev.map((item) => (item.id === id ? { ...item, qty } : item))
                )
              }
              onRemove={(id) =>
                setServices((prev) => prev.filter((item) => item.id !== id))
              }
              subtotal={subtotal}
              discount={discount}
              setDiscount={setDiscount}
              tax={tax}
              setTax={setTax}
              grandTotal={grandTotal}
              paymentStatus={paymentStatus}
              onProceedPayment={() => setShowPaymentModal(true)}
            />
          </div>
        </div>
      </div>

      <PaymentModal
        open={showPaymentModal}
        paymentMethod={paymentMethod}
        setPaymentMethod={setPaymentMethod}
        paymentAmount={paymentAmount}
        setPaymentAmount={setPaymentAmount}
        onConfirm={() => {
          setPaymentStatus('paid');
          setShowPaymentModal(false);
        }}
        onClose={() => setShowPaymentModal(false)}
      />
    </div>
  );
}
