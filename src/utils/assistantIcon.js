/**
 * Assistant message icon resolution.
 *
 * The widget's bundled default icon is the AnythingLLM logo. For the Totem
 * fork, message rows should default to the Totem brand mark instead.
 *
 * Resolution order for assistant message rows:
 *   1. data-assistant-icon   (explicit per-embed override — unchanged behavior)
 *   2. data-brand-image-url  (brand image, if set — the Totem logo on totemai.xyz)
 *   3. bundled AnythingLLM icon (upstream fallback, keeps third-party embeds working)
 */
import { embedderSettings } from "@/main";
import AnythingLLMIcon from "@/assets/anything-llm-icon.svg";

export function getAssistantIconSrc() {
  const settings = embedderSettings?.settings || {};
  return settings.assistantIcon || settings.brandImageUrl || AnythingLLMIcon;
}

export function getAssistantIconAlt() {
  const settings = embedderSettings?.settings || {};
  return settings.assistantIcon || settings.brandImageUrl
    ? "Chat assistant icon"
    : "Anything LLM Icon";
}