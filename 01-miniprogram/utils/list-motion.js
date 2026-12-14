const HISTORY_FILTER_ANIMATION_MS = 660;

function normalizeMotionString(value) {
  if (value === undefined || value === null) {
    return '';
  }
  return String(value);
}

function getMotionKey(item) {
  return normalizeMotionString(item && item.id);
}

function withMotionState(item, state, index, gapClass) {
  return Object.assign({}, item, {
    _motionState: state || 'visible',
    _motionIndex: index,
    _motionDelayClass: `delay-${Math.min(index || 0, 5)}`,
    _motionGapClass: gapClass || (index === 0 ? 'is-gapless' : '')
  });
}

function buildVisibleMotionItems(items) {
  return (items || []).map((item, index) => withMotionState(item, 'visible', index));
}

function buildMotionTransition(currentItems, nextItems) {
  const current = currentItems || [];
  const next = nextItems || [];
  const currentByKey = {};
  const nextByKey = {};
  let hasLeaving = false;
  let hasEntering = false;

  current.forEach((item) => {
    const key = getMotionKey(item);
    if (key) {
      currentByKey[key] = item;
    }
  });

  next.forEach((item) => {
    const key = getMotionKey(item);
    if (key) {
      nextByKey[key] = item;
      if (!currentByKey[key] || currentByKey[key]._motionState === 'leaving') {
        hasEntering = true;
      }
    }
  });

  current.forEach((item) => {
    const key = getMotionKey(item);
    if (key && !nextByKey[key]) {
      hasLeaving = true;
    }
  });

  if (hasLeaving) {
    const firstNextKey = getMotionKey(next[0]);

    // Bucket 1: walk `next` in its natural order. This guarantees that when
    // we settle to `finalItems` (also `next`-ordered) at the end of the
    // animation, no kept item changes its `wx:key` slot. WeChat's diff then
    // only removes the leaving nodes — no DOM reorder, no visual jump.
    const entries = next.map((item, idx) => {
      const key = getMotionKey(item);
      const currentItem = currentByKey[key];
      const state = currentItem && currentItem._motionState !== 'leaving'
        ? 'visible'
        : 'entering';
      return {
        data: nextByKey[key] || item,
        state,
        delayIdx: idx,
        gapClass: idx === 0 ? 'is-gapless' : ''
      };
    });

    // Bucket 2: re-insert items that are leaving the list, anchored at the
    // index they used to occupy in `current`. They will collapse to height
    // 0 via the leave keyframe, so siblings around them do not shift.
    current.forEach((item, currentIdx) => {
      const key = getMotionKey(item);
      if (!nextByKey[key]) {
        const insertAt = Math.min(currentIdx, entries.length);
        entries.splice(insertAt, 0, {
          data: item,
          state: 'leaving',
          delayIdx: currentIdx,
          gapClass: currentIdx === 0 ? 'is-gapless' : ''
        });
      }
    });

    return {
      needsFinish: true,
      items: entries.map((entry, finalIdx) => {
        // Top-of-list gapless flag follows the actual rendered position,
        // not the original bucket index, so the first DOM child still
        // matches the `firstNextKey` rule from the legacy implementation.
        const gapClass = finalIdx === 0 || getMotionKey(entry.data) === firstNextKey
          ? 'is-gapless'
          : '';
        return withMotionState(entry.data, entry.state, entry.delayIdx, gapClass);
      }),
      finalItems: buildVisibleMotionItems(next)
    };
  }

  if (hasEntering) {
    return {
      needsFinish: true,
      items: next.map((item, index) => {
        const currentItem = currentByKey[getMotionKey(item)];
        return withMotionState(
          item,
          currentItem && currentItem._motionState !== 'leaving' ? 'visible' : 'entering',
          index
        );
      }),
      finalItems: buildVisibleMotionItems(next)
    };
  }

  return {
    needsFinish: false,
    items: buildVisibleMotionItems(next),
    finalItems: buildVisibleMotionItems(next)
  };
}

function runListMotionUpdate(page, options) {
  const nextItems = options.nextItems || [];
  const visibleKey = options.visibleKey;
  const timerKey = options.timerKey;
  const transition = buildMotionTransition(page.data[visibleKey], nextItems);
  const nextData = {};
  nextData[visibleKey] = transition.items;

  if (page[timerKey]) {
    clearTimeout(page[timerKey]);
    page[timerKey] = null;
  }

  page.setData(nextData);
  if (transition.needsFinish) {
    page[timerKey] = setTimeout(() => {
      page[timerKey] = null;
      const finalData = {};
      finalData[visibleKey] = transition.finalItems;
      page.setData(finalData);
    }, HISTORY_FILTER_ANIMATION_MS);
  }
}

module.exports = {
  HISTORY_FILTER_ANIMATION_MS,
  getMotionKey,
  withMotionState,
  buildVisibleMotionItems,
  buildMotionTransition,
  runListMotionUpdate
};
