# Task: Make specific sidebar dropdown texts white in dark mode

## Steps:
1. [x] Edit Frontend/src/components/WeatherInventorySystem.jsx: Update classNames for the four forms dropdown buttons (Liquidation Form, Reimbursement Form, Cash Advance Form, Purchase Order Form) to include dark:text-white for text colors and dark:hover:bg-gray-800 for hover background.
2. [ ] Verify the changes by running the app and checking in dark mode.
3. [ ] Complete the task.

# Complete Dark Mode for Purchase Orders

## Steps:
- [x] 1. Add dark mode classes to main container (bg-gray-100 dark:bg-gray-900 min-h-full)
- [x] 2. Update headings (h2 and h3) with dark:text-gray-200
- [x] 3. Update search icon and input with dark variants (text-gray-500, bg-gray-800, border-gray-700, text-gray-200)
- [x] 4. Update table container (dark:bg-gray-800) and header border (dark:border-gray-700)
- [x] 5. Add getStatusColor function for badges with dark variants (yellow for Pending, green for Completed, red for Cancelled)
- [x] 6. Update table (divide-y dark:divide-gray-700), thead (dark:bg-gray-700, th dark:text-gray-400), tbody (dark:bg-gray-900 dark:divide-gray-700), tr (dark:hover:bg-gray-700), td (dark:text-gray-200)
- [x] 7. Update action buttons with dark text variants (dark:text-green-400 dark:hover:text-green-600, etc.)
- [x] 8. Verify changes by running the app and testing dark mode toggle

# Complete Dark Mode for System Settings

## Steps:
- [x] 1. Add dark mode classes to main container (p-6 bg-gray-100 dark:bg-gray-900 min-h-full)
- [x] 2. Update h2 with dark:text-gray-200
- [x] 3. Update all cards to include dark:bg-gray-800 (Notifications already has; add to Appearance, Regional, Security)
- [x] 4. Update all h3 headings to dark:text-gray-200 and icons to dark:text-blue-400
- [x] 5. Update labels to text-gray-700 dark:text-gray-300
- [x] 6. Update all select inputs with dark variants (bg-gray-800, border-gray-600, text-gray-200, focus:ring-blue-400)
- [x] 7. Update checkbox inputs with dark border and focus
- [x] 8. Update security and save buttons with dark hover variants (e.g., dark:hover:bg-blue-600/90)
- [ ] 9. Verify changes by running the app and testing dark mode toggle

# Complete Dark Mode for Dashboard

## Steps:
- [x] 1. Update main container to bg-gray-50 dark:bg-gray-900
- [x] 2. Update section h2 to text-gray-900 dark:text-white
- [x] 3. Update MetricCard: container dark:bg-gray-800, texts dark:text-gray-300/white, trend dark:text-green-400/red-400, icon bg dark variants (e.g., dark:bg-blue-900)
- [x] 4. Update Chart: container dark:bg-gray-800, h3 dark:text-white, bar dark:bg-blue-400 hover:dark:bg-blue-300, list texts dark:text-gray-200/white
- [x] 5. Update AlertItem: colors with dark variants (e.g., critical dark:bg-red-900 dark:border-red-400 dark:text-red-200), icon dark:text-red-400, time dark:text-red-400
- [x] 6. Update QuickActionButton: add dark:hover:opacity-80
- [x] 7. Ensure icons and grids adapt (no changes needed if inheriting)
- [x] 8. Verify changes by running the app and testing dark mode toggle
