import { beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import { AppProvider } from './AppProvider';

const { printMock, printState } = vi.hoisted(() => ({
  printMock: vi.fn(),
  printState: { options: null },
}));

vi.mock('react-to-print', () => ({
  useReactToPrint: vi.fn((options) => {
    printState.options = options;
    return printMock;
  }),
}));

const INITIAL_BOARD = 'FREUD';
const EXPECTED_ANSWERS = 'FRENOLOGIARESISTENCIAEDIPOPULSIONDEFENSA';

function renderApp() {
  return render(
    <AppProvider>
      <App />
    </AppProvider>
  );
}

function gridValues(container, index = 0) {
  const grids = container.querySelectorAll('.puzzle-form');
  return Array.from(grids[index].querySelectorAll('input'))
    .map((input) => input.value)
    .join('');
}

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
    printMock.mockClear();
    printState.options = null;
  });

  it('renders the default crossword board', () => {
    const { container } = renderApp();

    expect(screen.getByText(/Play the Puzzle/i)).toBeTruthy();
    expect(gridValues(container)).toBe(INITIAL_BOARD);
    expect(container.querySelectorAll('.puzzle-form')[0].querySelectorAll('input')).toHaveLength(40);
  });

  it('View Answers populates the whole crossword grid', () => {
    const { container } = renderApp();

    expect(gridValues(container)).toBe(INITIAL_BOARD);

    fireEvent.click(screen.getByRole('button', { name: /View Answers/i }));

    expect(gridValues(container)).toBe(EXPECTED_ANSWERS);
  });

  it('View Answers stops a running timer', () => {
    vi.useFakeTimers();
    const { container } = renderApp();

    fireEvent.click(screen.getByRole('button', { name: /Start Timer/i }));
    expect(container.querySelector('#timer').textContent).toBe('05:00');

    act(() => {
      vi.advanceTimersByTime(2000);
    });
    expect(container.querySelector('#timer').textContent).toBe('04:58');

    fireEvent.click(screen.getByRole('button', { name: /View Answers/i }));
    act(() => {
      vi.advanceTimersByTime(5000);
    });

    expect(container.querySelector('#timer').textContent).toBe('04:58');
    vi.useRealTimers();
  });

  it('Restart Puzzle clears the answers again', () => {
    const { container } = renderApp();

    fireEvent.click(screen.getByRole('button', { name: /View Answers/i }));
    expect(gridValues(container)).toBe(EXPECTED_ANSWERS);

    fireEvent.click(screen.getByRole('button', { name: /Restart/i }));
    expect(gridValues(container)).toBe(INITIAL_BOARD);
  });

  it('Print uses react-to-print contentRef and a document title', () => {
    const { container } = renderApp();

    fireEvent.click(screen.getByRole('button', { name: /Print/i }));

    expect(printMock).toHaveBeenCalledTimes(1);
    expect(printState.options.contentRef.current).toBeTruthy();
    expect(printState.options.contentRef.current.querySelector('.puzzle-form')).toBeTruthy();
    expect(printState.options.documentTitle).toContain('Freud');
    expect(printState.options.content).toBeUndefined();
    expect(gridValues(container, 1)).toBe(INITIAL_BOARD);
  });

  it('the printable copy stays blank even when answers are shown', () => {
    const { container } = renderApp();

    fireEvent.click(screen.getByRole('button', { name: /View Answers/i }));

    expect(gridValues(container, 0)).toBe(EXPECTED_ANSWERS);
    expect(gridValues(container, 1)).toBe(INITIAL_BOARD);
  });
});
