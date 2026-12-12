/* Grammar (22 Topics & Lesson Detail) */
Object.assign(app, {
    // ================= 8.5. CHUYÊN ĐỀ NGỮ PHÁP TOEIC TRỌNG TÂM (22 CHUYÊN ĐỀ: TRANG DANH SÁCH & TRANG HỌC RIÊNG) =================
    isMultiLessonGrammarTopic(topicId) {
        const secs = (window.GRAMMAR_LECTURES || {})[topicId]?.sections || [];
        return secs.some(s => Boolean(s.visual));
    },

    getEnrichedGrammarTopics() {
        const topics = window.DAU_DATA.grammarTopics || [];
        const extraMap = window.GRAMMAR_EXTRA_QUESTIONS || {};
        const lecturesMap = window.GRAMMAR_LECTURES || {};

        // Bản đồ phân loại tần suất xuất hiện thực tế trong đề thi TOEIC (Tổng = 100%)
        const freqMetaMap = {
            // 1. DỄ GẶP (7 chuyên đề trọng tâm nhất - Tổng 62% lượng câu ngữ pháp trong đề thi)
            "gram-20-word-formation": { tier: "de-gap", tierName: "Dễ gặp", percent: "20%", freqNote: "6–8 câu / đề" },
            "gram-01-verb-tenses": { tier: "de-gap", tierName: "Dễ gặp", percent: "10%", freqNote: "3–4 câu / đề" },
            "gram-16-prepositions": { tier: "de-gap", tierName: "Dễ gặp", percent: "9%", freqNote: "3–4 câu / đề" },
            "gram-17-conjunctions": { tier: "de-gap", tierName: "Dễ gặp", percent: "8%", freqNote: "3 câu / đề" },
            "gram-08-passive-voice": { tier: "de-gap", tierName: "Dễ gặp", percent: "5%", freqNote: "2 câu / đề" },
            "gram-12-relative-clauses": { tier: "de-gap", tierName: "Dễ gặp", percent: "5%", freqNote: "2 câu / đề" },
            "gram-03-subject-verb-agreement": { tier: "de-gap", tierName: "Dễ gặp", percent: "5%", freqNote: "2 câu / đề" },

            // 2. HAY GẶP (8 chuyên đề xuất hiện đều đặn - Tổng 28% lượng câu ngữ pháp)
            "gram-04-gerunds": { tier: "hay-gap", tierName: "Hay gặp", percent: "4%", freqNote: "1–2 câu / đề" },
            "gram-05-infinitives": { tier: "hay-gap", tierName: "Hay gặp", percent: "4%", freqNote: "1–2 câu / đề" },
            "gram-02-sequence-of-tenses": { tier: "hay-gap", tierName: "Hay gặp", percent: "4%", freqNote: "1–2 câu / đề" },
            "gram-18-comparisons": { tier: "hay-gap", tierName: "Hay gặp", percent: "3.5%", freqNote: "1–2 câu / đề" },
            "gram-21-quantifiers": { tier: "hay-gap", tierName: "Hay gặp", percent: "3.5%", freqNote: "1–2 câu / đề" },
            "gram-09-conditional-sentences": { tier: "hay-gap", tierName: "Hay gặp", percent: "3%", freqNote: "1 câu / đề" },
            "gram-13-types-of-clauses": { tier: "hay-gap", tierName: "Hay gặp", percent: "3%", freqNote: "1 câu / đề" },
            "gram-22-comprehensive-structures": { tier: "hay-gap", tierName: "Hay gặp", percent: "3%", freqNote: "1 câu / đề" },

            // 3. ÍT GẶP (7 chuyên đề phân hóa band 800-990 hoặc bẫy nhỏ - Tổng 10% lượng câu ngữ pháp)
            "gram-07-modal-verbs": { tier: "it-gap", tierName: "Ít gặp", percent: "2%", freqNote: "1 câu / đề" },
            "gram-15-articles": { tier: "it-gap", tierName: "Ít gặp", percent: "2%", freqNote: "0–1 câu / đề" },
            "gram-19-order-of-adjectives": { tier: "it-gap", tierName: "Ít gặp", percent: "1.5%", freqNote: "0–1 câu / đề" },
            "gram-06-subjunctive-mood": { tier: "it-gap", tierName: "Ít gặp", percent: "1.5%", freqNote: "0–1 câu / đề" },
            "gram-14-inversion": { tier: "it-gap", tierName: "Ít gặp", percent: "1%", freqNote: "Câu phân loại 850+" },
            "gram-10-reported-speech": { tier: "it-gap", tierName: "Ít gặp", percent: "1%", freqNote: "0–1 câu / đề" },
            "gram-11-tag-questions": { tier: "it-gap", tierName: "Ít gặp", percent: "1%", freqNote: "Chủ yếu ở Part 2" }
        };

        return topics.map(t => {
            const meta = freqMetaMap[t.id] || { tier: "hay-gap", tierName: "Hay gặp", percent: "3%", freqNote: "1 câu / đề" };
            const baseQs = Array.isArray(t.questions) ? t.questions : [];
            const extraQs = Array.isArray(extraMap[t.id]) ? extraMap[t.id] : [];
            const wordFormationQs = t.practiceQuestionsByType
                ? Object.values(t.practiceQuestionsByType).flat()
                : null;
            const allQuestions = wordFormationQs || [...baseQs, ...extraQs];
            const lecture = lecturesMap[t.id] || null;

            let answeredCount = 0;
            let correctCount = 0;
            allQuestions.forEach((qItem, qIdx) => {
                const ansKey = `${t.id}-q${qIdx}`;
                const userChoice = this.state.grammarUserAnswers[ansKey];
                if (userChoice !== undefined) {
                    answeredCount++;
                    if (userChoice === qItem.correctIndex) correctCount++;
                }
            });

            return {
                ...t,
                ...meta,
                allQuestions,
                lecture,
                answeredCount,
                correctCount
            };
        });
    },

    renderGrammar(container) {
        const enrichedTopics = this.getEnrichedGrammarTopics();
        if (!enrichedTopics.length) {
            this.renderEmptyState(container, "Chưa có chuyên đề ngữ pháp nào", "Kho ngữ pháp đang trống. Hãy thêm chuyên đề vào <code class=\"rounded bg-slate-100 px-1.5 py-0.5\">grammarTopics</code> trong <code class=\"rounded bg-slate-100 px-1.5 py-0.5\">data.js</code> rồi tải lại trang.");
            return;
        }

        // Nếu đang ở chế độ Trang học chi tiết ('detail') -> Render trang học riêng của chuyên đề đó
        if (this.state.grammarViewMode === "detail") {
            this.renderGrammarLessonPage(container, enrichedTopics);
            return;
        }

        const deGapOrder = [
            "gram-20-word-formation",
            "gram-01-verb-tenses",
            "gram-16-prepositions",
            "gram-17-conjunctions",
            "gram-08-passive-voice",
            "gram-12-relative-clauses",
            "gram-03-subject-verb-agreement"
        ];
        const hayGapOrder = [
            "gram-04-gerunds",
            "gram-05-infinitives",
            "gram-02-sequence-of-tenses",
            "gram-18-comparisons",
            "gram-21-quantifiers",
            "gram-09-conditional-sentences",
            "gram-13-types-of-clauses",
            "gram-22-comprehensive-structures"
        ];
        const itGapOrder = [
            "gram-07-modal-verbs",
            "gram-15-articles",
            "gram-19-order-of-adjectives",
            "gram-06-subjunctive-mood",
            "gram-14-inversion",
            "gram-10-reported-speech",
            "gram-11-tag-questions"
        ];

        const allGroups = [
            {
                key: "de-gap",
                name: "1. Nhóm Dễ Gặp (Trọng tâm bắt buộc)",
                totalPercent: "62% đề thi",
                desc: "7 chuyên đề cốt lõi xuất hiện dày đặc (20–25 câu/đề), giúp cầm chắc 650+ Reading.",
                headerBg: "bg-rose-50/70 border-rose-200/90",
                badgeClass: "bg-rose-600 text-white",
                percentPillClass: "bg-rose-50 text-rose-700 border border-rose-200",
                accentBorder: "hover:border-rose-300",
                chipClass: "hover:border-rose-300 hover:bg-rose-50/70 hover:text-rose-800",
                headerIcon: "fa-fire text-rose-600",
                items: deGapOrder.map(id => enrichedTopics.find(t => t.id === id)).filter(Boolean)
            },
            {
                key: "hay-gap",
                name: "2. Nhóm Hay Gặp (Xuất hiện đều đặn)",
                totalPercent: "28% đề thi",
                desc: "8 chuyên đề gặp 1–2 câu mỗi đề Part 5–6, giúp nâng điểm vững chắc lên 750–850+.",
                headerBg: "bg-amber-50/70 border-amber-200/90",
                badgeClass: "bg-amber-500 text-slate-950",
                percentPillClass: "bg-amber-50 text-amber-800 border border-amber-200",
                accentBorder: "hover:border-amber-300",
                chipClass: "hover:border-amber-300 hover:bg-amber-50/70 hover:text-amber-900",
                headerIcon: "fa-bolt text-amber-600",
                items: hayGapOrder.map(id => enrichedTopics.find(t => t.id === id)).filter(Boolean)
            },
            {
                key: "it-gap",
                name: "3. Nhóm Ít Gặp (Phân loại 850–990)",
                totalPercent: "10% đề thi",
                desc: "7 chuyên đề nâng cao hoặc bẫy nhỏ trong Part 2 & Part 5 dành cho mục tiêu 900+.",
                headerBg: "bg-indigo-50/70 border-indigo-200/90",
                badgeClass: "bg-indigo-600 text-white",
                percentPillClass: "bg-indigo-50 text-indigo-700 border border-indigo-200",
                accentBorder: "hover:border-indigo-300",
                chipClass: "hover:border-indigo-300 hover:bg-indigo-50/70 hover:text-indigo-800",
                headerIcon: "fa-gem text-indigo-600",
                items: itGapOrder.map(id => enrichedTopics.find(t => t.id === id)).filter(Boolean)
            }
        ];

        const activeFilter = this.state.grammarTierFilter || "ALL";
        const searchRaw = this.state.grammarSearchQuery || "";
        const searchNorm = searchRaw.trim().toLowerCase();

        const topicIndexMap = {};
        let globalCounter = 0;
        allGroups.forEach(g => g.items.forEach(t => { topicIndexMap[t.id] = ++globalCounter; }));

        const baseGroups = activeFilter === "ALL"
            ? allGroups
            : allGroups.filter(g => g.key === activeFilter);

        const visibleGroups = baseGroups
            .map(g => {
                if (!searchNorm) return g;
                const matchedItems = g.items.filter(t => {
                    const pickerItems = this.getGrammarTopicPickerItems(t);
                    const haystack = [
                        t.titleEn,
                        t.titleVi,
                        t.summary,
                        ...pickerItems.map(p => `${p.label} ${p.searchText || ""}`)
                    ].join(" ").toLowerCase();
                    return haystack.includes(searchNorm);
                });
                return { ...g, items: matchedItems };
            })
            .filter(g => g.items.length > 0);

        const totalQuestionsAll = enrichedTopics.reduce((sum, t) => sum + t.allQuestions.length, 0);
        const totalAnsweredAll = enrichedTopics.reduce((sum, t) => sum + t.answeredCount, 0);
        const completedTopicsCount = enrichedTopics.filter(t => t.answeredCount >= t.allQuestions.length && t.allQuestions.length > 0).length;
        const matchedTopicCount = visibleGroups.reduce((sum, g) => sum + g.items.length, 0);
        const overallPct = Math.round((totalAnsweredAll / Math.max(1, totalQuestionsAll)) * 100);

        container.innerHTML = `
            <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
                <!-- Header + Tìm kiếm + Lọc theo tần suất -->
                <div class="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
                    <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div class="space-y-1.5 max-w-2xl">
                            <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                                22 Chuyên Đề Ngữ Pháp TOEIC
                            </h1>
                            <p class="text-sm text-slate-600 leading-relaxed">
                                22 chủ điểm ngữ pháp trọng tâm Part 5 &amp; Part 6 được sắp xếp theo tỷ lệ xuất hiện thực tế trong đề ETS.
                            </p>
                        </div>

                        <!-- Tiến độ gọn -->
                        <div class="bg-slate-50 rounded-2xl p-3.5 border border-slate-200 shrink-0 min-w-[240px] space-y-2">
                            <div class="flex items-center justify-between gap-2">
                                <span class="text-xs font-extrabold uppercase text-slate-500">Tiến độ bài tập</span>
                                <span class="text-xs font-extrabold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">${completedTopicsCount}/22 bài xong</span>
                            </div>
                            <div class="flex items-baseline justify-between">
                                <div class="text-xl font-extrabold text-slate-900">${totalAnsweredAll} <span class="text-xs font-semibold text-slate-500">/ ${totalQuestionsAll} câu</span></div>
                                <span class="text-xs font-bold text-slate-500">${overallPct}%</span>
                            </div>
                            <div class="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                                <div class="h-full bg-emerald-500 rounded-full transition-all duration-300" style="width: ${overallPct}%"></div>
                            </div>
                        </div>
                    </div>

                    <!-- Thanh tìm kiếm + Bộ lọc nhóm gọn -->
                    <div class="pt-4 border-t border-slate-100 space-y-3">
                        <div class="relative">
                            <i class="fa-solid fa-magnifying-glass text-slate-400 text-sm absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"></i>
                            <input
                                id="grammar-search-input"
                                type="text"
                                value="${this.escapeHtml(searchRaw)}"
                                oninput="app.setGrammarSearchQuery(this.value)"
                                placeholder="Tìm nhanh chuyên đề hoặc nội dung con (ví dụ: danh từ ghép, bị động, V-ing, bẫy đuôi, đảo ngữ...)"
                                aria-label="Tìm chuyên đề ngữ pháp"
                                class="w-full pl-11 pr-24 py-2.5 rounded-2xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:border-emerald-500 focus:outline-none text-sm text-slate-800 placeholder:text-slate-400 transition"
                            />
                            ${searchRaw ? `
                                <button
                                    type="button"
                                    onclick="app.setGrammarSearchQuery('')"
                                    class="absolute right-3 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-slate-200/80 hover:bg-slate-300 text-slate-700 text-xs font-bold transition"
                                >
                                    Xoá lọc
                                </button>
                            ` : ""}
                        </div>

                        <div class="flex flex-wrap items-center gap-2">
                            ${[
                                ["ALL", "Tất cả (22)", "bg-slate-900 text-white border-slate-900"],
                                ["de-gap", "1. Dễ gặp • 62% (7)", "bg-rose-600 text-white border-rose-600"],
                                ["hay-gap", "2. Hay gặp • 28% (8)", "bg-amber-500 text-slate-950 border-amber-500"],
                                ["it-gap", "3. Ít gặp • 10% (7)", "bg-indigo-600 text-white border-indigo-600"]
                            ].map(([key, label, activeCls]) => {
                                const isAct = activeFilter === key;
                                return `
                                    <button onclick="app.setGrammarTierFilter('${key}')" class="px-3.5 py-1.5 rounded-full border text-xs font-extrabold transition ${isAct ? activeCls + ' shadow-sm' : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'}">
                                        ${label}
                                    </button>
                                `;
                            }).join("")}
                        </div>
                    </div>
                </div>

                ${searchNorm ? `
                    <div class="flex items-center justify-between px-1 text-xs sm:text-sm text-slate-600">
                        <span>Tìm thấy <strong class="text-slate-900">${matchedTopicCount}</strong> chuyên đề khớp từ khoá “<strong>${this.escapeHtml(searchRaw.trim())}</strong>”</span>
                    </div>
                ` : ""}

                <!-- Danh sách thẻ chuyên đề thoáng 2 cột -->
                ${visibleGroups.length ? `
                    <div class="space-y-8">
                        ${visibleGroups.map(g => `
                            <section class="space-y-4">
                                <div class="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-slate-200/80">
                                    <div class="space-y-0.5">
                                        <div class="flex items-center gap-2">
                                            <i class="fa-solid ${g.headerIcon} text-sm"></i>
                                            <h2 class="text-base font-extrabold text-slate-900">${g.name}</h2>
                                        </div>
                                        <p class="text-xs text-slate-500">${g.desc}</p>
                                    </div>
                                    <span class="px-2.5 py-0.5 rounded-full font-extrabold text-xs shrink-0 ${g.percentPillClass}">
                                        ${g.totalPercent}
                                    </span>
                                </div>

                                <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                    ${g.items.map(t => {
                                        const numStr = String(topicIndexMap[t.id] || 0).padStart(2, "0");
                                        const titleEn = t.titleEn || t.title;
                                        const titleVi = t.titleVi || "";
                                        const qTotal = t.allQuestions.length;
                                        const qDone = t.answeredCount;
                                        const isDone = qDone >= qTotal && qTotal > 0;
                                        const pickerItems = this.getGrammarTopicPickerItems(t);
                                        const matchedSubItems = searchNorm
                                            ? pickerItems.filter(p => (`${p.label} ${p.searchText || ""}`).toLowerCase().includes(searchNorm))
                                            : [];

                                        return `
                                            <article class="group bg-white rounded-2xl border border-slate-200 ${g.accentBorder} hover:shadow-md transition p-5 flex flex-col justify-between gap-3.5">
                                                <div class="space-y-2.5">
                                                    <!-- Meta top -->
                                                    <div class="flex flex-wrap items-center justify-between gap-2">
                                                        <div class="flex items-center gap-2">
                                                            <span class="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 group-hover:bg-slate-900 group-hover:text-white font-extrabold text-xs flex items-center justify-center transition">${numStr}</span>
                                                            <span class="text-xs font-bold px-2 py-0.5 rounded-md ${g.percentPillClass}">${t.percent} • ${t.freqNote}</span>
                                                        </div>
                                                        ${isDone
                                                            ? `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-extrabold"><i class="fa-solid fa-circle-check"></i> Đúng ${t.correctCount}/${qTotal}</span>`
                                                            : (qDone > 0 ? `<span class="text-xs font-semibold text-slate-500">Đã làm ${qDone}/${qTotal}</span>` : "")
                                                        }
                                                    </div>

                                                    <!-- Tiêu đề & mô tả (bấm để mở bài học) -->
                                                    <button type="button" onclick="app.selectGrammarTopic('${t.id}', 0, 0, 'theory')" class="text-left block w-full">
                                                        <h3 class="text-base sm:text-[17px] font-extrabold text-slate-900 group-hover:text-emerald-700 leading-snug transition">
                                                            ${this.escapeHtml(titleVi || titleEn)}
                                                        </h3>
                                                        <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wide mt-0.5">
                                                            ${this.escapeHtml(titleEn)}
                                                        </div>
                                                        <p class="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2 mt-1.5">
                                                            ${this.escapeHtml(t.summary || "")}
                                                        </p>
                                                    </button>

                                                    ${matchedSubItems.length ? `
                                                        <div class="flex flex-wrap gap-1.5 pt-1">
                                                            ${matchedSubItems.map(p => `
                                                                <button
                                                                    type="button"
                                                                    onclick="app.selectGrammarTopic('${t.id}', ${p.lessonIdx}, ${p.subUnitIdx}, 'theory')"
                                                                    class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-bold bg-emerald-50 border-emerald-300 text-emerald-800 hover:bg-emerald-100 transition"
                                                                >
                                                                    <span>${this.escapeHtml(p.label)}</span>
                                                                    ${p.badge ? `<span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-white border border-emerald-200 text-emerald-700">${this.escapeHtml(p.badge)}</span>` : ""}
                                                                </button>
                                                            `).join("")}
                                                        </div>
                                                    ` : ""}
                                                </div>

                                                <!-- Hành động chân thẻ gọn nhẹ -->
                                                <div class="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                                                    <button
                                                        type="button"
                                                        onclick="app.selectGrammarTopic('${t.id}', 0, 0, 'theory')"
                                                        class="text-xs font-extrabold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1.5 transition"
                                                    >
                                                        <span>${pickerItems.length} mục lý thuyết</span>
                                                        <i class="fa-solid fa-arrow-right text-[10px]"></i>
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onclick="app.selectGrammarTopic('${t.id}', 0, 0, 'practice')"
                                                        class="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 font-bold text-xs transition inline-flex items-center gap-1.5"
                                                    >
                                                        <i class="fa-solid fa-pen-to-square text-amber-600"></i>
                                                        <span>Bài tập (${qTotal})</span>
                                                    </button>
                                                </div>
                                            </article>
                                        `;
                                    }).join("")}
                                </div>
                            </section>
                        `).join("")}
                    </div>
                ` : `
                    <div class="bg-white rounded-3xl border border-slate-200 p-10 text-center space-y-3">
                        <div class="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto text-xl">
                            <i class="fa-solid fa-magnifying-glass"></i>
                        </div>
                        <h3 class="text-base font-extrabold text-slate-900">Không tìm thấy nội dung phù hợp</h3>
                        <p class="text-sm text-slate-500">Thử từ khoá khác hoặc xoá bộ lọc để xem toàn bộ 22 chuyên đề.</p>
                        <button type="button" onclick="app.setGrammarSearchQuery(''); app.setGrammarTierFilter('ALL');" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition">
                            Hiện tất cả 22 chuyên đề
                        </button>
                    </div>
                `}
            </div>
        `;
    },

    // ================= TRANG HỌC CHI TIẾT CỦA TỪNG LOẠI NGỮ PHÁP (CHIA NHỎ TỪNG MỤC + BÀI TẬP PHÂN TRANG) =================
    renderGrammarLessonPage(container, enrichedTopics) {
        const currentIndex = enrichedTopics.findIndex(t => t.id === this.state.activeGrammarTopicId);
        const currentTopic = currentIndex >= 0 ? enrichedTopics[currentIndex] : enrichedTopics[0];
        const prevTopic = currentIndex > 0 ? enrichedTopics[currentIndex - 1] : null;
        const nextTopic = currentIndex >= 0 && currentIndex < enrichedTopics.length - 1 ? enrichedTopics[currentIndex + 1] : null;

        const allQuestions = currentTopic.allQuestions || [];
        const answeredCount = currentTopic.answeredCount || 0;
        const correctCount = currentTopic.correctCount || 0;
        const activeTab = this.state.grammarLessonTab || "theory"; // 'theory' | 'practice'
        const multiLessonSections = ((window.GRAMMAR_LECTURES || {})[currentTopic.id]?.sections || []).filter(s => s.visual);
        const isMultiLesson = multiLessonSections.length > 0;
        const practiceMode = this.state.grammarPracticeMode || "mixed";
        const practiceItems = this.getGrammarPracticeItems(currentTopic, practiceMode);
        const wordTypeFilter = this.state.grammarWordTypeFilter || "all";
        const wordTypeOptions = isMultiLesson
            ? [
                ["all", "Tất cả", allQuestions.length],
                ...multiLessonSections.map(s => [
                    s.visual.wordTypeKey,
                    s.visual.wordTypeLabel,
                    allQuestions.filter(question => question.wordType === s.visual.wordTypeKey).length
                ])
            ]
            : [];
        const hasPracticeAnswers = Object.keys(this.state.grammarUserAnswers).some(key => key.startsWith(`${currentTopic.id}-`));

        const tierBadgeMap = {
            "de-gap": "bg-rose-100 text-rose-800 border-rose-200",
            "hay-gap": "bg-amber-100 text-amber-900 border-amber-200",
            "it-gap": "bg-indigo-100 text-indigo-800 border-indigo-200"
        };
        const tierBadgeStyle = tierBadgeMap[currentTopic.tier] || tierBadgeMap["hay-gap"];
        const standardSubUnitsCount = isMultiLesson ? 0 : this.getStandardTopicSubUnits(currentTopic).length;
        const multiLessonCount = multiLessonSections.length + 1;

        container.innerHTML = `
            <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-4">
                <!-- Header gọn 1 hộp duy nhất -->
                <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:px-5 shadow-sm">
                    <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                        <div class="flex flex-wrap items-center gap-2">
                            <button
                                onclick="app.backToGrammarList()"
                                class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition"
                            >
                                <i class="fa-solid fa-arrow-left"></i>
                                <span>22 chuyên đề</span>
                            </button>
                            <span class="px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${tierBadgeStyle}">
                                ${currentTopic.tierName} • ${currentTopic.percent}
                            </span>
                        </div>

                        <div class="flex items-center gap-1.5 flex-wrap">
                            ${prevTopic ? `
                                <button onclick="app.selectGrammarTopic('${prevTopic.id}')" class="px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs transition" title="${this.escapeHtml(prevTopic.titleVi)}">
                                    <i class="fa-solid fa-chevron-left mr-1"></i>Trước
                                </button>
                            ` : ""}

                            <select
                                onchange="app.selectGrammarTopic(this.value)"
                                aria-label="Chọn nhanh chuyên đề ngữ pháp"
                                class="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-800 font-bold text-xs focus:outline-none focus:border-emerald-500 max-w-[200px] sm:max-w-[260px] truncate"
                            >
                                ${enrichedTopics.map((t, idx) => `
                                    <option value="${t.id}" ${t.id === currentTopic.id ? "selected" : ""}>
                                        #${String(idx + 1).padStart(2, "0")}. ${this.escapeHtml(t.titleVi || t.titleEn)} (${t.percent})
                                    </option>
                                `).join("")}
                            </select>

                            ${nextTopic ? `
                                <button onclick="app.selectGrammarTopic('${nextTopic.id}')" class="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition" title="${this.escapeHtml(nextTopic.titleVi)}">
                                    Tiếp<i class="fa-solid fa-chevron-right ml-1"></i>
                                </button>
                            ` : ""}
                        </div>
                    </div>

                    <div class="pt-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div class="min-w-0">
                            <h1 class="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                                ${this.escapeHtml(currentTopic.titleVi || currentTopic.titleEn)}
                                <span class="text-slate-400 font-semibold text-xs sm:text-sm ml-1.5">${this.escapeHtml(currentTopic.titleEn || "")}</span>
                            </h1>
                            <p class="text-xs text-slate-500 mt-0.5 line-clamp-1">
                                ${this.escapeHtml(currentTopic.summary || (window.GRAMMAR_LECTURES?.[currentTopic.id]?.intro || ""))}
                            </p>
                        </div>

                        <div class="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200/80 shrink-0 self-start sm:self-center">
                            <button
                                onclick="app.setGrammarLessonTab('theory')"
                                class="px-3 py-1.5 rounded-lg text-xs font-bold transition ${activeTab === 'theory' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}"
                            >
                                <i class="fa-solid fa-book-open text-emerald-600 mr-1.5"></i>Lý thuyết (${isMultiLesson ? multiLessonCount : standardSubUnitsCount})
                            </button>
                            <button
                                onclick="app.setGrammarLessonTab('practice')"
                                class="px-3 py-1.5 rounded-lg text-xs font-bold transition ${activeTab === 'practice' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'}"
                            >
                                <i class="fa-solid fa-pen-to-square text-amber-600 mr-1.5"></i>Bài tập (${answeredCount}/${allQuestions.length})
                            </button>
                        </div>
                    </div>
                </div>

                ${(() => {
                    if (activeTab !== "practice") {
                        return isMultiLesson
                            ? this.renderWordFormationTheoryHtml(currentTopic, allQuestions.length)
                            : this.renderStandardTopicTheoryHtml(currentTopic, allQuestions.length);
                    }

                    const practiceModeButtonsHtml = [
                        ["mixed", "Tổng hợp", "fa-shuffle"],
                        ["multipleChoice", "Trắc nghiệm", "fa-list-check"],
                        ["fillWord", "Điền từ", "fa-pen"],
                        ["fillParagraph", "Điền đoạn", "fa-align-left"],
                        ["sentenceOrder", "Sắp xếp câu", "fa-arrow-down-wide-short"]
                    ].map(([mode, label, icon]) => `
                        <button
                            onclick="app.setGrammarPracticeMode('${mode}')"
                            role="tab"
                            aria-selected="${practiceMode === mode}"
                            class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold whitespace-nowrap shrink-0 transition ${practiceMode === mode ? 'bg-emerald-600 text-white shadow-sm' : 'bg-white border border-slate-200 text-slate-600 hover:bg-emerald-50 hover:text-emerald-800'}"
                        >
                            <i class="fa-solid ${icon} mr-1.5"></i>${label}
                        </button>
                    `).join("");

                    const rawPageSize = Number(this.state.grammarPracticePageSize);
                    const pageSize = Number.isFinite(rawPageSize) && rawPageSize >= 0 ? rawPageSize : 5;
                    const totalItems = practiceItems.length;
                    const isPaginated = pageSize > 0 && totalItems > pageSize;
                    const totalPages = isPaginated ? Math.ceil(totalItems / pageSize) : 1;
                    const safePage = isPaginated
                        ? Math.min(Math.max(0, Number(this.state.grammarPracticePageIndex) || 0), totalPages - 1)
                        : 0;
                    const startIdx = isPaginated ? safePage * pageSize : 0;
                    const endIdx = isPaginated ? Math.min(startIdx + pageSize, totalItems) : totalItems;
                    const visiblePracticeItems = practiceItems.slice(startIdx, endIdx);

                    const pageButtons = [];
                    if (isPaginated) {
                        for (let p = 0; p < totalPages; p++) {
                            if (totalPages <= 7 || p === 0 || p === totalPages - 1 || Math.abs(p - safePage) <= 1) {
                                pageButtons.push(p);
                            } else if (pageButtons[pageButtons.length - 1] !== "...") {
                                pageButtons.push("...");
                            }
                        }
                    }

                    const paginationBarHtml = totalItems > 1 ? `
                        <div class="rounded-2xl bg-slate-50 border border-slate-200/80 p-3.5 flex flex-wrap items-center justify-between gap-3">
                            <div class="flex flex-wrap items-center gap-2 text-xs">
                                <span class="font-bold text-slate-500">Hiển thị:</span>
                                ${[
                                    [1, "1 câu / trang"],
                                    [5, "5 câu / trang"],
                                    [0, `Tất cả (${totalItems})`]
                                ].map(([size, label]) => `
                                    <button
                                        type="button"
                                        onclick="app.setGrammarPracticePageSize(${size})"
                                        class="px-2.5 py-1.5 rounded-lg font-bold transition ${pageSize === size ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'}"
                                    >
                                        ${label}
                                    </button>
                                `).join("")}
                            </div>

                            ${isPaginated ? `
                                <div class="flex flex-wrap items-center gap-1.5 text-xs">
                                    <span class="text-slate-500 font-semibold mr-1">Câu ${startIdx + 1}–${endIdx} / ${totalItems}</span>
                                    <button
                                        type="button"
                                        ${safePage <= 0 ? "disabled" : ""}
                                        onclick="app.setGrammarPracticePage(${safePage - 1})"
                                        class="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white font-bold text-slate-700 disabled:opacity-40 hover:bg-slate-100 transition"
                                    >
                                        <i class="fa-solid fa-chevron-left"></i>
                                    </button>
                                    ${pageButtons.map(p => p === "..."
                                        ? `<span class="px-1.5 text-slate-400 font-bold">…</span>`
                                        : `<button type="button" onclick="app.setGrammarPracticePage(${p})" class="min-w-[30px] px-2 py-1.5 rounded-lg font-extrabold transition ${p === safePage ? 'bg-emerald-600 text-white shadow-sm' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'}">${p + 1}</button>`
                                    ).join("")}
                                    <button
                                        type="button"
                                        ${safePage >= totalPages - 1 ? "disabled" : ""}
                                        onclick="app.setGrammarPracticePage(${safePage + 1})"
                                        class="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white font-bold text-slate-700 disabled:opacity-40 hover:bg-slate-100 transition"
                                    >
                                        <i class="fa-solid fa-chevron-right"></i>
                                    </button>
                                </div>
                            ` : `<span class="text-xs font-semibold text-slate-500">Đang hiện toàn bộ ${totalItems} bài tập</span>`}
                        </div>
                    ` : "";

                    return `
                        <div id="grammar-practice-section" class="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-5">
                            ${isMultiLesson ? `
                                <div class="rounded-2xl bg-slate-50/80 border border-slate-200/80 p-3.5 space-y-3">
                                    <div class="flex flex-wrap items-center justify-between gap-2">
                                        <div class="flex flex-nowrap gap-1.5 overflow-x-auto pb-0.5" role="group" aria-label="Chọn nhóm luyện tập">
                                            ${wordTypeOptions.map(([type, label, count]) => `
                                                <button
                                                    onclick="app.setGrammarWordTypeFilter('${type}')"
                                                    aria-pressed="${wordTypeFilter === type}"
                                                    class="px-3 py-1.5 rounded-lg text-xs font-extrabold whitespace-nowrap shrink-0 transition ${wordTypeFilter === type ? 'bg-indigo-600 text-white shadow-sm' : 'bg-white border border-indigo-100 text-indigo-800 hover:bg-indigo-50'}"
                                                >
                                                    ${label} (${count})
                                                </button>
                                            `).join("")}
                                        </div>
                                        <div class="flex items-center gap-2 shrink-0">
                                            <span class="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-extrabold">
                                                Đúng ${correctCount}/${allQuestions.length}
                                            </span>
                                            ${hasPracticeAnswers ? `
                                                <button onclick="app.resetGrammarTopicQuiz('${currentTopic.id}')" class="px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-rose-50 hover:border-rose-200 hover:text-rose-600 text-slate-700 font-bold text-xs transition">
                                                    <i class="fa-solid fa-rotate-right mr-1"></i>Làm lại
                                                </button>
                                            ` : ""}
                                        </div>
                                    </div>
                                    <div class="pt-2.5 border-t border-slate-200/70 flex flex-nowrap gap-2 overflow-x-auto pb-0.5" role="tablist" aria-label="Dạng bài tập ngữ pháp">
                                        ${practiceModeButtonsHtml}
                                    </div>
                                </div>
                            ` : `
                                <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                                    <div class="flex flex-nowrap gap-2 overflow-x-auto pb-1 lg:pb-0" role="tablist" aria-label="Dạng bài tập ngữ pháp">
                                        ${practiceModeButtonsHtml}
                                    </div>
                                    <div class="flex items-center gap-2 shrink-0">
                                        <span class="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-extrabold">
                                            Đúng ${correctCount}/${allQuestions.length} câu
                                        </span>
                                        ${hasPracticeAnswers ? `
                                            <button onclick="app.resetGrammarTopicQuiz('${currentTopic.id}')" class="px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-rose-50 hover:border-rose-200 hover:text-rose-600 text-slate-700 font-bold text-xs transition">
                                                <i class="fa-solid fa-rotate-right mr-1"></i>Làm lại
                                            </button>
                                        ` : ""}
                                    </div>
                                </div>
                            `}

                            ${paginationBarHtml}

                            <div class="space-y-5">
                                ${visiblePracticeItems.map((item, localIdx) => this.renderGrammarPracticeItem(currentTopic, item, startIdx + localIdx)).join("")}
                            </div>

                            ${isPaginated ? `
                                <div class="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                                    <button
                                        type="button"
                                        ${safePage <= 0 ? "disabled" : ""}
                                        onclick="app.setGrammarPracticePage(${safePage - 1})"
                                        class="px-4 py-2 rounded-xl border border-slate-200 bg-white font-bold text-xs sm:text-sm text-slate-700 disabled:opacity-40 hover:bg-slate-50 transition"
                                    >
                                        <i class="fa-solid fa-arrow-left mr-1.5"></i>Trang trước
                                    </button>
                                    <span class="text-xs font-bold text-slate-500">Trang ${safePage + 1} / ${totalPages}</span>
                                    <button
                                        type="button"
                                        ${safePage >= totalPages - 1 ? "disabled" : ""}
                                        onclick="app.setGrammarPracticePage(${safePage + 1})"
                                        class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm disabled:opacity-40 transition"
                                    >
                                        Trang tiếp<i class="fa-solid fa-arrow-right ml-1.5"></i>
                                    </button>
                                </div>
                            ` : ""}
                        </div>
                    `;
                })()}

                <!-- Điều hướng cuối trang học -->
                <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm flex flex-wrap items-center justify-between gap-3">
                    ${prevTopic ? `
                        <button onclick="app.selectGrammarTopic('${prevTopic.id}')" class="px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-800 font-extrabold text-xs sm:text-sm transition flex items-center gap-2">
                            <i class="fa-solid fa-arrow-left text-slate-500"></i>
                            <div class="text-left">
                                <div class="text-[10px] uppercase text-slate-400">Chuyên đề trước</div>
                                <div>${this.escapeHtml(prevTopic.titleVi)}</div>
                            </div>
                        </button>
                    ` : `<div></div>`}

                    <button onclick="app.backToGrammarList()" class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-xs sm:text-sm transition">
                        <i class="fa-solid fa-table-cells-large mr-1.5"></i> Xem tất cả 22 chuyên đề
                    </button>

                    ${nextTopic ? `
                        <button onclick="app.selectGrammarTopic('${nextTopic.id}')" class="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm transition flex items-center gap-2 shadow-sm">
                            <div class="text-right">
                                <div class="text-[10px] uppercase text-emerald-100">Chuyên đề tiếp theo</div>
                                <div>${this.escapeHtml(nextTopic.titleVi)}</div>
                            </div>
                            <i class="fa-solid fa-arrow-right"></i>
                        </button>
                    ` : `<div></div>`}
                </div>
            </div>
        `;
    },

    getGrammarPracticeModes(topic) {
        if (topic.practiceModes) return topic.practiceModes;

        const questions = topic.allQuestions
            || (topic.practiceQuestionsByType ? Object.values(topic.practiceQuestionsByType).flat() : topic.questions)
            || [];
        const getAnswer = question => String(question.options?.[question.correctIndex] || "")
            .replace(/^\([A-D]\)\s*/i, "")
            .trim();
        const getSentence = question => String(question.q || "")
            .replace(/^\d+\.\s*/, "")
            .replace(/_+/, getAnswer(question));
        const usableQuestions = questions
            .map((question, index) => ({ question, index, answer: getAnswer(question) }))
            .filter(({ question, answer }) => answer && (String(question.q || "").match(/_+/g) || []).length === 1);

        const fillParagraph = [];
        if (usableQuestions.length) {
            const parts = [""];
            const blanks = [];
            usableQuestions.forEach(({ question, answer }) => {
                const [before, after] = question.q.replace(/^\d+\.\s*/, "").split(/_+/);
                parts[parts.length - 1] += before;
                blanks.push({
                    cue: "Tự xác định",
                    answer,
                    explanation: question.explanation
                });
                parts.push(`${after}\n\n`);
            });
            fillParagraph.push({
                intro: "Hoàn thành các câu hỏi của chuyên đề bằng cách điền đáp án thích hợp vào từng chỗ trống.",
                parts,
                blanks
            });
        }

        const sentenceOrder = usableQuestions.map(({ question, index }) => {
            const tokens = getSentence(question).split(/\s+/).filter(Boolean);
            let seed = index + 1;
            for (let i = tokens.length - 1; i > 0; i--) {
                seed = (seed * 9301 + 49297) % 233280;
                const swapIndex = seed % (i + 1);
                [tokens[i], tokens[swapIndex]] = [tokens[swapIndex], tokens[i]];
            }
            return {
                instruction: "Sắp xếp các từ để tạo thành câu đúng.",
                tokens,
                answer: getSentence(question)
            };
        });

        return {
            fillWord: usableQuestions.map(({ question, answer }) => ({
                prompt: question.q.replace(/^\d+\.\s*/, ""),
                cue: "Tự xác định",
                answer,
                explanation: question.explanation
            })),
            fillParagraph,
            sentenceOrder
        };
    },

    getGrammarPracticeItems(topic, mode) {
        const practiceModes = this.getGrammarPracticeModes(topic);
        const questions = topic.allQuestions || [];
        const selectedWordType = this.isMultiLessonGrammarTopic(topic.id)
            ? (this.state.grammarWordTypeFilter || "all")
            : "all";
        const makeItems = (type, items) => items
            .map((item, index) => ({ type, item, index }))
            .filter(entry => selectedWordType === "all" || entry.item.wordType === selectedWordType || entry.item.wordType === "mixed");
        const questionItems = makeItems("multipleChoice", questions);
        const fillWordItems = makeItems("fillWord", practiceModes.fillWord || []);
        const paragraphItems = makeItems("fillParagraph", practiceModes.fillParagraph || []);
        const sentenceItems = makeItems("sentenceOrder", practiceModes.sentenceOrder || []);

        if (mode === "multipleChoice") return questionItems;
        if (mode === "fillWord") return fillWordItems;
        if (mode === "fillParagraph") return paragraphItems;
        if (mode === "sentenceOrder") return sentenceItems;

        if (!this.state.grammarMixedPracticeItems
            || this.state.grammarMixedPracticeItems.topicId !== topic.id
            || this.state.grammarMixedPracticeItems.wordType !== selectedWordType) {
            const pickRandom = items => items.length ? items[Math.floor(Math.random() * items.length)] : null;
            const mixed = [];
            [questionItems, fillWordItems, paragraphItems, sentenceItems].forEach(items => {
                const item = pickRandom(items);
                if (item) mixed.push(item);
            });
            mixed.sort(() => Math.random() - 0.5);
            this.state.grammarMixedPracticeItems = { topicId: topic.id, wordType: selectedWordType, items: mixed };
        }

        return this.state.grammarMixedPracticeItems.items || [];
    },

    renderGrammarPracticeItem(topic, exercise, index) {
        const { type, item, index: sourceIndex } = exercise;
        const key = type === "multipleChoice"
            ? `${topic.id}-q${sourceIndex}`
            : `${topic.id}-${type}-${sourceIndex}`;
        const cardClass = "p-5 sm:p-6 rounded-2xl bg-slate-50/80 border border-slate-200 space-y-4";
        const label = {
            multipleChoice: "Trắc nghiệm",
            fillWord: "Điền từ",
            fillParagraph: "Điền đoạn",
            sentenceOrder: "Sắp xếp câu"
        }[type];
        const cardHeader = `
            <div class="flex items-center gap-2">
                <span class="w-7 h-7 rounded-lg bg-slate-800 text-white font-extrabold text-xs flex items-center justify-center">${index + 1}</span>
                <span class="text-[11px] uppercase tracking-wide font-extrabold text-emerald-700">${label}</span>
            </div>
        `;

        if (type === "multipleChoice") {
            const answer = this.state.grammarUserAnswers[key];
            const hasAnswered = answer !== undefined;
            const isCorrect = hasAnswered && answer === item.correctIndex;
            const question = item.q.replace(/^\d+\.\s*/, "");
            return `
                <div class="${cardClass}">
                    ${cardHeader}
                    <div class="flex items-start justify-between gap-3">
                        <p class="text-sm sm:text-base font-bold text-slate-900 leading-relaxed">${this.escapeHtml(question)}</p>
                        <button onclick="app.speakText('${this.escapeJsString(question.replace(/_+/g, "blank"))}')" class="w-8 h-8 rounded-lg bg-white hover:bg-emerald-50 text-slate-600 border border-slate-200 flex items-center justify-center shrink-0" title="Nghe câu hỏi"><i class="fa-solid fa-volume-high text-xs"></i></button>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        ${item.options.map((option, optionIndex) => {
                            let style = "bg-white border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/30 text-slate-800";
                            let icon = `<span class="w-5 h-5 rounded-full border border-slate-300 shrink-0"></span>`;
                            if (hasAnswered && optionIndex === item.correctIndex) {
                                style = "bg-emerald-100 border-emerald-500 text-emerald-950 font-extrabold";
                                icon = `<i class="fa-solid fa-circle-check text-emerald-600"></i>`;
                            } else if (hasAnswered && optionIndex === answer) {
                                style = "bg-rose-100 border-rose-400 text-rose-900 font-bold";
                                icon = `<i class="fa-solid fa-circle-xmark text-rose-600"></i>`;
                            }
                            return `<button onclick="app.answerGrammarQuestion('${key}', ${optionIndex})" class="w-full p-3.5 rounded-xl border text-left text-xs sm:text-sm font-semibold transition flex items-center justify-between gap-2 ${style}"><span>${this.escapeHtml(option)}</span>${icon}</button>`;
                        }).join("")}
                    </div>
                    ${hasAnswered ? `<div class="p-4 rounded-xl bg-white border ${isCorrect ? 'border-emerald-200' : 'border-amber-200'} text-xs sm:text-sm"><strong class="${isCorrect ? 'text-emerald-700' : 'text-rose-600'}">${isCorrect ? 'Chính xác!' : `Chưa đúng — đáp án: ${this.escapeHtml(item.options[item.correctIndex])}`}</strong><p class="text-slate-700 mt-1"><strong>Giải thích:</strong> ${item.explanation}</p></div>` : ""}
                </div>
            `;
        }

        if (type === "fillWord") {
            const result = this.state.grammarUserAnswers[key];
            const inputId = `grammar-input-${sourceIndex}`;
            return `
                <div class="${cardClass}">
                    ${cardHeader}
                    <p class="text-sm sm:text-base font-bold text-slate-900">${this.escapeHtml(item.prompt)}</p>
                    <div class="flex flex-wrap items-center gap-2">
                        <span class="px-3 py-2 rounded-lg bg-indigo-50 border border-indigo-100 font-mono font-extrabold text-indigo-800 text-xs">Từ gợi ý: ${this.escapeHtml(item.cue)}</span>
                        <input id="${inputId}" type="text" autocomplete="off" ${result ? "disabled" : ""} value="${result ? this.escapeHtml(result.value) : ""}" placeholder="Nhập dạng từ đúng" class="flex-1 min-w-[180px] px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-emerald-500 focus:outline-none text-sm">
                        ${result ? "" : `<button onclick="app.checkGrammarTextAnswer('${key}', '${inputId}', '${this.escapeJsString(item.answer)}', '${this.escapeJsString(item.explanation)}')" class="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold">Kiểm tra</button>`}
                    </div>
                    ${result ? `<div class="p-3.5 rounded-xl ${result.correct ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'} border text-sm"><strong>${result.correct ? 'Chính xác!' : `Đáp án: ${this.escapeHtml(item.answer)}`}</strong><p class="mt-1 text-slate-700">${item.explanation}</p></div>` : ""}
                </div>
            `;
        }

        if (type === "fillParagraph") {
            const result = this.state.grammarUserAnswers[key];
            const parts = (item.parts || []).map((part, partIndex) => `
                ${this.escapeHtml(part)}
                ${partIndex < item.blanks.length ? `
                    <span class="inline-flex flex-col align-middle mx-1 my-1">
                        <input id="grammar-paragraph-${sourceIndex}-${partIndex}" type="text" autocomplete="off" ${result ? "disabled" : ""} value="${result ? this.escapeHtml(result.values[partIndex] || "") : ""}" placeholder="${this.escapeHtml(item.blanks[partIndex].cue)}" class="w-32 px-2.5 py-1.5 rounded-lg border border-slate-300 focus:border-emerald-500 focus:outline-none text-sm">
                        <span class="text-[10px] text-slate-500 text-center">(${this.escapeHtml(item.blanks[partIndex].cue)})</span>
                    </span>
                ` : ""}
            `).join("");
            return `
                <div class="${cardClass}">
                    ${cardHeader}
                    <p class="text-sm text-slate-600">${this.escapeHtml(item.intro)}</p>
                    <p class="text-sm sm:text-base text-slate-900 leading-[2.4] whitespace-pre-line">${parts}</p>
                    ${result ? `
                        <div class="space-y-2">
                            ${item.blanks.map((blank, blankIndex) => `
                                <div class="p-3 rounded-xl ${result.results[blankIndex] ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'} border text-xs sm:text-sm">
                                    <strong>${result.results[blankIndex] ? 'Chính xác' : `Đáp án: ${this.escapeHtml(blank.answer)}`}</strong>
                                    <span class="text-slate-700"> — ${blank.explanation}</span>
                                </div>
                            `).join("")}
                        </div>
                    ` : `<button onclick="app.checkGrammarParagraphAnswer('${key}', ${sourceIndex})" class="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold w-fit">Kiểm tra đoạn văn</button>`}
                </div>
            `;
        }

        const sentenceResult = this.state.grammarUserAnswers[key];
        const selected = sentenceResult?.selected || [];
        const tokenHtml = item.tokens.map((token, tokenIndex) => `
            <button ${sentenceResult?.submitted ? "disabled" : ""} onclick="app.toggleGrammarSentenceWord('${key}', ${tokenIndex})" class="px-3 py-2 rounded-xl border text-sm font-bold transition ${selected.includes(tokenIndex) ? 'bg-slate-100 border-slate-200 text-slate-400 opacity-50' : 'bg-white border-indigo-200 text-indigo-900 hover:bg-indigo-50'}">${this.escapeHtml(token)}</button>
        `).join("");
        const assembledSentence = selected.map(tokenIndex => item.tokens[tokenIndex]).join(" ");
        return `
            <div class="${cardClass}">
                ${cardHeader}
                <p class="text-sm font-bold text-slate-900">${this.escapeHtml(item.instruction)}</p>
                <div class="flex flex-wrap gap-2">${tokenHtml}</div>
                <div class="min-h-12 p-3 rounded-xl bg-white border border-slate-200 text-sm text-slate-800">${selected.length ? this.escapeHtml(assembledSentence) : `<span class="text-slate-400">Bấm các từ theo đúng thứ tự để ghép thành câu.</span>`}</div>
                ${sentenceResult?.submitted ? `<div class="p-3.5 rounded-xl ${sentenceResult.correct ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'} border text-sm"><strong>${sentenceResult.correct ? 'Chính xác!' : `Đáp án: ${this.escapeHtml(item.answer)}`}</strong></div>` : `<div class="flex gap-2"><button onclick="app.clearGrammarSentence('${key}')" class="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold">Xóa lựa chọn</button><button onclick="app.checkGrammarSentence('${key}', ${sourceIndex})" class="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold">Kiểm tra câu</button></div>`}
            </div>
        `;
    },

    setGrammarPracticeMode(mode) {
        const allowedModes = ["mixed", "multipleChoice", "fillWord", "fillParagraph", "sentenceOrder"];
        if (!allowedModes.includes(mode)) return;
        this.state.grammarPracticeMode = mode;
        this.state.grammarPracticePageIndex = 0;
        this.state.grammarMixedPracticeItems = null;
        this.renderGrammar(document.getElementById("app-main"));
    },

    setGrammarWordTypeFilter(wordType) {
        const allowedTypes = ["all", "noun", "verb", "adjective", "adverb"];
        if (!allowedTypes.includes(wordType)) return;
        this.state.grammarWordTypeFilter = wordType;
        this.state.grammarPracticePageIndex = 0;
        this.state.grammarMixedPracticeItems = null;
        this.renderGrammar(document.getElementById("app-main"));
    },

    checkGrammarTextAnswer(key, inputId, expected, explanation) {
        const input = document.getElementById(inputId);
        if (!input || !input.value.trim()) {
            this.showToast("Nhập câu trả lời trước khi kiểm tra.");
            return;
        }
        const normalize = value => String(value).trim().toLowerCase().replace(/[^a-z0-9\s]/g, "").replace(/\s+/g, " ");
        this.state.grammarUserAnswers[key] = {
            value: input.value.trim(),
            correct: normalize(input.value) === normalize(expected),
            explanation
        };
        this.saveState();
        this.renderGrammar(document.getElementById("app-main"));
    },

    checkGrammarParagraphAnswer(key, itemIndex) {
        const topic = this.getEnrichedGrammarTopics().find(entry => entry.id === this.state.activeGrammarTopicId);
        const item = topic ? this.getGrammarPracticeModes(topic).fillParagraph?.[itemIndex] : null;
        if (!item) return;
        const values = item.blanks.map((_, index) => document.getElementById(`grammar-paragraph-${itemIndex}-${index}`)?.value.trim() || "");
        if (values.some(value => !value)) {
            this.showToast("Hãy điền đủ các chỗ trống trước khi kiểm tra.");
            return;
        }
        const normalize = value => String(value).trim().toLowerCase().replace(/[^a-z0-9\s]/g, "").replace(/\s+/g, " ");
        this.state.grammarUserAnswers[key] = {
            values,
            results: item.blanks.map((blank, index) => normalize(values[index]) === normalize(blank.answer))
        };
        this.saveState();
        this.renderGrammar(document.getElementById("app-main"));
    },

    toggleGrammarSentenceWord(key, tokenIndex) {
        const answer = this.state.grammarUserAnswers[key] || { selected: [] };
        if (answer.submitted) return;
        const selected = [...(answer.selected || [])];
        const existingIndex = selected.indexOf(tokenIndex);
        if (existingIndex >= 0) selected.splice(existingIndex, 1);
        else selected.push(tokenIndex);
        this.state.grammarUserAnswers[key] = { selected };
        this.renderGrammar(document.getElementById("app-main"));
    },

    clearGrammarSentence(key) {
        if (this.state.grammarUserAnswers[key]?.submitted) return;
        delete this.state.grammarUserAnswers[key];
        this.renderGrammar(document.getElementById("app-main"));
    },

    checkGrammarSentence(key, itemIndex) {
        const topic = this.getEnrichedGrammarTopics().find(entry => entry.id === this.state.activeGrammarTopicId);
        const item = topic ? this.getGrammarPracticeModes(topic).sentenceOrder?.[itemIndex] : null;
        const answer = this.state.grammarUserAnswers[key] || { selected: [] };
        if (!item || answer.selected.length !== item.tokens.length) {
            this.showToast("Hãy sắp xếp đủ các từ trước khi kiểm tra.");
            return;
        }
        const normalize = value => String(value).trim().toLowerCase().replace(/[^a-z0-9\s]/g, "").replace(/\s+/g, " ");
        const sentence = answer.selected.map(index => item.tokens[index]).join(" ");
        this.state.grammarUserAnswers[key] = {
            ...answer,
            submitted: true,
            correct: normalize(sentence) === normalize(item.answer)
        };
        this.saveState();
        this.renderGrammar(document.getElementById("app-main"));
    },

    formatGrammarRichText(s) {
        return this.escapeHtml(String(s ?? ""))
            .replace(/&lt;(\/?b)&gt;/g, "<$1>")
            .replace(/\*\*(.+?)\*\*/g, "<strong class='text-slate-900 font-bold'>$1</strong>");
    },

    getGrammarToneStyle(tone) {
        const map = {
            indigo: {
                navActive: "bg-indigo-600 text-white border-indigo-600 shadow-md ring-2 ring-indigo-200",
                navIdle: "bg-white border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/40 text-slate-800",
                iconActive: "bg-white/20 text-white",
                iconIdle: "bg-indigo-100 text-indigo-700",
                subActive: "text-indigo-100",
                banner: "bg-indigo-50/70 border-indigo-200/80",
                badge: "bg-indigo-100 text-indigo-800 border-indigo-200",
                btn: "bg-indigo-600 hover:bg-indigo-700 text-white",
                accentBorder: "border-indigo-200/80",
                softBg: "bg-indigo-50/70 text-indigo-900 border-indigo-200/80",
                menuActive: "bg-indigo-600 text-white border-indigo-600 shadow-sm",
                menuNumActive: "bg-white/20 text-white"
            },
            emerald: {
                navActive: "bg-emerald-600 text-white border-emerald-600 shadow-md ring-2 ring-emerald-200",
                navIdle: "bg-white border-slate-200 hover:border-emerald-300 hover:bg-emerald-50/40 text-slate-800",
                iconActive: "bg-white/20 text-white",
                iconIdle: "bg-emerald-100 text-emerald-700",
                subActive: "text-emerald-100",
                banner: "bg-emerald-50/70 border-emerald-200/80",
                badge: "bg-emerald-100 text-emerald-800 border-emerald-200",
                btn: "bg-emerald-600 hover:bg-emerald-700 text-white",
                accentBorder: "border-emerald-200/80",
                softBg: "bg-emerald-50/70 text-emerald-900 border-emerald-200/80",
                menuActive: "bg-emerald-600 text-white border-emerald-600 shadow-sm",
                menuNumActive: "bg-white/20 text-white"
            },
            violet: {
                navActive: "bg-violet-600 text-white border-violet-600 shadow-md ring-2 ring-violet-200",
                navIdle: "bg-white border-slate-200 hover:border-violet-300 hover:bg-violet-50/40 text-slate-800",
                iconActive: "bg-white/20 text-white",
                iconIdle: "bg-violet-100 text-violet-700",
                subActive: "text-violet-100",
                banner: "bg-violet-50/70 border-violet-200/80",
                badge: "bg-violet-100 text-violet-800 border-violet-200",
                btn: "bg-violet-600 hover:bg-violet-700 text-white",
                accentBorder: "border-violet-200/80",
                softBg: "bg-violet-50/70 text-violet-900 border-violet-200/80",
                menuActive: "bg-violet-600 text-white border-violet-600 shadow-sm",
                menuNumActive: "bg-white/20 text-white"
            },
            amber: {
                navActive: "bg-amber-600 text-white border-amber-600 shadow-md ring-2 ring-amber-200",
                navIdle: "bg-white border-slate-200 hover:border-amber-300 hover:bg-amber-50/40 text-slate-800",
                iconActive: "bg-white/20 text-white",
                iconIdle: "bg-amber-100 text-amber-700",
                subActive: "text-amber-100",
                banner: "bg-amber-50/70 border-amber-200/80",
                badge: "bg-amber-100 text-amber-900 border-amber-200",
                btn: "bg-amber-600 hover:bg-amber-700 text-white",
                accentBorder: "border-amber-200/80",
                softBg: "bg-amber-50/70 text-amber-900 border-amber-200/80",
                menuActive: "bg-amber-600 text-white border-amber-600 shadow-sm",
                menuNumActive: "bg-white/20 text-white"
            },
            rose: {
                navActive: "bg-rose-600 text-white border-rose-600 shadow-md ring-2 ring-rose-200",
                navIdle: "bg-white border-slate-200 hover:border-rose-300 hover:bg-rose-50/40 text-slate-800",
                iconActive: "bg-white/20 text-white",
                iconIdle: "bg-rose-100 text-rose-700",
                subActive: "text-rose-100",
                banner: "bg-rose-50/70 border-rose-200/80",
                badge: "bg-rose-100 text-rose-800 border-rose-200",
                btn: "bg-rose-600 hover:bg-rose-700 text-white",
                accentBorder: "border-rose-200/80",
                softBg: "bg-rose-50/70 text-rose-900 border-rose-200/80",
                menuActive: "bg-rose-600 text-white border-rose-600 shadow-sm",
                menuNumActive: "bg-white/20 text-white"
            },
            slate: {
                badge: "bg-slate-100 text-slate-700 border-slate-200",
                softBg: "bg-slate-50 text-slate-800 border-slate-200",
                btn: "bg-slate-900 hover:bg-slate-800 text-white",
                menuActive: "bg-slate-900 text-white border-slate-900 shadow-sm",
                menuNumActive: "bg-white/20 text-white"
            }
        };
        return map[tone] || map.emerald;
    },

    renderGrammarSpeakWordBtn(wordText, labelExtra = "") {
        const cleanSpeech = String(wordText || "").replace(/\s*\/\s*/g, ", ");
        return `
            <button
                type="button"
                onclick="app.speakText('${this.escapeJsString(cleanSpeech)}')"
                class="inline-flex items-center gap-1.5 font-extrabold text-slate-900 hover:text-emerald-700 transition text-left group"
                title="Nghe phát âm: ${this.escapeHtml(wordText)}"
            >
                <span>${this.escapeHtml(wordText)}</span>
                ${labelExtra}
                <i class="fa-solid fa-volume-high text-[10px] text-slate-400 group-hover:text-emerald-600 shrink-0"></i>
            </button>
        `;
    },

    renderGrammarSpeakIconBtn(text, sizeClass = "w-7 h-7") {
        const cleanSpeech = String(text || "").replace(/\*\*/g, "").replace(/[\[\]]/g, "");
        return `
            <button
                type="button"
                onclick="app.speakText('${this.escapeJsString(cleanSpeech)}')"
                class="${sizeClass} rounded-lg bg-white border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50 text-slate-500 hover:text-emerald-700 flex items-center justify-center shrink-0 transition"
                title="Nghe phát âm"
                aria-label="Nghe phát âm"
            >
                <i class="fa-solid fa-volume-high text-[11px]"></i>
            </button>
        `;
    },

    renderGrammarLectureSectionBody(sec) {
        if (!sec) return "";
        const fmt = s => this.formatGrammarRichText(s);
        const tablesHtml = [sec.table, sec.positionTable].filter(Boolean).map((table, tableIndex) => `
            <div class="space-y-2">
                ${tableIndex === 1 ? `<div class="text-xs font-extrabold uppercase tracking-wide text-slate-500 pt-1">Vị trí thường gặp trong câu</div>` : ""}
                <div class="overflow-x-auto rounded-xl border border-slate-200">
                    <table class="w-full text-left text-xs sm:text-sm">
                        <thead class="bg-slate-50 text-slate-700 border-b border-slate-200">
                            <tr>${table.head.map(h => `<th class="px-4 py-3 font-bold text-xs uppercase tracking-wider">${fmt(h)}</th>`).join("")}</tr>
                        </thead>
                        <tbody class="divide-y divide-slate-100 bg-white">
                            ${table.rows.map(r => `
                                <tr class="hover:bg-slate-50/70 transition">
                                    ${r.map(c => `<td class="px-4 py-3 text-slate-700 align-top leading-relaxed">${fmt(c)}</td>`).join("")}
                                </tr>
                            `).join("")}
                        </tbody>
                    </table>
                </div>
            </div>
        `).join("");

        const pointsHtml = sec.points && sec.points.length ? `
            <ul class="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                ${sec.points.map(p => `
                    <li class="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50/70 border border-slate-200/60">
                        <i class="fa-solid fa-check text-emerald-500 text-xs mt-1.5 shrink-0"></i>
                        <span>${fmt(p)}</span>
                    </li>
                `).join("")}
            </ul>
        ` : "";

        return `<div class="space-y-5">${tablesHtml}${pointsHtml}</div>`;
    },

    renderGrammarTrapsAndTipsGrid(traps = [], tips = []) {
        if (!traps.length && !tips.length) return "";
        const fmt = s => this.formatGrammarRichText(s);
        return `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                ${traps.length ? `
                    <div class="p-4 sm:p-5 rounded-xl bg-rose-50/50 border border-rose-200/80 space-y-2.5">
                        <div class="text-xs font-extrabold uppercase tracking-wide text-rose-700 flex items-center gap-1.5">
                            <i class="fa-solid fa-triangle-exclamation"></i>
                            <span>Bẫy thường gặp trong đề ETS</span>
                        </div>
                        <ul class="space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
                            ${traps.map(t => `<li class="flex items-start gap-2"><span class="text-rose-500 font-bold">•</span><span>${fmt(t)}</span></li>`).join("")}
                        </ul>
                    </div>
                ` : ""}
                ${tips.length ? `
                    <div class="p-4 sm:p-5 rounded-xl bg-amber-50/50 border border-amber-200/80 space-y-2.5">
                        <div class="text-xs font-extrabold uppercase tracking-wide text-amber-800 flex items-center gap-1.5">
                            <i class="fa-solid fa-lightbulb text-amber-500"></i>
                            <span>Mẹo giải nhanh 3–5 giây</span>
                        </div>
                        <ul class="space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
                            ${tips.map(t => `<li class="flex items-start gap-2"><span class="text-amber-600 font-bold">•</span><span>${fmt(t)}</span></li>`).join("")}
                        </ul>
                    </div>
                ` : ""}
            </div>
        `;
    },

    // Render toàn bộ bài giảng (dùng làm fallback hoặc chế độ xem gộp)
    getGrammarLectureHtml(topicId) {
        const lec = (window.GRAMMAR_LECTURES || {})[topicId];
        if (!lec) return "";
        const sectionsHtml = (lec.sections || []).map((sec, idx) => `
            <div class="space-y-4 ${idx > 0 ? 'pt-6 border-t border-slate-100' : ''}">
                <h4 class="font-extrabold text-base sm:text-lg text-slate-900 flex items-center gap-2.5">
                    <span class="w-1.5 h-5 rounded-full bg-emerald-500 inline-block shrink-0"></span>
                    <span>${this.escapeHtml(sec.heading)}</span>
                </h4>
                ${this.renderGrammarLectureSectionBody(sec)}
            </div>
        `).join("");

        return `
            <div class="space-y-6">
                <div class="space-y-6">${sectionsHtml}</div>
                ${this.renderGrammarTrapsAndTipsGrid(lec.traps, lec.tips)}
            </div>
        `;
    },

    // Tách từng Bài 1..4 (và Bài Tổng kết) của Word Formation thành nhiều mục nội dung nhỏ độc lập
    getWordFormationSubUnits(sec, formula, lessonIdx, ctx = {}) {
        const lec = ctx.lec || (window.GRAMMAR_LECTURES || {})[ctx.currentTopic?.id || "gram-20-word-formation"] || {};
        const currentTopic = ctx.currentTopic || { allQuestions: [] };
        const totalQuestions = ctx.totalQuestions || (currentTopic.allQuestions || []).length || 80;
        const fmt = s => this.formatGrammarRichText(s);

        // Tab Tổng kết (Bài 5) — gộp liền mạch thành 1 trang duy nhất
        if (!sec) {
            const sections = lec.sections || [];
            const allQs = currentTopic.allQuestions || [];
            const practiceButtons = sections.map(s => {
                const v = s.visual;
                if (!v) return "";
                const st = this.getGrammarToneStyle(v.color);
                const count = allQs.filter(q => q.wordType === v.wordTypeKey).length;
                return `
                    <button
                        type="button"
                        onclick="app.startWordFormationTypePractice('${v.wordTypeKey}')"
                        class="p-3.5 rounded-xl border text-left transition flex items-center justify-between gap-3 bg-white hover:shadow-sm ${st.accentBorder}"
                    >
                        <div class="flex items-center gap-3">
                            <span class="w-9 h-9 rounded-xl flex items-center justify-center text-sm shrink-0 ${st.iconIdle}">
                                <i class="fa-solid ${v.icon}"></i>
                            </span>
                            <div>
                                <div class="font-extrabold text-sm text-slate-900">${this.escapeHtml(v.shortTitle)}</div>
                                <div class="text-xs text-slate-500">Làm riêng ${count} câu ${this.escapeHtml(v.wordTypeLabel)}</div>
                            </div>
                        </div>
                        <i class="fa-solid fa-arrow-right text-slate-400"></i>
                    </button>
                `;
            }).join("");

            return [
                {
                    id: "wf-summary-all",
                    title: lec.summaryTitle || "Tổng kết: Quy trình 3 bước & 4 Bẫy ETS",
                    shortTitle: "Tổng kết & Mẹo 5s",
                    subtitle: "Thứ tự nhìn trước – nhìn sau chỗ trống & các bẫy hay mất điểm nhất",
                    searchText: "Quy trình 3 bước 4 bẫy ETS luyện theo loại",
                    icon: "fa-bolt",
                    renderHtml: () => `
                        <div class="space-y-6">
                            <div class="space-y-3">
                                <h4 class="font-extrabold text-sm sm:text-base text-slate-900">1. Quy trình 3 bước giải nhanh 5 giây</h4>
                                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    ${(lec.tips || []).map((tip, idx) => `
                                        <div class="rounded-xl border border-amber-200/80 bg-amber-50/40 p-4 space-y-2">
                                            <div class="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-md bg-amber-100 text-amber-900 text-xs font-extrabold">
                                                <span>Bước ${idx + 1}</span>
                                            </div>
                                            <p class="text-xs sm:text-sm text-slate-800 leading-relaxed">${fmt(String(tip).replace(/^Bước\s+\d+\s*:\s*/i, ""))}</p>
                                        </div>
                                    `).join("")}
                                </div>
                            </div>
                            <div class="pt-5 border-t border-slate-100 space-y-3">
                                <h4 class="font-extrabold text-sm sm:text-base text-slate-900">2. 4 Bẫy ETS kinh điển</h4>
                                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    ${(lec.traps || []).map((t, idx) => `
                                        <div class="rounded-xl bg-rose-50/50 border border-rose-200/70 p-4 space-y-1.5">
                                            <div class="text-[11px] font-extrabold uppercase tracking-wider text-rose-700">Bẫy #${idx + 1}</div>
                                            <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">${fmt(t)}</p>
                                        </div>
                                    `).join("")}
                                </div>
                            </div>
                            <div class="pt-5 border-t border-slate-100 space-y-3">
                                <div>
                                    <h4 class="font-extrabold text-sm sm:text-base text-slate-900">3. Chọn nhóm luyện tập ngay</h4>
                                    <p class="text-xs text-slate-500">${this.escapeHtml(lec.summaryPracticeHint || "Làm riêng từng nhóm câu hỏi để nhớ nhanh hơn")}</p>
                                </div>
                                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">${practiceButtons}</div>
                            </div>
                        </div>
                    `
                }
            ];
        }

        const v = sec.visual;
        if (!v) {
            return [{
                id: `wf-sec-${lessonIdx}`,
                title: sec.heading,
                shortTitle: sec.heading,
                subtitle: "Nội dung bài học",
                icon: "fa-book-open",
                renderHtml: () => this.renderGrammarLectureSectionBody(sec)
            }];
        }

        const st = this.getGrammarToneStyle(v.color);
        const typeCount = (currentTopic.allQuestions || []).filter(q => q.wordType === v.wordTypeKey).length;
        const subUnits = [];

        // Mục 1: Nhận diện đuôi từ & Vị trí đứng trong câu
        const exampleHtml = formula
            ? this.escapeHtml(formula.example).replace(/\[([^\]]+)\]/g, "<mark class='rounded bg-amber-100 px-1.5 py-0.5 text-slate-900 font-extrabold not-italic'>$1</mark>")
            : "";
        const positions = v.positions || [];
        subUnits.push({
            id: `wf-${lessonIdx}-core`,
            title: v.coreTitle || `Nhận diện đuôi từ & Vị trí ${v.wordTypeLabel}`,
            shortTitle: v.coreShortTitle || "Nhận diện & Vị trí",
            subtitle: v.coreSubtitle || `${(v.suffixGroups || []).length} nhóm hậu tố • ${positions.length} vị trí trong câu`,
            searchText: `Hậu tố công thức vị trí đứng trong câu ${v.wordTypeLabel}`,
            icon: "fa-tags",
            renderHtml: () => `
                <div class="space-y-6">
                    ${formula ? `
                        <div class="rounded-2xl border p-4 sm:p-5 ${st.banner} space-y-3">
                            <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">${this.escapeHtml(formula.detail)}</p>
                            ${formula.suffixes ? `<code class="inline-block px-3 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 font-mono text-xs">${this.escapeHtml(formula.suffixes)}</code>` : ""}
                            <div class="bg-white rounded-xl border border-slate-200/90 p-3.5 flex items-center justify-between gap-3">
                                <div class="space-y-0.5">
                                    <div class="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Ví dụ minh họa</div>
                                    <p class="text-xs sm:text-sm text-slate-800 leading-relaxed">${exampleHtml}</p>
                                </div>
                                ${this.renderGrammarSpeakIconBtn(formula.example, "w-8 h-8")}
                            </div>
                        </div>
                    ` : ""}
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                        ${(v.suffixGroups || []).map(g => `
                            <div class="rounded-xl bg-slate-50/80 border border-slate-200/80 p-4 space-y-2.5">
                                <div class="flex flex-wrap items-baseline justify-between gap-2">
                                    <code class="px-2.5 py-0.5 rounded-md bg-white border border-slate-200 font-mono font-extrabold text-xs text-slate-900">${this.escapeHtml(g.suffix)}</code>
                                    <span class="text-xs text-slate-500 font-medium">${this.escapeHtml(g.meaning)}</span>
                                </div>
                                <div class="flex flex-wrap gap-1.5">
                                    ${g.examples.map(w => `<span class="px-2.5 py-1 rounded-lg bg-white border border-slate-200/90 text-xs">${this.renderGrammarSpeakWordBtn(w)}</span>`).join("")}
                                </div>
                            </div>
                        `).join("")}
                    </div>
                    ${positions.length ? `
                        <div class="pt-5 border-t border-slate-100 space-y-3.5">
                            <h4 class="font-extrabold text-sm sm:text-base text-slate-900 flex items-center gap-2">
                                <i class="fa-solid fa-location-dot text-emerald-600 text-xs"></i>
                                <span>${this.escapeHtml(v.positionsHeading || "Sơ đồ vị trí đứng trong câu")}</span>
                            </h4>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                ${positions.map(pos => `
                                    <div class="rounded-xl border border-slate-200 bg-slate-50/50 p-4 flex flex-col justify-between gap-3">
                                        <div class="space-y-2">
                                            <span class="inline-block px-2.5 py-0.5 rounded-md border text-[11px] font-extrabold ${st.badge}">${this.escapeHtml(pos.label)}</span>
                                            <div class="font-mono font-extrabold text-xs sm:text-sm px-3 py-2 rounded-lg bg-white border border-slate-200 text-slate-900">${this.escapeHtml(pos.formula)}</div>
                                            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${this.escapeHtml(pos.desc)}</p>
                                        </div>
                                        <div class="pt-2.5 border-t border-slate-200/70 flex items-start justify-between gap-2">
                                            <p class="text-xs sm:text-sm text-slate-800 leading-relaxed">${fmt(pos.example)}</p>
                                            ${this.renderGrammarSpeakIconBtn(pos.example)}
                                        </div>
                                    </div>
                                `).join("")}
                            </div>
                        </div>
                    ` : ""}
                </div>
            `
        });

        // Mục 2: Điểm trọng tâm & Phân biệt (gom toàn bộ focusBlocks)
        const focusBlocks = v.focusBlocks || [];
        if (focusBlocks.length) {
            subUnits.push({
                id: `wf-${lessonIdx}-focus`,
                title: `Điểm trọng tâm & Phân biệt (${v.wordTypeLabel})`,
                shortTitle: "Điểm trọng tâm",
                subtitle: `${focusBlocks.length} chủ điểm hay ra thi`,
                searchText: focusBlocks.map(b => `${b.title || ""} ${b.subtitle || ""}`).join(" "),
                icon: "fa-layer-group",
                renderHtml: () => `
                    <div class="space-y-6">
                        ${focusBlocks.map((block, bIdx) => {
                            let bodyHtml = "";
                            if (block.kind === "wordChips") {
                                const bst = this.getGrammarToneStyle(block.tone || "indigo");
                                bodyHtml = `
                                    <div class="space-y-3">
                                        <div class="flex flex-wrap items-center justify-between gap-2">
                                            <p class="text-xs sm:text-sm text-slate-600">${this.escapeHtml(block.subtitle)}</p>
                                            ${block.badge ? `<span class="px-2.5 py-1 rounded-lg border text-xs font-extrabold ${bst.badge}">${this.escapeHtml(block.badge)}</span>` : ""}
                                        </div>
                                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                                            ${block.items.map(it => `
                                                <div class="rounded-xl border p-3 ${bst.softBg}">
                                                    <div class="text-xs sm:text-sm">${this.renderGrammarSpeakWordBtn(it.word)}</div>
                                                    <div class="text-xs text-slate-600 mt-1">${this.escapeHtml(it.meaning)}</div>
                                                </div>
                                            `).join("")}
                                        </div>
                                    </div>
                                `;
                            } else if (block.kind === "decisionSplit") {
                                bodyHtml = `
                                    <div class="space-y-3">
                                        <p class="text-xs sm:text-sm text-slate-600">${this.escapeHtml(block.subtitle)}</p>
                                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            ${block.branches.map(br => {
                                                const bst = this.getGrammarToneStyle(br.tone || "emerald");
                                                return `
                                                    <div class="rounded-xl border p-4 space-y-3 ${bst.softBg}">
                                                        <div class="flex items-center gap-2 flex-wrap">
                                                            <span class="px-2.5 py-0.5 rounded-md border text-xs font-extrabold ${bst.badge}">${this.escapeHtml(br.badge)}</span>
                                                            <span class="font-extrabold text-sm text-slate-900">${this.escapeHtml(br.title)}</span>
                                                        </div>
                                                        <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">${this.escapeHtml(br.rule)}</p>
                                                        <div class="space-y-2 pt-1">
                                                            ${br.examples.map(ex => `
                                                                <div class="bg-white rounded-lg border border-slate-200/80 px-3 py-2 flex items-center justify-between gap-2">
                                                                    <span class="text-xs sm:text-sm text-slate-800">${fmt(ex)}</span>
                                                                    ${this.renderGrammarSpeakIconBtn(ex)}
                                                                </div>
                                                            `).join("")}
                                                        </div>
                                                    </div>
                                                `;
                                            }).join("")}
                                        </div>
                                    </div>
                                `;
                            }
                            return `
                                <div class="${bIdx > 0 ? 'pt-5 border-t border-slate-100' : ''} space-y-3">
                                    <h4 class="font-extrabold text-sm sm:text-base text-slate-900 flex items-center gap-2">
                                        <span class="w-1.5 h-4 rounded-full bg-emerald-500 inline-block shrink-0"></span>
                                        <span>${this.escapeHtml(block.title)}</span>
                                    </h4>
                                    ${bodyHtml}
                                </div>
                            `;
                        }).join("")}
                    </div>
                `
            });
        }

        // Mục 3: Bẫy ETS & Ghi nhớ nhanh (gom trapGroups + comparisonSection + points + CTA luyện tập)
        const trapGroups = v.trapGroups || [];
        const comp = v.comparisonSection;
        const points = sec.points || [];
        if (trapGroups.length || comp || points.length) {
            const subLabels = [];
            if (trapGroups.length) subLabels.push("Bẫy đuôi từ");
            if (comp) subLabels.push("Cặp từ dễ nhầm");
            if (points.length) subLabels.push("Chốt kiến thức");
            subUnits.push({
                id: `wf-${lessonIdx}-traps`,
                title: `Bẫy dễ nhầm & Ghi nhớ nhanh (${v.wordTypeLabel})`,
                shortTitle: "Bẫy ETS & Ghi nhớ",
                subtitle: subLabels.join(" • "),
                searchText: [
                    ...trapGroups.map(tg => tg.title || ""),
                    comp ? `${comp.title || ""} ${comp.subtitle || ""}` : "",
                    "Bẫy đuôi từ cặp từ cùng gốc dễ nhầm ghi nhớ"
                ].join(" "),
                icon: "fa-triangle-exclamation",
                renderHtml: () => {
                    const blocks = [];
                    if (trapGroups.length) {
                        blocks.push(`
                            <div class="space-y-4">
                                <h4 class="font-extrabold text-sm sm:text-base text-slate-900">${this.escapeHtml(v.trapHeading || "Bẫy đuôi từ đặc sản TOEIC")}</h4>
                                <p class="text-xs sm:text-sm text-amber-900 bg-amber-50/80 border border-amber-200 rounded-xl px-4 py-3">
                                    ${v.trapIntro ? this.escapeHtml(v.trapIntro) : `Các từ bên dưới có đuôi giống một từ loại khác nhưng thực chất lại là <strong>${this.escapeHtml(v.wordTypeLabel)}</strong>. Hãy bấm vào từng từ để nghe và ghi nhớ mặt chữ.`}
                                </p>
                                <div class="space-y-3.5">
                                    ${trapGroups.map(tg => `
                                        <div class="bg-white rounded-xl border border-amber-200/90 p-4 space-y-2.5">
                                            <div>
                                                <div class="font-extrabold text-sm text-rose-700">${this.escapeHtml(tg.title)}</div>
                                                <div class="text-xs text-slate-500 mt-0.5">${this.escapeHtml(tg.note)}</div>
                                            </div>
                                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                                ${tg.words.map(item => `
                                                    <div class="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-slate-50 border border-slate-200/70 text-xs">
                                                        ${this.renderGrammarSpeakWordBtn(item.word)}
                                                        <span class="text-slate-500 text-[11px] text-right">${this.escapeHtml(item.meaning)}</span>
                                                    </div>
                                                `).join("")}
                                            </div>
                                        </div>
                                    `).join("")}
                                </div>
                            </div>
                        `);
                    }
                    if (comp) {
                        blocks.push(`
                            <div class="${blocks.length ? 'pt-5 border-t border-slate-100' : ''} space-y-4">
                                <div>
                                    <h4 class="font-extrabold text-sm sm:text-base text-slate-900">${this.escapeHtml(comp.title)}</h4>
                                    <p class="text-xs sm:text-sm text-slate-600 mt-0.5">${this.escapeHtml(comp.subtitle)}</p>
                                </div>
                                <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                                    ${comp.pairs.map(pair => `
                                        <div class="rounded-xl border border-slate-200 bg-slate-50/50 p-4 space-y-2.5">
                                            <div class="text-xs font-extrabold text-slate-700 pb-1.5 border-b border-slate-200/70">${this.escapeHtml(pair.title)}</div>
                                            <div class="space-y-2">
                                                ${pair.items.map(it => {
                                                    const ist = this.getGrammarToneStyle(it.tone || "slate");
                                                    return `
                                                        <div class="bg-white rounded-lg border border-slate-200/80 p-3 space-y-1">
                                                            <div class="flex items-center justify-between gap-2">
                                                                <div class="text-xs sm:text-sm">${this.renderGrammarSpeakWordBtn(it.word)}</div>
                                                                <span class="px-2 py-0.5 rounded-md border text-[10px] font-extrabold shrink-0 ${ist.badge}">${this.escapeHtml(it.tag)}</span>
                                                            </div>
                                                            <div class="text-xs text-slate-600 leading-snug">${fmt(it.meaning)}</div>
                                                        </div>
                                                    `;
                                                }).join("")}
                                            </div>
                                        </div>
                                    `).join("")}
                                </div>
                            </div>
                        `);
                    }
                    if (points.length) {
                        blocks.push(`
                            <div class="${blocks.length ? 'pt-5 border-t border-slate-100' : ''} space-y-4">
                                <h4 class="font-extrabold text-sm sm:text-base text-slate-900">Tóm tắt &amp; Ghi nhớ nhanh</h4>
                                <ul class="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                                    ${points.map(p => `
                                        <li class="flex items-start gap-2.5 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                                            <i class="fa-solid fa-check text-emerald-500 text-xs mt-1.5 shrink-0"></i>
                                            <span>${fmt(p)}</span>
                                        </li>
                                    `).join("")}
                                </ul>
                                <div class="p-4 rounded-2xl border ${st.banner} flex flex-wrap items-center justify-between gap-3">
                                    <div>
                                        <div class="font-extrabold text-sm text-slate-900">Đã nắm vững phần ${this.escapeHtml(v.wordTypeLabel)}?</div>
                                        <div class="text-xs text-slate-600">Thực hành ngay ${typeCount} câu chọn lọc theo đúng chủ điểm này.</div>
                                    </div>
                                    <button type="button" onclick="app.startWordFormationTypePractice('${v.wordTypeKey}')" class="px-4 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm shadow-sm transition inline-flex items-center gap-2 ${st.btn}">
                                        <i class="fa-solid fa-bolt"></i>
                                        <span>Luyện ngay ${typeCount} câu ${this.escapeHtml(v.wordTypeLabel)}</span>
                                    </button>
                                </div>
                            </div>
                        `);
                    }
                    return `<div class="space-y-6">${blocks.join("")}</div>`;
                }
            });
        }

        return subUnits;
    },

    // Gom mỗi chuyên đề ngữ pháp chuẩn thành tối đa 3 mục gọn gàng, tên ngắn cố định
    getStandardTopicSubUnits(topic) {
        const lec = (window.GRAMMAR_LECTURES || {})[topic.id] || {};
        const sections = lec.sections || [];
        const subUnits = [];

        if (sections.length) {
            subUnits.push({
                id: "core-theory",
                title: "Hệ thống lý thuyết & Bảng công thức",
                shortTitle: "Lý thuyết trọng tâm",
                subtitle: `${sections.length} phần kiến thức cốt lõi`,
                searchText: sections.map(s => s.heading || "").join(" "),
                icon: "fa-book-open",
                renderHtml: () => `
                    <div class="space-y-6">
                        ${sections.map((sec, idx) => `
                            <div class="space-y-4 ${idx > 0 ? 'pt-6 border-t border-slate-100' : ''}">
                                <h4 class="font-extrabold text-base sm:text-lg text-slate-900 flex items-center gap-2.5">
                                    <span class="w-1.5 h-5 rounded-full bg-emerald-500 inline-block shrink-0"></span>
                                    <span>${this.escapeHtml(sec.heading)}</span>
                                </h4>
                                ${this.renderGrammarLectureSectionBody(sec)}
                            </div>
                        `).join("")}
                    </div>
                `
            });
        }

        if (topic.formulas && topic.formulas.length) {
            subUnits.push({
                id: "formulas",
                title: "Công thức & Ví dụ nhận biết nhanh",
                shortTitle: "Công thức & Ví dụ",
                subtitle: `${topic.formulas.length} mẫu câu + phát âm`,
                icon: "fa-bolt",
                renderHtml: () => `
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                        ${topic.formulas.map((f, index) => {
                            const exampleHtml = this.escapeHtml(f.example).replace(/\[([^\]]+)\]/g, "<mark class='rounded bg-amber-100/90 px-1 py-0.5 text-slate-900 font-bold not-italic'>$1</mark>");
                            return `
                                <div class="rounded-xl border border-slate-200 bg-slate-50/40 p-4 space-y-2.5">
                                    <div class="flex items-start gap-2.5">
                                        <span class="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center font-extrabold text-xs shrink-0 mt-0.5">${index + 1}</span>
                                        <h4 class="font-bold text-sm text-slate-900 leading-snug">${this.escapeHtml(f.rule)}</h4>
                                    </div>
                                    <p class="text-xs sm:text-sm text-slate-600 leading-relaxed pl-8">${this.escapeHtml(f.detail)}</p>
                                    ${f.suffixes ? `
                                        <div class="pl-8">
                                            <code class="inline-block px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 font-mono text-xs leading-relaxed">${this.escapeHtml(f.suffixes)}</code>
                                        </div>
                                    ` : ""}
                                    <div class="pl-8 pt-2 border-t border-slate-200/60 flex items-start justify-between gap-2.5">
                                        <p class="text-xs sm:text-sm text-slate-800 leading-relaxed">${exampleHtml}</p>
                                        ${this.renderGrammarSpeakIconBtn(f.example)}
                                    </div>
                                </div>
                            `;
                        }).join("")}
                    </div>
                `
            });
        }

        const trapCount = lec.traps ? lec.traps.length : 0;
        const tipCount = lec.tips ? lec.tips.length : 0;
        if (trapCount || tipCount) {
            subUnits.push({
                id: "traps-tips",
                title: "Bẫy ETS & Mẹo giải nhanh 3–5 giây",
                shortTitle: "Bẫy ETS & Mẹo 3–5s",
                subtitle: `${trapCount} bẫy • ${tipCount} mẹo thực chiến`,
                icon: "fa-triangle-exclamation",
                renderHtml: () => this.renderGrammarTrapsAndTipsGrid(lec.traps || [], lec.tips || [])
            });
        }

        return subUnits;
    },

    // Danh sách nút chọn nhanh hiển thị trên mỗi thẻ ở trang 22 chuyên đề
    getGrammarTopicPickerItems(topic) {
        if (this.isMultiLessonGrammarTopic(topic.id)) {
            const lec = (window.GRAMMAR_LECTURES || {})[topic.id] || {};
            const sections = lec.sections || [];
            const formulas = topic.formulas || [];
            const items = sections.map((sec, idx) => {
                const v = sec.visual || {};
                const subUnits = this.getWordFormationSubUnits(sec, formulas[idx], idx, { lec, currentTopic: topic });
                return {
                    label: `Bài ${idx + 1}: ${(v.wordTypeLabel || v.shortTitle || sec.heading)}`,
                    badge: `${subUnits.length} mục`,
                    lessonIdx: idx,
                    subUnitIdx: 0,
                    searchText: subUnits.map(u => `${u.title} ${u.shortTitle} ${u.searchText || ""}`).join(" ")
                };
            });
            const summaryUnits = this.getWordFormationSubUnits(null, null, sections.length, { lec, currentTopic: topic });
            items.push({
                label: "Tổng kết: Bẫy & Mẹo 5s",
                badge: `${summaryUnits.length} mục`,
                lessonIdx: sections.length,
                subUnitIdx: 0,
                searchText: summaryUnits.map(u => `${u.title} ${u.shortTitle} ${u.searchText || ""}`).join(" ")
            });
            return items;
        }

        return this.getStandardTopicSubUnits(topic).map((unit, idx) => ({
            label: `${idx + 1}. ${unit.shortTitle}`,
            badge: "",
            lessonIdx: 0,
            subUnitIdx: idx,
            searchText: `${unit.title} ${unit.subtitle} ${unit.searchText || ""}`
        }));
    },

    // Bố cục đọc rộng: Thanh mục lục ngang gọn gàng + Khung đọc 100% chiều ngang
    renderGrammarSplitLayout({ subUnits, activeSubIdx, showAll, tone = "emerald", extraSidebarHtml = "", nextBlockActionHtml = "" }) {
        if (!subUnits || !subUnits.length) return "";
        const st = this.getGrammarToneStyle(tone);
        const safeIdx = Math.min(Math.max(0, Number(activeSubIdx) || 0), subUnits.length - 1);
        const currentUnit = subUnits[safeIdx];
        const showTopNavBar = subUnits.length > 1 || Boolean(extraSidebarHtml);

        const topNavBarHtml = showTopNavBar ? `
            <div class="bg-white rounded-2xl border border-slate-200 p-2.5 shadow-sm flex flex-wrap items-center justify-between gap-2">
                <div class="flex flex-wrap items-center gap-1.5" role="navigation" aria-label="Danh mục nội dung trong bài">
                    ${subUnits.map((unit, idx) => {
                        const isActive = !showAll && idx === safeIdx;
                        return `
                            <button
                                type="button"
                                onclick="app.setGrammarSubUnit(${idx})"
                                aria-current="${isActive ? 'true' : 'false'}"
                                class="px-3 py-1.5 rounded-xl border text-xs font-bold transition inline-flex items-center gap-1.5 ${isActive ? st.menuActive + ' border-transparent' : 'bg-slate-50 hover:bg-slate-100 border-slate-200/70 text-slate-700'}"
                            >
                                <span class="opacity-80">${idx + 1}.</span>
                                <span>${this.escapeHtml(unit.shortTitle || unit.title)}</span>
                            </button>
                        `;
                    }).join("")}
                </div>

                <div class="flex items-center gap-2 ml-auto shrink-0">
                    ${subUnits.length > 1 ? `
                        <button
                            type="button"
                            onclick="app.toggleGrammarShowAllSubUnits()"
                            class="px-2.5 py-1.5 rounded-lg border text-xs font-bold transition ${showAll ? 'bg-slate-900 text-white border-slate-900' : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200'}"
                            title="${showAll ? 'Chuyển sang xem từng mục riêng' : 'Mở xem toàn bộ nội dung cùng lúc'}"
                        >
                            ${showAll ? "Xem từng mục" : "Xem gộp"}
                        </button>
                    ` : ""}
                    ${extraSidebarHtml || ""}
                </div>
            </div>
        ` : "";

        const readingPaneHtml = showAll ? `
            <div class="space-y-4">
                ${subUnits.map((unit, idx) => `
                    <article class="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
                        <div class="flex items-center gap-2.5 pb-3 border-b border-slate-100">
                            <span class="w-7 h-7 rounded-lg border text-xs font-extrabold flex items-center justify-center shrink-0 ${st.badge}">${idx + 1}</span>
                            <div>
                                <h3 class="text-base sm:text-lg font-extrabold text-slate-900">${this.escapeHtml(unit.title)}</h3>
                                ${unit.subtitle ? `<p class="text-xs text-slate-500">${this.escapeHtml(unit.subtitle)}</p>` : ""}
                            </div>
                        </div>
                        ${unit.renderHtml()}
                    </article>
                `).join("")}
            </div>
        ` : `
            <article class="bg-white rounded-2xl border border-slate-200 p-5 sm:p-7 shadow-sm space-y-5">
                <div class="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-100">
                    <div class="space-y-1">
                        <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg border text-[11px] font-extrabold ${st.badge}">
                            <i class="fa-solid ${currentUnit.icon || 'fa-book-open'}"></i>
                            <span>Mục ${safeIdx + 1} / ${subUnits.length}</span>
                        </div>
                        <h3 class="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight">
                            ${this.escapeHtml(currentUnit.title)}
                        </h3>
                        ${currentUnit.subtitle ? `<p class="text-xs sm:text-sm text-slate-500">${this.escapeHtml(currentUnit.subtitle)}</p>` : ""}
                    </div>
                </div>

                <div>
                    ${currentUnit.renderHtml()}
                </div>

                <!-- Thanh chuyển mục trước / tiếp theo gọn gàng -->
                <div class="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                    ${safeIdx > 0 ? `
                        <button
                            type="button"
                            onclick="app.setGrammarSubUnit(${safeIdx - 1})"
                            class="px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs sm:text-sm transition inline-flex items-center gap-1.5"
                        >
                            <i class="fa-solid fa-arrow-left"></i>
                            <span>Nội dung trước</span>
                        </button>
                    ` : `<span class="text-xs font-semibold text-slate-400">Bắt đầu mục 1/${subUnits.length}</span>`}

                    <div class="hidden sm:flex items-center gap-1.5" aria-hidden="true">
                        ${subUnits.map((_, idx) => `
                            <button
                                type="button"
                                onclick="app.setGrammarSubUnit(${idx})"
                                class="h-2 rounded-full transition-all ${idx === safeIdx ? 'w-6 bg-slate-900' : 'w-2 bg-slate-200 hover:bg-slate-300'}"
                                title="Mục ${idx + 1}"
                            ></button>
                        `).join("")}
                    </div>

                    ${safeIdx < subUnits.length - 1 ? `
                        <button
                            type="button"
                            onclick="app.setGrammarSubUnit(${safeIdx + 1})"
                            class="px-4 py-2 rounded-xl font-bold text-xs sm:text-sm shadow-sm transition inline-flex items-center gap-1.5 ${st.btn}"
                        >
                            <span>Nội dung tiếp theo</span>
                            <i class="fa-solid fa-arrow-right"></i>
                        </button>
                    ` : (nextBlockActionHtml || `<span class="text-xs font-bold text-emerald-600"><i class="fa-solid fa-circle-check mr-1"></i>Đã hết nội dung bài</span>`)}
                </div>
            </article>
        `;

        return `
            <div id="grammar-theory-workspace" class="space-y-4">
                ${topNavBarHtml}
                ${readingPaneHtml}
            </div>
        `;
    },

    // Giao diện Word Formation: Tầng 1 chọn Bài 1..4 hoặc Tổng kết dạng pill ngang; Tầng 2 chọn mục nhỏ
    renderWordFormationTheoryHtml(currentTopic, totalQuestions) {
        const lec = (window.GRAMMAR_LECTURES || {})[currentTopic.id] || {};
        const sections = lec.sections || [];
        const formulas = currentTopic.formulas || [];
        const activeIdx = Math.min(Math.max(0, Number(this.state.grammarWordFormationLessonIndex) || 0), sections.length);

        const topModulesHtml = `
            <nav class="bg-white rounded-2xl border border-slate-200 p-2 shadow-sm flex flex-wrap items-center gap-1.5" aria-label="Chọn bài học Word Formation">
                ${sections.map((sec, idx) => {
                    const v = sec.visual || {};
                    const st = this.getGrammarToneStyle(v.color);
                    const isActive = activeIdx === idx;
                    return `
                        <button
                            type="button"
                            onclick="app.setGrammarWordFormationLesson(${idx})"
                            aria-current="${isActive ? 'step' : 'false'}"
                            class="px-3 py-2 rounded-xl border text-xs font-extrabold transition inline-flex items-center gap-1.5 ${isActive ? st.menuActive : 'bg-slate-50 hover:bg-slate-100 border-transparent text-slate-700'}"
                        >
                            <i class="fa-solid ${v.icon || 'fa-book'}"></i>
                            <span>Bài ${idx + 1}: ${this.escapeHtml(v.shortTitle || sec.heading)}</span>
                        </button>
                    `;
                }).join("")}
                ${(() => {
                    const st = this.getGrammarToneStyle("rose");
                    const isActive = activeIdx === sections.length;
                    return `
                        <button
                            type="button"
                            onclick="app.setGrammarWordFormationLesson(${sections.length})"
                            aria-current="${isActive ? 'step' : 'false'}"
                            class="px-3 py-2 rounded-xl border text-xs font-extrabold transition inline-flex items-center gap-1.5 ${isActive ? st.menuActive : 'bg-rose-50/70 hover:bg-rose-100/70 border-transparent text-rose-700'}"
                        >
                            <i class="fa-solid fa-bolt"></i>
                            <span>Tổng kết: Bẫy &amp; Mẹo 5s</span>
                        </button>
                    `;
                })()}
            </nav>
        `;

        const isSummary = activeIdx >= sections.length;
        const sec = isSummary ? null : sections[activeIdx];
        const v = sec?.visual || null;
        const tone = isSummary ? "rose" : (v?.color || "emerald");
        const subUnits = this.getWordFormationSubUnits(sec, formulas[activeIdx], activeIdx, { lec, currentTopic, totalQuestions });

        let extraSidebarHtml = "";
        let nextBlockActionHtml = "";

        if (!isSummary && v) {
            const st = this.getGrammarToneStyle(tone);
            const typeCount = (currentTopic.allQuestions || []).filter(q => q.wordType === v.wordTypeKey).length;
            extraSidebarHtml = `
                <button
                    type="button"
                    onclick="app.startWordFormationTypePractice('${v.wordTypeKey}')"
                    class="px-3 py-1.5 rounded-lg font-bold text-xs shadow-sm transition inline-flex items-center gap-1.5 ${st.btn}"
                >
                    <i class="fa-solid fa-bolt"></i>
                    <span>Luyện ${typeCount} câu ${this.escapeHtml(v.wordTypeLabel)}</span>
                </button>
            `;
            const nextLabel = activeIdx < sections.length - 1 ? `Sang Bài ${activeIdx + 2}` : "Sang Tổng kết Bẫy & Mẹo";
            nextBlockActionHtml = `
                <button
                    type="button"
                    onclick="app.setGrammarWordFormationLesson(${activeIdx + 1})"
                    class="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm shadow-sm transition inline-flex items-center gap-1.5"
                >
                    <span>${nextLabel}</span>
                    <i class="fa-solid fa-arrow-right"></i>
                </button>
            `;
        } else {
            nextBlockActionHtml = `
                <button
                    type="button"
                    onclick="app.startWordFormationTypePractice('all')"
                    class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-sm transition inline-flex items-center gap-1.5"
                >
                    <span>Làm bài tập tổng hợp (${totalQuestions} câu)</span>
                    <i class="fa-solid fa-arrow-right"></i>
                </button>
            `;
        }

        const splitHtml = this.renderGrammarSplitLayout({
            subUnits,
            activeSubIdx: this.state.grammarSubUnitIndex,
            showAll: this.state.grammarShowAllSubUnits,
            tone,
            extraSidebarHtml,
            nextBlockActionHtml
        });

        return `<div class="space-y-4">${topModulesHtml}${splitHtml}</div>`;
    },

    // Giao diện chọn từng mục cho 21 chuyên đề ngữ pháp chuẩn
    renderStandardTopicTheoryHtml(currentTopic, totalQuestions) {
        const subUnits = this.getStandardTopicSubUnits(currentTopic);
        const nextBlockActionHtml = `
            <button
                type="button"
                onclick="app.setGrammarLessonTab('practice')"
                class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-sm transition inline-flex items-center gap-1.5"
            >
                <span>Làm bài tập thực hành (${totalQuestions} câu)</span>
                <i class="fa-solid fa-arrow-right"></i>
            </button>
        `;

        return this.renderGrammarSplitLayout({
            subUnits,
            activeSubIdx: this.state.grammarSubUnitIndex,
            showAll: this.state.grammarShowAllSubUnits,
            tone: "emerald",
            extraSidebarHtml: "",
            nextBlockActionHtml
        });
    },

    startWordFormationTypePractice(wordType) {
        this.state.grammarWordTypeFilter = wordType || "all";
        this.state.grammarLessonTab = "practice";
        this.state.grammarPracticePageIndex = 0;
        this.state.grammarMixedPracticeItems = null;
        this.renderGrammar(document.getElementById("app-main"));
        const el = document.getElementById("grammar-practice-section");
        if (el && typeof el.scrollIntoView === "function") {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    },

    setGrammarTierFilter(tierKey) {
        this.state.grammarTierFilter = tierKey;
        this.state.grammarViewMode = "list";
        this.renderGrammar(document.getElementById("app-main"));
    },

    setGrammarSearchQuery(query) {
        const prevInput = document.getElementById("grammar-search-input");
        const selStart = prevInput ? prevInput.selectionStart : null;
        const selEnd = prevInput ? prevInput.selectionEnd : null;
        this.state.grammarSearchQuery = String(query ?? "");
        this.state.grammarViewMode = "list";
        this.renderGrammar(document.getElementById("app-main"));
        const nextInput = document.getElementById("grammar-search-input");
        if (nextInput && document.activeElement !== nextInput) {
            nextInput.focus();
            if (selStart !== null && typeof nextInput.setSelectionRange === "function") {
                const len = nextInput.value.length;
                nextInput.setSelectionRange(Math.min(selStart, len), Math.min(selEnd ?? selStart, len));
            }
        }
    },

    selectGrammarTopic(topicId, lessonIdx = 0, subUnitIdx = 0, tab = "theory") {
        const wasDetail = this.state.currentView === "grammar" && this.state.grammarViewMode === "detail";
        if (!wasDetail) {
            this.state.grammarViewMode = "list";
            this.saveGrammarHistoryState(false, false);
        }
        if (this.state.activeGrammarTopicId !== topicId) {
            this.state.grammarWordTypeFilter = "all";
        }
        this.state.activeGrammarTopicId = topicId;
        this.state.grammarViewMode = "detail";
        this.state.grammarLessonTab = tab === "practice" ? "practice" : "theory";
        this.state.grammarWordFormationLessonIndex = Math.max(0, Number(lessonIdx) || 0);
        this.state.grammarSubUnitIndex = Math.max(0, Number(subUnitIdx) || 0);
        this.state.grammarShowAllSubUnits = false;
        this.state.grammarPracticePageIndex = 0;
        this.state.grammarMixedPracticeItems = null;
        this.renderGrammar(document.getElementById("app-main"));
        this.saveGrammarHistoryState(true, true);
        window.scrollTo({ top: 0, behavior: "smooth" });
    },

    backToGrammarList() {
        if (window.history.state?.dauenglishGrammar?.hasListBack) {
            window.history.back();
            return;
        }
        this.state.grammarViewMode = "list";
        this.renderGrammar(document.getElementById("app-main"));
        this.saveGrammarHistoryState(false, false);
        window.scrollTo({ top: 0, behavior: "smooth" });
    },

    setGrammarLessonTab(tabName) {
        this.state.grammarLessonTab = tabName === "practice" ? "practice" : "theory";
        this.renderGrammar(document.getElementById("app-main"));
        this.saveGrammarHistoryState(false, Boolean(window.history.state?.dauenglishGrammar?.hasListBack));
    },

    setGrammarWordFormationLesson(index) {
        const parsed = Number(index);
        this.state.grammarWordFormationLessonIndex = Number.isInteger(parsed) && parsed >= 0 ? parsed : 0;
        this.state.grammarSubUnitIndex = 0;
        this.state.grammarShowAllSubUnits = false;
        this.renderGrammar(document.getElementById("app-main"));
        this.saveGrammarHistoryState(false, Boolean(window.history.state?.dauenglishGrammar?.hasListBack));
    },

    setGrammarSubUnit(index) {
        const parsed = Number(index);
        this.state.grammarSubUnitIndex = Number.isInteger(parsed) && parsed >= 0 ? parsed : 0;
        this.state.grammarShowAllSubUnits = false;
        this.renderGrammar(document.getElementById("app-main"));
        this.saveGrammarHistoryState(false, Boolean(window.history.state?.dauenglishGrammar?.hasListBack));
        const ws = document.getElementById("grammar-theory-workspace");
        if (ws && typeof ws.scrollIntoView === "function") {
            const rect = ws.getBoundingClientRect();
            if (rect.top < 0 || rect.top > window.innerHeight * 0.5) {
                ws.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        }
    },

    toggleGrammarShowAllSubUnits() {
        this.state.grammarShowAllSubUnits = !this.state.grammarShowAllSubUnits;
        this.renderGrammar(document.getElementById("app-main"));
    },

    setGrammarPracticePage(pageIndex) {
        const parsed = Number(pageIndex);
        this.state.grammarPracticePageIndex = Number.isInteger(parsed) && parsed >= 0 ? parsed : 0;
        this.renderGrammar(document.getElementById("app-main"));
        const el = document.getElementById("grammar-practice-section");
        if (el && typeof el.scrollIntoView === "function") {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    },

    setGrammarPracticePageSize(size) {
        const parsed = Number(size);
        this.state.grammarPracticePageSize = Number.isFinite(parsed) && parsed >= 0 ? parsed : 5;
        this.state.grammarPracticePageIndex = 0;
        this.renderGrammar(document.getElementById("app-main"));
    },

    resetGrammarTopicQuiz(topicId) {
        Object.keys(this.state.grammarUserAnswers).forEach(k => {
            if (k.startsWith(`${topicId}-`)) {
                delete this.state.grammarUserAnswers[k];
            }
        });
        this.state.grammarPracticePageIndex = 0;
        if (this.isMultiLessonGrammarTopic(topicId)) this.state.grammarMixedPracticeItems = null;
        this.saveState();
        this.renderGrammar(document.getElementById("app-main"));
        this.showToast("🔄 Đã làm mới bài tập của chuyên đề này!");
    },

    answerGrammarQuestion(ansKey, optionIndex) {
        this.state.grammarUserAnswers[ansKey] = optionIndex;
        this.saveState();
        this.renderGrammar(document.getElementById("app-main"));
    }
});
