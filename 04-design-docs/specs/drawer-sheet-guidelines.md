# Drawer / Sheet Guidelines

## Purpose
Use this document when editing any drawer, sheet, modal bottom panel, or similar touch-driven overlay in the WeChat Mini Program.

## Reference Implementation
1. The current in-project reference implementation is `pages/Home/BlackboardPending/BlackboardPending`.
2. Reuse that page's search drawer and add drawer pattern before creating a new interaction model.
3. When modifying that page, preserve the existing helper methods and WXML layering unless the requirement explicitly asks for a new drawer model.

## Required Pre-Check
1. Read this file before changing drawer structure, touch events, scroll behavior, or close animations.
2. Reuse an existing in-project drawer pattern when one already matches the requested behavior.
3. Prefer copy-and-minimal-adaptation over inventing a new interaction model inside the same project.

## Scroll And Touch Rules
1. Any drawer with its own scroll area must lock background page scrolling from the start of the open animation until the close animation fully finishes.
2. The background mask must intercept `touchmove` so swipes do not penetrate to the page behind.
3. Do not bind `catchtouchmove` on the whole drawer panel when that would block the drawer's own scrolling.
4. Keep the inner `scroll-view` as the intended content scroll container whenever the drawer contains long content.
5. Verify that scrolling inside the drawer content does not move the underlying page.
6. The page-level lock should stay tied to the drawer's `visible` state, not only its fully entered class, so the background remains frozen during both opening and closing motion.
7. Preferred lock (current `BlackboardPending` model): derive it declaratively in WXML, `page-meta page-style="{{(aVisible || bVisible) ? 'overflow:hidden;' : ''}}"`, and keep the mask's `catchtouchmove`. `overflow:hidden` on the page root only disables user scrolling; layout and the scroll position stay untouched, so nothing has to be restored on close.
8. Do not use the old fixed lock (`overflow:hidden;height:100vh;position:fixed;top:-{scrollTop}px` on `page-meta` and the root view, `buildFixedPageLockStyle` + `restorePageScroll`). It clips everything below one screen height (the page under the opening drawer turns blank) and collapses the document scroll offset to 0, so closing shows the page top for a frame before `wx.pageScrollTo` jumps back (flash/jump). Pages that still use it are legacy; migrate them to rule 7 when touched.
9. Never put `overflow:hidden` or a fixed height on the page root view when the page has `position: sticky` content; it becomes the sticky scroll container and sticking stops working.

## Top Area Rules
1. Separate the drawer into a top gesture guard area and a content scroll area.
2. The title area and the region above it must intercept vertical touch movement so the background page does not scroll through them.
3. The title area is not the drag-close region unless the requirement explicitly says so.
4. If the drawer has a close icon in the top area, keep that icon interactive while the area still blocks touch penetration.
5. The top gesture guard area should also catch `touchmove`, `touchend`, and `touchcancel` during handle drag so the gesture does not leak to the background page when the finger drifts away from the handle.
6. If the top guard area uses `catchtouchstart` / `catchtouchend`, the close icon inside that area must not rely on `tap` only.
7. In that case, the close icon must own its own close path with child-level `catchtouchstart` plus `catchtouchend` wired directly to the close handler, and `catchtap` may be kept as a fallback.
8. The child close icon touch handler must stop the event from bubbling to the top guard area's drag-end handler, or the close icon can silently fail.

## Drag Handle Rules
1. If a drawer supports drag-to-close, bind that gesture only on the dedicated top drag handle area.
2. Do not bind drag-close on the full drawer body or the whole content region.
3. Dragging from the handle should move the entire drawer with the finger on downward movement.
4. Upward drag from the handle must not move the drawer above its fully opened position.
5. On release, close when the downward drag crosses the close threshold and the gesture is primarily vertical.
6. On release, rebound smoothly to the opened position when the close threshold is not met.
7. Keep the close threshold shared across similar drawers on the same page unless the user explicitly requests different behavior.

