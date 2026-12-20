import { describe, expect, it, vi } from 'vitest';
import {
  formatTime,
  restartTimerHandler,
  startTimerHandler,
  stopTimerHandler,
} from './timer-crossword';

describe('formatTime', () => {
  it('formats seconds as MM:SS', () => {
    expect(formatTime(0)).toBe('00:00');
    expect(formatTime(65)).toBe('01:05');
    expect(formatTime(300)).toBe('05:00');
  });
});

describe('timer handlers', () => {
  it('startTimerHandler sets the duration and starts an interval', () => {
    vi.useFakeTimers();
    const setTimeLeft = vi.fn();
    const setTimerRef = vi.fn();

    startTimerHandler(300, null, setTimerRef, setTimeLeft);

    expect(setTimeLeft).toHaveBeenCalledWith(300);
    expect(setTimerRef).toHaveBeenCalledTimes(1);
    const intervalId = setTimerRef.mock.calls[0][0];
    expect(intervalId).toBeTruthy();

    vi.advanceTimersByTime(3000);
    expect(setTimeLeft).toHaveBeenCalledTimes(4);
    const updater = setTimeLeft.mock.calls[1][0];
    expect(updater(300)).toBe(299);

    clearInterval(intervalId);
    vi.useRealTimers();
  });

  it('startTimerHandler does nothing when a timer already exists', () => {
    const setTimeLeft = vi.fn();
    const setTimerRef = vi.fn();

    startTimerHandler(300, 123, setTimerRef, setTimeLeft);

    expect(setTimeLeft).not.toHaveBeenCalled();
    expect(setTimerRef).not.toHaveBeenCalled();
  });

  it('stopTimerHandler clears the interval and resets the ref', () => {
    const setTimerRef = vi.fn();
    const clearSpy = vi.spyOn(globalThis, 'clearInterval');

    stopTimerHandler(123, setTimerRef);

    expect(clearSpy).toHaveBeenCalledWith(123);
    expect(setTimerRef).toHaveBeenCalledWith(null);
  });

  it('restartTimerHandler clears the interval and resets time', () => {
    const setTimerRef = vi.fn();
    const setTimeLeft = vi.fn();
    const clearSpy = vi.spyOn(globalThis, 'clearInterval');

    restartTimerHandler(300, 123, setTimerRef, setTimeLeft);

    expect(clearSpy).toHaveBeenCalledWith(123);
    expect(setTimerRef).toHaveBeenCalledWith(null);
    expect(setTimeLeft).toHaveBeenCalledWith(0);
  });
});
