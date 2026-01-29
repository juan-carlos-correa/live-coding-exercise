import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import App from "./App";

// Mock fetch
const mockFetch = vi.fn();
vi.stubGlobal("fetch", mockFetch);

describe("App Component", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("renders the Task Manager heading", () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => [],
    } as Response);

    render(<App />);
    expect(
      screen.getByRole("heading", { name: /task manager/i }),
    ).toBeInTheDocument();
  });

  it("renders the input field and add button", () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => [],
    } as Response);

    render(<App />);
    expect(screen.getByPlaceholderText(/new task/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /add/i })).toBeInTheDocument();
  });

  it("fetches and displays tasks on mount", async () => {
    const mockTasks = [
      { id: 1, title: "Buy milk", completed: false },
      { id: 2, title: "Call the doctor", completed: false },
    ];

    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockTasks,
    } as Response);

    render(<App />);

    await waitFor(() => {
      expect(screen.getByText("Buy milk")).toBeInTheDocument();
      expect(screen.getByText("Call the doctor")).toBeInTheDocument();
    });
  });
});