## BlackboardPending Implementation Notes
1. Search drawer:
   - top guard area: `filter-top-shell`
   - drag handle: `filter-drag-bar`
   - content scroll container: `filter-scroll`
   - panel style state: `searchPanelStyle`
   - backdrop style state: `searchBackdropStyle`
2. Add drawer:
   - top guard area: `add-sheet-top-shell`
   - drag handle: `add-sheet-handle`
   - content scroll container: `add-sheet-scroll`
   - sticky bottom actions: `add-sheet-action-row` (must stay **outside** `scroll-view`)
   - panel layout: flex column + fixed height (`88vh`); scroll uses `flex:1; min-height:0; height:0` like `filter-scroll`
   - do **not** put CSS `overflow-y: auto` on the same node as `scroll-view` (causes dual scroll / broken touch on some devices)
   - panel style state: `addPanelStyle`
   - backdrop style state: `addBackdropStyle`
2b. Detail drawer (same page):
   - same flex panel + `scroll-view` + sticky `add-sheet-action-row` / `detail-sheet-action-row` pattern as the add drawer
   - mode tabs stay outside the scroll area
3. Shared page methods in `BlackboardPending.js`:
   - `openDrawer`
   - `closeDrawer`
   - `resetDrawerDragState`
   - `setDrawerVisualState`
   - `handleDrawerTouchStart`
   - `handleDrawerTouchMove`
   - `finishDrawerTouch`
   - `startDrawerSettleWindow` / `runAfterDrawerSettled` (defer non-critical writes until the slide-in ends)
   - `resetDrawerScroll` (persistent drawers only)
4. Shared helper functions in `BlackboardPending.js`:
   - `buildDrawerPanelStyle`
   - `buildDrawerBackdropStyle(progress, transition)` (returns only `opacity` + `transition`)
   - `getDrawerBackdropProgress`
5. Page-level background scroll lock is only `page-meta` `page-style="{{(searchVisible || detailVisible || addVisible) ? 'overflow:hidden;' : ''}}"`. There is no JS lock/unlock code and no scroll restore; the root view `.pending-page` has no lock style and no `overflow:hidden` (the sticky sort row depends on that).
6. The search drawer is persistently mounted (no `wx:if`): `DRAWER_CONFIGS.search.persistent = true`. Its hidden state (panel below the screen, `.filter-mask` `visibility:hidden` + `pointer-events:none`) is already rendered, so `openDrawer` switches to the open state in a single `setData` and the slide starts on the first frame after the tap. `scrollSelector: '.filter-scroll'` resets the content scroll to the top after it closes.
7. The add drawer stays mounted on demand (`wx:if`); `openDrawer` mounts it in the hidden state and switches to the open state from the `setData` callback plus `DRAWER_ENTER_DELAY_MS`, so the transition always has a rendered start point.
8. Both drawers use a progress-driven backdrop layer `drawer-backdrop` (first child of the mask). Blur and darkening are fixed in WXSS (search 10rpx / 0.32, add 10rpx / 0.28); JS only drives its `opacity` from `0` to `1`, so open, close and handle drag animate a compositor-friendly opacity instead of re-blurring the whole screen with a changing radius. The mask itself is transparent. Do not revert to class-only background toggles or animated blur radius.
9. Search-option data returned while the drawer is sliding in is queued with `runAfterDrawerSettled` and written after `DRAWER_ANIMATION_MS`, recomputing picker indexes against the drawer's current form (typed keywords are kept). On close without submit the form and option lists are restored to the applied state (`buildAppliedSearchState`), so reopening needs no data change.
10. Do not replace this implementation with a new drawer interaction style unless the user explicitly asks for a different behavior model.
11. When creating a similar drawer elsewhere, copy this page's layering and helper pattern first, then adapt names and styles minimally.
12. On this page, the search drawer close icon and add drawer close icon must keep the explicit child close wiring:
   - `catchtouchstart="noop"`
   - `catchtouchend` bound to the drawer close method
   - `catchtap` bound to the same close method
13. Do not simplify those close icons back to `bindtap` only while the top shell still owns touch interception.

