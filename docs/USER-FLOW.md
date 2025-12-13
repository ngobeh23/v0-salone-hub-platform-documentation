# SaloneHub User Flow Documentation

## Overview
Complete user journey mapping for the SaloneHub civic-tech platform, from entry point to successful completion of civic tasks.

---

## Primary User Flow: Discovery to Action

### Entry Points
Users can access SaloneHub through:
1. **Mobile Browser** - Direct URL access (salonehub.sl)
2. **WhatsApp Link** - Shared link in community groups
3. **App Icon** - Progressive Web App (PWA) installation
4. **Social Media** - Links from Facebook, Twitter, WhatsApp groups

---

## Main Flow Path

### 1. HOME SCREEN (Landing)
**URL**: `/`

**User Sees**:
- Hero section with SaloneHub branding and value proposition
- Two primary CTAs: "Talk to SaloneVoice" and "Emergency Contacts"
- Feature grid with 6 main services
- Stats showcase (24/7 availability, 50+ MDAs, 99% uptime)
- Subscribe to alerts CTA

**Decision Points**:
- User has urgent emergency → Navigate to Emergency Contacts
- User wants to chat/ask questions → Navigate to SaloneVoice
- User wants specific service → Select from feature grid
- User wants to browse → Scroll and explore options

**Navigation Options**:
- Header: Logo (home), Search, Notifications, SaloneVoice button
- Bottom Nav (Mobile): Home, Chat, Emergency, Learn, Report

---

### 2A. CHATBOT INTERFACE (SaloneVoice)
**URL**: `/chat`

**User Sees**:
- Welcome message from SaloneVoice in friendly tone (English + Krio)
- Quick reply buttons for common tasks
- WhatsApp-style chat interface
- Input field for typing questions

**User Actions**:
1. **Clicks Quick Reply** → Pre-filled question sent
2. **Types Custom Question** → Free-form input in English or Krio
3. **Receives AI Response** → Contextual answer with options

**Decision Tree Examples**:

