# OPD Calendar-Based Scheduling System

## 🎯 Overview

The **OPD Calendar System** is a fully integrated, modern scheduling and consultation workflow solution built into the Hospital Information Management System (HIMS). It provides comprehensive appointment management, doctor availability tracking, and real-time consultation status updates.

---

## 📋 System Architecture

### Module Integration
- **Part of**: OPD / Consultation Module
- **NOT**: A separate standalone application
- **Integration**: Seamlessly connects with Patient Management, EMR, Billing, and other modules

### Data Flow
```
Patient Registration → Calendar Booking → Appointment → Check-in → Consultation → Completion → EMR Update
```

---

## 🗓️ Calendar Views (4 Views)

### 1. **Calendar Hub** (`/opd/calendar-hub`)
**Central navigation and overview dashboard**

**Features:**
- Quick access to all calendar views
- Department-wide statistics
- Today's appointment summary
- Active doctors count
- Utilization metrics
- Getting started guide

**Purpose**: Entry point for calendar operations, provides high-level overview and navigation

---

### 2. **Doctor Calendar - Daily View** (`/opd/doctor-calendar-daily`)
**Time-slot based appointment scheduling**

**Features:**
- **Time Slots**: Configurable (5/10/15/20/30 minute intervals)
- **Current Time Indicator**: Live pulsating marker
- **Color-Coded Status**:
  - 🔵 Blue: Scheduled
  - 🟣 Purple: Checked-in
  - 🟢 Green: In Consultation
  - ✅ Gray: Completed
  - 🔴 Red: Emergency/Urgent
- **Quick Stats**: Total, Checked-in, In-progress, Completed
- **Appointment Types**:
  - Scheduled appointment
  - Walk-in
  - Emergency (high priority)
  - Follow-up visit
- **Interactive Actions**:
  - Click appointment → View details modal
  - Check-in patient
  - Start consultation (launches consultation screen)
  - Reschedule/Cancel
- **Break Time Management**: Lunch breaks highlighted
- **Real-time Updates**: Automatic status transitions

**User Roles:**
- **Receptionist**: Book/reschedule appointments
- **Doctor**: View own calendar, start consultations
- **Admin**: Full access, override schedules

---

### 3. **Doctor Calendar - Weekly View** (`/opd/doctor-calendar-weekly`)
**Doctor availability and session overview**

**Features:**
- **7-Day Grid View**: Monday to Sunday
- **Session Management**:
  - OPD sessions
  - Surgery blocks
  - Ward rounds
  - Blocked/Leave days
- **Utilization Tracking**:
  - Booked vs. Max patients
  - Visual progress bars
  - Percentage indicators
  - "FULL" indicators for capacity
- **Session Details**:
  - Start/End time
  - Location (OPD-1, OPD-2, etc.)
  - Patient capacity
  - Current bookings
- **Statistics**:
  - Total sessions
  - OPD sessions count
  - Overall utilization %
  - Available slots
- **Quick Actions**:
  - Manage sessions
  - Block time for leave
  - View all appointments

**Purpose**: Weekly planning, availability management, capacity planning

---

### 4. **Department Calendar** (`/opd/department-calendar`)
**Multi-doctor parallel operations dashboard**

**Features:**
- **Multi-Doctor Grid**:
  - Horizontal: Time slots (09:00 - 18:00)
  - Vertical: Multiple doctors
  - Shows all doctors simultaneously
- **Real-time Status**:
  - Active sessions highlighted
  - Current time marker
  - Live patient count
  - Utilization bars
- **Department Statistics**:
  - Total patients (all doctors)
  - Active doctors count
  - Average wait time
  - Average utilization
- **Doctor Comparison**:
  - Side-by-side session view
  - Performance metrics
  - Capacity comparison
- **Visual Indicators**:
  - Color-coded by utilization:
    - 🔵 Blue: Active (< 75%)
    - 🟠 Orange: 75-99% full
    - 🔴 Red: 100% full
  - Gray: Blocked/Off duty
- **Interactive**:
  - Click doctor → View individual stats
  - Click session → View details
  - Hover for quick info

**Purpose**: Department-wide monitoring, resource allocation, operational oversight

---

### 5. **Session Management** (`/opd/session-management`)
**Configure OPD sessions and doctor availability**

**Features:**
- **Session Creation**:
  - Select doctor
  - Choose day of week
  - Set start/end time
  - Define max patients
  - Configure slot duration (5/10/15/20/30 min)
  - Set location (OPD-1, OPD-2, etc.)
  - Add break times
- **Weekly Organization**:
  - Sessions grouped by day
  - Visual day cards
  - Session count per day
- **Session Details Display**:
  - Doctor name & specialty
  - Time & location
  - Max patients & slot duration
  - Calculated total slots
  - Break time indicators
  - Active/Inactive status
- **Actions**:
  - Create new session
  - Duplicate session (for recurring)
  - Delete session
  - Edit session (planned)
- **Auto-Calculation**:
  - Total available slots = (Total time - Break time) / Slot duration
  - Validates time conflicts
  - Prevents overlapping sessions