## Calendar Implementation Notes
1. `pages/Apply/quickapply/Calendar/Calendar` now follows the same guarded-header rule for both drawers:
   - entry drawer close icon: `hideEntry`
   - stats drawer close icon: `hideStats`
2. Both close icons live inside `modal-top-shell`, so they must keep explicit child-level `catchtouchstart` + `catchtouchend` + `catchtap`.
3. Drawer state fields on this page:
   - entry: `entryModalPanelStyle`, `entryModalBackdropStyle`
   - stats: `statsModalPanelStyle`, `statsModalBackdropStyle`
4. Shared helper methods on this page mirror the BlackboardPending new model:
   - `buildDrawerPanelStyle`
   - `buildDrawerBackdropStyle`
   - `getDrawerBackdropProgress`
   - `setDrawerVisualState`
5. Legacy: `Calendar.js` still keeps the page root fixed during active drawer motion (the old lock that Scroll And Touch Rules 8 warns about) through:
   - `pageLockStyle`
   - `pageContentLockStyle`
   - `lockPageScroll`
   - `releasePageScrollLock`
   - existing `restorePageScroll`
6. Until it is migrated to the `page-meta` `overflow:hidden` lock, this page applies the fixed lock style to both:
   - `page-meta` `page-style`
   - the top-level root view `.directory-page`
7. If this page's top shell remains responsible for touch guarding, do not rewrite those close icons back to `bindtap` only.

## Home Side Drawer Notes
1. `pages/Home/Home` has the project's only left navigation drawer (`home-drawer-*`). The weather sky sits behind a transparent custom nav, so the drawer is a floating card below the nav row:
   - the mask covers the full screen but stays below the nav shell (`z-index` 16 < 18): the sky behind the nav dims with the page while the × toggle and title stay crisp. While `drawerVisible`, the nav shell gets `is-drawer-open`, its row is `pointer-events: none` and only the toggle stays tappable, so taps on the title fall through to the mask and close the drawer;
   - the mask itself has no background, `backdrop-filter` (not even `blur(0)`), `opacity` or `filter`, any of which would make it the backdrop root so the child blur samples nothing. Blur and darkening live on its first child `home-drawer-backdrop`, fixed at their final values;
   - the panel `top` comes from `drawerPanelStyle` (`navBarHeight + 8px`, set in `getHomeNavLayout`); its bottom clears `env(safe-area-inset-bottom)`.
2. There is no drag, so the `is-visible` class drives the backdrop `opacity` and the panel `translateX` as CSS transitions (`320ms`, `cubic-bezier(0.22, 0.61, 0.36, 1)`) instead of inline progress styles. Opening follows the on-demand model (mount hidden, then `setData` callback + `DRAWER_ENTER_DELAY_MS`, guarded by `_drawerOpenSeq` / `_drawerMountPending`); `DRAWER_CLOSE_DURATION` equals the transition time, and a repeated close during the close animation does not restart the timer.
3. Deliberate exception to Scroll And Touch rule 6: the `page-meta` lock follows `drawerToggleActive`, which turns false as soon as the close starts.
   - Why: a menu tap scrolls the page to its section while the card slides out. `handleDrawerMenuTap` starts that `wx.pageScrollTo` from the close `setData` callback (`closeDrawer({ onUnlocked })`), after the lock is gone, so it doesn't depend on how each platform treats programmatic scrolling under `overflow:hidden`.
   - Gestures stay blocked during the close because the still-mounted full-screen mask keeps `catchtouchmove`.
   - Do not re-key the lock to `drawerVisible` unless `wx.pageScrollTo` under `overflow:hidden` has been verified on iOS and Android devices.
4. The weather sky keeps animating while `drawerVisible` (`active="{{weatherActive}}"`; changed from the earlier pause-on-drawer per user request — the full-screen backdrop blur now re-samples moving clouds every frame, accepted for the sake of a living background).

## Animation Standard
1. Preferred standard for new or updated drawers on this project: reuse the `BlackboardPending` search drawer / add drawer animation model.
2. The preferred animation model is a coordinated two-layer animation:
   - progress-driven backdrop blur and mask darkening
   - panel translate animation
