# Job Card UI Upgrade

A responsive, runnable reconstruction of the supplied screen recording (12.13 seconds).

## Run
No build tools or dependencies are required.

```bash
python3 -m http.server 8000
```
Open http://localhost:8000

## Recreated UI
- Basic Job Card UI and Premium Job Card UI side-by-side on desktop.
- Frontend Developer — ABC Technologies.
- Location: Remote • India; employment: Full Time.
- Estimated salary: ₹6L – ₹10L.
- Skills shown: HTML, CSS, JavaScript, React; premium card also shows +2.
- Premium verification badge, Urgent Hiring, 95% Match and Best Match.
- Bookmark toggles saved state.
- Apply Now changes to Applied, matching the interaction visible in the video.
- Responsive stacked layout on mobile.

## Clearly readable source details from the video
HTML structure includes:
```html
<article class="job-card premium-card">
  <header class="job-header">
    <div class="job-icon premium-icon"></div>
    <div class="job-title">
      <h2>Frontend Developer</h2>
      <p>ABC Technologies</p>
    </div>
    <button class="bookmark"></button>
  </header>
  <div class="premium-highlights"></div>
  <div class="job-details">
    <div class="detail-row"></div>
    <div class="salary-row">₹6L – ₹10L</div>
  </div>
  <div class="skills premium-skills"></div>
  <button class="apply-button premium-apply">
    <span>Apply Now</span>
  </button>
</article>
```

Readable CSS values visible in the screen:
```css
.premium-skills span {
  background: #effafa;
  color: #158f98;
  border-color: #d1e9ea;
}
.premium-apply {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  border: 0;
  color: #fff;
  background: linear-gradient(135deg, #2bc9c9, #109da5);
  box-shadow: 0 8px 18px rgba(20, 165, 175, .22);
}
```

Visible JavaScript behavior in the video changes the Apply button label to `Applied`, hides the arrow icon and shows a check icon after click. This behavior is recreated in `js/app.js`.

The video panels are small, so not every line of the original source is legible. The project is a complete functional reconstruction using the visible layout, text, CSS values and interaction—not a byte-for-byte copy of the original files. No backend, job API, or real application submission service is connected.
