const auth = require('../../../../utils/auth');
const identity = require('../../../../utils/identity');
const locationUtils = require('../../../../utils/location');
var overlayBackIntercept = require('../../../../behaviors/overlay-back-intercept');

const { getNavLayout, normalizeString, requestQuickApplyApi } = require('../common');

const ENTER_DELAY_MS = 80;
const EMPTY_REFNO = 'select';
const TRAVEL_STATUSES = ['市技', '外技', '市商', '外商', '出差'];
// 与旧页的日期输入校验保持一致：只有休假、培训允许填写多日。
const MULTI_DAY_STATUSES = ['休假', '培训'];
const ADDRESS_REQUIRED_STATUSES = ['市技', '外技', '市商', '外商', '出差', '外出', '培训', '待命'];
const REPORT_REQUIRED_STATUSES = ['外出', '培训', '库房'];
const TIMELINE_START_MINUTE = 8 * 60;
const TIMELINE_END_MINUTE = 18 * 60;
const WEEK_PICKER_YEAR_SPAN = 3;
const DRAWER_ANIMATION_MS = 320;
const DRAWER_REBOUND_MS = 220;
const DRAWER_OPEN_DELAY_MS = 24;
const DRAWER_CLOSE_THRESHOLD = 72;
const DRAWER_VERTICAL_RATIO = 1.2;
const DRAWER_PROGRESS_DISTANCE = DRAWER_CLOSE_THRESHOLD * 3;
const DRAWER_HIDDEN_TRANSLATE = '100%';
const DRAWER_OPEN_TRANSLATE = '0px';
const DRAWER_PANEL_TRANSITION = `transform ${DRAWER_ANIMATION_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1)`;
const DRAWER_REBOUND_TRANSITION = `transform ${DRAWER_REBOUND_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1)`;
const DRAWER_BACKDROP_TRANSITION = `background ${DRAWER_ANIMATION_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1), backdrop-filter ${DRAWER_ANIMATION_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1)`;
const DRAWER_BACKDROP_REBOUND_TRANSITION = `background ${DRAWER_REBOUND_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1), backdrop-filter ${DRAWER_REBOUND_MS}ms cubic-bezier(0.22, 0.61, 0.36, 1)`;

const DRAWER_CONFIGS = {
  entry: {
    visibleField: 'showEntryModal',
    enteredField: 'entryModalEntered',
    styleField: 'entryModalPanelStyle',
    backdropStyleField: 'entryModalBackdropStyle',
    backdropMaxAlpha: 0.44,
    backdropMaxBlurRpx: 4,
    enterTimerProp: '_entryModalEnterTimer',
    closeTimerProp: '_entryModalCloseTimer'
  },
  stats: {
    visibleField: 'showStatsModal',
    enteredField: 'statsModalEntered',
    styleField: 'statsModalPanelStyle',
    backdropStyleField: 'statsModalBackdropStyle',
    backdropMaxAlpha: 0.44,
    backdropMaxBlurRpx: 4,
    enterTimerProp: '_statsModalEnterTimer',
    closeTimerProp: '_statsModalCloseTimer'
  }
};

const TEXTS = {
  pageTitle: '工作日历',
  heroTitle: '工作日历',
  managerHint: '经理/文员可查看区域人员日历',
  personalHint: '当前账号仅可查看本人日历',
  select: '请选择',
  today: '今天',
  query: '查询',
  stats: '统计',
  add: '新增',
  loading: '加载中...',
  noData: '暂无日历数据',
  noDayData: '当前日期暂无记录',
  detailTitleSuffix: '日历记录',
  guideTitle: '填写说明',
  addTitle: '新增工作日历',
  editTitle: '修改工作日历',
  dateLabel: '记录日期',
  statusLabel: '工作状态',
  localLabel: '节假日',
  refNoLabel: '受付号',
  timeLabel: '时间',
  allDay: 'ALL DAY',
  daysLabel: '天数',
  addressLabel: '地点',
  reportLabel: '当日工作',
  resultLabel: '当日总结',
  planLabel: '来日计划',
  noteLabel: '备注',
  cancel: '取消',
  confirm: '确认',
  yes: '是',
  name: '姓名',
  total: '合计',
  statsTitle: '工作日历统计',
  startDate: '开始日期',
  endDate: '结束日期',
  areaLabel: '部门',
  saveConfirmTitle: '保存提醒',
  saveConfirmContent: '确实要保存日历吗？',
  saveSuccess: '保存成功',
  saveFailed: '保存失败',
  workerLoadFailed: '获取人员列表失败',
  calendarLoadFailed: '获取日历失败',
  detailLoadFailed: '获取日历详情失败',
  statsLoadFailed: '统计失败',
  refNoLoadFailed: '获取 RefNo 失败',
  ownerOnly: '日历只能本人修改',
  statusRequired: '必须选择工作状态',
  daysRequired: '天数不能为空',
  daysInvalid: '天数只能输入数字，且小数仅能为 0 或 5',
  daysHalfOnly: '非休假/病假/培训状态，只能输入 1 天或 0.5 天',
  daysPmOnly: '下午录入只能填写 0.5 天',
  refNoRequired: '出差类型必须选择 RefNo',
  addressRequired: '外出/培训/待命/出差类型必须填写地点',
  reportRequired: '外出/培训/库房类型必须填写工作内容',
  statsAreaRequired: '必须选择部门',
  statsDateRequired: '开始日期和结束日期都不能为空',
  addBlockedMorning: '当天日历已经输入，请点击当天记录进行修改',
  addBlockedAfternoon: '当天下午日历已经输入，请点击当天记录进行修改',
  weekdays: ['日', '一', '二', '三', '四', '五', '六'],
  weekNames: ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'],
  guides: [
    '1，点击新增弹窗输入当日日历。',
    '2，点击日历或下方记录卡可进入修改。',
    '3，上下午分界线按旧保存规则：仅“出差”为 14:00，其余状态（含市技/外技/市商/外商）为 12:00；休假/培训可填写多天，其余上午可填 1 天或 0.5 天，下午只能填 0.5 天。',
    '4，外出办事、培训、库房状态必须填写工作内容。',
    '5，坐班、库房、居家办公、休假可以不填写地点。',
    '6，出差、外出、培训、待命必须填写地点。',
    '7，市技/外技/市商/外商/出差会显示 RefNo 与节假日选项。'
  ]
};
const STATUS_OPTIONS = [{ value: '', label: TEXTS.select }];
const AREA_OPTIONS = [{ value: '', label: TEXTS.select }];
const VIEW_OPTIONS = [
  { value: 'month', label: '月' },
  { value: 'week', label: '周' },
  { value: 'day', label: '日' }
];
const TIME_SLOT_OPTIONS = Array.from({ length: TIMELINE_END_MINUTE / 60 - TIMELINE_START_MINUTE / 60 }, (_, index) => {
  const minute = TIMELINE_START_MINUTE + index * 60;
  return {
    key: String(minute),
    minute,
    label: `${padHour(Math.floor(minute / 60))}:00`
  };
});
const STATS_COLUMNS = [
  { key: 'zuoban', label: '坐班' },
  { key: 'chuchai', label: '出差' },
  { key: 'kufang', label: '库房' },
  { key: 'waichu', label: '外出' },
  { key: 'jujia', label: '居家' },
  { key: 'daimin', label: '待命' },
  { key: 'peixun', label: '培训' },
  { key: 'xiujia', label: '休假' }
];

const STATUS_COLORS = {
  '坐班': '#2563EB',
  '市技': '#0EA5E9',
  '外技': '#0284C7',
  '市商': '#7C3AED',
  '外商': '#A855F7',
  '库房': '#F97316',
  '外出': '#F59E0B',
  '居家': '#14B8A6',
  '培训': '#EC4899',
  '待命': '#64748B',
  '休假': '#10B981',
  '病假': '#EF4444'
};

const DB_KEYS = {
  location: '地点',
  workStatus: '工作状态',
  note: '备注',
  name: '姓名'
};

[
  ['坐班', '坐班'],
  ['市技', '出差(市内技术)'],
  ['外技', '出差(外埠技术)'],
  ['市商', '出差(市内商务)'],
  ['外商', '出差(外埠商务)'],
  ['库房', '库房'],
  ['外出', '外出办事'],
  ['居家', '居家办公'],
  ['培训', '培训'],
  ['待命', '待命'],
  ['休假', '休假'],
  ['病假', '病假']
].forEach((item) => STATUS_OPTIONS.push({ value: item[0], label: item[1] }));

[
  '办公室',
  '北京',
  '成都',
  '广州',
  '上海',
  '沈阳',
  '西安'
].forEach((item) => AREA_OPTIONS.push({ value: item, label: item }));

function getLogin() { return identity.getOwnerKey(); }

function formatCalendarWorkAddress(value) {
  const normalized = normalizeString(value);
  if (!normalized) {
    return '';
  }
  const parts = normalized.split(',').map((item) => normalizeString(item)).filter(Boolean);
  return parts.length > 2 ? parts.slice(0, 2).join(',') : normalized;
}

