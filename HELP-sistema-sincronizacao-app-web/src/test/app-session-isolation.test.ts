import { describe, expect, it } from "vitest";
import { isolatedAuthName } from "@/lib/app-session-isolation";

describe("isolatedAuthName", () => {
  it("separates the installed app's login from the browser's", () => {
    expect(isolatedAuthName("sb-abc-auth-token", true)).toBe("help-app:sb-abc-auth-token");
  });
  it("keeps the browser's login key unchanged", () => {
    expect(isolatedAuthName("sb-abc-auth-token", false)).toBe("sb-abc-auth-token");
  });
  it("leaves non-login keys alone in the app", () => {
    expect(isolatedAuthName("help-theme", true)).toBe("help-theme");
  });
});
