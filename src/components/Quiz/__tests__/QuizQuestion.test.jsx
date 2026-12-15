import { describe, expect, test, vi } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import QuizQuestion from "../QuizQuestion";

const baseProps = {
  direction: "before",
  book: "Genesis",
  options: ["A", "B", "C"],
  selectedOption: null,
  currentQuestionIndex: 0,
  onOptionClick: vi.fn(),
  onNextQuestion: vi.fn(),
};

describe("QuizQuestion", () => {
  test("renders the question with the direction underlined", () => {
    render(<QuizQuestion {...baseProps} />);
    const heading = screen.getByRole("heading", { level: 2 });
    expect(heading.textContent).toBe("#1. What book comes before Genesis?");
    expect(heading.querySelector("u").textContent).toBe("before");
    cleanup();
  });

  test("does not interpret HTML in the book name", () => {
    render(<QuizQuestion {...baseProps} book="<img src=x onerror=alert(1)>" />);
    const heading = screen.getByRole("heading", { level: 2 });
    expect(heading.querySelector("img")).toBeNull();
    expect(heading.textContent).toContain("<img src=x onerror=alert(1)>");
    cleanup();
  });
});