3. The backdrop must not use a class-only instant switch between clear and blurred states. It must be driven by a continuous progress value from `0` to `1`. In the current `BlackboardPending` model the progress drives the `opacity` of a `drawer-backdrop` layer whose blur and darkening are fixed at their final values (see Implementation Notes 8); `Calendar` still animates the blur radius (legacy).
4. During handle drag, backdrop blur and darkness must follow the drawer position in real time.
5. During close, the panel should slide downward while the backdrop becomes clearer at the same time. Do not clear the backdrop first and then move the panel.
6. In `BlackboardPending` and `Calendar`, the current preferred timing constants are:
   - open / close panel motion: `320ms`
   - rebound after incomplete drag: `220ms`
   - open trigger delay before entering visible state: `24ms`
   - close threshold for handle drag: `72px`
   - backdrop progress distance for drag-linked blur clearing: `closeThreshold * 3`
7. The current preferred easing for panel and backdrop motion is `cubic-bezier(0.22, 0.61, 0.36, 1)`.
8. The opened resting position is `translateY(0)`.
9. The hidden resting position is `translateY(100%)`.

## Animation Sequence
1. Open sequence for the preferred model:
   - set drawer visible state to `true`
   - this immediately locks background page scroll (`page-meta` derives `overflow:hidden` from the visible flags)
   - persistent drawer (hidden state already rendered): in the same `setData`, switch entered state to `true`, move the panel to the open position and backdrop progress to `1`
   - on-demand drawer (`wx:if`): initialize the panel in the hidden position, backdrop progress `0`, entered `false`; from the `setData` callback wait `DRAWER_ENTER_DELAY_MS`, then switch entered state to `true`, move the panel to the open position and backdrop progress to `1` in one `setData`
   - defer non-critical data writes that arrive during the slide-in (for example option lists) until the slide-in ends
2. Close sequence for the preferred model:
   - clear any pending open / close timers
   - reset drag state
   - in one `setData`, switch entered state to `false`, move panel back to the hidden position and backdrop progress from its current value to `0`
   - keep the drawer visible and keep page scrolling locked until the close duration finishes
   - after the panel close duration completes, set drawer visible state to `false`; the lock is released by the same flag and the page is exactly where it was, so no `wx.pageScrollTo` restore is needed
3. Rebound sequence for handle drag:
   - if release does not cross the close threshold, do not hide the drawer
   - move panel back to `translateY(0)` and backdrop progress back to `1` using the rebound transition
4. Mask blur/darkening and panel translate should start together so the overlay feels like one component.

## Animation State Ownership
1. Preferred state ownership for drawers that follow the `BlackboardPending` search / add pattern:
   - visible boolean
   - entered boolean
   - panel inline style string
   - backdrop inline style string
   - drag start coordinates and drag offset in instance fields
2. In `BlackboardPending`, search and add drawers use:
   - `searchVisible`, `searchEntered`, `searchPanelStyle`, `searchBackdropStyle`
   - `addVisible`, `addEntered`, `addPanelStyle`, `addBackdropStyle`
3. Shared helper methods already implementing this model in `BlackboardPending.js`:
   - `buildDrawerPanelStyle`
   - `buildDrawerBackdropStyle`
   - `getDrawerBackdropProgress`
   - `openDrawer`
   - `closeDrawer`
   - `setDrawerVisualState`
   - `handleDrawerTouchStart`
   - `handleDrawerTouchMove`
   - `finishDrawerTouch`
4. `Calendar.js` mirrors the same model with:
   - `entryModalPanelStyle`, `entryModalBackdropStyle`
   - `statsModalPanelStyle`, `statsModalBackdropStyle`
5. Reuse these helpers before creating page-specific animation code.

## Legacy Note
1. `BlackboardPending` detail drawer still uses an older class-and-timer animation pattern driven mainly by `detailEntered`.
2. That detail drawer remains a valid compatibility reference when only small fixes are needed there.
3. For new drawer work or broader refactors, prefer aligning with the search / add drawer animation model instead of creating a third style.

