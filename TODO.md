# Fix "window is not defined" Error - TODO List

## ✅ Completed Tasks
- [x] Identified the root cause: BootstrapInitService accessing window/document during SSR
- [x] Updated BootstrapInitService to use Angular's platform detection
- [x] Added isPlatformBrowser check to prevent SSR from executing browser-specific code
- [x] Refactored service initialization to be SSR-safe

## Next Steps (if needed)
- [ ] Test the application with SSR enabled
- [ ] Verify dropdown functionality works correctly in browser
- [ ] Check for any other services that might have similar SSR issues

## Summary of Changes
1. Added `@Inject(PLATFORM_ID)` and `isPlatformBrowser` to detect runtime environment
2. Wrapped all browser-specific code in `isBrowser` checks
3. Service now only initializes Bootstrap functionality when running in browser
4. Prevents "window is not defined" error during server-side rendering