function getName() {
  return normalizeString(identity.readIdentityMirror().name);
}

function getDept() {
  return normalizeString(identity.readIdentityMirror().department);
}

function getArea() {
  return normalizeString(identity.readIdentityMirror().myarea);
}

function canManage() {
  const authority = normalizeString(identity.getAuthority());
  return authority.indexOf('M') >= 0 || authority.indexOf('AS') >= 0;
}

function pad2(value) {
  return String(value).padStart(2, '0');
}

function padHour(value) {
  return String(value).padStart(2, '0');
}

function formatIsoDate(date) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

function formatLegacyDate(date) {
  return `${date.getFullYear()}/${date.getMonth() + 1}/${date.getDate()}`;
}

function parseDate(value) {
  const raw = normalizeString(value).replace(/年/g, '-').replace(/月/g, '-').replace(/日/g, '').replace(/\//g, '-');
  const match = raw.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  return match ? new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3])) : null;
}

function parseJson(value) {
  if (typeof value !== 'string') {
    return value;
  }
  try {
    return JSON.parse(value);
  } catch (error) {
    return null;
  }
}

function parseList(payload) {
  if (Array.isArray(payload)) {
    return payload;
  }
  const parsed = parseJson(payload) || payload || {};
  if (Array.isArray(parsed.root)) {
    return parsed.root;
  }
  if (Array.isArray(parsed.list)) {
    return parsed.list;
  }
  if (Array.isArray(parsed.data)) {
    return parsed.data;
  }
  if (parsed.data && Array.isArray(parsed.data.list)) {
    return parsed.data.list;
  }
  if (parsed.status != null) {
    const status = parseJson(parsed.status) || parsed.status;
    if (Array.isArray(status)) {
      return status;
    }
    if (status && Array.isArray(status.root)) {
      return status.root;
    }
  }
  return [];
}

function unwrapApiPayload(payload, fallbackMessage) {
  const parsed = parseJson(payload) || payload || {};
  if (parsed && typeof parsed === 'object' && !Array.isArray(parsed) && parsed.success === false) {
    throw new Error(normalizeString(parsed.msg) || fallbackMessage);
  }
  return parsed;
}

function getPayloadData(payload) {
  return payload && typeof payload === 'object' && !Array.isArray(payload) && payload.data
    ? payload.data
    : payload;
}

function startOfMonth(date) {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

function addDays(date, offset) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + offset);
}

function startOfWeek(date) {
  const current = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  current.setDate(current.getDate() - current.getDay());
  return current;
}

function startOfGrid(date) {
  const first = startOfMonth(date);
  first.setDate(first.getDate() - first.getDay());
  return first;
}

function buildMonthTitle(date) {
  return `${date.getFullYear()}年${date.getMonth() + 1}月`;
}

function buildRangeDateLabel(date, includeYear = true) {
  const month = pad2(date.getMonth() + 1);
  const day = pad2(date.getDate());
  return includeYear ? `${date.getFullYear()}/${month}/${day}` : `${month}/${day}`;
}

function buildWeekRangeLabel(date) {
  const weekStart = startOfWeek(date);
  const weekEnd = addDays(weekStart, 6);
  return weekStart.getFullYear() === weekEnd.getFullYear()
    ? `${buildRangeDateLabel(weekStart)} - ${buildRangeDateLabel(weekEnd, false)}`
    : `${buildRangeDateLabel(weekStart)} - ${buildRangeDateLabel(weekEnd)}`;
}

function buildWeekTitle(date) {
  return buildWeekRangeLabel(date);
}

function buildDayTitle(date) {
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
}

function buildCurrentTitle(date, view) {
  if (view === 'week') {
    return buildWeekTitle(date);
  }
  if (view === 'day') {
    return buildDayTitle(date);
  }
  return buildMonthTitle(date);
}

function formatMonthValue(date) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}`;
}

function parseMonthValue(value) {
  const raw = normalizeString(value);
  const match = raw.match(/^(\d{4})-(\d{1,2})$/);
  return match ? new Date(Number(match[1]), Number(match[2]) - 1, 1) : null;
}

function resolveCursorDate(date, view) {
  if (view === 'month') {
    return new Date(date.getFullYear(), date.getMonth(), 1);
  }
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function clampDateToMonth(monthDate, preferredDay) {
  const safeDay = Math.max(1, Number(preferredDay) || 1);
  const monthDays = new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 0).getDate();
  return new Date(monthDate.getFullYear(), monthDate.getMonth(), Math.min(safeDay, monthDays));
}

function buildWeekPickerOptions(anchorDate) {
  const centerYear = anchorDate.getFullYear();
  const startYear = centerYear - WEEK_PICKER_YEAR_SPAN;
  const endYear = centerYear + WEEK_PICKER_YEAR_SPAN;
  const start = startOfWeek(new Date(startYear, 0, 1));
  const end = startOfWeek(new Date(endYear + 1, 0, 1));
  const options = [];
  for (let cursor = new Date(start.getFullYear(), start.getMonth(), start.getDate()); cursor < end; cursor = addDays(cursor, 7)) {
    options.push({
      value: formatIsoDate(cursor),
      label: buildWeekRangeLabel(cursor)
    });
  }
  return {
    startYear,
    endYear,
    options
  };
}

function buildSelectedLabel(isoDate) {
  const date = parseDate(isoDate);
  if (!date) {
    return '';
  }
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日 ${TEXTS.weekNames[date.getDay()]}`;
}
function getStatusColor(value) {
  return STATUS_COLORS[normalizeString(value)] || '#2563EB';
}

function getStatusLabel(value) {
  const matched = STATUS_OPTIONS.find((item) => item.value === normalizeString(value));
  return matched ? matched.label : normalizeString(value);
}

function formatMinuteLabel(minute) {
  const total = Math.max(0, Number(minute) || 0);
  const hour = Math.floor(total / 60);
  const minutes = total % 60;
  return `${padHour(hour)}:${padHour(minutes)}`;
}

function getHalfDayThreshold(statusValue) {
  return TRAVEL_STATUSES.indexOf(normalizeString(statusValue)) >= 0 ? 14 * 60 : 13 * 60;
}

function parseEventShape(rawTitle) {
  const normalized = normalizeString(rawTitle);
  const prefix = normalized.charAt(0).toUpperCase();
  if ((prefix === 'A' || prefix === 'P') && normalized.length > 1) {
    return {
      halfTag: prefix === 'A' ? 'AM' : 'PM',
      statusValue: normalized.slice(1)
    };
  }
  return {
    halfTag: '',
    statusValue: normalized
  };
}

function resolveEventWindow(statusValue, timeLabel, days) {
  const normalizedTime = normalizeString(timeLabel).toUpperCase();
  const normalizedDays = normalizeString(days);
  const threshold = getHalfDayThreshold(statusValue);
  if (normalizedTime === 'AM') {
    return { startMinute: TIMELINE_START_MINUTE, endMinute: threshold };
  }
  if (normalizedTime === 'PM') {
    return { startMinute: threshold, endMinute: TIMELINE_END_MINUTE };
  }
  if (normalizedDays === '0.5') {
    return { startMinute: TIMELINE_START_MINUTE, endMinute: threshold };
  }
  return { startMinute: TIMELINE_START_MINUTE, endMinute: TIMELINE_END_MINUTE };
}

function isFullDayValue(days) {
  const normalized = normalizeString(days);
  return normalized === '1' || normalized === '1.0' || normalized === '1.00';
}

function isAllDayEvent(event) {
  const timeLabel = normalizeString(event && event.timeLabel).toUpperCase();
  return timeLabel === '全天' || timeLabel === 'ALL DAY' || isFullDayValue(event && event.days);
}

function buildTimelineEvents(events) {
  const total = TIMELINE_END_MINUTE - TIMELINE_START_MINUTE;
  return (events || []).filter((item) => !isAllDayEvent(item)).map((item) => {
    const startMinute = Math.max(TIMELINE_START_MINUTE, Math.min(TIMELINE_END_MINUTE, Number(item.startMinute) || TIMELINE_START_MINUTE));
    const endMinute = Math.max(startMinute + 30, Math.min(TIMELINE_END_MINUTE, Number(item.endMinute) || TIMELINE_END_MINUTE));
    const top = ((startMinute - TIMELINE_START_MINUTE) / total) * 100;
    const height = Math.max(8, ((endMinute - startMinute) / total) * 100);
    return Object.assign({}, item, {
      topStyle: `${top}%`,
      heightStyle: `${height}%`,
      timeRangeLabel: `${formatMinuteLabel(startMinute)} - ${formatMinuteLabel(endMinute)}`
    });
  }).sort((left, right) => left.startMinute - right.startMinute);
}

