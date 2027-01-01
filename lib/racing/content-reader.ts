// Reads and validates Git-backed Tina JSON documents on the server only.
import { readFileSync, readdirSync } from "node:fs";
import { join, basename } from "node:path";

type JsonRecord = Record<string, unknown>;

export function asRecord(value: unknown, context = "document"): JsonRecord {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error(`Invalid CMS ${context}: expected an object`);
  return value as JsonRecord;
}

export function readDocument(folder: string, file: string): JsonRecord {
  const path = join(process.cwd(), "content", folder, file);
  try {
    return asRecord(JSON.parse(readFileSync(path, "utf8")), path);
  } catch (error) {
    throw new Error(`Unable to read CMS document ${folder}/${file}: ${error instanceof Error ? error.message : "invalid content"}`);
  }
}

export function readCollection(folder: string): { id: string; data: JsonRecord }[] {
  const path = join(process.cwd(), "content", folder);
  let entries;
  try { entries = readdirSync(path, { withFileTypes: true }); }
  catch (error) {
    // Git no longer contains the folder once its final document is deleted.
    if (error && typeof error === "object" && "code" in error && error.code === "ENOENT") return [];
    throw error;
  }
  return entries
    .filter((entry) => entry.isFile() && entry.name.endsWith(".json"))
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((entry) => ({ id: basename(entry.name, ".json"), data: readDocument(folder, entry.name) }));
}

export function optionalText(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

export function requiredText(value: unknown, field: string): string {
  const text = optionalText(value);
  if (!text) throw new Error(`Required CMS field missing: ${field}`);
  return text;
}

export function records(value: unknown): JsonRecord[] {
  if (value === undefined || value === null) return [];
  if (!Array.isArray(value)) throw new Error("Expected a CMS item list");
  return value.map((item) => asRecord(item));
}

export function texts(value: unknown): string[] {
  return Array.isArray(value) ? value.map(optionalText).filter((item): item is string => Boolean(item)) : [];
}

export function numberValue(value: unknown): number | undefined {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? value : undefined;
}

export function positionValue(value: unknown): number | undefined {
  const number = numberValue(value);
  return number !== undefined && Number.isInteger(number) && number > 0 ? number : undefined;
}

export function dateValue(value: unknown, field: string): string {
  const text = requiredText(value, field);
  const date = new Date(text);
  if (Number.isNaN(date.getTime())) throw new Error(`Invalid CMS date: ${field}`);
  return date.toISOString();
}

export function localImage(value: unknown): string | undefined {
  const path = optionalText(value);
  return path && path.startsWith("/") && !path.startsWith("//") && !path.includes("\\") && !path.includes("..") ? path : undefined;
}

export function websiteUrl(value: unknown): string | undefined {
  const text = optionalText(value);
  if (!text) return undefined;
  try {
    const url = new URL(text);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : undefined;
  } catch {
    return undefined;
  }
}

export function emailAddress(value: unknown): string | undefined {
  const text = optionalText(value);
  return text && /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(text) ? text : undefined;
}