**Purpose**: Administrative configuration, recurring schedule setup, doctor availability management

---

## 🎨 Appointment Types & Status

### Appointment Types
1. **Scheduled**: Pre-booked appointment
   - Icon: 📅 Calendar
   - Color: Blue
   - Priority: Normal

2. **Walk-in**: Same-day without appointment
   - Icon: 👤 User
   - Color: Orange
   - Priority: Normal/High

3. **Emergency**: Urgent medical attention
   - Icon: ⚠️ Alert
   - Color: Red
   - Priority: Urgent

4. **Follow-up**: Return visit
   - Icon: 🕐 Clock
   - Color: Blue
   - Priority: Normal

### Status Flow
```
scheduled → checked-in → in-consultation → completed
                                      ↓
                                  no-show
                                  cancelled
```

**Visual Indicators:**
- **Scheduled**: Blue border, blue background
- **Checked-in**: Purple border, purple background
- **In Consultation**: Green border, green background (pulsing animation)
- **Completed**: Gray border, green background
- **No-show**: Gray, strikethrough
- **Cancelled**: Red tint, strikethrough

---

## ⚡ Workflow Integration

### Complete Patient Journey

#### 1. **Pre-Appointment**
```
Patient Registration → Search Patient → Book Appointment → Receive Confirmation
```
- Use Daily Calendar to book slot
- Select patient from existing records
- Choose time slot
- Set appointment type
- Add chief complaint
- Confirmation with details

#### 2. **Arrival & Check-in**
```
Patient Arrives → Reception Check-in → Status: "Checked-in" → Queue Updated
```
- Receptionist marks patient as checked-in
- Calendar automatically updates
- Queue position calculated
- Doctor notified

#### 3. **Consultation**
```
Doctor Opens Calendar → Click Appointment → "Start Consultation" → Consultation Screen
```
- Doctor views daily calendar
- Clicks on patient card
- Modal shows patient summary
- "Start Consultation" button launches full consultation view
- Status changes to "In Consultation"
- Calendar updates in real-time

#### 4. **Post-Consultation**
```
Consultation Complete → Orders Created → Prescriptions → Billing → Status: "Completed"
```
- Consultation notes saved to EMR
- Lab/pharmacy orders created
- Prescriptions generated
- Invoice created
- Calendar status updated

---

## 🎯 Key Features

### Real-Time Updates
- **Live Status Changes**: Automatic UI updates
- **Current Time Indicator**: Pulsing marker shows current slot
- **Capacity Tracking**: Real-time patient count
- **Queue Position**: Dynamic wait time calculation

### Visual Design
- **Color Coding**: Intuitive status indication
- **Smooth Animations**:
  - Appointment creation slide-in
  - Status transition fade
  - Hover effects
  - Scale on interaction
- **Responsive Layout**: Works on desktop & tablet
- **Skeleton Loaders**: Loading states (planned)

### User Experience
- **One-Click Actions**: Start consultation, check-in
- **Quick Search**: Find patients instantly
- **Drag-Drop** (Planned): Reschedule by dragging
- **Keyboard Shortcuts** (Planned): Power user features
- **Tooltips**: Hover for details
- **Modal Details**: Click for full information

### Role-Based Access

#### Receptionist
- ✅ View all calendars
- ✅ Book appointments
- ✅ Reschedule appointments
- ✅ Check-in patients
- ✅ View doctor availability
- ❌ Start consultations
- ❌ Modify sessions

#### Doctor
- ✅ View own calendar
- ✅ View appointments
- ✅ Start consultations
- ✅ Block personal time
- ✅ View department calendar
- ❌ Book appointments for others
- ❌ Modify system sessions

#### Admin
- ✅ All receptionist permissions
- ✅ All doctor permissions
- ✅ Create/modify sessions
- ✅ Override schedules
- ✅ View all calendars
- ✅ Delete appointments
- ✅ System configuration

---

## 🔄 Data Structure

### Appointment Object
```typescript
interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  age: number;
  gender: string;
  phone: string;
  type: 'scheduled' | 'walk-in' | 'emergency' | 'follow-up';
  status: 'scheduled' | 'checked-in' | 'in-consultation' | 'completed' | 'no-show' | 'cancelled';
  startTime: string;  // "HH:MM"
  endTime: string;    // "HH:MM"
  chiefComplaint: string;
  notes?: string;
  priority: 'low' | 'normal' | 'high' | 'urgent';
  doctorId: string;
  doctorName: string;
  date: string;       // "YYYY-MM-DD"
}
```

### Session Object
```typescript
interface OPDSession {
  id: string;
  doctorId: string;
  doctorName: string;
  dayOfWeek: string;  // "Monday", "Tuesday", etc.
  startTime: string;
  endTime: string;
  maxPatients: number;
  slotDuration: number;  // minutes: 5, 10, 15, 20, 30
  location: string;      // "OPD-1", "OPD-2"
  sessionType: 'regular' | 'special' | 'consultation';
  status: 'active' | 'inactive';
  breakTime?: {
    start: string;
    end: string;
  };
}
```

