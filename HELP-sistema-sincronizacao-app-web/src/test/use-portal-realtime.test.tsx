import { act, renderHook } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createElement, type ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { usePortalRealtime } from "@/hooks/usePortalRealtime";

type ChangeFilter = { event: string; schema: string; table: string; filter?: string };
type RegisteredChange = {
  subscription: string;
  change: ChangeFilter;
  callback: (payload: unknown) => void;
};

const realtimeMocks = vi.hoisted(() => ({
  registrations: [] as RegisteredChange[],
  statusHandler: undefined as ((status: string) => void) | undefined,
  removeChannel: vi.fn(),
}));

vi.mock("@/integrations/supabase/client", () => {
  const channel = {
    on: (subscription: string, filter: unknown, callback: (payload: unknown) => void) => {
      realtimeMocks.registrations.push({
        subscription,
        change: filter as ChangeFilter,
        callback,
      });
      return channel;
    },
    subscribe: (callback: (status: string) => void) => {
      realtimeMocks.statusHandler = callback;
      return channel;
    },
  };

  return {
    supabase: {
      channel: vi.fn(() => channel),
      removeChannel: realtimeMocks.removeChannel,
    },
  };
});

describe("usePortalRealtime", () => {
  let queryClient: QueryClient;
  let invalidateQueries: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    vi.useFakeTimers();
    realtimeMocks.registrations = [];
    realtimeMocks.statusHandler = undefined;
    realtimeMocks.removeChannel.mockReset();
    queryClient = new QueryClient();
    invalidateQueries = vi.spyOn(queryClient, "invalidateQueries").mockResolvedValue();
  });

  afterEach(() => {
    queryClient.clear();
    vi.useRealTimers();
  });

  function renderRealtimeHook() {
    const wrapper = ({ children }: { children: ReactNode }) =>
      createElement(QueryClientProvider, { client: queryClient }, children);
    return renderHook(() => usePortalRealtime("profile-1"), { wrapper });
  }

  it("subscribes to ticket and message changes across independent sessions", () => {
    const { unmount } = renderRealtimeHook();
    const requiredChanges = [
      ["tickets", "INSERT"],
      ["tickets", "UPDATE"],
      ["ticket_messages", "INSERT"],
      ["direct_messages", "INSERT"],
      ["direct_messages", "UPDATE"],
      ["direct_messages", "DELETE"],
    ];

    for (const [table, event] of requiredChanges) {
      expect(
        realtimeMocks.registrations.some(
          (registration) =>
            registration.subscription === "postgres_changes" &&
            registration.change.table === table &&
            registration.change.event === event,
        ),
      ).toBe(true);
    }

    const insertMessage = realtimeMocks.registrations.find(
      (registration) =>
        registration.change.table === "direct_messages" && registration.change.event === "INSERT",
    );
    const deleteMessage = realtimeMocks.registrations.find(
      (registration) =>
        registration.change.table === "direct_messages" && registration.change.event === "DELETE",
    );

    act(() => {
      insertMessage?.callback({});
      vi.advanceTimersByTime(350);
      deleteMessage?.callback({});
      vi.advanceTimersByTime(350);
    });

    expect(invalidateQueries).toHaveBeenCalledTimes(2);
    expect(invalidateQueries).toHaveBeenCalledWith({ queryKey: ["help-portal-bootstrap"] });
    unmount();
    expect(realtimeMocks.removeChannel).toHaveBeenCalledTimes(1);
  });

  it("polls while the Realtime channel is unavailable, then stops polling on reconnect", () => {
    renderRealtimeHook();

    act(() => {
      realtimeMocks.statusHandler?.("CHANNEL_ERROR");
      vi.advanceTimersByTime(10_350);
    });
    expect(invalidateQueries).toHaveBeenCalledTimes(1);

    invalidateQueries.mockClear();
    act(() => {
      realtimeMocks.statusHandler?.("SUBSCRIBED");
      vi.advanceTimersByTime(20_000);
    });
    expect(invalidateQueries).not.toHaveBeenCalled();
  });
});
