"use client";

import React, { useState } from "react";
import {
  HelpCircle,
  ShieldCheck,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import { VISITOR_ICON_OPTIONS, resolveIcon } from "@/lib/iconMap";

export default function FaqVisitorEditor({
  config,
  onChangeConfig,
  showToast,
}) {
  const faqSection = config.faqSection || {
    visitBookingHref: "#visit-us",
    visitorSteps: [],
    faqs: [],
  };

  const [stepDraft, setStepDraft] = useState({
    iconKey: "Footprints",
    title: "",
    detail: "",
  });

  const [faqDraft, setFaqDraft] = useState({
    category: "Visiting & Etiquette",
    question: "",
    answer: "",
  });

  const updateFaqSection = (patch) => {
    onChangeConfig((prev) => ({
      ...prev,
      faqSection: {
        ...prev.faqSection,
        ...patch,
      },
    }));
  };

  const addStep = (e) => {
    e.preventDefault();
    if (!stepDraft.title.trim()) {
      showToast("error", "Enter a visitor step title.");
      return;
    }
    const item = {
      id: `step-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      iconKey: stepDraft.iconKey,
      title: stepDraft.title.trim(),
      detail: stepDraft.detail.trim(),
    };
    updateFaqSection({
      visitorSteps: [...(faqSection.visitorSteps || []), item],
    });
    setStepDraft({ iconKey: "Footprints", title: "", detail: "" });
  };

  const updateStep = (id, patch) => {
    updateFaqSection({
      visitorSteps: faqSection.visitorSteps.map((s) =>
        s.id === id ? { ...s, ...patch } : s
      ),
    });
  };

  const deleteStep = (id) => {
    updateFaqSection({
      visitorSteps: faqSection.visitorSteps.filter((s) => s.id !== id),
    });
  };

  const moveStep = (idx, dir) => {
    const list = [...faqSection.visitorSteps];
    const target = idx + dir;
    if (target < 0 || target >= list.length) return;
    [list[idx], list[target]] = [list[target], list[idx]];
    updateFaqSection({ visitorSteps: list });
  };

  const addFaq = (e) => {
    e.preventDefault();
    if (!faqDraft.question.trim()) {
      showToast("error", "Enter a question before adding an FAQ.");
      return;
    }
    const item = {
      id: `faq-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      category: faqDraft.category.trim() || "General",
      question: faqDraft.question.trim(),
      answer: faqDraft.answer.trim(),
    };
    updateFaqSection({ faqs: [...(faqSection.faqs || []), item] });
    setFaqDraft({ category: "Visiting & Etiquette", question: "", answer: "" });
    showToast("success", 'FAQ added. Click "Save & Publish" to publish.');
  };

  const updateFaq = (id, patch) => {
    updateFaqSection({
      faqs: faqSection.faqs.map((q) => (q.id === id ? { ...q, ...patch } : q)),
    });
  };

  const deleteFaq = (id) => {
    updateFaqSection({
      faqs: faqSection.faqs.filter((q) => q.id !== id),
    });
  };

  const moveFaq = (idx, dir) => {
    const list = [...faqSection.faqs];
    const target = idx + dir;
    if (target < 0 || target >= list.length) return;
    [list[idx], list[target]] = [list[target], list[idx]];
    updateFaqSection({ faqs: list });
  };

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
      {/* LEFT 5 COLS: Visitor Etiquette Steps */}
      <div className="space-y-6 xl:col-span-5">
        <section className="rounded-3xl border border-white/15 bg-[#081511]/90 p-5 sm:p-6 shadow-xl">
          <div className="flex items-center gap-3 border-b border-white/10 pb-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-extrabold text-white">
                First-Time Visitor Guide
              </h2>
              <p className="text-xs text-slate-400">
                Etiquette steps shown on the left octagonal shield
              </p>
            </div>
          </div>

          <div className="mt-4">
            <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
              &ldquo;Plan Your Visit&rdquo; CTA Link
            </label>
            <input
              type="text"
              value={faqSection.visitBookingHref || ""}
              onChange={(e) =>
                updateFaqSection({ visitBookingHref: e.target.value })
              }
              placeholder="#visit-us"
              className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2 text-sm font-mono text-amber-300 focus:border-amber-400 focus:outline-none"
            />
          </div>

          <form
            onSubmit={addStep}
            className="mt-4 space-y-2.5 rounded-2xl border border-white/10 bg-black/35 p-4"
          >
            <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-300">
              Add Visitor Etiquette Step
            </p>
            <select
              value={stepDraft.iconKey}
              onChange={(e) =>
                setStepDraft((p) => ({ ...p, iconKey: e.target.value }))
              }
              className="w-full rounded-xl border border-white/15 bg-[#040a08] px-3 py-2 text-xs text-white focus:border-emerald-400 focus:outline-none"
            >
              {VISITOR_ICON_OPTIONS.map((opt) => (
                <option key={opt.key} value={opt.key}>
                  {opt.label}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={stepDraft.title}
              onChange={(e) =>
                setStepDraft((p) => ({ ...p, title: e.target.value }))
              }
              placeholder="Step Title"
              className="w-full rounded-xl border border-white/15 bg-[#040a08] px-3 py-2 text-sm text-white focus:border-emerald-400 focus:outline-none"
            />
            <textarea
              rows={2}
              value={stepDraft.detail}
              onChange={(e) =>
                setStepDraft((p) => ({ ...p, detail: e.target.value }))
              }
              placeholder="Short guidance..."
              className="w-full rounded-xl border border-white/15 bg-[#040a08] px-3 py-2 text-xs text-white focus:border-emerald-400 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded-xl bg-emerald-400 px-3.5 py-2 text-xs font-extrabold text-slate-950 hover:bg-emerald-300"
            >
              <Plus className="h-4 w-4" /> Add Step
            </button>
          </form>

          <div className="mt-4 space-y-3">
            {(faqSection.visitorSteps || []).map((step, idx) => {
              const IconComp = resolveIcon(step.iconKey);
              return (
                <div
                  key={step.id || idx}
                  className="space-y-2 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-400/35 bg-amber-400/15 text-amber-300">
                      <IconComp className="h-4 w-4" />
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => moveStep(idx, -1)}
                        disabled={idx === 0}
                        className="rounded-lg border border-white/10 p-1 text-slate-300 disabled:opacity-30"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveStep(idx, 1)}
                        disabled={idx === faqSection.visitorSteps.length - 1}
                        className="rounded-lg border border-white/10 p-1 text-slate-300 disabled:opacity-30"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteStep(step.id)}
                        className="rounded-lg border border-white/10 p-1 text-rose-300"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <select
                    value={step.iconKey || "BookOpen"}
                    onChange={(e) =>
                      updateStep(step.id, { iconKey: e.target.value })
                    }
                    className="w-full rounded-lg border border-white/10 bg-[#040a08] px-2.5 py-1.5 text-xs text-white"
                  >
                    {VISITOR_ICON_OPTIONS.map((opt) => (
                      <option key={opt.key} value={opt.key}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={step.title}
                    onChange={(e) =>
                      updateStep(step.id, { title: e.target.value })
                    }
                    className="w-full rounded-lg border border-white/10 bg-[#040a08] px-3 py-1.5 text-xs font-bold text-white"
                  />
                  <textarea
                    rows={2}
                    value={step.detail}
                    onChange={(e) =>
                      updateStep(step.id, { detail: e.target.value })
                    }
                    className="w-full rounded-lg border border-white/10 bg-[#040a08] px-3 py-1.5 text-xs text-slate-300"
                  />
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* RIGHT 7 COLS: Frequently Asked Questions CRUD */}
      <div className="space-y-6 xl:col-span-7">
        <section className="rounded-3xl border border-white/15 bg-[#081511]/90 p-5 sm:p-6 shadow-xl">
          <div className="flex items-center gap-3 border-b border-white/10 pb-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
              <HelpCircle className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-extrabold text-white">
                Frequently Asked Questions ({(faqSection.faqs || []).length})
              </h2>
              <p className="text-xs text-slate-400">
                Accordion items displayed in the Visitor Guide &amp; Helpdesk
                section
              </p>
            </div>
          </div>

          <form
            onSubmit={addFaq}
            className="mt-4 space-y-3 rounded-2xl border border-white/10 bg-black/35 p-4"
          >
            <p className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
              Add New FAQ
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <input
                type="text"
                value={faqDraft.category}
                onChange={(e) =>
                  setFaqDraft((p) => ({ ...p, category: e.target.value }))
                }
                placeholder="Category"
                className="rounded-xl border border-white/15 bg-[#040a08] px-3 py-2 text-xs text-white focus:border-amber-400 focus:outline-none"
              />
              <input
                type="text"
                value={faqDraft.question}
                onChange={(e) =>
                  setFaqDraft((p) => ({ ...p, question: e.target.value }))
                }
                placeholder="Question"
                className="sm:col-span-2 rounded-xl border border-white/15 bg-[#040a08] px-3 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
              />
            </div>
            <textarea
              rows={2}
              value={faqDraft.answer}
              onChange={(e) =>
                setFaqDraft((p) => ({ ...p, answer: e.target.value }))
              }
              placeholder="Detailed answer..."
              className="w-full rounded-xl border border-white/15 bg-[#040a08] px-3 py-2 text-xs text-white focus:border-amber-400 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2 text-xs font-extrabold text-slate-950 hover:bg-amber-300"
            >
              <Plus className="h-4 w-4" /> Add FAQ
            </button>
          </form>

          <div className="mt-5 space-y-3">
            {(faqSection.faqs || []).map((item, idx) => (
              <div
                key={item.id || idx}
                className="space-y-2.5 rounded-2xl border border-white/12 bg-white/[0.03] p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-amber-300">
                    FAQ #{idx + 1}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => moveFaq(idx, -1)}
                      disabled={idx === 0}
                      className="rounded-lg border border-white/10 p-1.5 text-slate-300 disabled:opacity-30"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveFaq(idx, 1)}
                      disabled={idx === faqSection.faqs.length - 1}
                      className="rounded-lg border border-white/10 p-1.5 text-slate-300 disabled:opacity-30"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteFaq(item.id)}
                      className="rounded-lg border border-white/10 p-1.5 text-rose-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  <input
                    type="text"
                    value={item.category}
                    onChange={(e) =>
                      updateFaq(item.id, { category: e.target.value })
                    }
                    className="rounded-xl border border-white/10 bg-[#040a08] px-3 py-1.5 text-xs font-bold text-emerald-300 focus:border-amber-400 focus:outline-none"
                  />
                  <input
                    type="text"
                    value={item.question}
                    onChange={(e) =>
                      updateFaq(item.id, { question: e.target.value })
                    }
                    className="sm:col-span-2 rounded-xl border border-white/10 bg-[#040a08] px-3 py-1.5 text-sm font-bold text-white focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <textarea
                  rows={2}
                  value={item.answer}
                  onChange={(e) =>
                    updateFaq(item.id, { answer: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#040a08] px-3 py-1.5 text-xs leading-relaxed text-slate-200 focus:border-amber-400 focus:outline-none"
                />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
