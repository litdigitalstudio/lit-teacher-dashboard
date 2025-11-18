import { render } from "@testing-library/react";
import Layout from "./Layout";
import { ClientConfigProvider } from "../context/ClientConfigContext";
import { MemoryRouter } from "react-router-dom";
import { describe, it, expect } from "vitest";

describe("Layout", () => {
  it("renders without crashing", () => {
    const { container } = render(
      <MemoryRouter>
        <ClientConfigProvider>
          <Layout />
        </ClientConfigProvider>
      </MemoryRouter>
    );
    expect(container).toBeTruthy();
  });
});
