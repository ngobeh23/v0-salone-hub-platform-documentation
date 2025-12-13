# SaloneHub Testing Protocol

## Testing Overview

This document outlines comprehensive testing procedures for the SaloneHub civic-tech platform prototype.

---

## 1. User Flow Validation

### Test Case 1.1: Home Page Load
**Priority**: Critical

**Steps**:
1. Open app in mobile browser
2. Verify hero section loads
3. Check all 6 feature cards display
4. Verify CTAs are clickable
5. Test bottom navigation (mobile)

**Expected Results**:
- Page loads in < 3s
- All images/icons render
- No layout shift (CLS < 0.1)
- CTAs respond to clicks
- Bottom nav fixed position

**Test On**:
- iPhone Safari (iOS 16+)
- Android Chrome (Android 11+)
- Desktop Chrome, Firefox, Safari

---

### Test Case 1.2: Chatbot Interface
**Priority**: Critical

**Steps**:
1. Navigate to /chat
2. Verify welcome message appears
3. Click quick reply button
4. Type custom question
5. Verify AI response appears
6. Test message scrolling
7. Test input field focus

**Expected Results**:
- Welcome message loads immediately
- Quick replies functional
- Messages appear in < 2s
- Chat scrolls to latest message
- Input accessible from keyboard

**Edge Cases**:
- Empty message (should not send)
- Very long message (should wrap)
- Rapid successive messages
- Offline behavior

---

### Test Case 1.3: Fact-Check Feature
**Priority**: High

**Steps**:
1. Navigate to /fact-check
2. Enter claim in textarea
3. Click "Verify Claim"
4. Verify loading state
5. Check result card displays
6. Verify verdict badge correct
7. Check sources are clickable

**Expected Results**:
- Form validates before submit
- Loading animation shows
- Result appears in 2s
- Badge color matches verdict
- Sources open in new tab

**Test Claims**:
- Short claim (< 50 chars)
- Long claim (> 500 chars)
- URL/link
- Special characters

---

### Test Case 1.4: Emergency Contacts
**Priority**: Critical

**Steps**:
1. Navigate to /emergency
2. Verify all 4 contacts display
3. Test "Call Now" button
4. Test "SMS" button
5. Check phone number formatting
6. Verify tel: links work

**Expected Results**:
- All contacts visible
- Large, tappable buttons
- tel: opens phone dialer
- sms: opens messaging app
- Works offline (cached)

**Critical**: This must work 100% reliably

---

### Test Case 1.5: MDA Directory
**Priority**: High

**Steps**:
1. Navigate to /mda-directory
2. Test search functionality
3. Verify filtering works
4. Click ministry card
5. Test contact buttons (call, email, website)
6. Check empty state

**Expected Results**:
- Search filters in real-time
- Results count updates
- All contact methods work
- Empty state shows for no results

**Search Tests**:
- Full ministry name
- Acronym (e.g., "MoHS")
- Category (e.g., "health")
- Partial match
- No match

---

### Test Case 1.6: Citizen Reporting
**Priority**: High

**Steps**:
1. Navigate to /report
2. Leave all fields empty → Try submit
3. Fill only title → Try submit
4. Complete all required fields → Submit
5. Test photo upload
6. Verify success screen
7. Test form reset

**Expected Results**:
- Submit disabled until valid
- Inline validation shows errors
- Success screen appears
- Form resets after 3s
- Photo upload works (< 5MB)

**Validation Tests**:
- Missing category
- Missing title
- Missing description
- Missing location
- Invalid phone format

---

### Test Case 1.7: Civic Info Library
**Priority**: Medium

**Steps**:
1. Navigate to /civic-info
2. Verify 6 program cards
3. Hover/tap card (animation)
4. Click "Learn More"
5. Check featured sections

**Expected Results**:
- All 6 programs display
- Icons render correctly
- Cards interactive
- Featured content readable

---

### Test Case 1.8: Alerts Feed
**Priority**: Medium

**Steps**:
1. Navigate to /alerts
2. Verify alerts display
3. Check alert type badges
4. Test "Read More" links
5. Test subscribe button

**Expected Results**:
- Alerts in reverse chronological order
- Badges color-coded by type
- External links open correctly
- Subscribe button functional

---

## 2. Cross-Device Testing

### Device Matrix

| Device | Browser | Screen Size | Priority |
|--------|---------|-------------|----------|
| iPhone 12/13 | Safari | 390x844 | Critical |
| Samsung Galaxy S21 | Chrome | 360x800 | Critical |
| iPad | Safari | 768x1024 | High |
| Desktop | Chrome | 1920x1080 | High |
| Desktop | Firefox | 1920x1080 | Medium |
| Desktop | Safari | 1920x1080 | Medium |