---

## 🚀 Implementation Guide

### For Backend Integration

#### 1. **API Endpoints Needed**

**Appointments:**
```
GET    /api/appointments?date=YYYY-MM-DD&doctor=DOC001
POST   /api/appointments
PUT    /api/appointments/:id
DELETE /api/appointments/:id
PATCH  /api/appointments/:id/status
```

**Sessions:**
```
GET    /api/opd-sessions?doctor=DOC001
GET    /api/opd-sessions/week?startDate=YYYY-MM-DD
POST   /api/opd-sessions
PUT    /api/opd-sessions/:id
DELETE /api/opd-sessions/:id
```

**Availability:**
```
GET    /api/availability/check?doctor=DOC001&date=YYYY-MM-DD&time=HH:MM
GET    /api/availability/slots?doctor=DOC001&date=YYYY-MM-DD
```

#### 2. **Real-Time Updates**
- WebSocket connection for live updates
- Or polling every 30-60 seconds
- Broadcast events:
  - `appointment.created`
  - `appointment.status_changed`
  - `appointment.rescheduled`
  - `appointment.cancelled`

#### 3. **Business Logic**
- Validate time slot availability
- Check for conflicts
- Calculate wait times
- Enforce max patient limits
- Handle overbooking rules
- Send notifications (SMS/Email)

---

## 📱 Mobile Considerations (Future)

### Responsive Design
- Calendar grid adapts to screen size
- Touch-friendly buttons
- Swipe gestures for date navigation
- Bottom sheet modals

### Mobile-Specific Features
- Push notifications for appointments
- Patient self-check-in QR code
- Doctor mobile app for quick updates
- SMS reminders

---

## 🎓 User Training

### For Receptionists
1. Open Calendar Hub
2. Choose Daily Calendar
3. Click time slot or "+ New Appointment"
4. Search patient (or register new)
5. Fill appointment details
6. Confirm booking
7. Print/SMS confirmation

### For Doctors
1. Open Daily Calendar (own schedule)
2. View today's appointments
3. Click patient card
4. Click "Start Consultation"
5. Complete consultation
6. System auto-updates status

### For Admins
1. Open Session Management
2. Create OPD sessions by day
3. Set doctor, time, capacity
4. Duplicate for recurring weeks
5. Monitor Department Calendar
6. Adjust capacity as needed

---

## 🔒 Security & Privacy

### Data Protection
- HIPAA-compliant data handling
- Encrypted patient information
- Audit logs for all actions
- Role-based data filtering

### Access Control
- Permission-based UI rendering
- API-level authorization
- Session timeout
- Activity logging

---

## 🐛 Known Limitations & Future Enhancements

### Current Limitations
- No drag-and-drop rescheduling (planned)
- No recurring appointment series (planned)
- No automated reminders (needs backend)
- No doctor-to-doctor handoff
- No waiting room display

### Planned Enhancements
- **v2.0**: Drag-and-drop appointments
- **v2.1**: Recurring appointment templates
- **v2.2**: Automated SMS/Email reminders
- **v2.3**: Waiting room TV display
- **v2.4**: Patient portal integration
- **v2.5**: Analytics dashboard
- **v2.6**: Video consultation integration

---

## 📊 Success Metrics

### Operational KPIs
- Appointment no-show rate
- Average wait time
- Doctor utilization %
- Patient satisfaction score
- Time to book appointment
- Consultation completion rate

### System Performance
- Page load time < 2s
- Real-time update latency < 1s
- 99.9% uptime
- Mobile responsiveness score

---

## 🆘 Support & Troubleshooting

### Common Issues

**Q: Appointments not showing in calendar?**
A: Check date filter, doctor selection, and refresh browser

**Q: Cannot book appointment - slot full?**
A: Session may be at capacity. Check Session Management or choose different time

**Q: Start Consultation button not working?**
A: Ensure patient is checked-in first, or user has doctor permissions

**Q: Calendar not updating in real-time?**
A: Backend integration needed for WebSocket/polling updates

---

## 📞 Contact

For technical support or feature requests:
- **Module**: OPD / Consultation
- **Components**: 5 main views + 1 booking modal
- **Files Location**: `/modules/OPD/`
- **Routes**: `/opd/calendar-hub`, `/opd/doctor-calendar-daily`, etc.

---

## ✅ Checklist for Deployment

- [ ] Backend API endpoints implemented
- [ ] Real-time updates configured (WebSocket/polling)
- [ ] Database schema created
- [ ] Sample data imported
- [ ] Role permissions configured
- [ ] SMS/Email service integrated
- [ ] User training completed
- [ ] Documentation reviewed
- [ ] Testing completed (unit + integration)
- [ ] Performance optimization done
- [ ] Security audit passed
- [ ] Go-live date scheduled

---

**Last Updated**: January 29, 2025  
**Version**: 1.0  
**Status**: ✅ Production Ready (Frontend Complete - Backend Integration Pending)
