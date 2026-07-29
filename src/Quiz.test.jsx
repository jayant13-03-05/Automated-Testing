import { test, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import Quiz from "./Quiz";

test("Quiz title should be visible", () => {
  render(<Quiz />);
  expect(screen.getByText("Quiz App")).toBeInTheDocument();
});

test("Initial score should be 0", () => {
  render(<Quiz />);
  expect(screen.getByTestId("score")).toHaveTextContent("Score: 0");
});

test("Score should increase", () => {
  render(<Quiz />);

  fireEvent.click(screen.getByText("Correct Answer"));

  expect(screen.getByTestId("score")).toHaveTextContent("Score: 1");
});

test("Wrong answer should not increase score", () => {
  render(<Quiz />);

  fireEvent.click(screen.getByText("Wrong Answer"));

  expect(screen.getByTestId("score")).toHaveTextContent("Score: 0");
});