### Responsive Breakpoints

Test at each breakpoint:
- **Mobile**: 375px (iPhone SE)
- **Small Mobile**: 390px (iPhone 12)
- **Large Mobile**: 430px (iPhone 14 Pro Max)
- **Tablet**: 768px
- **Desktop**: 1024px
- **Large Desktop**: 1440px

**Check**:
- Layout does not break
- Text remains readable
- Images scale appropriately
- Buttons remain tappable
- Navigation adapts

---

## 3. Interaction Testing

### Test Case 3.1: Navigation
**Steps**:
1. Test header logo → home
2. Test bottom nav (all 5 tabs)
3. Test back button behavior
4. Test deep linking

**Expected**:
- Logo always returns to home
- Bottom nav highlights active tab
- Browser back works correctly
- Direct URLs load correctly

---

### Test Case 3.2: Forms
**Steps**:
1. Test all input types
2. Test select dropdowns
3. Test textarea
4. Test file upload
5. Test form submission

**Check**:
- Focus states visible
- Tab navigation works
- Enter submits form
- Escape clears focus
- Mobile keyboard appropriate

---

### Test Case 3.3: Modals & Dialogs
**Steps**:
1. Open modal/dialog
2. Test close button
3. Test escape key
4. Test backdrop click
5. Test focus trap

**Expected**:
- Modal centers on screen
- Close button works
- Esc closes modal
- Click outside closes (if enabled)
- Focus stays in modal

---

## 4. Accessibility Validation

### WCAG 2.1 AA Checklist

#### Perceivable
- [ ] All images have alt text
- [ ] Color contrast ≥ 4.5:1 (text)
- [ ] Color contrast ≥ 3:1 (UI components)
- [ ] Text resizable to 200% without loss
- [ ] No information conveyed by color alone

#### Operable
- [ ] All functionality keyboard accessible
- [ ] Focus indicator visible (2px ring)
- [ ] No keyboard traps
- [ ] Tap targets ≥ 44x44px (mobile)
- [ ] No time limits (or adjustable)

#### Understandable
- [ ] Form labels associated with inputs
- [ ] Error messages clear and helpful
- [ ] Navigation consistent across pages
- [ ] Language declared (lang="en")

#### Robust
- [ ] Valid HTML (W3C validator)
- [ ] ARIA attributes correct
- [ ] Works with screen readers
- [ ] Compatible with assistive tech

### Screen Reader Testing

**Test with**:
- VoiceOver (iOS/macOS)
- TalkBack (Android)
- NVDA (Windows)

**Check**:
- All text read correctly
- Interactive elements announced
- Form errors announced
- Dynamic content updates announced

### Keyboard Navigation

**Test sequence**:
1. Tab through all interactive elements
2. Verify focus order logical
3. Test Enter/Space on buttons
4. Test arrow keys in dropdowns
5. Test Escape to close

---

## 5. Performance Assessment

### Core Web Vitals

Measure on:
- 3G connection
- 4G connection
- WiFi

**Targets**:
- **LCP** (Largest Contentful Paint): < 2.5s
- **FID** (First Input Delay): < 100ms
- **CLS** (Cumulative Layout Shift): < 0.1

**Tools**:
- Chrome DevTools Lighthouse
- WebPageTest
- PageSpeed Insights

### Load Time Testing

**Scenarios**:
1. First visit (cold cache)
2. Repeat visit (warm cache)
3. Slow 3G network
4. Offline mode

**Measure**:
- Time to First Byte (TTFB)
- First Contentful Paint (FCP)
- Time to Interactive (TTI)
- Total page weight

**Targets**:
- FCP: < 1.5s
- TTI: < 3s
- Page weight: < 1MB

---

## 6. Feature-Specific Tests

### Chatbot (SaloneVoice)

| Test | Input | Expected Output | Status |
|------|-------|-----------------|--------|
| Emergency query | "I need police" | Shows emergency contacts | ⏱️ |
| Ministry search | "Find MoHS" | Returns Ministry of Health info | ⏱️ |
| Fact-check | "Check news" | Prompts for claim/link | ⏱️ |
| Report issue | "Report waste" | Guides to reporting form | ⏱️ |
| Unknown query | "Random text" | Clarifies or offers options | ⏱️ |

### Fact-Check

| Claim Type | Expected Behavior | Status |
|------------|-------------------|--------|
| Verified true claim | Green badge, sources | ⏱️ |
| False claim | Red badge, debunking | ⏱️ |
| Misleading claim | Yellow badge, context | ⏱️ |
| Unverified claim | Gray badge, "needs info" | ⏱️ |

### Emergency Contacts

