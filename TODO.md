# TODO: Update Contact Section to Match Image

## Steps from Approved Plan

1. **Import socialMedia** from config in src/components/sections/contact.js.
2. **Update StyledContactSection styles**:
   - Set background to #000.
   - Adjust width, height, and centering for full-width black section.
   - Style title: white, uppercase, larger font.
   - Add styles for paragraph, button-group, and footer.
3. **Update JSX in Contact component**:
   - Remove overline heading.
   - Change title to "CONTACT".
   - Update paragraph text.
   - Add button group with SEND EMAIL, LINKEDIN, GITHUB links.
   - Add footer "© 2024 Redwan Ahmmed".
4. **Test changes**:
   - Run dev server if needed.
   - Launch browser to verify at #contact.
   - Check responsiveness.

## Progress
- [x] 1. Import socialMedia from config in src/components/sections/contact.js.
- [x] 2. Update StyledContactSection styles.
- [x] 3. Update JSX in Contact component.

## Progress
- [x] 1. Import socialMedia from config in src/components/sections/contact.js.
- [x] 2. Update StyledContactSection styles.
- [x] 3. Update JSX in Contact component.
- [x] 4. Test changes (verified via browser: black background, CONTACT title, updated paragraph, three buttons (SEND EMAIL, LINKEDIN, GITHUB), footer; responsive on mobile).

## Additional Steps from User Feedback
5. **Remove black background** from contact section (set to transparent, use theme colors for text/buttons).
6. **Add divider** below "CONTACT" title using provided CSS (.divider with var(--lightest-slate)).

## Progress
- [x] 1. Import socialMedia from config in src/components/sections/contact.js.
- [x] 2. Update StyledContactSection styles.
- [x] 3. Update JSX in Contact component.
- [x] 4. Test changes (verified via browser: black background, CONTACT title, updated paragraph, three buttons (SEND EMAIL, LINKEDIN, GITHUB), footer; responsive on mobile).
- [x] 5. Remove black background and add divider.
- [x] 6. Re-test updated changes.

## Additional Steps from User Feedback (Round 2)
7. **Add CALL button** matching other buttons, linking to WhatsApp (https://wa.me/8801754550297).

## Progress
- [x] 1. Import socialMedia from config in src/components/sections/contact.js.
- [x] 2. Update StyledContactSection styles.
- [x] 3. Update JSX in Contact component.
- [x] 4. Test changes (verified via browser: black background, CONTACT title, updated paragraph, three buttons (SEND EMAIL, LINKEDIN, GITHUB), footer; responsive on mobile).
- [x] 5. Remove black background and add divider.
- [x] 6. Re-test updated changes.
- [x] 7. Add CALL button for WhatsApp.
- [x] 8. Re-test with four buttons (verified via browser: four buttons including "CALL" linking to https://wa.me/8801754550297; structure and styling match).

All steps completed. Contact section now includes CALL button redirecting to WhatsApp.
