import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Price } from "./CursoIniciacionYoga";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("Precios fijos del curso", () => {
  it.each([220, 990])("muestra %i desde el primer render y no cuenta valores intermedios", (value) => {
    vi.useFakeTimers();
    const { container } = render(<Price value={value} />);
    expect(container.textContent).toBe(`${value}USD`);
    vi.advanceTimersByTime(400);
    expect(container.textContent).toBe(`${value}USD`);
    vi.advanceTimersByTime(800);
    expect(container.textContent).toBe(`${value}USD`);
  });
});