| Action | Expected | Status |
|--------|----------|--------|
| Tap "Call Police" | Opens dialer with 999 | ⏱️ |
| Tap "SMS Fire" | Opens SMS with 019 | ⏱️ |
| Offline access | Contacts still visible | ⏱️ |
| Copy number | Number copied to clipboard | ⏱️ |

### Citizen Reporting

| Scenario | Expected Behavior | Status |
|----------|-------------------|--------|
| Submit empty form | Validation errors shown | ⏱️ |
| Submit valid form | Success screen appears | ⏱️ |
| Upload photo | Image attached, preview shown | ⏱️ |
| Network failure | Draft saved, retry option | ⏱️ |

---

## 7. Edge Case Scenarios

### Network Conditions

**Test Case 7.1: Offline Mode**
1. Load app online
2. Disconnect network
3. Navigate between pages
4. Try to submit form

**Expected**:
- Cached pages load
- Offline message shows
- Forms offer "Save Draft"
- Emergency contacts work

**Test Case 7.2: Slow Connection (3G)**
1. Throttle to 3G
2. Load heavy pages
3. Test image loading
4. Test form submission

**Expected**:
- Loading indicators show
- Images load progressively
- Timeout after 60s
- Error handling graceful

### Browser Compatibility

**Test Case 7.3: Unsupported Features**
1. Test on older browsers
2. Check polyfills load
3. Verify fallbacks work

**Expected**:
- Graceful degradation
- Core functionality works
- Error boundaries catch issues

### Data Validation

**Test Case 7.4: Invalid Inputs**
- Phone: "abc123"
- Email: "notanemail"
- URL: "htp://broken"

**Expected**:
- Inline validation errors
- Clear error messages
- Submit blocked

---

## 8. Issue Tracking

### Bug Report Template

\`\`\`
**Title**: Brief description

**Severity**: Critical / High / Medium / Low

**Device**: iPhone 12, iOS 16, Safari

**Steps to Reproduce**:
1. Go to...
2. Click...
3. Observe...

**Expected Behavior**:
Should show...

**Actual Behavior**:
Shows... instead

**Screenshots**:
[Attach screenshots]

**Console Errors**:
[Paste errors if any]
\`\`\`

### Severity Levels

- **Critical**: App unusable, data loss, security issue
- **High**: Major feature broken, poor UX
- **Medium**: Minor feature broken, cosmetic issue
- **Low**: Enhancement, nice-to-have

---

## 9. Demo Preparation Checklist

### Pre-Demo (24 hours before)

- [ ] Run full test suite
- [ ] Fix critical bugs
- [ ] Clear browser cache
- [ ] Test on demo device
- [ ] Prepare backup device
- [ ] Check network connection
- [ ] Screenshot happy paths
- [ ] Prepare talking points

### During Demo

- [ ] Start with home page
- [ ] Show chatbot interaction
- [ ] Demo fact-check feature
- [ ] Show emergency contacts
- [ ] Submit sample report
- [ ] Browse civic info
- [ ] Check alerts feed
- [ ] Highlight mobile UX

### Backup Plans

1. **Network failure**: Use localhost, screenshots
2. **Device failure**: Have second device ready
3. **Browser crash**: Have video recording
4. **Demo data missing**: Pre-load sample data

---

## 10. Continuous Monitoring

### Post-Launch Metrics

**Track**:
- Error rates (JS errors, API failures)
- Page load times (all pages)
- User engagement (time on site, pages per visit)
- Conversion rates (reports submitted, contacts used)
- Device/browser distribution

**Tools**:
- Vercel Analytics
- Sentry (error tracking)
- Google Analytics (user behavior)

---

## Testing Status Dashboard

| Feature | Unit | Integration | E2E | Accessibility | Performance | Status |
|---------|------|-------------|-----|---------------|-------------|--------|
| Home Page | ✅ | ✅ | ⏱️ | ⏱️ | ⏱️ | In Progress |
| Chatbot | ✅ | ⏱️ | ⏱️ | ⏱️ | ⏱️ | In Progress |
| Fact-Check | ✅ | ⏱️ | ⏱️ | ⏱️ | ⏱️ | In Progress |
| Emergency | ✅ | ✅ | ⏱️ | ⏱️ | ⏱️ | In Progress |
| MDA Directory | ✅ | ⏱️ | ⏱️ | ⏱️ | ⏱️ | In Progress |
| Reporting | ✅ | ⏱️ | ⏱️ | ⏱️ | ⏱️ | In Progress |
| Civic Info | ✅ | ✅ | ⏱️ | ⏱️ | ⏱️ | In Progress |
| Alerts | ✅ | ✅ | ⏱️ | ⏱️ | ⏱️ | In Progress |

---

**Document Version**: 1.0
**Last Updated**: March 2025
**Next Review**: Before production launch
