import { describe, expect, it } from "vitest";
import { attributionNote, resolveCampaign } from "../src/lib/leads";
import { COURSE } from "../src/content/powerbi-mantenimiento";

describe("campaña del lead", () => {
  const curso = COURSE.erpCampaignId;

  it("usa la campaña del formulario si el enlace no trae una del ERP", () => {
    expect(curso).toMatch(/^camp_/);
    expect(resolveCampaign({}, curso)).toBe(curso);
    expect(resolveCampaign({ campaign: "home_card" }, curso)).toBe(curso);
  });
  it("respeta el ID de campaña del ERP que trae el enlace", () => {
    expect(resolveCampaign({ campaign: "camp_otra" }, curso)).toBe("camp_otra");
  });
  it("no cambia los formularios sin campaña propia", () => {
    expect(resolveCampaign({ campaign: "home_card" })).toBe("home_card");
    expect(resolveCampaign({})).toBe("Pendiente");
  });
  it("conserva en notas el UTM que el ERP descarta", () => {
    expect(attributionNote({ campaign: "home_card", source: "tideo.tech" })).toBe(
      "Atribución: utm_campaign=home_card, utm_source=tideo.tech",
    );
    expect(attributionNote({ campaign: "camp_otra" })).toBe("");
  });
});