function buildRefNoOptions(list, extraValue) {
  const options = [{ value: EMPTY_REFNO, label: TEXTS.select }];
  const seen = { [EMPTY_REFNO]: true };
  (list || []).forEach((item) => {
    const value = normalizeString(item.RefNo || item.value || item.label);
    if (value && !seen[value]) {
      seen[value] = true;
      options.push({ value, label: value });
    }
  });
  const extra = normalizeString(extraValue);
  if (extra && extra !== 'NA' && !seen[extra]) {
    options.push({ value: extra, label: extra });
  }
  return options;
}

function sanitizeDays(value) {
  let next = normalizeString(value).replace(/[^\d.]/g, '').replace(/\.{2,}/g, '.');
  const dotIndex = next.indexOf('.');
  if (dotIndex >= 0) {
    next = `${next.slice(0, dotIndex + 1)}${next.slice(dotIndex + 1).replace(/\./g, '')}`;
  }
  if (next.startsWith('.')) {
    next = `0${next}`;
  }
  return next;
}

function validHalfStep(value) {
  return /^(\d+)(\.(0|5))?$/.test(value);
}

function getAmpm(status, now = new Date()) {
  // 与旧 HandlerU.CalendarSave 的最终拆日一致，不能把四种具体出差状态套用 14 点。
  const threshold = normalizeString(status) === '出差' ? 14 : 12;
  return now.getHours() >= threshold ? 'PM' : 'AM';
}

function getDefaultDays(status, now = new Date()) {
  return getAmpm(status, now) === 'PM' ? '0.5' : '1';
}

function toast(message) {
  wx.showToast({ title: message, icon: 'none' });
}

function confirmDialog(title, content) {
  return new Promise((resolve) => {
    wx.showModal({
      title,
      content,
      success: (res) => resolve(!!res.confirm),
      fail: () => resolve(false)
    });
  });
}

function buildEvent(item, index) {
  const rawDate = normalizeString(item.start || item.Start || item.inputDate || item.Date || item['时间']);
  const parsedDate = parseDate(rawDate);
  if (!parsedDate) {
    return null;
  }
  const rawTitle = normalizeString(item.title || item.workstatus || item.status || item[DB_KEYS.workStatus]);
  const eventShape = parseEventShape(rawTitle);
  const statusValue = normalizeString(item.workstatus || item.status || item[DB_KEYS.workStatus] || eventShape.statusValue);
  const refNo = normalizeString(item.RefNo);
  const timeLabel = normalizeString(item.AMorPM || item.ampm || eventShape.halfTag) || (rawDate.match(/\b(\d{1,2}:\d{2})\b/) || [])[1] || '全天';
  const days = normalizeString(item.Dates || item.days || item.CalendarDates || (eventShape.halfTag ? '0.5' : '1'));
  const window = resolveEventWindow(statusValue, timeLabel, days);
  const allDay = isFullDayValue(days) || normalizeString(timeLabel) === '全天';
  return {
    id: normalizeString(item.id || item.ID || `${formatIsoDate(parsedDate)}-${index}`),
    date: formatIsoDate(parsedDate),
    legacyDate: formatLegacyDate(parsedDate),
    statusValue,
    title: getStatusLabel(statusValue),
    color: normalizeString(item.color) || getStatusColor(statusValue),
    timeLabel,
    displayTimeLabel: allDay ? '全天' : timeLabel,
    startMinute: window.startMinute,
    endMinute: window.endMinute,
    refNo: refNo === 'NA' ? '' : refNo,
    days,
    daysLabel: days ? `${days}天` : '',
    workAddress: normalizeString(item.WorkAddress || item.address || item[DB_KEYS.location]),
    report: normalizeString(item.Report || item.report),
    result: normalizeString(item.Result || item.result),
    plan: normalizeString(item.ScPlan || item.Plan || item.plan),
    note: normalizeString(item.Note || item.note || item[DB_KEYS.note]),
    ownerLogin: normalizeString(item.LoginName || item.login || item.Login),
    allDay,
    isLocal: normalizeString(item.isLocal).toUpperCase() === 'Y'
  };
}

function buildCells(cursorDate, selectedDate, eventMap) {
  const gridStart = startOfGrid(cursorDate);
  const today = formatIsoDate(new Date());
  const cells = [];
  for (let i = 0; i < 42; i += 1) {
    const date = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + i);
    const isoDate = formatIsoDate(date);
    const items = eventMap[isoDate] || [];
    cells.push({
      date: isoDate,
      day: date.getDate(),
      isCurrentMonth: date.getMonth() === cursorDate.getMonth(),
      isToday: isoDate === today,
      isSelected: isoDate === selectedDate,
      preview: items.slice(0, 2).map((event) => ({ id: event.id, title: event.title, color: event.color })),
      extra: Math.max(0, items.length - 2)
    });
  }
  return cells;
}

function buildWeekColumns(cursorDate, selectedDate, eventMap) {
  const weekStart = startOfWeek(cursorDate);
  const today = formatIsoDate(new Date());
  const columns = [];
  for (let i = 0; i < 7; i += 1) {
    const date = addDays(weekStart, i);
    const isoDate = formatIsoDate(date);
    columns.push({
      date: isoDate,
      day: date.getDate(),
      weekday: TEXTS.weekdays[date.getDay()],
      label: `${date.getMonth() + 1}/${date.getDate()}`,
      isToday: isoDate === today,
      isSelected: isoDate === selectedDate,
      events: (eventMap[isoDate] || []).map((item) => Object.assign({}, item, { localText: item.isLocal ? '节假日' : '' })),
      allDayEvents: (eventMap[isoDate] || [])
        .map((item) => Object.assign({}, item, { localText: item.isLocal ? '节假日' : '' }))
        .filter((item) => item.allDay),
      timelineEvents: buildTimelineEvents((eventMap[isoDate] || []).map((item) => Object.assign({}, item, { localText: item.isLocal ? '节假日' : '' })))
    });
  }
  return columns;
}

function getRequestRange(cursorDate, view) {
  if (view === 'week') {
    const start = startOfWeek(cursorDate);
    return { start: addDays(start, -1), end: addDays(start, 7) };
  }
  if (view === 'day') {
    const start = new Date(cursorDate.getFullYear(), cursorDate.getMonth(), cursorDate.getDate());
    return { start: addDays(start, -1), end: addDays(start, 1) };
  }
  const start = startOfGrid(cursorDate);
  return { start: addDays(start, -1), end: addDays(start, 42) };
}

function buildStatsRows(payload) {
  return parseList(payload).map((item, index) => {
    const normalized = {
      zuoban: Number(normalizeString(item.zuoban) || 0),
      chuchai: Number(normalizeString(item.chuchai) || 0)
        + Number(normalizeString(item.shiji) || 0)
        + Number(normalizeString(item.waiji) || 0)
        + Number(normalizeString(item.shishang) || 0)
        + Number(normalizeString(item.waishang) || 0),
      kufang: Number(normalizeString(item.kufang) || 0),
      waichu: Number(normalizeString(item.waichu) || 0),
      jujia: Number(normalizeString(item.jujia) || 0),
      daimin: Number(normalizeString(item.daimin) || 0),
      peixun: Number(normalizeString(item.peixun) || 0),
      xiujia: Number(normalizeString(item.xiujia) || 0)
    };
    const metrics = STATS_COLUMNS.map((column) => ({ label: column.label, value: String(normalized[column.key] || 0) }));
    return {
      id: `${normalizeString(item[DB_KEYS.name] || item.name || index)}-${index}`,
      name: normalizeString(item[DB_KEYS.name] || item.name || `${index + 1}`),
      metrics,
      total: String(metrics.reduce((sum, metric) => sum + Number(metric.value || 0), 0))
    };
  });
}

function buildDrawerPanelStyle(translateY, transition) {
  const normalizedTranslate = typeof translateY === 'number'
    ? `${Math.max(0, translateY)}px`
    : (translateY || DRAWER_OPEN_TRANSLATE);

  return `transform: translate3d(0, ${normalizedTranslate}, 0); transition: ${transition || 'none'};`;
}

function clampDrawerProgress(progress) {
  return Math.max(0, Math.min(1, Number(progress) || 0));
}

function buildDrawerBackdropStyle(progress, transition, maxAlpha, maxBlurRpx) {
  const normalizedProgress = clampDrawerProgress(progress);
  const alpha = ((Number(maxAlpha) || 0) * normalizedProgress).toFixed(3);
  const blur = ((Number(maxBlurRpx) || 0) * normalizedProgress).toFixed(2);

  return `background: rgba(15, 23, 42, ${alpha}); backdrop-filter: blur(${blur}rpx); -webkit-backdrop-filter: blur(${blur}rpx); transition: ${transition || 'none'};`;
}

function buildFixedPageLockStyle(scrollTop) {
  const normalizedTop = Math.max(0, Number(scrollTop) || 0);
  return `overflow:hidden;height:100vh;position:fixed;left:0;right:0;top:-${normalizedTop}px;width:100%;`;
}

function getDrawerBackdropProgress(offset) {
  return 1 - clampDrawerProgress((Number(offset) || 0) / DRAWER_PROGRESS_DISTANCE);
}

