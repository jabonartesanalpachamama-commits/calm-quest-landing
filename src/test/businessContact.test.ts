import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const html = readFileSync("index.html", "utf8");
const scripts = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
const graph = JSON.parse(scripts[0]?.[1] ?? "{}")["@graph"];
const person = graph.find((entity: Record<string, unknown>) => entity["@type"] === "Person");
const business = graph.find((entity: Record<string, unknown>) => entity["@type"] === "ProfessionalService");

describe("Official business contact data", () => {
  it("has one graph with the three linked business entities", () => {
    expect(scripts).toHaveLength(1);
    expect(graph.map((entity: Record<string, unknown>) => entity["@type"])).toEqual(["WebSite", "Person", "ProfessionalService"]);
    expect(graph[0].publisher["@id"]).toBe(business["@id"]);
    expect(person.worksFor["@id"]).toBe(business["@id"]);
    expect(business.founder["@id"]).toBe(person["@id"]);
  });
  it("identifies SantoSha and Fransury González", () => {
    expect(business.name).toBe("SantoSha");
    expect(person.name).toBe("Fransury González");
    expect(person.alternateName).toBe("Sury");
    expect(person).not.toHaveProperty("homeLocation");
  });
  it("uses the official Medellín in-person address", () => {
    expect(business.address).toEqual({ "@type": "PostalAddress", streetAddress: "Calle 51 #64B-21, Edificio Vivaldi, apartamento 1603", addressLocality: "Medellín", addressRegion: "Antioquia", addressCountry: "CO" });
  });
  it("supports Medellín and worldwide virtual care", () => {
    expect(business.areaServed).toEqual(["Medellín, Colombia", "Atención virtual para cualquier lugar del mundo"]);
    expect(business.serviceType).toEqual(["Psicoterapia individual", "Psicoterapia de pareja", "Yoga y meditación 1:1"]);
  });
  it("uses the official phone for both entities", () => {
    expect(person.telephone).toBe("+573105679517");
    expect(business.telephone).toBe("+573105679517");
  });
  it("opens Monday through Friday from 08:00 to 16:00", () => {
    expect(business.openingHoursSpecification).toEqual({ "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "16:00" });
  });
  it("uses only the official Instagram account", () => {
    const account = ["https://www.instagram.com/fransury.psicologiayyoga/"];
    expect(person.sameAs).toEqual(account);
    expect(business.sameAs).toEqual(account);
  });
});