## Structure Recommendations
1. Keep mask, panel, top guard, handle, header, and content scroll container as clearly separated blocks in WXML.
2. Keep drag state, panel transform state, and backdrop progress state explicit in page data or well-scoped instance fields.
3. Avoid mixing unrelated business logic into drawer touch handlers.
4. Reuse shared helpers for open, close, drag state reset, panel transform updates, and backdrop progress updates when multiple drawers on the same page follow the same model.

## System Back / Swipe Back Intercept (Mandatory)
1. Any page with a drawer, sheet, modal bottom panel, or blocking popup **must** intercept system return (iOS/Android edge swipe, Android hardware back, and `wx.navigateBack` while the overlay is open) so the **topmost overlay closes first** instead of leaving the page.
2. Shared implementation:
   - Behavior: `Senparc.Weixin.WxOpen.AppDemo/behaviors/overlay-back-intercept.js`
   - Transparent `page-container` bound to `backInterceptShow` (see snippet below)
   - Page method `getOpenOverlayClosers()` returning close functions **top-first**
3. Do **not** permanently set `"disableSwipeBack": true` in page JSON to solve this. That kills swipe-back even when no drawer is open and does not handle Android hardware back. Prefer `page-container` intercept.
4. WXML snippet (one per page; official limit is a single `page-container` on the page):

```xml
<!-- 系统侧滑/返回拦截：抽屉打开时先关遮罩，不离开页面 -->
<page-container
  show="{{backInterceptShow}}"
  overlay="{{false}}"
  duration="{{0}}"
  position="center"
  z-index="1"
  custom-style="position:fixed;left:0;top:0;width:0;height:0;opacity:0;pointer-events:none;overflow:hidden;"
  bind:beforeleave="onOverlayBackBeforeLeave"
  bind:afterleave="onOverlayBackAfterLeave"
/>
```

5. JS wiring:

```js
var overlayBackIntercept = require('../../../behaviors/overlay-back-intercept'); // adjust depth

Page({
  behaviors: [overlayBackIntercept],
  // ...
  getOpenOverlayClosers: function () {
    var list = [];
    var self = this;
    if (self.data.detailVisible && typeof self.closeDetail === 'function') {
      list.push(function () { self.closeDetail(); });
    }
    if (self.data.filterVisible && typeof self.closeFilter === 'function') {
      list.push(function () { self.closeFilter(); });
    }
    return list;
  }
});
```

6. The Behavior lightly wraps `setData` only to detect overlay-flag keys (e.g. `*Visible` / `showEntryModal`). It must **not** force a `setData` callback on every update — that serializes rendering and can hide skeleton screens / enter animations (white flash then content). Sync of `backInterceptShow` runs on the next macrotask. Prefer real close methods in `getOpenOverlayClosers` so animations and scroll unlock still run.
7. Platform note: WeChat documents that HarmonyOS may not intercept page return via `page-container` yet.
8. Validation for this rule:
   - No overlay open → swipe/back leaves the page normally
   - Overlay open → swipe/back closes top overlay only
   - Stacked overlays → each back closes one layer, then leaves
   - No permanent `disableSwipeBack` left solely for this problem

## Validation Checklist
1. Swiping in the drawer title area must not scroll the page behind.
2. Swiping in the drawer content area must scroll only the drawer content.
3. Dragging the top handle downward a short distance must rebound.
4. Dragging the top handle downward beyond the threshold must close the drawer.
5. Background blur must increase during open and decrease during close.
6. Background blur must follow handle drag progress instead of switching only at the end.
7. From the start of open until the end of close, the background page must stay non-scrollable.
8. Opening and closing transitions must remain smooth after adding drag behavior.
9. System swipe/back closes the open drawer first (see System Back / Swipe Back Intercept).
10. Open the drawer after scrolling more than one screen down: the page behind the sliding panel must stay fully painted (no blank lower half), and after closing the page must stay exactly where it was (no flash of the page top, no jump).
11. Re-run the required JS / WXML / WXSS encoding and structure checks from `AGENTS.md` before finishing.