function shouldCloseDrawer(deltaX, deltaY) {
  return deltaY > DRAWER_CLOSE_THRESHOLD && Math.abs(deltaY) > Math.abs(deltaX) * DRAWER_VERTICAL_RATIO;
}

// 公共准入先渲染底壳，身份确认后执行原页面初始化。
const { withPageAuth } = require('../../../../utils/page-auth');

Page(withPageAuth({
  behaviors: [overlayBackIntercept],

  data: {
    texts: TEXTS,
    weekdayLabels: TEXTS.weekdays,
    timeSlotOptions: TIME_SLOT_OPTIONS,
    statusOptions: STATUS_OPTIONS,
    areaOptions: AREA_OPTIONS,
    viewOptions: VIEW_OPTIONS,
    statsColumns: STATS_COLUMNS,
    guideItems: TEXTS.guides,
    topNavShellStyle: '',
    topNavRowStyle: '',
    topNavSideStyle: '',
    topNavTitleWrapStyle: '',
    topNavPlaceholderStyle: '',
    isEntered: false,
    pageLockStyle: '',
    pageContentLockStyle: '',
    isLoading: false,
    hasLoaded: false,
    currentMonthTitle: '',
    currentView: 'month',
    calendarCardStyle: '',
    permissionHint: '',
    workerOptions: [{ value: '', label: TEXTS.loading, login: '' }],
    workerIndex: 0,
    canManage: false,
    currentUserLogin: '',
    currentUserName: '',
    currentUserDepartment: '',
    monthCells: [],
    weekColumns: [],
    dayAllDayEvents: [],
    dayTimelineEvents: [],
    monthPickerValue: '',
    weekPickerOptions: [],
    weekPickerIndex: 0,
    selectedDate: '',
    selectedDateLabel: '',
    selectedEvents: [],
    showEntryModal: false,
    entryModalEntered: false,
    entryModalPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
    entryModalBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION, DRAWER_CONFIGS.entry.backdropMaxAlpha, DRAWER_CONFIGS.entry.backdropMaxBlurRpx),
    entryTitle: TEXTS.addTitle,
    entryDateLabel: '',
    entryStatusIndex: 0,
    entryRefNoIndex: 0,
    refNoOptions: buildRefNoOptions([]),
    showRefNo: false,
    canEditDays: true,
    showResult: false,
    entryForm: {
      days: '',
      timeLabel: 'AM',
      workAddress: '',
      report: '',
      result: '',
      plan: '',
      note: '',
      isLocal: false
    },
    showStatsModal: false,
    statsModalEntered: false,
    statsModalPanelStyle: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
    statsModalBackdropStyle: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION, DRAWER_CONFIGS.stats.backdropMaxAlpha, DRAWER_CONFIGS.stats.backdropMaxBlurRpx),
    statsStartDate: '',
    statsEndDate: '',
    statsAreaIndex: 0,
    statsRows: [],
    statsSortKey: '',
    statsSortAsc: true,
    isSubmitting: false,
    isStatsLoading: false
  },

  async onLoad() {
    try { if (!(await auth.ensureAuthorization({ isCurrent: () => !this._disposed }))) return; }
    catch (error) { wx.showToast({ title: error.message || '权限加载失败', icon: 'none' }); return; }
    this._currentView = 'month';
    this._cursorDate = new Date();
    this._cursorDate.setHours(0, 0, 0, 0);
    this._selectedDate = formatIsoDate(this._cursorDate);
    this._pageScrollTop = 0;
    this._pageLockScrollTop = 0;
    this._calendarCardMinHeight = 0;
    this._events = [];
    this._eventMap = {};
    this._editingId = '';
    this._editingOwner = '';
    this._entryLegacyDate = '';
    const cachedLocation = locationUtils.readCachedLocation() || {};
    this._cachedLocationDescription = normalizeString(cachedLocation.address);
    this._cachedLocationAddress = formatCalendarWorkAddress(this._cachedLocationDescription);
    this._weekPickerOptions = [];
    this._weekPickerStartYear = 0;
    this._weekPickerEndYear = 0;
    this.syncNav();
    this.initState();
    this.loadAll();
    // 旧页进页即定位；复用小程序统一位置上传与地址逆解析链路。
    this.refreshCalendarLocation({ silent: true });
  },

  onShow() {
    this.syncNav();
    this.ensureDefaultWorkerLoaded();
  },

  onPageScroll(e) {
    this._pageScrollTop = Math.max(0, Number((e && e.scrollTop) || 0));
  },

  onPullDownRefresh() {
    this.loadAll({ silent: true, stopPullDown: true });
  },

  onUnload() {
    this._disposed = true;
    clearTimeout(this._enterTimer);
    clearTimeout(this._entryModalEnterTimer);
    clearTimeout(this._entryModalCloseTimer);
    clearTimeout(this._statsModalEnterTimer);
    clearTimeout(this._statsModalCloseTimer);
  },

  initState() {
    const canManageCalendar = canManage();
    const currentView = this._currentView || this.data.currentView || 'month';
    this.setData({
      canManage: canManageCalendar,
      permissionHint: canManageCalendar ? TEXTS.managerHint : TEXTS.personalHint,
      currentView,
      currentMonthTitle: buildCurrentTitle(this._cursorDate, currentView),
      selectedDate: this._selectedDate,
      selectedDateLabel: buildSelectedLabel(this._selectedDate),
      // 旧页统计弹窗初始日期为空，必须由用户选择范围。
      statsStartDate: '',
      statsEndDate: ''
    });
    this.refreshCalendar();
  },

  syncNav() {
    const nav = getNavLayout();
    const nextData = {};
    ['topNavShellStyle', 'topNavRowStyle', 'topNavSideStyle', 'topNavTitleWrapStyle', 'topNavPlaceholderStyle'].forEach((key) => {
      if (this.data[key] !== nav[key]) {
        nextData[key] = nav[key];
      }
    });
    if (Object.keys(nextData).length) {
      this.setData(nextData);
    }
  },

  lockPageScroll() {
    const lockStyle = buildFixedPageLockStyle(this._pageScrollTop);
    if (this.data.pageLockStyle === lockStyle) {
      return;
    }

    this._pageLockScrollTop = Math.max(0, Number(this._pageScrollTop) || 0);
    this.setData({
      pageLockStyle: lockStyle,
      pageContentLockStyle: lockStyle
    });
  },

  releasePageScrollLock(releasedDrawerKey) {
    const otherDrawerVisible = Object.keys(DRAWER_CONFIGS).some((drawerKey) => {
      if (drawerKey === releasedDrawerKey) {
        return false;
      }

      return !!this.data[DRAWER_CONFIGS[drawerKey].visibleField];
    });

    if (otherDrawerVisible) {
      return;
    }

    const restoreTop = this._pageLockScrollTop;
    this._pageLockScrollTop = Math.max(0, Number(this._pageScrollTop) || 0);
    this.setData({
      pageLockStyle: '',
      pageContentLockStyle: ''
    }, () => {
      this.restorePageScroll(restoreTop);
    });
  },

  resetDrawerDragState(drawerKey) {
    this[`_${drawerKey}TouchStartX`] = 0;
    this[`_${drawerKey}TouchStartY`] = 0;
    this[`_${drawerKey}DragOffset`] = 0;
    this[`_${drawerKey}Dragging`] = false;
  },

  setDrawerVisualState(drawerKey, translateY, panelTransition, backdropProgress, backdropTransition) {
    const config = DRAWER_CONFIGS[drawerKey];
    if (!config) {
      return;
    }

    this.setData({
      [config.styleField]: buildDrawerPanelStyle(translateY, panelTransition),
      [config.backdropStyleField]: buildDrawerBackdropStyle(
        backdropProgress,
        backdropTransition,
        config.backdropMaxAlpha,
        config.backdropMaxBlurRpx
      )
    });
  },

  openDrawer(drawerKey, nextData = {}) {
    const config = DRAWER_CONFIGS[drawerKey];
    if (!config) {
      return;
    }

    clearTimeout(this[config.closeTimerProp]);
    clearTimeout(this[config.enterTimerProp]);
    this[config.closeTimerProp] = null;
    this[config.enterTimerProp] = null;

    this.resetDrawerDragState(drawerKey);
    this.lockPageScroll();
    this.setData(Object.assign({}, nextData, {
      [config.visibleField]: true,
      [config.enteredField]: false,
      [config.styleField]: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
      [config.backdropStyleField]: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION, config.backdropMaxAlpha, config.backdropMaxBlurRpx)
    }));

    this[config.enterTimerProp] = setTimeout(() => {
      this[config.enterTimerProp] = null;
      this.setData({ [config.enteredField]: true });
      this.setDrawerVisualState(drawerKey, DRAWER_OPEN_TRANSLATE, DRAWER_PANEL_TRANSITION, 1, DRAWER_BACKDROP_TRANSITION);
    }, DRAWER_OPEN_DELAY_MS);
  },

  closeDrawer(drawerKey, options = {}) {
    const config = DRAWER_CONFIGS[drawerKey];
    if (!config) {
      return false;
    }

    clearTimeout(this[config.enterTimerProp]);
    clearTimeout(this[config.closeTimerProp]);
    this[config.enterTimerProp] = null;
    this[config.closeTimerProp] = null;

    this.resetDrawerDragState(drawerKey);
    this.setData(Object.assign({}, options.beforeHideData, {
      [config.enteredField]: false
    }));
    this.setDrawerVisualState(drawerKey, DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION, 0, DRAWER_BACKDROP_TRANSITION);

    this[config.closeTimerProp] = setTimeout(() => {
      this[config.closeTimerProp] = null;
      this.setData(Object.assign({}, options.afterHideData, {
        [config.visibleField]: false,
        [config.styleField]: buildDrawerPanelStyle(DRAWER_HIDDEN_TRANSLATE, DRAWER_PANEL_TRANSITION),
        [config.backdropStyleField]: buildDrawerBackdropStyle(0, DRAWER_BACKDROP_TRANSITION, config.backdropMaxAlpha, config.backdropMaxBlurRpx)
      }), () => {
        this.releasePageScrollLock(drawerKey);
      });

      if (typeof options.afterHide === 'function') {
        options.afterHide.call(this);
      }
    }, DRAWER_ANIMATION_MS);
    return true;
  },

  closeEntryDrawer(options = {}) {
    if (!options.force && this.data.isSubmitting) {
      return false;
    }

    return this.closeDrawer('entry', {
      beforeHideData: Object.assign({ isSubmitting: false }, options.beforeHideData),
      afterHideData: options.afterHideData,
      afterHide: options.afterHide
    });
  },

  closeStatsDrawer(options = {}) {
    if (!options.force && this.data.isStatsLoading) {
      return false;
    }

    return this.closeDrawer('stats', options);
  },

  handleDrawerTouchStart(drawerKey, e) {
    const touch = e && e.touches && e.touches[0];
    if (!touch) {
      return;
    }

    this[`_${drawerKey}TouchStartX`] = Number(touch.clientX) || 0;
    this[`_${drawerKey}TouchStartY`] = Number(touch.clientY) || 0;
    this[`_${drawerKey}DragOffset`] = 0;
    this[`_${drawerKey}Dragging`] = true;
    this.setDrawerVisualState(drawerKey, 0, 'none', 1, 'none');
  },

  handleDrawerTouchMove(drawerKey, e) {
    if (!this[`_${drawerKey}Dragging`]) {
      return;
    }

    const touch = e && e.touches && e.touches[0];
    const startX = this[`_${drawerKey}TouchStartX`];
    const startY = this[`_${drawerKey}TouchStartY`];

    if (!touch || (!startX && !startY)) {
      return;
    }

    const deltaX = (Number(touch.clientX) || 0) - startX;
    const deltaY = (Number(touch.clientY) || 0) - startY;

    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 12) {
      return;
    }

    const offset = Math.max(0, deltaY);
    this[`_${drawerKey}DragOffset`] = offset;
    this.setDrawerVisualState(drawerKey, offset, 'none', getDrawerBackdropProgress(offset), 'none');
  },

  finishDrawerTouch(drawerKey, closeFn, e) {
    const touch = e && e.changedTouches && e.changedTouches[0];
    const startX = this[`_${drawerKey}TouchStartX`];
    const startY = this[`_${drawerKey}TouchStartY`];
    const offset = this[`_${drawerKey}DragOffset`] || 0;

    this[`_${drawerKey}TouchStartX`] = 0;
    this[`_${drawerKey}TouchStartY`] = 0;
    this[`_${drawerKey}DragOffset`] = 0;
    this[`_${drawerKey}Dragging`] = false;

    if (!touch || (!startX && !startY)) {
      this.setDrawerVisualState(drawerKey, 0, DRAWER_REBOUND_TRANSITION, 1, DRAWER_BACKDROP_REBOUND_TRANSITION);
      return;
    }

    const deltaX = (Number(touch.clientX) || 0) - startX;
    const deltaY = (Number(touch.clientY) || 0) - startY;

    if (shouldCloseDrawer(deltaX, deltaY)) {
      if (closeFn.call(this) === false) {
        this.setDrawerVisualState(drawerKey, 0, DRAWER_REBOUND_TRANSITION, 1, DRAWER_BACKDROP_REBOUND_TRANSITION);
      }
      return;
    }

    if (offset > 0) {
      this.setDrawerVisualState(drawerKey, 0, DRAWER_REBOUND_TRANSITION, 1, DRAWER_BACKDROP_REBOUND_TRANSITION);
      return;
    }

    this.setDrawerVisualState(drawerKey, 0, DRAWER_PANEL_TRANSITION, 1, DRAWER_BACKDROP_TRANSITION);
  },

  handleModalTouchStart(e) {
    const drawerKey = normalizeString(e && e.currentTarget && e.currentTarget.dataset && e.currentTarget.dataset.drawer);
    if (drawerKey) {
      this.handleDrawerTouchStart(drawerKey, e);
    }
  },

  handleModalTouchMove(e) {
    const drawerKey = normalizeString(e && e.currentTarget && e.currentTarget.dataset && e.currentTarget.dataset.drawer);
    if (drawerKey) {
      this.handleDrawerTouchMove(drawerKey, e);
    }
  },

  handleModalTouchEnd(e) {
    const drawerKey = normalizeString(e && e.currentTarget && e.currentTarget.dataset && e.currentTarget.dataset.drawer);
    if (drawerKey === 'entry') {
      this.finishDrawerTouch('entry', this.closeEntryDrawer, e);
    } else if (drawerKey === 'stats') {
      this.finishDrawerTouch('stats', this.closeStatsDrawer, e);
    }
  },

  handleModalTouchCancel(e) {
    this.handleModalTouchEnd(e);
  },

  ensureWeekPickerOptions(anchorDate) {
    const year = anchorDate.getFullYear();
    if (!this._weekPickerOptions.length || year < this._weekPickerStartYear || year > this._weekPickerEndYear) {
      const next = buildWeekPickerOptions(anchorDate);
      this._weekPickerOptions = next.options;
      this._weekPickerStartYear = next.startYear;
      this._weekPickerEndYear = next.endYear;
    }
    return this._weekPickerOptions;
  },

  restorePageScroll(scrollTop = this._pageScrollTop) {
    const targetTop = Math.max(0, Number(scrollTop) || 0);
    if (targetTop <= 0) {
      return;
    }
    wx.nextTick(() => {
      wx.pageScrollTo({
        scrollTop: targetTop,
        duration: 0
      });
    });
  },

  syncCalendarCardMinHeight() {
    wx.nextTick(() => {
      wx.createSelectorQuery().in(this).select('.calendar-card').boundingClientRect((rect) => {
        const height = Math.ceil(Number(rect && rect.height) || 0);
        if (!height || height <= this._calendarCardMinHeight) {
          return;
        }
        this._calendarCardMinHeight = height;
        this.setData({ calendarCardStyle: `min-height: ${height}px;` });
      }).exec();
    });
  },

  triggerEnter() {
    clearTimeout(this._enterTimer);
    this.setData({ isEntered: false });
    this._enterTimer = setTimeout(() => {
      this.setData({ isEntered: true });
    }, ENTER_DELAY_MS);
  },
  async loadAll(options = {}) {
    try {
      await this.loadWorkers({ silent: !!options.silent });
      await this.loadEvents({
        silent: !!options.silent,
        login: this.getSelectedWorkerLogin() || this.getCurrentUserLogin()
      });
    } finally {
      if (options.stopPullDown) {
        wx.stopPullDownRefresh();
      }
      this.triggerEnter();
    }
  },

  async loadWorkers(options = {}) {
    const currentLogin = getLogin();
    const currentName = getName();
    try {
      const payload = unwrapApiPayload(
        await requestQuickApplyApi('/api/QuickApply/GetCalendarWorkers'),
        TEXTS.workerLoadFailed
      );
      const data = getPayloadData(payload);
      const canManageCalendar = !!(data && data.canManage);
      const scopeLogin = normalizeString(data && data.login) || currentLogin;
      const scopeName = normalizeString(data && data.name) || currentName;
      const scopeDepartment = normalizeString(data && data.department) || getDept();
      const workerOptions = [{ value: '', label: TEXTS.select, login: '' }].concat(
        parseList(payload).map((item) => {
          const name = normalizeString(item.name || item[DB_KEYS.name]);
          const login = normalizeString(item.login1 || item.login || item.Login);
          return { value: login, label: login ? `${name} (${login})` : name, login };
        }).filter((item) => item.login)
      );
      if (scopeLogin && !workerOptions.some((item) => item.login === scopeLogin)) {
        workerOptions.push({ value: scopeLogin, label: scopeName ? `${scopeName} (${scopeLogin})` : scopeLogin, login: scopeLogin });
      }
      const currentWorkerIndex = workerOptions.findIndex((item) => item.login === scopeLogin);
      this.setData({
        canManage: canManageCalendar,
        permissionHint: canManageCalendar ? TEXTS.managerHint : TEXTS.personalHint,
        currentUserLogin: scopeLogin,
        currentUserName: scopeName,
        currentUserDepartment: scopeDepartment,
        workerOptions,
        workerIndex: currentWorkerIndex > 0 ? currentWorkerIndex : (workerOptions.length > 1 ? 1 : 0)
      });
    } catch (error) {
      this.setData({
        currentUserLogin: currentLogin,
        currentUserName: currentName,
        currentUserDepartment: getDept(),
        workerOptions: [{ value: currentLogin, label: currentName ? `${currentName} (${currentLogin})` : currentLogin, login: currentLogin }],
        workerIndex: 0
      });
      if (!options.silent) {
        toast((error && error.message) || TEXTS.workerLoadFailed);
      }
    }
  },

  getSelectedWorkerLogin() {
    const selected = this.data.workerOptions[this.data.workerIndex] || {};
    return normalizeString(selected.login || selected.value || this.getCurrentUserLogin());
  },

  getCurrentUserLogin() {
    return normalizeString(this.data.currentUserLogin || getLogin());
  },

  getCurrentUserName() {
    return normalizeString(this.data.currentUserName || getName());
  },

  getCurrentUserDepartment() {
    return normalizeString(this.data.currentUserDepartment || getDept());
  },

  async ensureDefaultWorkerLoaded() {
    const currentLogin = this.getCurrentUserLogin();
    if (!currentLogin) {
      return;
    }
    let workerOptions = this.data.workerOptions || [];
    let targetIndex = workerOptions.findIndex((item) => normalizeString(item.login || item.value) === currentLogin);
    if (targetIndex < 0) {
      await this.loadWorkers({ silent: true });
      workerOptions = this.data.workerOptions || [];
      targetIndex = workerOptions.findIndex((item) => normalizeString(item.login || item.value) === currentLogin);
    }
    if (targetIndex < 0) {
      return;
    }
    const needsSync = Number(this.data.workerIndex) !== targetIndex;
    if (needsSync) {
      this.setData({ workerIndex: targetIndex });
    }
    if (!this.data.hasLoaded || needsSync) {
      await this.loadEvents({ silent: true, login: currentLogin });
    }
  },

  async loadEvents(options = {}) {
    const login = normalizeString(options.login || this.getSelectedWorkerLogin() || getLogin());
    if (!login) {
      return;
    }
    this.setData({ isLoading: true });
    try {
      const currentView = options.view || this._currentView || this.data.currentView || 'month';
      const range = getRequestRange(this._cursorDate, currentView);
      const payload = unwrapApiPayload(await requestQuickApplyApi('/api/QuickApply/GetCalendarEvents', {
        login,
        start: formatIsoDate(range.start),
        end: formatIsoDate(range.end)
      }), TEXTS.calendarLoadFailed);
      this._events = parseList(payload).map(buildEvent).filter(Boolean);
      this._eventMap = {};
      this._events.forEach((item) => {
        if (!this._eventMap[item.date]) {
          this._eventMap[item.date] = [];
        }
        this._eventMap[item.date].push(item);
      });
      Object.keys(this._eventMap).forEach((key) => {
        this._eventMap[key].sort((left, right) => {
          if (!!left.allDay !== !!right.allDay) {
            return left.allDay ? -1 : 1;
          }
          return normalizeString(left.timeLabel).localeCompare(normalizeString(right.timeLabel));
        });
      });
      this.setData({ isLoading: false, hasLoaded: true });
      this.refreshCalendar();
    } catch (error) {
      this._events = [];
      this._eventMap = {};
      this.setData({ isLoading: false, hasLoaded: true });
      this.refreshCalendar();
      if (!options.silent) {
        toast((error && error.message) || TEXTS.calendarLoadFailed);
      }
    }
  },

  refreshCalendar() {
    const currentView = this._currentView || this.data.currentView || 'month';
    const selectedDate = this._selectedDate || formatIsoDate(this._cursorDate);
    const selectedCursor = parseDate(selectedDate) || this._cursorDate;
    const weekPickerOptions = this.ensureWeekPickerOptions(selectedCursor);
    const weekStartValue = formatIsoDate(startOfWeek(selectedCursor));
    const weekPickerIndex = Math.max(0, weekPickerOptions.findIndex((item) => item.value === weekStartValue));
    const selectedEvents = (this._eventMap[selectedDate] || []).map((item) => Object.assign({}, item, { localText: item.isLocal ? '节假日' : '' }));
    const dayAllDayEvents = selectedEvents.filter((item) => item.allDay);
    this.setData({
      currentView,
      currentMonthTitle: buildCurrentTitle(this._cursorDate, currentView),
      monthCells: currentView === 'month' ? buildCells(this._cursorDate, selectedDate, this._eventMap) : [],
      weekColumns: currentView === 'week' ? buildWeekColumns(this._cursorDate, selectedDate, this._eventMap) : [],
      dayAllDayEvents: currentView === 'day' ? dayAllDayEvents : [],
      dayTimelineEvents: currentView === 'day' ? buildTimelineEvents(selectedEvents) : [],
      monthPickerValue: formatMonthValue(this._cursorDate),
      weekPickerOptions,
      weekPickerIndex,
      selectedDate,
      selectedDateLabel: buildSelectedLabel(selectedDate),
      selectedEvents
    }, () => {
      this.syncCalendarCardMinHeight();
    });
  },

  onWorkerChange(e) {
    const workerIndex = Number(e.detail && e.detail.value);
    if (Number.isFinite(workerIndex)) {
      this.setData({ workerIndex });
    }
  },

  async onSearch() {
    if (!this.data.canManage) {
      toast('当前账号只能查看本人日历');
      return;
    }
    const login = this.getSelectedWorkerLogin();
    if (!login) {
      toast(TEXTS.select);
      return;
    }
    this._cursorDate = new Date();
    this._cursorDate.setHours(0, 0, 0, 0);
    this._selectedDate = formatIsoDate(this._cursorDate);
    this.refreshCalendar();
    await this.loadEvents({ login });
  },

  async prevMonth() {
    const currentView = this._currentView || this.data.currentView || 'month';
    if (currentView === 'week') {
      this._cursorDate = addDays(this._cursorDate, -7);
      this._selectedDate = formatIsoDate(this._cursorDate);
    } else if (currentView === 'day') {
      this._cursorDate = addDays(this._cursorDate, -1);
      this._selectedDate = formatIsoDate(this._cursorDate);
    } else {
      this._cursorDate = new Date(this._cursorDate.getFullYear(), this._cursorDate.getMonth() - 1, 1);
      this._selectedDate = formatIsoDate(this._cursorDate);
    }
    this.refreshCalendar();
    await this.loadEvents();
  },

  async nextMonth() {
    const currentView = this._currentView || this.data.currentView || 'month';
    if (currentView === 'week') {
      this._cursorDate = addDays(this._cursorDate, 7);
      this._selectedDate = formatIsoDate(this._cursorDate);
    } else if (currentView === 'day') {
      this._cursorDate = addDays(this._cursorDate, 1);
      this._selectedDate = formatIsoDate(this._cursorDate);
    } else {
      this._cursorDate = new Date(this._cursorDate.getFullYear(), this._cursorDate.getMonth() + 1, 1);
      this._selectedDate = formatIsoDate(this._cursorDate);
    }
    this.refreshCalendar();
    await this.loadEvents();
  },

  async goToday() {
    this._cursorDate = new Date();
    this._cursorDate.setHours(0, 0, 0, 0);
    this._selectedDate = formatIsoDate(this._cursorDate);
    this.refreshCalendar();
    await this.loadEvents();
  },

  async onQuickMonthChange(e) {
    const monthDate = parseMonthValue(e.detail && e.detail.value);
    if (!monthDate) {
      return;
    }
    const currentSelected = parseDate(this._selectedDate || formatIsoDate(this._cursorDate)) || this._cursorDate;
    const nextSelected = clampDateToMonth(monthDate, currentSelected.getDate());
    this._cursorDate = resolveCursorDate(monthDate, 'month');
    this._selectedDate = formatIsoDate(nextSelected);
    this.refreshCalendar();
    await this.loadEvents({ view: 'month' });
  },

  async onQuickWeekChange(e) {
    const nextIndex = Number(e.detail && e.detail.value);
    const weekItem = this.data.weekPickerOptions[nextIndex] || {};
    const weekStart = parseDate(weekItem.value);
    if (!weekStart) {
      return;
    }
    const currentSelected = parseDate(this._selectedDate || formatIsoDate(this._cursorDate)) || this._cursorDate;
    const nextSelected = addDays(weekStart, currentSelected.getDay());
    this._cursorDate = resolveCursorDate(nextSelected, 'week');
    this._selectedDate = formatIsoDate(nextSelected);
    this.refreshCalendar();
    await this.loadEvents({ view: 'week' });
  },

  async onQuickDayChange(e) {
    const dayDate = parseDate(e.detail && e.detail.value);
    if (!dayDate) {
      return;
    }
    this._cursorDate = resolveCursorDate(dayDate, 'day');
    this._selectedDate = formatIsoDate(dayDate);
    this.refreshCalendar();
    await this.loadEvents({ view: 'day' });
  },

  async onDayTap(e) {
    const date = normalizeString(e.currentTarget.dataset.date);
    const currentMonth = e.currentTarget.dataset.currentMonth === true || e.currentTarget.dataset.currentMonth === 'true';
    if (!date) {
      return;
    }
    this._selectedDate = date;
    if (!currentMonth) {
      const parsed = parseDate(date);
      if (parsed) {
        this._cursorDate = new Date(parsed.getFullYear(), parsed.getMonth(), 1);
        await this.loadEvents();
        return;
      }
    }
    this.refreshCalendar();
  },

  onWeekDayTap(e) {
    const date = normalizeString(e.currentTarget.dataset.date);
    const parsed = parseDate(date);
    if (!parsed) {
      return;
    }
    this._cursorDate = parsed;
    this._selectedDate = formatIsoDate(parsed);
    this.refreshCalendar();
  },

  async onViewChange(e) {
    const nextView = normalizeString(e.currentTarget.dataset.view);
    if (!nextView || nextView === (this._currentView || this.data.currentView)) {
      return;
    }
    const scrollTop = this._pageScrollTop;
    const selectedDate = parseDate(this._selectedDate || formatIsoDate(this._cursorDate)) || this._cursorDate;
    this._cursorDate = resolveCursorDate(selectedDate, nextView);
    this._selectedDate = formatIsoDate(selectedDate);
    this._currentView = nextView;
    this.refreshCalendar();
    await this.loadEvents({ view: nextView, silent: true });
    this.restorePageScroll(scrollTop);
  },

  async onEventTap(e) {
    const eventId = normalizeString(e.currentTarget.dataset.eventId);
    if (eventId) {
      await this.openEdit(eventId);
    }
  },

  async openEdit(eventId) {
    const current = (this._events || []).find((item) => item.id === eventId);
    if (!current) {
      toast(TEXTS.detailLoadFailed);
      return;
    }
    let errorMessage = '';
    wx.showLoading({ title: TEXTS.loading });
    try {
      const statusValue = normalizeString(current.statusValue);
      const refNoOptions = TRAVEL_STATUSES.indexOf(statusValue) >= 0
        ? await this.loadRefNoOptions({ extra: current.refNo, apply: false, silent: true })
        : buildRefNoOptions([]);
      this._editingId = eventId;
      this._editingOwner = normalizeString(current.ownerLogin);
      this._entryLegacyDate = normalizeString(current.legacyDate);
      this._selectedDate = current.date;
      this.openDrawer('entry', {
        entryTitle: TEXTS.editTitle,
        entryDateLabel: buildSelectedLabel(current.date),
        entryStatusIndex: Math.max(0, STATUS_OPTIONS.findIndex((item) => item.value === statusValue)),
        refNoOptions,
        // 先精确回填当前单号；没有匹配时才回退占位项，不能让首项 select 抢先命中。
        entryRefNoIndex: Math.max(0, refNoOptions.findIndex((item) => item.value === normalizeString(current.refNo))),
        showRefNo: TRAVEL_STATUSES.indexOf(statusValue) >= 0,
        canEditDays: false,
        showResult: true,
        entryForm: {
          days: normalizeString(current.days),
          timeLabel: normalizeString(current.timeLabel),
          workAddress: normalizeString(current.workAddress),
          report: normalizeString(current.report),
          result: normalizeString(current.result),
          plan: normalizeString(current.plan),
          note: normalizeString(current.note),
          isLocal: !!current.isLocal
        }
      });
      this.refreshCalendar();
    } catch (error) {
      errorMessage = (error && error.message) || TEXTS.detailLoadFailed;
    } finally {
      wx.hideLoading();
    }
    if (errorMessage) {
      toast(errorMessage);
    }
  },
  async showAdd() {
    const login = this.getCurrentUserLogin();
    if (!this._cachedLocationAddress) {
      await this.refreshCalendarLocation({ silent: true });
    }
    const now = new Date();
    const legacyDate = formatLegacyDate(now);
    const ampm = getAmpm('', now);
    let blockedMessage = '';
    try {
      const payload = unwrapApiPayload(await requestQuickApplyApi('/api/QuickApply/GetCalendarEntriesByDate', {
        date: legacyDate
      }), TEXTS.detailLoadFailed);
      const rows = parseList(payload);
      const data = getPayloadData(payload);
      const total = Number((data && data.totalCount) || rows.length || 0);
      let allowAdd = total === 0;
      let inheritId = '';
      if (total > 0 && ampm === 'AM') {
        blockedMessage = TEXTS.addBlockedMorning;
      } else if (total === 1 && ampm === 'PM') {
        const row = rows[0] || {};
        if (normalizeString(row.AMorPM) === 'PM') {
          blockedMessage = TEXTS.addBlockedAfternoon;
        } else {
          allowAdd = true;
          inheritId = normalizeString(row.ID);
        }
      } else if (total >= 2) {
        blockedMessage = TEXTS.addBlockedAfternoon;
      }
      if (!allowAdd) {
        if (blockedMessage) {
          toast(blockedMessage);
        }
        return;
      }
      this._editingId = inheritId;
      this._editingOwner = login;
      this._entryLegacyDate = legacyDate;
      this._selectedDate = formatIsoDate(now);
      this.openDrawer('entry', {
        entryTitle: TEXTS.addTitle,
        entryDateLabel: buildSelectedLabel(this._selectedDate),
        entryStatusIndex: 0,
        entryRefNoIndex: 0,
        refNoOptions: buildRefNoOptions([]),
        showRefNo: false,
        canEditDays: true,
        showResult: false,
        entryForm: {
          days: getDefaultDays('', now),
          timeLabel: ampm,
          workAddress: this._cachedLocationAddress || '',
          report: '',
          result: '',
          plan: '',
          note: '',
          isLocal: false
        }
      });
      this.refreshCalendar();
    } catch (error) {
      toast((error && error.message) || TEXTS.detailLoadFailed);
    }
  },

  hideEntry() {
    this.closeEntryDrawer();
  },

  async onStatusChange(e) {
    const nextIndex = Number(e.detail && e.detail.value);
    if (!Number.isFinite(nextIndex)) {
      return;
    }
    const statusValue = normalizeString((STATUS_OPTIONS[nextIndex] || {}).value);
    const now = new Date();
    const isTravel = TRAVEL_STATUSES.indexOf(statusValue) >= 0;
    let refNoOptions = buildRefNoOptions([]);
    if (isTravel) {
      refNoOptions = await this.loadRefNoOptions({ apply: false, silent: true });
    }
    this.setData({
      entryStatusIndex: nextIndex,
      showRefNo: isTravel,
      refNoOptions,
      entryRefNoIndex: 0,
      'entryForm.timeLabel': getAmpm(statusValue, now),
      'entryForm.days': getDefaultDays(statusValue, now),
      'entryForm.isLocal': isTravel ? !!this.data.entryForm.isLocal : false
    });
  },

  refreshCalendarLocation(options = {}) {
    if (this._locationRequesting || typeof wx.getLocation !== 'function') {
      return Promise.resolve(false);
    }
    this._locationRequesting = true;
    return new Promise((resolve) => {
      wx.getLocation({
        type: 'gcj02',
        isHighAccuracy: true,
        highAccuracyExpireTime: 15000,
        success: async (res) => {
          try {
            let record = locationUtils.buildLocationRecordFromWxLocation(res, {
              source: 'calendarPage',
              route: '/pages/Apply/quickapply/Calendar/Calendar'
            });
            locationUtils.writeCachedLocation(record);
            const sessionId = auth.getSessionId();
            if (sessionId) {
              const saved = await locationUtils.saveLocationToServer(record);
              if (saved && saved.success !== false && !saved.skipped) {
                record = locationUtils.markLocationUploadSuccess(record, sessionId, saved.data || {});
                locationUtils.writeCachedLocation(record);
              }
            }
            if (!record.address && record.id) {
              const resolved = await locationUtils.resolveLocationAddressToServer(record.id);
              if (resolved && resolved.success !== false && !resolved.skipped) {
                record = locationUtils.markLocationAddressResolved(record, resolved.data || {});
                locationUtils.writeCachedLocation(record);
              }
            }
            this._cachedLocationDescription = normalizeString(record.address);
            this._cachedLocationAddress = formatCalendarWorkAddress(this._cachedLocationDescription);
            if (this.data.showEntryModal && !normalizeString(this.data.entryForm.workAddress) && this._cachedLocationAddress) {
              this.setData({ 'entryForm.workAddress': this._cachedLocationAddress });
            }
            resolve(true);
          } catch (error) {
            if (!options.silent) toast('获取当前位置失败');
            resolve(false);
          } finally {
            this._locationRequesting = false;
          }
        },
        fail: () => {
          this._locationRequesting = false;
          if (!options.silent) toast('获取当前位置失败');
          resolve(false);
        }
      });
    });
  },

  async loadRefNoOptions(options = {}) {
    try {
      const payload = unwrapApiPayload(
        await requestQuickApplyApi('/api/QuickApply/GetCalendarRefNoOptions'),
        TEXTS.refNoLoadFailed
      );
      const refNoOptions = buildRefNoOptions(parseList(payload), options.extra);
      if (options.apply !== false) {
        this.setData({ refNoOptions, entryRefNoIndex: 0 });
      }
      return refNoOptions;
    } catch (error) {
      if (!options.silent) {
        toast((error && error.message) || TEXTS.refNoLoadFailed);
      }
      return buildRefNoOptions([], options.extra);
    }
  },

  onRefNoChange(e) {
    const entryRefNoIndex = Number(e.detail && e.detail.value);
    if (Number.isFinite(entryRefNoIndex)) {
      this.setData({ entryRefNoIndex });
    }
  },

  onInput(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    if (field) {
      this.setData({ [`entryForm.${field}`]: e.detail && e.detail.value });
    }
  },

  onDaysInput(e) {
    this.setData({ 'entryForm.days': sanitizeDays(e.detail && e.detail.value) });
  },

  onLocalChange(e) {
    const values = (e.detail && e.detail.value) || [];
    this.setData({ 'entryForm.isLocal': Array.isArray(values) && values.indexOf('Y') >= 0 });
  },

  validateEntry() {
    const statusValue = normalizeString((STATUS_OPTIONS[this.data.entryStatusIndex] || {}).value);
    const refNoValue = normalizeString((this.data.refNoOptions[this.data.entryRefNoIndex] || {}).value);
    const days = sanitizeDays(this.data.entryForm.days);
    const timeLabel = normalizeString(this.data.entryForm.timeLabel).toUpperCase();
    if (!statusValue) {
      return TEXTS.statusRequired;
    }
    if (!days) {
      return TEXTS.daysRequired;
    }
    if (!validHalfStep(days)) {
      return TEXTS.daysInvalid;
    }
    if (MULTI_DAY_STATUSES.indexOf(statusValue) < 0 && days !== '1' && days !== '0.5') {
      return TEXTS.daysHalfOnly;
    }
    // 休假/培训沿旧 Handler 的 PM 拆日分支保存；其它状态仍只能提交半天。
    if (MULTI_DAY_STATUSES.indexOf(statusValue) < 0 && days === '1' && timeLabel === 'PM') {
      return TEXTS.daysPmOnly;
    }
    if (TRAVEL_STATUSES.indexOf(statusValue) >= 0 && (!refNoValue || refNoValue === EMPTY_REFNO)) {
      return TEXTS.refNoRequired;
    }
    if (ADDRESS_REQUIRED_STATUSES.indexOf(statusValue) >= 0 && !normalizeString(this.data.entryForm.workAddress)) {
      return TEXTS.addressRequired;
    }
    if (REPORT_REQUIRED_STATUSES.indexOf(statusValue) >= 0 && !normalizeString(this.data.entryForm.report)) {
      return TEXTS.reportRequired;
    }
    if (this.data.showResult && this._editingOwner && this._editingOwner !== getLogin()) {
      return TEXTS.ownerOnly;
    }
    if (days !== this.data.entryForm.days) {
      this.setData({ 'entryForm.days': days });
    }
    return '';
  },

  async submitEntry() {
    if (this.data.isSubmitting) {
      return;
    }
    const errorMessage = this.validateEntry();
    if (errorMessage) {
      toast(errorMessage);
      return;
    }
    const confirmed = await confirmDialog(TEXTS.saveConfirmTitle, TEXTS.saveConfirmContent);
    if (!confirmed) {
      return;
    }
    const statusValue = normalizeString((STATUS_OPTIONS[this.data.entryStatusIndex] || {}).value);
    const refNoValue = normalizeString((this.data.refNoOptions[this.data.entryRefNoIndex] || {}).value) || EMPTY_REFNO;
    this.setData({ isSubmitting: true });
    try {
      const payload = unwrapApiPayload(await requestQuickApplyApi('/api/QuickApply/SaveCalendarEntry', {
        strID: this._editingId,
        strDate: this._entryLegacyDate,
        name: this.getCurrentUserName(),
        login: this.getCurrentUserLogin(),
        address: this._cachedLocationDescription || this._cachedLocationAddress || '',
        area: this.getCurrentUserDepartment(),
        workstatus: statusValue,
        RefNo: refNoValue,
        WorkAddress: normalizeString(this.data.entryForm.workAddress),
        Report: normalizeString(this.data.entryForm.report),
        Plan: normalizeString(this.data.entryForm.plan),
        Note: normalizeString(this.data.entryForm.note),
        CalendarDates: sanitizeDays(this.data.entryForm.days),
        EditorNew: this.data.showResult ? 'Edit' : 'Add',
        Result: normalizeString(this.data.entryForm.result),
        isLocal: this.data.entryForm.isLocal ? 'Y' : ''
      }), TEXTS.saveFailed);
      const statusText = normalizeString(payload.msg || (getPayloadData(payload) || {}).status);
      toast(statusText || TEXTS.saveSuccess);
      this.closeEntryDrawer({ force: true });
      await this.loadEvents({ silent: true });
    } catch (error) {
      toast((error && error.message) || TEXTS.saveFailed);
    } finally {
      this.setData({ isSubmitting: false });
    }
  },

  showStats() {
    if (this.data.canManage) {
      this.openDrawer('stats');
      return;
    }
    toast('当前账号无权查看统计');
  },

  hideStats() {
    this.closeStatsDrawer();
  },

  onStatsDateChange(e) {
    const field = normalizeString(e.currentTarget.dataset.field);
    const value = normalizeString(e.detail && e.detail.value);
    if (field === 'startDate') {
      this.setData({ statsStartDate: value });
    } else if (field === 'endDate') {
      this.setData({ statsEndDate: value });
    }
  },

  onStatsAreaChange(e) {
    const statsAreaIndex = Number(e.detail && e.detail.value);
    if (Number.isFinite(statsAreaIndex)) {
      this.setData({ statsAreaIndex });
    }
  },

  onStatsSortTap(e) {
    var key = normalizeString(e.currentTarget.dataset.key);
    if (!key || !this._statsRawRows || !this._statsRawRows.length) {
      return;
    }
    var asc = key === this.data.statsSortKey ? !this.data.statsSortAsc : true;
    var rows = this._statsRawRows.slice();
    var colIndex = STATS_COLUMNS.findIndex(function(c) { return c.key === key; });
    rows.sort(function(a, b) {
      if (key === 'name') {
        return asc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
      }
      var va, vb;
      if (key === 'total') {
        va = Number(a.total) || 0;
        vb = Number(b.total) || 0;
      } else if (colIndex >= 0) {
        va = Number(a.metrics[colIndex].value) || 0;
        vb = Number(b.metrics[colIndex].value) || 0;
      } else {
        return 0;
      }
      return asc ? va - vb : vb - va;
    });
    this.setData({ statsRows: rows, statsSortKey: key, statsSortAsc: asc });
  },

  async runStats() {
    const area = normalizeString((AREA_OPTIONS[this.data.statsAreaIndex] || {}).value);
    if (!area) {
      toast(TEXTS.statsAreaRequired);
      return;
    }
    if (!this.data.statsStartDate || !this.data.statsEndDate) {
      toast(TEXTS.statsDateRequired);
      return;
    }
    this.setData({ isStatsLoading: true });
    try {
      const payload = unwrapApiPayload(await requestQuickApplyApi('/api/QuickApply/GetCalendarStats', {
        StartDate: this.data.statsStartDate,
        EndDate: this.data.statsEndDate,
        Area: area
      }), TEXTS.statsLoadFailed);
      const rows = buildStatsRows(payload);
      this._statsRawRows = rows;
      this.setData({ statsRows: rows, statsSortKey: '', statsSortAsc: true });
    } catch (error) {
      toast((error && error.message) || TEXTS.statsLoadFailed);
    } finally {
      this.setData({ isStatsLoading: false });
    }
  },

  goBack() {
    const pages = getCurrentPages();
    if (Array.isArray(pages) && pages.length > 1) {
      wx.navigateBack({ delta: 1 });
      return;
    }
    wx.reLaunch({ url: '/pages/Home/Home' });
  },

  noop() {},

  // 系统返回/侧滑：顶层遮罩优先关闭
  getOpenOverlayClosers: function () {
    var list = [];
    var self = this;
    if (self.data.showStatsModal && typeof self.closeStatsDrawer === 'function') {
      list.push(function () { self.closeStatsDrawer(); });
    }
    if (self.data.showEntryModal && typeof self.closeEntryDrawer === 'function') {
      list.push(function () { self.closeEntryDrawer(); });
    }
    return list;
  },

}, {"title":"Calendar","customNavigation":true}));
