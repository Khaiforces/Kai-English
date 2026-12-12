/* AI Translator Widget & Selection Lookup */
Object.assign(app, {
    // ================= AI HỖ TRỢ DỊCH THUẬT (FLOATING CHAT WIDGET) =================
    translatorMode: "auto",
    _toeicDictCache: null,
    _translatorBusy: false,

    toggleTranslatorChat(forceOpen) {
        const popup = document.getElementById("ai-translator-popup");
        const fab = document.getElementById("ai-translator-fab");
        const icon = document.getElementById("ai-translator-fab-icon");
        const input = document.getElementById("ai-translator-input");
        if (!popup || !fab) return;
        // Vừa kéo icon xong thì bỏ qua cú click phát sinh khi thả chuột
        if (typeof forceOpen !== "boolean" && Date.now() - (this._translatorDragEnd || 0) < 300) return;

        const isHidden = popup.classList.contains("hidden");
        const shouldOpen = typeof forceOpen === "boolean" ? forceOpen : isHidden;

        if (shouldOpen) {
            const selected = window.getSelection ? window.getSelection().toString().trim() : "";
            const msgs = document.getElementById("ai-translator-messages");
            if (msgs && !msgs.children.length) {
                this.initTranslatorWelcome();
            }
            popup.classList.remove("hidden");
            popup.classList.add("flex");
            this.clampTranslatorWidget();
            fab.setAttribute("aria-expanded", "true");
            if (icon) icon.className = "fa-solid fa-chevron-down text-lg";
            if (input) {
                if (selected && selected.length <= 300 && !input.value.trim()) {
                    input.value = selected;
                }
                setTimeout(() => input.focus(), 50);
            }
        } else {
            popup.classList.add("hidden");
            popup.classList.remove("flex");
            fab.setAttribute("aria-expanded", "false");
            if (icon) icon.className = "fa-solid fa-language text-xl";
        }
    },

    // Kéo thả widget dịch thuật bằng icon tròn (Pointer Events: chuột + cảm ứng).
    // Di chuyển < 5px coi như click (mở/đóng popup), vượt ngưỡng thì là kéo.
    startTranslatorDrag(e) {
        const fab = e.currentTarget;
        const widget = document.getElementById("ai-translator-widget");
        if (!widget || e.button !== 0) return;
        const rect = widget.getBoundingClientRect();
        const startX = e.clientX, startY = e.clientY;
        let dragging = false;

        const onMove = (ev) => {
            const dx = ev.clientX - startX, dy = ev.clientY - startY;
            if (!dragging) {
                if (Math.hypot(dx, dy) < 5) return;
                dragging = true;
                // Chuyển sang neo left/bottom: icon đứng yên khi đóng/mở popup
                widget.style.right = "auto";
                widget.style.top = "auto";
            }
            widget.style.left = `${rect.left + dx}px`;
            widget.style.bottom = `${window.innerHeight - rect.bottom - dy}px`;
            this.clampTranslatorWidget();
        };
        const onUp = (ev) => {
            fab.releasePointerCapture?.(ev.pointerId);
            fab.removeEventListener("pointermove", onMove);
            fab.removeEventListener("pointerup", onUp);
            fab.removeEventListener("pointercancel", onUp);
            if (dragging) this._translatorDragEnd = Date.now();
        };
        fab.setPointerCapture?.(e.pointerId);
        fab.addEventListener("pointermove", onMove);
        fab.addEventListener("pointerup", onUp);
        fab.addEventListener("pointercancel", onUp);
        if (!this._translatorResizeBound) {
            this._translatorResizeBound = true;
            window.addEventListener("resize", () => this.clampTranslatorWidget());
        }
    },

    // Giữ widget luôn nằm trong màn hình
    clampTranslatorWidget() {
        const widget = document.getElementById("ai-translator-widget");
        if (!widget) return;
        // Đặt popup về phía còn đủ chỗ (trái/phải, trên/dưới) so với icon
        const popup = document.getElementById("ai-translator-popup");
        const r = widget.getBoundingClientRect();
        if (popup && !popup.classList.contains("hidden")) {
            const pw = popup.offsetWidth, ph = popup.offsetHeight + 12;
            const alignRight = r.right - pw >= 0 || r.left + pw > window.innerWidth;
            popup.classList.toggle("right-0", alignRight);
            popup.classList.toggle("left-0", !alignRight);
            const above = r.top - ph >= 0 || window.innerHeight - r.bottom < ph;
            popup.classList.toggle("bottom-full", above);
            popup.classList.toggle("mb-3", above);
            popup.classList.toggle("top-full", !above);
            popup.classList.toggle("mt-3", !above);
        }
        if (!widget.style.left) return; // chưa kéo lần nào → giữ vị trí mặc định góc phải dưới
        const rect = widget.getBoundingClientRect();
        const maxX = Math.max(0, window.innerWidth - rect.width);
        const maxY = Math.max(0, window.innerHeight - rect.height);
        widget.style.left = `${Math.min(Math.max(0, parseFloat(widget.style.left)), maxX)}px`;
        widget.style.bottom = `${Math.min(Math.max(0, parseFloat(widget.style.bottom)), maxY)}px`;
    },

    initTranslatorWelcome() {
        const msgs = document.getElementById("ai-translator-messages");
        if (!msgs) return;
        msgs.innerHTML = `
            <div class="flex items-start gap-2">
                <div class="w-7 h-7 rounded-full bg-brand-600 text-white flex items-center justify-center shrink-0 mt-0.5 text-[11px] font-extrabold">AI</div>
                <div class="bg-white border border-slate-200 rounded-2xl rounded-tl-sm p-3 shadow-sm text-slate-700 leading-relaxed max-w-[88%]">
                    <p class="font-bold text-slate-900 mb-1">Xin chào! Mình là Trợ lý Dịch thuật TOEIC.</p>
                    <p class="text-xs text-slate-600">Nhập bất kỳ từ, cụm động từ hay câu tiếng Anh / tiếng Việt nào bên dưới — hoặc bôi đen văn bản trên bài đọc rồi bấm <strong>Dịch chữ bôi đen</strong> để mình dịch, phát âm và phân tích từ vựng TOEIC giúp bạn nhé.</p>
                </div>
            </div>
        `;
    },

    clearTranslatorChat() {
        this.initTranslatorWelcome();
        document.getElementById("ai-translator-input")?.focus();
    },

    cycleTranslatorDirection() {
        const order = ["auto", "en-vi", "vi-en"];
        const labels = { "auto": "Tự động", "en-vi": "Anh → Việt", "vi-en": "Việt → Anh" };
        const nextIdx = (order.indexOf(this.translatorMode) + 1) % order.length;
        this.translatorMode = order[nextIdx];
        const btn = document.getElementById("ai-trans-dir-btn");
        if (btn) btn.textContent = labels[this.translatorMode];
        this.showToast(`Chế độ dịch: ${labels[this.translatorMode]}`);
    },

    getLocalToeicDict() {
        if (this._toeicDictCache) return this._toeicDictCache;
        const dict = new Map();
        const put = (entry, priority) => {
            if (!entry || !entry.word || !entry.meaning) return;
            const key = String(entry.word).trim().toLowerCase();
            if (!key) return;
            const prev = dict.get(key);
            if (!prev || priority > prev._prio) {
                dict.set(key, { ...entry, _prio: priority });
            }
        };

        (window.BARRONS_600_TOPICS || []).forEach(topic => {
            (topic.words || []).forEach(w => put({ ...w, source: "600 Từ vựng TOEIC" }, 3));
        });
        (window.PHRASAL_VERBS_300_TOPICS || []).forEach(topic => {
            (topic.words || []).forEach(w => put({ ...w, source: "300 Phrasal Verbs" }, 3));
        });
        (window.TOEIC_COLLOCATIONS_TOPICS || []).forEach(topic => {
            (topic.words || []).forEach(w => put({ ...w, source: "180 Collocations TOEIC" }, 3));
        });
        (window.TOEIC_PARAPHRASING_TOPICS || []).forEach(topic => {
            (topic.words || []).forEach(w => {
                put({ ...w, meaning: `${w.meaning} (= ${w.paraphrase})`, source: "240 Paraphrasing TOEIC" }, 3);
                if (w.paraphrase) {
                    put({
                        word: w.paraphrase,
                        pos: w.pos || "phr.",
                        phonetic: "",
                        meaning: `${w.meaning} (Paraphrase: ${w.word})`,
                        example: w.paraphraseExample || w.example || "",
                        exampleVi: w.exampleVi || "",
                        source: "240 Paraphrasing TOEIC"
                    }, 2);
                }
            });
        });

        const D = window.DAU_DATA || {};
        const scanExercises = list => {
            (list || []).forEach(ex => {
                (ex.keyVocab || ex.vocab || []).forEach(v => {
                    if (Array.isArray(v)) {
                        put({ word: v[0], pos: v[1] || "", meaning: v[2] || v[1] || "", source: "Từ vựng bài luyện" }, 1);
                    } else if (v && v.word) {
                        put({ word: v.word, pos: v.pos || "", meaning: v.meaning || "", source: "Từ vựng bài luyện" }, 1);
                    }
                });
            });
        };
        scanExercises(D.listeningExercises);
        scanExercises(D.readingExercises);
        (D.mockTests || []).forEach(t => scanExercises(t.questions));

        this._toeicDictCache = dict;
        return dict;
    },

    lookupToeicWord(dict, rawWord) {
        const clean = String(rawWord || "").trim().toLowerCase().replace(/^[^a-z]+|[^a-z]+$/g, "");
        if (!clean) return null;
        if (dict.has(clean)) return dict.get(clean);
        const variants = [
            clean.replace(/ies$/, "y"),
            clean.replace(/es$/, ""),
            clean.replace(/s$/, ""),
            clean.replace(/ied$/, "y"),
            clean.replace(/ed$/, ""),
            clean.replace(/ed$/, "e"),
            clean.replace(/ing$/, ""),
            clean.replace(/ing$/, "e")
        ];
        for (const v of variants) {
            if (v.length >= 3 && dict.has(v)) return dict.get(v);
        }
        return null;
    },

    detectLanguagePair(text) {
        if (this.translatorMode === "en-vi") return { sl: "en", tl: "vi" };
        if (this.translatorMode === "vi-en") return { sl: "vi", tl: "en" };
        const hasViChars = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(text);
        return hasViChars ? { sl: "vi", tl: "en" } : { sl: "en", tl: "vi" };
    },

    async translateTextAI(text, sl, tl) {
        const dict = this.getLocalToeicDict();
        const cleanLower = text.trim().toLowerCase().replace(/[.?!,;:"']+$/g, "");
        const exactEntry = sl === "en" ? (dict.get(cleanLower) || this.lookupToeicWord(dict, cleanLower)) : null;

        // Trích tối đa 3 từ TOEIC xuất hiện trong câu (nếu là câu dài tiếng Anh)
        const relatedVocab = [];
        if (sl === "en" && text.trim().includes(" ")) {
            const seen = new Set(exactEntry ? [exactEntry.word.toLowerCase()] : []);
            const tokens = text.toLowerCase().match(/[a-z]{4,}/g) || [];
            for (const tok of tokens) {
                const hit = this.lookupToeicWord(dict, tok);
                if (hit && !seen.has(hit.word.toLowerCase())) {
                    seen.add(hit.word.toLowerCase());
                    relatedVocab.push(hit);
                    if (relatedVocab.length >= 3) break;
                }
            }
        }

        const fetchWithTimeout = (url, ms = 6000) => {
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), ms);
            return fetch(url, { signal: controller.signal }).finally(() => clearTimeout(timer));
        };

        // 1. Ưu tiên Google Translate GTX (hỗ trợ dịch đoạn văn + cụm từ + bảng từ loại)
        try {
            const gtxUrl = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sl}&tl=${tl}&dt=t&dt=bd&q=${encodeURIComponent(text)}`;
            const res = await fetchWithTimeout(gtxUrl);
            if (res.ok) {
                const data = await res.json();
                const translatedText = Array.isArray(data?.[0])
                    ? data[0].map(seg => (Array.isArray(seg) ? seg[0] : "")).join("").trim()
                    : "";
                const synonyms = Array.isArray(data?.[1])
                    ? data[1].slice(0, 2).map(b => `${b[0]}: ${(b[1] || []).slice(0, 4).join(", ")}`)
                    : [];
                if (translatedText) {
                    return { translatedText, sl, tl, exactEntry, relatedVocab, synonyms, offlineFallback: false };
                }
            }
        } catch (_) { /* Fallback xuống MyMemory / từ điển nội bộ */ }

        // 2. Fallback MyMemory API
        try {
            const mmUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${sl}|${tl}`;
            const res = await fetchWithTimeout(mmUrl);
            if (res.ok) {
                const data = await res.json();
                const translatedText = String(data?.responseData?.translatedText || "").trim();
                if (translatedText) {
                    return { translatedText, sl, tl, exactEntry, relatedVocab, synonyms: [], offlineFallback: false };
                }
            }
        } catch (_) { /* Fallback xuống từ điển nội bộ */ }

        // 3. Fallback từ điển TOEIC nội bộ khi offline
        if (exactEntry) {
            return {
                translatedText: exactEntry.meaning,
                sl, tl, exactEntry, relatedVocab, synonyms: [], offlineFallback: true
            };
        }
        return {
            translatedText: "",
            sl, tl, exactEntry: null, relatedVocab, synonyms: [], offlineFallback: true
        };
    },

    quickTranslate(text) {
        const input = document.getElementById("ai-translator-input");
        if (!input) return;
        input.value = text;
        this.processTranslatorQuery(text);
    },

    translateSelectedText() {
        const selected = window.getSelection ? window.getSelection().toString().trim() : "";
        if (!selected) {
            this.showToast("Hãy bôi đen một từ hoặc câu trên trang trước rồi bấm nút này nhé!");
            return;
        }
        const clipped = selected.slice(0, 500);
        const input = document.getElementById("ai-translator-input");
        if (input) input.value = clipped;
        this.processTranslatorQuery(clipped);
    },

    handleTranslatorSubmit(event) {
        event.preventDefault();
        const input = document.getElementById("ai-translator-input");
        if (!input) return;
        const text = input.value.trim();
        if (!text) return;
        input.value = "";
        this.processTranslatorQuery(text);
    },

    copyTranslatorText(text) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(() => this.showToast("Đã sao chép bản dịch!"));
        } else {
            this.showToast("Trình duyệt không hỗ trợ sao chép tự động.");
        }
    },

    async processTranslatorQuery(rawText) {
        if (this._translatorBusy) return;
        const text = String(rawText || "").trim().slice(0, 800);
        const msgs = document.getElementById("ai-translator-messages");
        if (!text || !msgs) return;
        if (!msgs.children.length) this.initTranslatorWelcome();

        this._translatorBusy = true;
        const userBubble = document.createElement("div");
        userBubble.className = "flex justify-end";
        userBubble.innerHTML = `<div class="bg-brand-600 text-white rounded-2xl rounded-tr-sm px-3.5 py-2.5 max-w-[85%] shadow-sm leading-relaxed break-words">${this.escapeHtml(text)}</div>`;
        msgs.appendChild(userBubble);

        const loadingBubble = document.createElement("div");
        loadingBubble.className = "flex items-start gap-2";
        loadingBubble.innerHTML = `
            <div class="w-7 h-7 rounded-full bg-brand-600 text-white flex items-center justify-center shrink-0 mt-0.5 text-[11px] font-extrabold">AI</div>
            <div class="bg-white border border-slate-200 rounded-2xl rounded-tl-sm px-3.5 py-2.5 shadow-sm text-slate-400 italic">Đang dịch và tra từ điển...</div>
        `;
        msgs.appendChild(loadingBubble);
        msgs.scrollTop = msgs.scrollHeight;

        const { sl, tl } = this.detectLanguagePair(text);
        try {
            const isSingleEn = sl === "en" && /^[a-zA-Z-]+$/.test(text);
            const [res, dictInfo] = await Promise.all([
                this.translateTextAI(text, sl, tl),
                isSingleEn ? this.fetchDictInfo(text) : Promise.resolve(null),
                this.ensureListeningEnrichment()
            ]);
            const dirLabel = res.sl === "en" ? "Anh → Việt" : "Việt → Anh";
            const englishText = res.sl === "en" ? text : res.translatedText;
            const audioId = res.exactEntry?.id || "";
            const dictAudio = dictInfo?.audio || "";
            const saveTarget = res.exactEntry || (res.sl === "en" && text.split(/\s+/).length <= 3 && res.translatedText
                ? { word: text, pos: "", meaning: res.translatedText }
                : null);

            let bodyHtml = "";
            if (res.translatedText) {
                bodyHtml += `
                    <div class="flex items-center justify-between gap-2 mb-1.5">
                        <span class="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full ${res.offlineFallback ? "bg-amber-100 text-amber-800" : "bg-brand-50 text-brand-700"}">${dirLabel}${res.offlineFallback ? " • Offline" : ""}</span>
                        <div class="flex items-center gap-1">
                            ${englishText ? `<button type="button" onclick="app.playLookupAudio('${this.escapeJsString(audioId)}', '${this.escapeJsString(dictAudio)}', '${this.escapeJsString(englishText)}')" title="Phát âm tiếng Anh" class="w-6 h-6 rounded-md bg-slate-100 hover:bg-brand-100 text-slate-600 hover:text-brand-700 flex items-center justify-center transition"><i class="fa-solid fa-volume-high text-[11px]"></i></button>` : ""}
                            <button type="button" onclick="app.copyTranslatorText('${this.escapeJsString(res.translatedText)}')" title="Sao chép bản dịch" class="w-6 h-6 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition"><i class="fa-regular fa-copy text-[11px]"></i></button>
                            ${saveTarget ? `<button type="button" onclick="app.saveWordToNotebook('${this.escapeJsString(saveTarget.word)}','${this.escapeJsString(saveTarget.pos || "vocab")}','${this.escapeJsString(saveTarget.meaning)}')" title="Lưu vào Sổ tay từ vựng" class="w-6 h-6 rounded-md bg-amber-50 hover:bg-amber-100 text-amber-600 flex items-center justify-center transition"><i class="fa-solid fa-bookmark text-[11px]"></i></button>` : ""}
                        </div>
                    </div>
                    <p class="font-bold text-slate-900 text-sm leading-relaxed break-words">${this.escapeHtml(res.translatedText)}</p>
                `;
            } else {
                bodyHtml += `<p class="text-rose-600 font-semibold">Không thể kết nối dịch trực tuyến và từ này chưa có trong kho từ điển offline. Vui lòng kiểm tra lại mạng.</p>`;
            }

            if (res.exactEntry) {
                const e = res.exactEntry;
                bodyHtml += `
                    <div class="mt-2.5 pt-2.5 border-t border-slate-100 space-y-1 text-xs">
                        <div class="flex flex-wrap items-center gap-1.5">
                            <span class="font-extrabold text-brand-700">${this.escapeHtml(e.word)}</span>
                            ${e.pos ? `<span class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-semibold text-[10px]">${this.escapeHtml(e.pos)}</span>` : ""}
                            ${e.phonetic ? `<span class="text-slate-500 font-mono text-[11px]">${this.escapeHtml(e.phonetic)}</span>` : ""}
                        </div>
                        <p class="text-slate-700"><span class="font-semibold">Nghĩa TOEIC:</span> ${this.escapeHtml(e.meaning)}</p>
                        ${e.example ? `<p class="text-slate-600 italic bg-slate-50 p-2 rounded-lg border border-slate-100">"${this.escapeHtml(e.example)}"${e.exampleVi ? `<br><span class="not-italic text-slate-500">→ ${this.escapeHtml(e.exampleVi)}</span>` : ""}</p>` : ""}
                    </div>
                `;
            }

            if (res.synonyms && res.synonyms.length) {
                bodyHtml += `<div class="mt-2 pt-2 border-t border-slate-100 text-[11px] text-slate-600 space-y-0.5">${res.synonyms.map(s => `<div>• ${this.escapeHtml(s)}</div>`).join("")}</div>`;
            }

            const enrichmentHtml = this.renderEnrichmentHtml(this.getWordEnrichment(res.exactEntry?.word || englishText, dictInfo), { inChat: true });
            if (enrichmentHtml) {
                bodyHtml += `<div class="mt-2.5 pt-2.5 border-t border-slate-100">${enrichmentHtml}</div>`;
            }

            if (res.relatedVocab && res.relatedVocab.length) {
                bodyHtml += `
                    <div class="mt-2.5 pt-2 border-t border-slate-100">
                        <div class="text-[10px] font-bold uppercase text-slate-400 mb-1">Từ vựng TOEIC trong câu</div>
                        <div class="space-y-1">
                            ${res.relatedVocab.map(v => `
                                <div class="flex items-center justify-between gap-2 text-[11px] bg-slate-50 px-2 py-1 rounded-lg">
                                    <span class="truncate"><strong class="text-brand-700">${this.escapeHtml(v.word)}</strong>: ${this.escapeHtml(v.meaning)}</span>
                                    <button type="button" onclick="app.saveWordToNotebook('${this.escapeJsString(v.word)}','${this.escapeJsString(v.pos || "vocab")}','${this.escapeJsString(v.meaning)}')" class="text-amber-600 hover:text-amber-700 shrink-0" title="Lưu từ"><i class="fa-solid fa-bookmark"></i></button>
                                </div>
                            `).join("")}
                        </div>
                    </div>
                `;
            }

            loadingBubble.innerHTML = `
                <div class="w-7 h-7 rounded-full bg-brand-600 text-white flex items-center justify-center shrink-0 mt-0.5 text-[11px] font-extrabold">AI</div>
                <div class="bg-white border border-slate-200 rounded-2xl rounded-tl-sm p-3 shadow-sm max-w-[88%] min-w-0">${bodyHtml}</div>
            `;
        } finally {
            this._translatorBusy = false;
            msgs.scrollTop = msgs.scrollHeight;
        }
    },


    // ================= TRA TỪ NHANH KHI BÔI ĐEN (SELECTION LOOKUP) =================
    initSelectionLookup() {
        if (this._selLookupInited) return;
        this._selLookupInited = true;

        const hideBtn = () => document.getElementById("sel-lookup-btn")?.remove();
        const hideAll = () => {
            hideBtn();
            document.getElementById("sel-lookup-popover")?.remove();
        };

        document.addEventListener("mousedown", (e) => {
            if (!e.target.closest("#sel-lookup-btn, #sel-lookup-popover")) hideAll();
        });
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") hideAll();
        });
        document.addEventListener("mouseup", (e) => {
            if (e.target.closest("#sel-lookup-btn, #sel-lookup-popover, #ai-translator-widget, input, textarea, [contenteditable]")) return;
            setTimeout(() => {
                const sel = window.getSelection ? window.getSelection() : null;
                const text = (sel ? sel.toString() : "").trim().replace(/\s+/g, " ");
                const hasVi = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(text);
                if (!text || text.length < 2 || text.length > 60 || hasVi || !/[a-zA-Z]{2,}/.test(text) || text.split(" ").length > 5) {
                    hideBtn();
                    return;
                }
                const range = sel.rangeCount ? sel.getRangeAt(0) : null;
                if (!range) return;
                const rect = range.getBoundingClientRect();
                if (!rect.width && !rect.height) return;

                hideBtn();
                const btn = document.createElement("button");
                btn.id = "sel-lookup-btn";
                btn.type = "button";
                btn.className = "fixed z-[9998] px-3 py-1.5 rounded-full bg-slate-900 hover:bg-brand-600 text-white text-xs font-bold shadow-lg border border-white/15 flex items-center gap-1.5 transition";
                const shortLabel = text.length > 22 ? text.slice(0, 20) + "…" : text;
                btn.innerHTML = `<i class="fa-solid fa-magnifying-glass text-amber-300 text-[11px]"></i><span>Tra nghĩa "${this.escapeHtml(shortLabel)}"</span>`;
                btn.style.left = `${Math.max(12, Math.min(window.innerWidth - 200, rect.left))}px`;
                btn.style.top = `${rect.top > 48 ? rect.top - 38 : rect.bottom + 8}px`;
                btn.onclick = (ev) => {
                    ev.stopPropagation();
                    this.openSelectionLookup(text, rect);
                };
                document.body.appendChild(btn);
            }, 10);
        });
    },

    async fetchDictInfo(word) {
        if (!/^[a-zA-Z-]+$/.test(word || "")) return null;
        try {
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), 3000);
            const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word.toLowerCase())}`, { signal: controller.signal })
                .finally(() => clearTimeout(timer));
            if (!res.ok) return null;
            const data = await res.json();
            const entry = Array.isArray(data) ? data[0] : null;
            if (!entry) return null;
            const phonetics = entry.phonetics || [];
            const audio = phonetics.find(p => p.audio && p.audio.includes("-us."))?.audio
                || phonetics.find(p => p.audio)?.audio || "";
            const synSet = new Set();
            const antSet = new Set();
            (entry.meanings || []).forEach(m => {
                (m.synonyms || []).forEach(s => synSet.size < 4 && synSet.add(s));
                (m.antonyms || []).forEach(a => antSet.size < 3 && antSet.add(a));
            });
            return {
                phonetic: entry.phonetic || phonetics.find(p => p.text)?.text || "",
                audio,
                pos: entry.meanings?.[0]?.partOfSpeech || "",
                synonyms: [...synSet],
                antonyms: [...antSet]
            };
        } catch (_) {
            return null;
        }
    },

    async openSelectionLookup(rawText, rect) {
        document.getElementById("sel-lookup-btn")?.remove();
        document.getElementById("sel-lookup-popover")?.remove();

        const word = rawText.trim().replace(/^[.,;:!?()"']+|[.,;:!?()"']+$/g, "");
        if (!word) return;

        const pop = document.createElement("div");
        pop.id = "sel-lookup-popover";
        pop.setAttribute("role", "dialog");
        pop.setAttribute("aria-label", `Tra từ ${word}`);
        pop.className = "fixed z-[9999] w-[360px] max-w-[calc(100vw-24px)] max-h-[75vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-slate-200 p-4 text-left space-y-2.5";
        pop.style.left = `${Math.max(12, Math.min(window.innerWidth - 332, rect.left))}px`;
        pop.style.top = `${rect.bottom + 240 < window.innerHeight ? rect.bottom + 10 : Math.max(12, rect.top - 220)}px`;
        pop.innerHTML = `
            <div class="flex items-center justify-between gap-2">
                <span class="font-extrabold text-base text-slate-900">${this.escapeHtml(word)}</span>
                <button type="button" onclick="document.getElementById('sel-lookup-popover')?.remove()" class="text-slate-400 hover:text-slate-600 p-1" aria-label="Đóng"><i class="fa-solid fa-xmark"></i></button>
            </div>
            <p class="text-xs text-slate-400 italic">Đang tra nghĩa...</p>
        `;
        document.body.appendChild(pop);

        const [res, dictInfo] = await Promise.all([
            this.translateTextAI(word, "en", "vi"),
            this.fetchDictInfo(word),
            this.ensureListeningEnrichment()
        ]);
        if (!document.getElementById("sel-lookup-popover")) return;

        const entry = res.exactEntry;
        const phonetic = entry?.phonetic || dictInfo?.phonetic || "";
        const apiAudio = dictInfo?.audio || "";
        const pos = entry?.pos || dictInfo?.pos || "";
        const meaning = entry?.meaning || res.translatedText || "Chưa tìm thấy nghĩa phù hợp.";
        const wordId = entry?.id || "";

        const enrichmentHtml = this.renderEnrichmentHtml(this.getWordEnrichment(entry?.word || word, dictInfo), { inChat: false });

        pop.innerHTML = `
            <div class="flex items-start justify-between gap-2">
                <div class="min-w-0">
                    <div class="flex items-center gap-2 flex-wrap">
                        <span class="font-extrabold text-base text-slate-900">${this.escapeHtml(entry?.word || word)}</span>
                        ${phonetic ? `<span class="text-xs font-mono text-slate-500">${this.escapeHtml(phonetic)}</span>` : ""}
                        <button type="button" onclick="app.playLookupAudio('${this.escapeJsString(wordId)}','${this.escapeJsString(apiAudio)}','${this.escapeJsString(entry?.word || word)}')" class="w-7 h-7 rounded-full bg-brand-50 hover:bg-brand-100 text-brand-600 flex items-center justify-center shrink-0" title="Nghe phát âm" aria-label="Nghe phát âm">
                            <i class="fa-solid fa-volume-high text-xs"></i>
                        </button>
                    </div>
                    ${pos ? `<span class="inline-block mt-1 px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[11px] font-bold">${this.escapeHtml(pos)}</span>` : ""}
                </div>
                <button type="button" onclick="document.getElementById('sel-lookup-popover')?.remove()" class="text-slate-400 hover:text-slate-600 p-1 shrink-0" aria-label="Đóng"><i class="fa-solid fa-xmark"></i></button>
            </div>
            <p class="text-sm font-semibold text-slate-800 leading-snug">${this.escapeHtml(meaning)}</p>
            ${entry?.example ? `<p class="text-xs text-slate-500 italic bg-slate-50 p-2 rounded-xl border border-slate-100">"${this.escapeHtml(entry.example)}"</p>` : ""}
            ${enrichmentHtml}
            <div class="pt-1 flex items-center justify-between gap-2 border-t border-slate-100">
                <button type="button" onclick="app.saveWordToNotebook('${this.escapeJsString(entry?.word || word)}','${this.escapeJsString(pos || "vocab")}','${this.escapeJsString(meaning)}')" class="px-2.5 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-bold flex items-center gap-1">
                    <i class="fa-solid fa-bookmark text-[11px]"></i> Lưu Sổ tay
                </button>
                <button type="button" onclick="document.getElementById('sel-lookup-popover')?.remove(); app.toggleTranslatorChat(true); app.quickTranslate('${this.escapeJsString(word)}')" class="text-xs font-bold text-brand-600 hover:underline">
                    Tra đầy đủ &rarr;
                </button>
            </div>
        `;
    },

    ensureListeningEnrichment() {
        if (this._listeningEnrichmentCache) return Promise.resolve(this._listeningEnrichmentCache);
        if (!this._listeningEnrichmentPromise) {
            this._listeningEnrichmentPromise = fetch("data/vocab_enrichment_listening.json")
                .then(r => (r.ok ? r.json() : {}))
                .catch(() => ({}))
                .then(data => {
                    this._listeningEnrichmentCache = data || {};
                    return this._listeningEnrichmentCache;
                });
        }
        return this._listeningEnrichmentPromise;
    },

    getWordFamilyParent(key) {
        if (!this._wfReverseMap || this._wfReverseHasListening !== !!this._listeningEnrichmentCache) {
            const map = {};
            const indexStore = (store) => {
                for (const entry of Object.values(store || {})) {
                    if (!entry?.wordFamily?.length) continue;
                    for (const raw of entry.wordFamily) {
                        const clean = String(raw).replace(/\s*\([^)]*\)\s*/g, "").trim().toLowerCase();
                        if (clean && !map[clean]) map[clean] = entry;
                    }
                }
            };
            indexStore(window.VOCAB_ENRICHMENT);
            indexStore(this._listeningEnrichmentCache);
            this._wfReverseMap = map;
            this._wfReverseHasListening = !!this._listeningEnrichmentCache;
        }
        return this._wfReverseMap[key] || null;
    },

    getWordEnrichment(word, dictInfo) {
        const key = String(word || "").trim().toLowerCase();
        const local = (window.VOCAB_ENRICHMENT || {})[key]
            || (this._listeningEnrichmentCache || {})[key]
            || null;
        const parentEntry = !local ? this.getWordFamilyParent(key) : null;
        const synonyms = local?.synonyms?.length ? local.synonyms : (dictInfo?.synonyms || []);
        const antonyms = local?.antonyms?.length ? local.antonyms : (dictInfo?.antonyms || []);
        const wordFamily = local?.wordFamily?.length ? local.wordFamily : (parentEntry?.wordFamily || []);
        const collocations = local?.collocations || [];
        const toeicTip = local?.toeicTip || "";
        if (!wordFamily.length && !collocations.length && !synonyms.length && !antonyms.length && !toeicTip) return null;
        return { wordFamily, collocations, synonyms, antonyms, toeicTip, currentKey: key };
    },

    renderEnrichmentHtml(enr, { inChat = false } = {}) {
        if (!enr) return "";
        const clickWord = (w) => {
            const clean = String(w || "").replace(/\s*\([^)]*\)\s*/g, "").trim();
            return inChat
                ? `app.quickTranslate('${this.escapeJsString(clean)}')`
                : `app.openSelectionLookup('${this.escapeJsString(clean)}', this.closest('#sel-lookup-popover').getBoundingClientRect())`;
        };
        let html = `<div class="space-y-2 text-[11px]">`;
        if (enr.collocations.length) {
            html += `<div><div class="font-bold text-slate-400 uppercase text-[10px] mb-0.5">Cụm từ (Collocations)</div><ul class="space-y-0.5 text-slate-700">${enr.collocations.map(c => `<li>• ${this.escapeHtml(c)}</li>`).join("")}</ul></div>`;
        }
        if (enr.wordFamily.length) {
            html += `<div><div class="font-bold text-slate-400 uppercase text-[10px] mb-1">Họ từ (Word Family)</div><div class="flex flex-wrap gap-1">${enr.wordFamily.map(f => {
                const clean = String(f).replace(/\s*\([^)]*\)\s*/g, "").trim().toLowerCase();
                const isCurrent = enr.currentKey && clean === enr.currentKey;
                const cls = isCurrent
                    ? "px-1.5 py-0.5 rounded bg-indigo-600 text-white font-bold ring-1 ring-indigo-600"
                    : "px-1.5 py-0.5 rounded bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-semibold";
                return `<button type="button" onclick="${clickWord(f)}" class="${cls}">${this.escapeHtml(f)}</button>`;
            }).join("")}</div></div>`;
        }
        if (enr.synonyms.length || enr.antonyms.length) {
            html += `<div class="flex flex-wrap gap-1.5 items-center">`;
            if (enr.synonyms.length) {
                html += `<span class="text-[10px] font-bold text-emerald-700">Đồng nghĩa:</span>` + enr.synonyms.map(s => `<button type="button" onclick="${clickWord(s)}" class="px-1.5 py-0.5 rounded bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-semibold">${this.escapeHtml(s)}</button>`).join("");
            }
            if (enr.antonyms.length) {
                html += `<span class="text-[10px] font-bold text-rose-700 ml-1">Trái nghĩa:</span>` + enr.antonyms.map(a => `<button type="button" onclick="${clickWord(a)}" class="px-1.5 py-0.5 rounded bg-rose-50 hover:bg-rose-100 text-rose-700 font-semibold">${this.escapeHtml(a)}</button>`).join("");
            }
            html += `</div>`;
        }
        if (enr.toeicTip) {
            html += `<div class="p-2 rounded-xl bg-amber-50/80 border border-amber-200/80 text-amber-900 leading-snug"><strong class="text-amber-800">Mẹo TOEIC:</strong> ${this.escapeHtml(enr.toeicTip)}</div>`;
        }
        html += `</div>`;
        return html;
    },

    renderClickableWordsHtml(sentence) {
        return String(sentence || "").split(/([a-zA-Z]+(?:['’-][a-zA-Z]+)*)/).map((part, idx) => {
            if (idx % 2 === 1 && part.length >= 2) {
                return `<button type="button" onclick="event.stopPropagation(); app.lookupInlineWord(this, '${this.escapeJsString(part)}')" class="inline bg-transparent p-0 text-inherit font-inherit underline decoration-dotted decoration-white/40 underline-offset-4 hover:decoration-amber-300 hover:text-amber-200 transition rounded-sm" aria-label="Tra nghĩa: ${this.escapeHtml(part)}">${this.escapeHtml(part)}</button>`;
            }
            return this.escapeHtml(part);
        }).join("");
    },

    lookupInlineWord(el, word) {
        if (!el || !word) return;
        this.openSelectionLookup(word, el.getBoundingClientRect());
    },

    playLookupAudio(wordId, audioUrl, fallbackWord) {
        if (wordId && /^(w|pv)\d+$/.test(wordId)) {
            if (this.playVocabFile(`assets/audio/vocab/${wordId}.mp3`, fallbackWord, 0.85)) return;
        }
        const slug = this.slugifyVocabWord?.(fallbackWord);
        if (slug && window.VOCAB_WORD_SLUGS?.has(slug)) {
            if (this.playVocabFile(`assets/audio/vocab/words/${slug}.mp3`, fallbackWord, 0.85)) return;
        }
        if (audioUrl) {
            if (this.playVocabFile(audioUrl, fallbackWord, 0.85)) return;
        }
        this.speakText(fallbackWord, 0.85);
    }
});
