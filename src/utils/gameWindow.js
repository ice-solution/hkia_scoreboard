const dayjs = require('dayjs');
const utc = require('dayjs/plugin/utc');
const timezone = require('dayjs/plugin/timezone');

dayjs.extend(utc);
dayjs.extend(timezone);

const GAME_TIMEZONE = 'Asia/Hong_Kong';
const GAME_START_HOUR = 9; // 09:00 UTC+8

/**
 * 計算目前的遊戲時段 (09:00 ~ 次日 08:59, UTC+8)。
 * @param {dayjs.Dayjs|Date|string} [dateInput] 可選，提供特定時間測試。
 * @returns {{start: Date, end: Date, label: string}}
 */
function getCurrentGameWindow(dateInput) {
  const now = dateInput ? dayjs(dateInput) : dayjs();
  const zonedNow = now.tz(GAME_TIMEZONE);

  let windowStart = zonedNow.hour(GAME_START_HOUR).minute(0).second(0).millisecond(0);
  if (zonedNow.hour() < GAME_START_HOUR) {
    windowStart = windowStart.subtract(1, 'day');
  }

  const windowEnd = windowStart.add(1, 'day').subtract(1, 'minute');

  return {
    start: windowStart.toDate(),
    end: windowEnd.toDate(),
    label: windowStart.format('YYYY-MM-DD'),
  };
}

module.exports = {
  GAME_TIMEZONE,
  getCurrentGameWindow,
};