\`\`\`
User: "I need ministry contact"
→ Bot: Lists top ministries with quick links
→ User: Clicks "View Full MDA Directory"
→ Redirects to /mda-directory

User: "How to report dirty street"
→ Bot: Explains citizen reporting process
→ User: Clicks "Submit Report Now"
→ Redirects to /report with category pre-selected

User: "Verify news about free education"
→ Bot: Offers to fact-check the claim
→ User: Shares news link
→ Bot: Shows verification result inline
→ Option to "See Full Fact-Check Report"
→ Redirects to /fact-check with results
\`\`\`

**Error Handling**:
- Network failure: Shows retry button with cached previous messages
- Unclear query: Bot asks clarifying questions
- No response: Timeout after 30s with "Try again" option

---

### 2B. FACT-CHECK SCREEN
**URL**: `/fact-check`

**User Sees**:
- Page title and description
- Large input area for claim/link
- "Verify Claim" button
- Info about verification partners (iVerify SL, FactSpace)

**User Flow**:
1. **Enters claim or news link** → Types or pastes content
2. **Clicks "Verify Claim"** → Shows loading state (2s)
3. **Views Result** → Card with verdict badge (True/False/Misleading/Unverified)
4. **Reads Explanation** → Detailed breakdown
5. **Checks Sources** → Links to verification sources
6. **Optional: Share Result** → Social share buttons

**Result States**:
- ✅ **True**: Green badge, "Verified True" label
- ❌ **False**: Red badge, "False" label with debunking
- ⚠️ **Misleading**: Yellow badge, "Misleading" with context
- ❓ **Unverified**: Gray badge, "Needs more info"

**Alternative Paths**:
- User clicks external source link → Opens in new tab
- User wants to check another claim → Clears form, repeats

---

### 2C. EMERGENCY DIRECTORY
**URL**: `/emergency`

**User Sees**:
- Alert banner emphasizing urgency
- 4 primary emergency contact cards:
  - Police (999)
  - Fire Force (019)
  - NEMS Ambulance (117)
  - ONS Disaster Response (+232 76 604 606)
- Each card shows: Name, number, description, Call/SMS buttons
- Safety tips section at bottom

**User Flow**:
1. **Views emergency options** → Scans available services
2. **Selects appropriate service** → Clicks card
3. **Clicks "Call Now"** → Initiates phone call immediately (tel: link)
4. **Alternative: SMS** → Opens SMS app with number pre-filled

**Critical Features**:
- Click-to-call functionality (mobile optimized)
- Large, high-contrast buttons for accessibility
- No multi-step process - direct action
- Offline-capable (cached contact info)

**Error Handling**:
- If tel: not supported → Shows number prominently with "Copy" button
- Network offline → Contacts still visible (cached)

---

### 2D. MDA DIRECTORY
**URL**: `/mda-directory`

**User Sees**:
- Search bar at top
- Result count indicator
- Grid of ministry cards with:
  - Full name and acronym
  - Category badge
  - Address, phone, email
  - Website link
  - Action buttons (Call, Email, Visit Website)

**User Flow**:
1. **Search (Optional)** → Types ministry name/category
2. **Browse Results** → Scroll through filtered list
3. **Select Ministry** → Clicks card to view details
4. **Take Action**:
   - Click phone → Initiates call
   - Click email → Opens email client
   - Click website → Opens in new tab

**Search Behavior**:
- Real-time filtering as user types
- Searches: name, acronym, category
- Shows match count
- Empty state if no results

**Alternative Paths**:
- User knows exact ministry → Direct search
- User browsing → Scrolls all results
- User needs specific info → Uses contact buttons

---

### 2E. CITIZEN REPORTING MODULE
**URL**: `/report`

**User Sees**:
- Page header explaining purpose
- Multi-step form with validation
- Real-time field validation feedback
- Photo upload option
- Submit button (disabled until required fields complete)

**User Flow**:
1. **Select Category** → Dropdown: Waste, Health, Road, Water, etc.
2. **Enter Title** → Brief summary (required)
3. **Write Description** → Detailed explanation (required)
4. **Add Location** → Address or landmarks (required)
5. **Upload Photo (Optional)** → Tap to camera/gallery
6. **Add Contact (Optional)** → Phone for follow-up
7. **Submit Report** → Button click

**Validation**:
- Real-time field validation (red border + message)
- Required fields marked with *
- Submit disabled until all required fields valid
- Character limits shown (e.g., "245/500 characters")

**Success Flow**:
1. Click Submit → Shows loading (2s)
2. Success screen appears:
   - Green checkmark animation
   - "Tankee! Wi don receive yu report"
   - Reference number for tracking
   - "Submit Another Report" button
3. After 3s → Auto-returns to form or user clicks button

**Error Handling**:
- Network failure: Saves draft locally, shows retry
- Large photo: Auto-compresses before upload
- Missing required field: Highlights field, scrolls to it

---

### 2F. CIVIC INFO LIBRARY
**URL**: `/civic-info`

**User Sees**:
- Grid of 6 national programs:
  - Feed Salone (Food security)
  - Clean Salone (Environment)
  - Heal Salone (Health)
  - Digitise Salone (Technology)
  - Love Salone (Unity)
  - Big Pas We All (Infrastructure)
- Each card with icon, description, "Learn More" button
- Featured sections: National Priorities, Civic Rights

**User Flow**:
1. **Browse Programs** → Scan available initiatives
2. **Select Program** → Click card
3. **Read Details** → View full program info (future: `/civic-info/[program-id]`)
4. **Explore Related** → Navigate to other programs

**Educational Value**:
- Clear, accessible language (English + Krio terms)
- Visual icons for recognition
- Real-world impact examples
- Action items for citizens

---

### 2G. ALERTS & ANNOUNCEMENTS FEED
**URL**: `/alerts`

**User Sees**:
- Subscribe card at top (SMS/WhatsApp opt-in)
- Reverse chronological feed of alerts
- Each alert shows:
  - Type badge (Announcement, Emergency, Opportunity, Info)
  - Title and description
  - Date, location, source
  - "Read More" link

**Alert Types**:
- 🔴 **Emergency**: Red, AlertTriangle icon (floods, disasters)
- 🟡 **Opportunity**: Yellow, Calendar icon (jobs, training)
- 🔵 **Announcement**: Blue, Info icon (government news)
- ⚪ **Info**: White, Info icon (general updates)

**User Flow**:
1. **Scan Alerts** → Quickly read titles and badges
2. **Read Full Alert** → Expand for details
3. **Take Action** → Click "Read More" for external link
4. **Subscribe (Optional)** → Click subscribe button

**Filtering** (Future):
- By type (Emergency, Opportunity, etc.)
- By location (Western Area, Bo, Makeni)
- By date range

---

## Decision Point Matrix

| User Goal | Entry Point | Path | Outcome |
|-----------|-------------|------|---------|
| Get emergency help | Home → Emergency | Direct navigation | Makes emergency call |
| Find ministry contact | Home → Chat OR MDA Directory | Chatbot OR Direct search | Gets contact info, calls/emails |
| Verify news claim | Home → Fact-Check OR Chat | Input claim → Get result | Reads verification verdict |
| Report community issue | Home → Report OR Chat | Fill form → Submit | Submits report, gets confirmation |
| Learn about programs | Home → Civic Info | Browse → Select program | Reads educational content |
| Stay informed | Home → Alerts | Scan feed → Read alerts | Subscribes or reads updates |

---

## Alternative & Error Paths

### Offline Mode
**Trigger**: Network connection lost

**Behavior**:
- Cached pages load instantly
- Emergency contacts remain accessible
- Chatbot shows "Reconnecting..." message
- Forms show "Save Draft" option
- Toast notification: "You're offline. Some features limited."

**Recovery**:
- Auto-reconnects when network returns
- Syncs draft reports/form data
- Resumes chatbot conversation

---

### Form Validation Errors
**Trigger**: User attempts to submit incomplete form

**Behavior**:
- Submit button remains disabled
- Missing fields highlighted in red
- Inline error messages appear
- Page scrolls to first error
- Toast: "Please complete all required fields"

---

### Search No Results
**Trigger**: MDA search returns no matches

**Behavior**:
- Empty state illustration
- Message: "No results found"
- Suggestion: "Try different keywords"
- Reset search button
- Show all results option

---

### API Timeout
**Trigger**: Fact-check or chatbot response delayed

**Behavior**:
- Loading state extends
- After 30s: "Taking longer than expected..."
- After 60s: "Please try again" button
- Error logged for monitoring

---

## Screen Transitions

### Navigation Animation
- **Page load**: Fade in (200ms)
- **Bottom nav**: Instant navigation
- **Modal/Dialog**: Slide up from bottom (300ms)
- **Form submit**: Button → Loading spinner → Success screen

### Loading States
- **Skeleton screens**: For content-heavy pages
- **Spinners**: For inline actions (search, submit)
- **Progress bars**: For multi-step processes

---

## Success Metrics

User has successfully completed their goal when:

1. ✅ **Emergency**: Made call to appropriate service
2. ✅ **Ministry Contact**: Retrieved contact info and initiated communication
3. ✅ **Fact-Check**: Viewed verification result with sources
4. ✅ **Report Submitted**: Received confirmation with reference number
5. ✅ **Civic Learning**: Read program details and understands content
6. ✅ **Alerts**: Subscribed OR read relevant announcements

---

## Mobile-First Considerations

- **Tap targets**: Minimum 44x44px (WCAG AAA)
- **Readable text**: Minimum 16px body, 14px small
- **Thumb zone**: Primary actions in bottom 1/3 of screen
- **Bottom navigation**: Fixed, always accessible
- **Swipe gestures**: Back navigation (future enhancement)
- **Pull-to-refresh**: On feeds and lists

---

## Accessibility Features

- **Screen reader**: Semantic HTML, ARIA labels on all interactive elements
- **Keyboard navigation**: Tab order, Enter/Space for actions
- **Color contrast**: WCAG AA minimum (4.5:1 for text)
- **Focus indicators**: Visible outlines on interactive elements
- **Error announcements**: Screen reader notifications
- **Alt text**: All images and icons

---

## Performance Targets

- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1
- **First Input Delay**: < 100ms

---

## Future Enhancements

1. **Language Toggle**: Switch between English and Krio
2. **Voice Input**: Speak questions to chatbot
3. **Report Tracking**: Check status of submitted reports
4. **Saved Contacts**: Bookmark frequently used ministries
5. **Push Notifications**: Real-time alerts (with permission)
6. **Offline Forms**: Submit reports when back online
7. **Maps Integration**: Visual location picker for reports

---

**Document Version**: 1.0
**Last Updated**: March 2025
**Maintained by**: SaloneHub Team
