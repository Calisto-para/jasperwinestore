# Chika Menus — Professional Image Integration Plan

## Goals
- Replace unprofessional placeholder usage (ingredient photos used as chef photos / hero backgrounds) with the template's professional images.
- Feature the newly imported IMG-*.jpg raw natural food ingredient photos in a new **Gallery page** and a **homepage Gallery section**.
- Keep the site's Nigerian raw natural food ingredient theme.

## Steps
- [x] 1. Inspect images (dimensions/sizes) & understand site structure
- [x] 2. Plan approved by user
- [x] 3. Add gallery styles to `css/templatemo-style.css`
- [x] 4. Update `index.html`:
       - Replace slider/team/about/testimonial/footer backgrounds with professional images ✔
       - Add Gallery section with new IMG photos (lightbox) ✔
       - Add "Gallery" nav link ✔
- [x] 5. Create `gallery.html` (full photo gallery with lightbox + filters)
- [x] 6. Update `menu.html` (Gallery nav link + professional hero + new raw ingredient products + gallery teaser)
- [x] 7. Update `about.html` (Gallery nav link + professional hero + new about image)
- [x] 8. Update `chef.html` (Gallery nav link + team-image1/2/3.jpg + professional hero)
- [x] 9. Update `contact.html` (Gallery nav link + professional hero)
- [x] 10. Clean up helper script `inspect_images.ps1`
- [x] 11. Final review & verify links

## Deployment to Render (Web Service)
- [x] 12. Add `package.json` (Node/Express + Nodemailer)
- [x] 13. Add `server.js` (static hosting + `/send-message` contact API)
- [x] 14. Add `render.yaml` (Render Blueprint — Web Service)
- [x] 15. Update contact form JS on `index.html` + `contact.html` to POST to `/send-message`
- [x] 16. Enable contact form handler in `js/custom.js`
- [x] 17. Add `node_modules/` to `.gitignore`
- [x] 18. Install dependencies & verify server runs (HTTP 200 on all pages)
- [x] 19. Verify `/send-message` endpoint (returns `{"success":true}`)
- [x] 20. Push to GitHub (branch `blackboxai/render-web-service`)
- [ ] 21. In Render dashboard → New → Blueprint → select `chikamenus` repo to trigger auto-deploy

</content>

