/* Mock Tests, Exam Room & Exam Result */
Object.assign(app, {
    // ================= 2. DANH SÁCH ĐỀ THI THỬ (MOCK TESTS) =================
    renderMockTestsList(container) {
        const tests = window.DAU_DATA.mockTests || [];
        if (!tests.length) {
            container.innerHTML = `
                <div class="max-w-3xl mx-auto px-4 py-20 text-center">
                    <div class="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400"><i class="fa-regular fa-file-lines text-2xl"></i></div>
                    <h1 class="text-2xl font-extrabold text-slate-900">Thư viện đề thi đang trống</h1>
                    <p class="mt-2 text-sm text-slate-600">Chưa có đề thi nào trong hệ thống. Hãy thêm đề mới vào mục <code class="rounded bg-slate-100 px-1.5 py-0.5">mockTests</code> của <code class="rounded bg-slate-100 px-1.5 py-0.5">data.js</code> rồi tải lại trang.</p>
                    <button onclick="app.navigate('home')" class="mt-6 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-extrabold text-white hover:bg-brand-700">Về trang chủ</button>
                </div>
            `;
            return;
        }
        const cardsHtml = tests.map(test => {
            const isVipLocked = !test.isFree && !(this.state.user && this.state.user.isVip);
            const badgeHtml = isVipLocked
                ? `<span class="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-extrabold"><i class="fa-solid fa-crown text-amber-500 mr-1"></i>VIP Pro</span>`
                : `<span class="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 text-xs font-extrabold">Miễn phí 100%</span>`;

            return `
                <div class="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-lg transition flex flex-col justify-between">
                    <div>
                        <div class="flex items-center justify-between gap-2 mb-3">
                            <span class="text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-md bg-brand-50 text-brand-700 border border-brand-200">${test.category}</span>
                            ${badgeHtml}
                        </div>
                        <h3 class="text-lg font-extrabold text-slate-900 mb-2">${test.title}</h3>
                        <p class="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">${test.description}</p>

                        <div class="grid grid-cols-3 gap-2 p-3 rounded-xl bg-slate-50 border border-slate-100 text-center mb-5">
                            <div>
                                <div class="text-xs text-slate-400">Thời gian</div>
                                <div class="text-sm font-extrabold text-slate-800"><i class="fa-regular fa-clock text-brand-600 mr-1"></i>${test.duration} phút</div>
                            </div>
                            <div>
                                <div class="text-xs text-slate-400">Cấu trúc</div>
                                <div class="text-sm font-extrabold text-slate-800">7 Parts (${test.AdaptiveQuestionsCount} câu tinh gọn)</div>
                            </div>
                            <div>
                                <div class="text-xs text-slate-400">Lượt thi</div>
                                <div class="text-sm font-extrabold text-emerald-600">${test.participants.toLocaleString()}</div>
                            </div>
                        </div>
                    </div>

                    <div class="flex items-center gap-2.5">
                        ${isVipLocked
                            ? `<button onclick="app.openVipModal()" class="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold text-sm shadow-md transition">
                                <i class="fa-solid fa-lock-open mr-1"></i> Mở khóa đề VIP Miễn phí
                               </button>`
                            : `<button onclick="app.startExam('${test.id}')" class="w-full py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-sm shadow-md shadow-brand-600/20 transition">
                                <i class="fa-solid fa-pen-to-square mr-1"></i> Bắt đầu làm bài ngay
                               </button>`
                        }
                    </div>
                </div>
            `;
        }).join("");

        container.innerHTML = `
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <div class="bg-gradient-to-r from-brand-700 to-indigo-900 rounded-2xl p-6 sm:p-8 text-white mb-8 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                    <div>
                        <span class="px-3 py-1 rounded-full bg-white/15 text-amber-300 text-xs font-bold uppercase">Thư viện Đề thi Chuẩn IIG / ETS</span>
                        <h1 class="text-2xl sm:text-3xl font-extrabold mt-2">Thi Thử TOEIC Online (Listening & Reading)</h1>
                        <p class="text-sm text-slate-200 mt-1 max-w-2xl">
                            Mỗi đề thi được tích hợp sẵn bộ câu hỏi đại diện đầy đủ cả <strong>7 Parts (Part 1 &rarr; Part 7)</strong> giúp bạn trải nghiệm trọn vẹn phòng thi, chấm điểm tự động và xem giải thích song ngữ ngay lập tức.
                        </p>
                    </div>
                    <div class="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/15 shrink-0 text-center">
                        <div class="text-xs text-slate-200">Số đề bạn đã hoàn thành</div>
                        <div class="text-3xl font-extrabold text-amber-300 mt-0.5">${this.state.examHistory.length} đề</div>
                        <button onclick="app.navigate('dashboard')" class="text-xs underline text-white hover:text-amber-200 mt-1">Xem lịch sử điểm &rarr;</button>
                    </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    ${cardsHtml}
                </div>
            </div>
        `;
    },

    // ================= 3. PHÒNG THI ẢO TOEIC (EXAM ROOM) =================
    startExam(testId) {
        if (!this.requireAuthToContinue("bắt đầu làm bài thi")) return;
        const allTests = window.DAU_DATA.mockTests || [];
        const baseTest = allTests.find(t => t.id === testId) || allTests[0];
        if (!baseTest) {
            this.showToast("Thư viện chưa có đề thi nào để bắt đầu.");
            return;
        }
        const baseQuestions = baseTest.questions;

        // Sao chép danh sách câu hỏi
        let questions = JSON.parse(JSON.stringify(baseQuestions));
        if (testId === "mini-test-sprint") {
            questions = questions.slice(0, 10);
        }

        this.state.activeExam = {
            testId: baseTest.id,
            title: baseTest.title,
            durationSeconds: baseTest.duration * 60,
            remainingSeconds: baseTest.duration * 60,
            questions: questions,
            currentIndex: 0,
            userAnswers: {}, // { questionId: 'A' | 'B' | 'C' | 'D' }
            flaggedQuestions: {}, // { questionId: true }
            timerInterval: null,
            isSubmitted: false
        };

        this.navigate("exam-room");
        this.startExamTimer();
    },

    startExamTimer() {
        if (this.state.activeExam && this.state.activeExam.timerInterval) {
            clearInterval(this.state.activeExam.timerInterval);
        }
        this.state.activeExam.timerInterval = setInterval(() => {
            if (!this.state.activeExam || this.state.currentView !== "exam-room") {
                clearInterval(this.state.activeExam?.timerInterval);
                return;
            }
            this.state.activeExam.remainingSeconds--;
            const timerEl = document.getElementById("exam-timer-display");
            if (timerEl) {
                timerEl.textContent = this.formatSeconds(this.state.activeExam.remainingSeconds);
            }
            if (this.state.activeExam.remainingSeconds <= 0) {
                clearInterval(this.state.activeExam.timerInterval);
                this.submitExam(true);
            }
        }, 1000);
    },

    formatSeconds(sec) {
        const m = Math.floor(sec / 60);
        const s = sec % 60;
        return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    },

    formatPart6PassageHtml(passageHtml, activeBlankNumber, userAnswers = {}) {
        if (!passageHtml) return "";
        const activeNum = Number(activeBlankNumber);
        const baseCls = "inline-flex items-baseline gap-1.5 px-2 py-0.5 mx-1 font-bold rounded border whitespace-nowrap";
        return String(passageHtml).replace(
            /<strong>\[(\d+)\](?:\s*_*)?<\/strong>(?:\s*_*)?/g,
            (_, numStr) => {
                const qNum = Number(numStr);
                const isActive = qNum === activeNum;
                const isAnswered = Boolean(userAnswers[qNum]);
                const stateCls = isActive
                    ? "bg-amber-200 text-neutral-950 border-neutral-900 ring-2 ring-amber-400 shadow-sm"
                    : isAnswered
                        ? "bg-emerald-50 text-emerald-900 border-emerald-400"
                        : "bg-slate-100 text-slate-800 border-slate-300";
                const lineCls = isActive ? "tracking-widest text-neutral-950" : "tracking-widest text-slate-500";
                return `<span class="${baseCls} ${stateCls}">[${numStr}] <span class="${lineCls}">_______</span></span>`;
            }
        );
    },

    // Gom nhóm câu hỏi theo màn hình chuẩn thi thật ETS / IIG:
    // Part 1, 2, 5: 1 câu/màn hình; Part 3, 4: 3 câu/nhóm; Part 6: 4 câu/đoạn; Part 7: 2-5 câu/bộ văn bản
    getExamScreenGroup(exam, index) {
        const qs = exam.questions || [];
        const safeIdx = Math.max(0, Math.min(index, qs.length - 1));
        const cur = qs[safeIdx];
        if (!cur) return { startIndex: 0, endIndex: 0, items: [] };

        if (cur.part === 1 || cur.part === 2 || cur.part === 5) {
            return { startIndex: safeIdx, endIndex: safeIdx, items: [cur] };
        }

        const getGroupKey = (q) => {
            if (q.part === 3 || q.part === 4) {
                return `P${q.part}|${q.audioGroup || q.audioUrl || q.passageTitle || q.id}`;
            }
            return `P${q.part}|${q.passageTitle || q.passageHtml || q.id}`;
        };

        const targetKey = getGroupKey(cur);
        let start = safeIdx;
        while (start > 0 && qs[start - 1].part === cur.part && getGroupKey(qs[start - 1]) === targetKey) {
            start--;
        }
        let end = safeIdx;
        while (end < qs.length - 1 && qs[end + 1].part === cur.part && getGroupKey(qs[end + 1]) === targetKey) {
            end++;
        }
        return { startIndex: start, endIndex: end, items: qs.slice(start, end + 1) };
    },

    renderExamQuestionBlock(q, exam, isBlindEtsMode, compact = false) {
        const selectedKey = exam.userAnswers[q.id];
        const isFlagged = Boolean(exam.flaggedQuestions[q.id]);
        const displayedQuestionText = isBlindEtsMode
            ? (q.part === 1
                ? "Look at the picture and listen to the four statements. Choose the best description."
                : "Listen to the question or statement and choose the best response.")
            : q.questionText;

        const optionsHtml = (q.options || []).map(opt => {
            const isSelected = selectedKey === opt.key;
            const btnStyle = isSelected
                ? "border-brand-600 bg-brand-50/90 ring-2 ring-brand-500/25 text-brand-950"
                : "border-slate-200 bg-white hover:border-brand-300 hover:bg-slate-50 text-slate-800";
            const circleStyle = isSelected
                ? "bg-brand-600 text-white border-brand-600"
                : "bg-slate-100 text-slate-700 border-slate-300";
            const optionLabel = isBlindEtsMode ? `(${opt.key})` : this.escapeHtml(opt.text);

            return `
                <button
                    type="button"
                    data-exam-q="${q.id}"
                    data-exam-opt="${opt.key}"
                    onclick="app.selectExamOption(${q.id}, '${opt.key}')"
                    class="w-full ${compact ? 'px-3.5 py-2.5' : 'p-3.5 sm:p-4'} rounded-xl border-2 ${btnStyle} text-left transition flex items-center gap-3 group"
                >
                    <span data-opt-circle class="w-7 h-7 sm:w-8 sm:h-8 rounded-full border ${circleStyle} font-extrabold text-xs sm:text-sm flex items-center justify-center shrink-0 transition">
                        ${opt.key}
                    </span>
                    <span class="${compact ? 'text-xs sm:text-sm' : 'text-sm sm:text-base'} font-semibold leading-snug">${optionLabel}</span>
                </button>
            `;
        }).join("");

        return `
            <div class="${compact ? 'p-4 rounded-xl border border-slate-200 bg-slate-50/50' : ''}">
                <div class="flex items-center justify-between gap-2 mb-2.5">
                    <span class="inline-flex items-center gap-1.5 text-xs font-extrabold text-neutral-900 bg-slate-200/80 px-2.5 py-1 rounded-md">
                        Question ${q.id}
                    </span>
                    <button
                        type="button"
                        data-exam-flag="${q.id}"
                        onclick="app.toggleFlagQuestion(${q.id})"
                        class="px-2.5 py-1 rounded-lg border text-[11px] font-bold transition ${isFlagged ? 'bg-amber-100 border-amber-300 text-amber-800' : 'bg-white border-slate-200 text-slate-500 hover:text-slate-800'}"
                    >
                        <i class="fa-solid fa-flag mr-1 ${isFlagged ? 'text-amber-500' : ''}"></i>${isFlagged ? 'Đã gắn cờ' : 'Gắn cờ'}
                    </button>
                </div>
                <p class="${compact ? 'text-sm' : 'text-base sm:text-lg'} font-bold text-slate-900 mb-3 leading-snug">${this.escapeHtml(displayedQuestionText)}</p>
                <div class="${compact ? 'space-y-2' : 'space-y-2.5'}">${optionsHtml}</div>
            </div>
        `;
    },

    renderExamRoom(container) {
        const exam = this.state.activeExam;
        if (!exam) {
            this.navigate("mock-tests");
            return;
        }

        const previousEtsAudio = container.querySelector("#exam-ets2020-audio");
        if (previousEtsAudio) {
            exam.ets2020AudioCurrentTime = previousEtsAudio.currentTime;
            exam.ets2020AudioWasPlaying = !previousEtsAudio.paused && !previousEtsAudio.ended;
        }

        const group = this.getExamScreenGroup(exam, exam.currentIndex);
        const q = group.items[0];
        const totalQ = exam.questions.length;
        const answeredCount = Object.keys(exam.userAnswers).length;
        const isListening = q.part <= 4;
        const isSplitReading = q.part === 6 || q.part === 7;
        const isGroupListening = (q.part === 3 || q.part === 4) && group.items.length > 1;
        const isBlindEtsMode = (q.part === 1 || q.part === 2) && !exam.showPart12Text;

        const qRangeLabel = group.items.length > 1
            ? `Questions ${group.items[0].id}–${group.items[group.items.length - 1].id}`
            : `Question ${q.id}`;

        const etsDirectionsMap = {
            1: "<strong>PART 1 — Directions:</strong> For each question in this part, you will hear four statements about a picture in your test book. Select the one statement that best describes what you see in the picture.",
            2: "<strong>PART 2 — Directions:</strong> You will hear a question or statement and three responses spoken in English. They will not be printed in your test book. Select the best response.",
            3: "<strong>PART 3 — Directions:</strong> You will hear some conversations between two or more people. You will be asked to answer three questions about what the speakers say in each conversation.",
            4: "<strong>PART 4 — Directions:</strong> You will hear some talks given by a single speaker. You will be asked to answer three questions about what the speaker says in each talk.",
            5: "<strong>PART 5 — Directions:</strong> A word or phrase is missing in each of the sentences below. Select the best answer to complete the sentence.",
            6: "<strong>PART 6 — Directions:</strong> Read the texts that follow. A word, phrase, or sentence is missing in parts of each text. Select the best answer to complete the text.",
            7: "<strong>PART 7 — Directions:</strong> In this part you will read a selection of texts, such as e-mails, notices, and articles. Select the best answer for each question."
        };
        const etsDirectionsHtml = etsDirectionsMap[q.part]
            ? `<div id="exam-directions-box" class="${exam.showDirections ? '' : 'hidden'} mb-4 border-2 border-neutral-800 bg-neutral-50 px-4 py-3 rounded-lg text-xs leading-relaxed text-neutral-800 font-serif">${etsDirectionsMap[q.part]}</div>`
            : "";

        // Audio player (chỉ hiện ở Listening Part 1–4)
        let audioPlayerHtml = "";
        if (q.type === "ets2020-listening") {
            audioPlayerHtml = `
                <div class="bg-slate-900 text-white p-4 rounded-xl mb-4 shadow-sm border border-slate-800">
                    <div class="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <p class="font-extrabold text-sm">Audio gốc ETS TOEIC 2020</p>
                            <p class="text-xs text-slate-300">Test ${String(exam.testId.split("-").pop()).padStart(2, "0")} • ${qRangeLabel}</p>
                        </div>
                        <a href="${this.escapeHtml(q.transcriptUrl)}" target="_blank" rel="noopener noreferrer" class="rounded-lg border border-white/20 px-3 py-1.5 text-xs font-bold text-amber-300 hover:bg-white/10">
                            <i class="fa-regular fa-file-pdf mr-1"></i>Transcript PDF
                        </a>
                    </div>
                    <audio id="exam-ets2020-audio" controls preload="metadata" class="w-full" src="${this.escapeHtml(q.audioUrl)}"></audio>
                </div>
            `;
        } else if (q.type === "listening") {
            const audioSrc = q.audioUrl ? this.escapeHtml(q.audioUrl) : "";
            audioPlayerHtml = `
                <div class="bg-slate-900 text-white p-3.5 sm:p-4 rounded-xl mb-4 shadow-sm border border-slate-800">
                    <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
                        <div class="flex-1 min-w-0">
                            ${audioSrc ? `
                                <div class="flex items-center justify-between mb-1.5">
                                    <span class="text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                                        <i class="fa-solid fa-headphones mr-1"></i>Audio • ${qRangeLabel}
                                    </span>
                                </div>
                                <audio id="exam-audio-${q.id}" controls preload="metadata" class="w-full h-9" src="${audioSrc}"></audio>
                            ` : `
                                <div class="flex items-center gap-2.5">
                                    <button type="button" onclick="app.speakText('${this.escapeJsString(q.audioVoiceText)}')" class="px-4 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs flex items-center gap-2 transition">
                                        <i class="fa-solid fa-volume-high"></i> Phát Audio
                                    </button>
                                    <button type="button" onclick="app.stopSpeech()" class="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition">
                                        <i class="fa-solid fa-stop"></i> Dừng
                                    </button>
                                </div>
                            `}
                        </div>
                        <div class="flex flex-wrap items-center gap-2 shrink-0">
                            ${(q.part === 1 || q.part === 2) ? `
                                <button type="button" onclick="app.toggleBlindListening()" class="text-xs px-2.5 py-1.5 rounded-lg border border-amber-300/40 text-amber-200 hover:bg-white/10 font-semibold transition">
                                    <i class="fa-regular ${exam.showPart12Text ? 'fa-eye-slash' : 'fa-eye'} mr-1"></i>${exam.showPart12Text ? 'Ẩn chữ (Chuẩn ETS)' : 'Hiện chữ đáp án'}
                                </button>
                            ` : ""}
                            <button type="button" onclick="document.getElementById('exam-audio-script').classList.toggle('hidden')" class="text-xs px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-amber-300 font-semibold transition">
                                <i class="fa-regular fa-file-lines mr-1"></i>Script
                            </button>
                        </div>
                    </div>
                    <div id="exam-audio-script" class="hidden mt-3 bg-slate-800/90 border border-slate-700 rounded-lg p-3 text-xs sm:text-sm text-slate-200 whitespace-pre-line">
                        <strong class="text-amber-300 block mb-1">Audio Script:</strong>${this.escapeHtml(q.audioScript || "")}
                    </div>
                </div>
            `;
        }

        // Bảng biểu / Đoạn văn
        let passageBodyHtml = q.passageHtml || "";
        if (q.part === 6 && passageBodyHtml) {
            passageBodyHtml = this.formatPart6PassageHtml(passageBodyHtml, exam.questions[exam.currentIndex]?.id || q.id, exam.userAnswers);
        }
        const hasPassage = Boolean(q.passageTitle || passageBodyHtml);
        const passageBlockHtml = hasPassage ? `
            <div class="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 shadow-sm">
                ${q.passageTitle ? `<p class="text-xs font-extrabold uppercase tracking-wider text-neutral-900 pb-2.5 mb-3 border-b border-slate-200">${this.escapeHtml(q.passageTitle)}</p>` : ""}
                <div class="text-sm leading-relaxed text-slate-800 space-y-3">${passageBodyHtml}</div>
            </div>
        ` : "";

        // Ảnh Part 1
        let part1ImageHtml = "";
        if (q.part === 1 && q.type !== "ets2020-listening") {
            const fallbackUrl = `assets/images/test-01/part1/q${((q.id - 1) % 6) + 1}.jpg`;
            const imgSrc = this.escapeHtml(q.imageUrl || fallbackUrl);
            part1ImageHtml = `
                <figure class="border-2 border-neutral-800 bg-white p-2.5 shadow-sm rounded-lg">
                    <div class="border border-neutral-300 bg-neutral-100 overflow-hidden">
                        <img src="${imgSrc}" alt="Question ${q.id} photograph" class="block w-full max-h-[420px] object-contain mx-auto grayscale contrast-105" loading="lazy">
                    </div>
                </figure>
            `;
        }

        // Khu vực làm bài theo đúng layout từng Part chuẩn IIG/ETS
        let workspaceHtml = "";
        if (q.part === 1) {
            workspaceHtml = `
                ${audioPlayerHtml}
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div class="lg:col-span-6">${part1ImageHtml}</div>
                    <div class="lg:col-span-6">${this.renderExamQuestionBlock(q, exam, isBlindEtsMode, false)}</div>
                </div>
            `;
        } else if (isGroupListening) {
            const questionsListHtml = group.items.map(item => this.renderExamQuestionBlock(item, exam, false, true)).join("");
            if (hasPassage && q.passageHtml) {
                workspaceHtml = `
                    ${audioPlayerHtml}
                    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                        <div class="lg:col-span-6 lg:max-h-[68vh] lg:overflow-y-auto pr-1">${passageBlockHtml}</div>
                        <div class="lg:col-span-6 space-y-4 lg:max-h-[68vh] lg:overflow-y-auto pr-1">${questionsListHtml}</div>
                    </div>
                `;
            } else {
                workspaceHtml = `
                    ${audioPlayerHtml}
                    ${q.passageTitle ? `<p class="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-700 mb-3">${this.escapeHtml(q.passageTitle)}</p>` : ""}
                    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start">${questionsListHtml}</div>
                `;
            }
        } else if (isSplitReading) {
            const questionsListHtml = group.items.map(item => this.renderExamQuestionBlock(item, exam, false, true)).join("");
            workspaceHtml = `
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                    <div class="lg:col-span-6 lg:max-h-[70vh] lg:overflow-y-auto pr-1">${passageBlockHtml}</div>
                    <div class="lg:col-span-6 space-y-4 lg:max-h-[70vh] lg:overflow-y-auto pr-1">${questionsListHtml}</div>
                </div>
            `;
        } else {
            // Part 2 hoặc Part 5
            workspaceHtml = `
                <div class="max-w-3xl mx-auto">
                    ${audioPlayerHtml}
                    ${this.renderExamQuestionBlock(q, exam, isBlindEtsMode, false)}
                </div>
            `;
        }

        // Thanh chuyển nhanh Part 1 - Part 7
        const partPillsHtml = [1, 2, 3, 4, 5, 6, 7].map(p => {
            const active = q.part === p;
            return `
                <button type="button" onclick="app.jumpToPart(${p})" class="px-2.5 py-1 rounded-lg text-xs font-extrabold transition ${active ? 'bg-neutral-900 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">
                    P${p}
                </button>
            `;
        }).join("");

        // Bảng Phiếu trả lời 200 câu (Drawer gọn khi bấm mở)
        const partGroups = [
            { part: 1, title: "Part 1: Photographs (1–6)" },
            { part: 2, title: "Part 2: Question-Response (7–31)" },
            { part: 3, title: "Part 3: Conversations (32–70)" },
            { part: 4, title: "Part 4: Talks (71–100)" },
            { part: 5, title: "Part 5: Incomplete Sentences (101–130)" },
            { part: 6, title: "Part 6: Text Completion (131–146)" },
            { part: 7, title: "Part 7: Reading Comprehension (147–200)" }
        ];
        const paletteHtml = partGroups.map(pg => {
            const itemsWithIdx = exam.questions
                .map((item, idx) => ({ item, idx }))
                .filter(entry => entry.item.part === pg.part);
            if (!itemsWithIdx.length) return "";
            const buttons = itemsWithIdx.map(({ item, idx }) => {
                const isInCurrentGroup = idx >= group.startIndex && idx <= group.endIndex;
                const isAnswered = Boolean(exam.userAnswers[item.id]);
                const isFlagged = Boolean(exam.flaggedQuestions[item.id]);
                let cls = "bg-slate-100 text-slate-700 border-slate-200";
                if (isAnswered) cls = "bg-emerald-600 text-white border-emerald-600";
                if (isInCurrentGroup) cls += " ring-2 ring-offset-1 ring-brand-600 font-extrabold";

                return `
                    <button type="button" data-palette-q="${item.id}" onclick="app.jumpToQuestion(${idx}); app.toggleExamPalette(false);" class="relative h-8 rounded-md border ${cls} text-[11px] font-bold flex items-center justify-center transition hover:scale-105">
                        ${item.id}
                        ${isFlagged ? `<span data-palette-flag="${item.id}" class="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-400 border border-white"></span>` : `<span data-palette-flag="${item.id}" class="hidden absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-400 border border-white"></span>`}
                    </button>
                `;
            }).join("");
            return `
                <div class="mb-3 last:mb-0">
                    <p class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">${pg.title}</p>
                    <div class="grid grid-cols-8 sm:grid-cols-10 gap-1.5">${buttons}</div>
                </div>
            `;
        }).join("");

        const isLastScreen = group.endIndex >= totalQ - 1;

        container.innerHTML = `
            <div id="exam-room-focus-target" class="max-w-[1360px] mx-auto px-3 sm:px-6 py-4 sm:py-6">
                <!-- Top Bar Chuẩn IIG / ETS -->
                <div class="bg-white rounded-2xl border border-slate-200 px-4 py-3 mb-4 shadow-sm space-y-3">
                    <div class="flex flex-wrap items-center justify-between gap-3">
                        <div class="flex items-center gap-3 min-w-0">
                            <button type="button" onclick="app.exitExamRoom()" class="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-xs font-bold text-slate-700 shrink-0 transition">
                                &larr; Thoát
                            </button>
                            <div class="min-w-0">
                                <div class="flex items-center gap-2 flex-wrap">
                                    <span class="px-2 py-0.5 rounded bg-${isListening ? 'indigo' : 'amber'}-100 text-${isListening ? 'indigo' : 'amber'}-800 text-[10px] font-extrabold uppercase tracking-wider">
                                        ${isListening ? 'Section 1: Listening' : 'Section 2: Reading'}
                                    </span>
                                    <span class="text-xs font-bold text-slate-500">${qRangeLabel} / ${totalQ}</span>
                                </div>
                                <h2 class="text-sm sm:text-base font-extrabold text-slate-900 truncate">${this.escapeHtml(exam.title)}</h2>
                            </div>
                        </div>

                        <div class="flex flex-wrap items-center gap-2 sm:gap-3">
                            <button type="button" onclick="app.toggleExamDirections()" class="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-xs font-bold text-slate-700 transition">
                                <i class="fa-solid fa-circle-info text-brand-600 mr-1"></i>Directions
                            </button>
                            <button type="button" onclick="app.toggleExamPalette()" class="px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-xs font-bold text-slate-800 transition flex items-center gap-1.5">
                                <i class="fa-solid fa-table-cells text-brand-600"></i>
                                <span>Phiếu trả lời (<span id="exam-answered-count">${answeredCount}</span>/${totalQ})</span>
                            </button>
                            <div class="flex items-center gap-1.5 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
                                <i class="fa-regular fa-clock text-rose-600 text-xs"></i>
                                <span id="exam-timer-display" class="font-mono font-extrabold text-sm text-slate-900">${this.formatSeconds(exam.remainingSeconds)}</span>
                            </div>
                            <button type="button" onclick="app.submitExam(false)" class="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm shadow-sm transition flex items-center gap-1.5">
                                <i class="fa-solid fa-paper-plane"></i> Nộp bài
                            </button>
                        </div>
                    </div>

                    <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
                        <span class="text-xs font-bold text-slate-700">${this.escapeHtml(q.partName)}</span>
                        <div class="flex items-center gap-1 overflow-x-auto">${partPillsHtml}</div>
                    </div>
                </div>

                <!-- Drawer Phiếu trả lời 200 câu -->
                <div id="exam-palette-drawer" class="${exam.showPalette ? '' : 'hidden'} bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 mb-4 shadow-md">
                    <div class="flex items-center justify-between mb-3 pb-2 border-b border-slate-100">
                        <h4 class="font-extrabold text-sm text-slate-900">Phiếu trả lời nhanh (Part 1 – Part 7)</h4>
                        <div class="flex items-center gap-4 text-[11px] text-slate-500">
                            <span class="flex items-center gap-1"><span class="w-2.5 h-2.5 rounded bg-emerald-600 inline-block"></span> Đã chọn</span>
                            <span class="flex items-center gap-1"><span class="w-2.5 h-2.5 rounded bg-slate-200 inline-block"></span> Chưa làm</span>
                            <span class="flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block"></span> Gắn cờ</span>
                            <button type="button" onclick="app.toggleExamPalette(false)" class="text-slate-400 hover:text-slate-700 font-bold text-xs ml-2">Đóng ✕</button>
                        </div>
                    </div>
                    <div class="max-h-[340px] overflow-y-auto pr-1">${paletteHtml}</div>
                </div>

                <!-- Khu vực làm bài chính (Full Width chuẩn IIG) -->
                <div class="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm">
                    ${etsDirectionsHtml}
                    ${workspaceHtml}

                    <!-- Thanh điều hướng dưới đáy -->
                    <div class="flex items-center justify-between pt-5 mt-6 border-t border-slate-100">
                        <button type="button" onclick="app.prevQuestion()" ${group.startIndex === 0 ? "disabled" : ""} class="px-4 py-2.5 rounded-xl border border-slate-200 font-bold text-xs sm:text-sm text-slate-700 hover:bg-slate-100 disabled:opacity-40 transition">
                            &larr; Phần trước
                        </button>
                        <span class="hidden sm:inline text-xs text-slate-400">${qRangeLabel} • Nhấn Nộp bài bất cứ lúc nào để chấm điểm &amp; xem giải thích</span>
                        ${!isLastScreen
                            ? `<button type="button" onclick="app.nextQuestion()" class="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs sm:text-sm transition">
                                Tiếp theo &rarr;
                               </button>`
                            : `<button type="button" onclick="app.submitExam(false)" class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm transition">
                                Hoàn thành &amp; Chấm điểm <i class="fa-solid fa-check ml-1"></i>
                               </button>`
                        }
                    </div>
                </div>
            </div>
        `;

        const etsAudio = container.querySelector("#exam-ets2020-audio");
        if (etsAudio) {
            const restoreAudioPosition = () => {
                if (Number.isFinite(exam.ets2020AudioCurrentTime) && exam.ets2020AudioCurrentTime > 0) {
                    etsAudio.currentTime = Math.min(exam.ets2020AudioCurrentTime, etsAudio.duration || exam.ets2020AudioCurrentTime);
                }
                if (exam.ets2020AudioWasPlaying) {
                    etsAudio.play().catch(() => {
                        this.showToast("Hãy bấm phát để tiếp tục audio ETS 2020.");
                    });
                    exam.ets2020AudioWasPlaying = false;
                }
            };
            etsAudio.addEventListener("loadedmetadata", restoreAudioPosition, { once: true });
            etsAudio.addEventListener("timeupdate", () => {
                exam.ets2020AudioCurrentTime = etsAudio.currentTime;
            });
        }
    },

    exitExamRoom() {
        const curHash = window.location.hash.replace("#", "").split("?")[0];
        if (curHash === "exam-room" && window.history.length > 1) {
            window.history.back();
        } else {
            this.navigate("mock-tests");
        }
    },

    toggleExamPalette(forceState) {
        if (!this.state.activeExam) return;
        this.state.activeExam.showPalette = typeof forceState === "boolean" ? forceState : !this.state.activeExam.showPalette;
        const drawer = document.getElementById("exam-palette-drawer");
        if (drawer) drawer.classList.toggle("hidden", !this.state.activeExam.showPalette);
    },

    toggleExamDirections() {
        if (!this.state.activeExam) return;
        this.state.activeExam.showDirections = !this.state.activeExam.showDirections;
        const box = document.getElementById("exam-directions-box");
        if (box) box.classList.toggle("hidden", !this.state.activeExam.showDirections);
    },

    jumpToPart(partNum) {
        if (!this.state.activeExam) return;
        const idx = this.state.activeExam.questions.findIndex(q => q.part === partNum);
        if (idx >= 0) this.jumpToQuestion(idx);
    },

    selectExamOption(questionId, key) {
        const exam = this.state.activeExam;
        if (!exam) return;
        exam.userAnswers[questionId] = key;

        // Cập nhật UI tại chỗ để không ngắt audio đang phát
        document.querySelectorAll(`button[data-exam-q="${questionId}"]`).forEach(btn => {
            const isSelected = btn.getAttribute("data-exam-opt") === key;
            const circle = btn.querySelector("[data-opt-circle]");
            btn.classList.toggle("border-brand-600", isSelected);
            btn.classList.toggle("bg-brand-50/90", isSelected);
            btn.classList.toggle("ring-2", isSelected);
            btn.classList.toggle("ring-brand-500/25", isSelected);
            btn.classList.toggle("text-brand-950", isSelected);
            btn.classList.toggle("border-slate-200", !isSelected);
            btn.classList.toggle("bg-white", !isSelected);
            btn.classList.toggle("text-slate-800", !isSelected);
            if (circle) {
                circle.classList.toggle("bg-brand-600", isSelected);
                circle.classList.toggle("text-white", isSelected);
                circle.classList.toggle("border-brand-600", isSelected);
                circle.classList.toggle("bg-slate-100", !isSelected);
                circle.classList.toggle("text-slate-700", !isSelected);
                circle.classList.toggle("border-slate-300", !isSelected);
            }
        });
        const countEl = document.getElementById("exam-answered-count");
        if (countEl) countEl.textContent = String(Object.keys(exam.userAnswers).length);
        const palBtn = document.querySelector(`button[data-palette-q="${questionId}"]`);
        if (palBtn) {
            palBtn.classList.remove("bg-slate-100", "text-slate-700", "border-slate-200");
            palBtn.classList.add("bg-emerald-600", "text-white", "border-emerald-600");
        }
    },

    toggleBlindListening() {
        if (!this.state.activeExam) return;
        this.state.activeExam.showPart12Text = !this.state.activeExam.showPart12Text;
        this.renderExamRoom(document.getElementById("app-main"));
    },

    toggleFlagQuestion(questionId) {
        const exam = this.state.activeExam;
        if (!exam) return;
        const flagged = !exam.flaggedQuestions[questionId];
        exam.flaggedQuestions[questionId] = flagged;

        const btn = document.querySelector(`button[data-exam-flag="${questionId}"]`);
        if (btn) {
            btn.className = `px-2.5 py-1 rounded-lg border text-[11px] font-bold transition ${flagged ? 'bg-amber-100 border-amber-300 text-amber-800' : 'bg-white border-slate-200 text-slate-500 hover:text-slate-800'}`;
            btn.innerHTML = `<i class="fa-solid fa-flag mr-1 ${flagged ? 'text-amber-500' : ''}"></i>${flagged ? 'Đã gắn cờ' : 'Gắn cờ'}`;
        }
        const dot = document.querySelector(`span[data-palette-flag="${questionId}"]`);
        if (dot) dot.classList.toggle("hidden", !flagged);
    },

    jumpToQuestion(index) {
        if (!this.state.activeExam) return;
        this.stopSpeech();
        this.state.activeExam.currentIndex = index;
        this.renderExamRoom(document.getElementById("app-main"));
    },

    prevQuestion() {
        const exam = this.state.activeExam;
        if (!exam) return;
        const group = this.getExamScreenGroup(exam, exam.currentIndex);
        if (group.startIndex > 0) {
            this.jumpToQuestion(group.startIndex - 1);
        }
    },

    nextQuestion() {
        const exam = this.state.activeExam;
        if (!exam) return;
        const group = this.getExamScreenGroup(exam, exam.currentIndex);
        if (group.endIndex < exam.questions.length - 1) {
            this.jumpToQuestion(group.endIndex + 1);
        }
    },

    submitExam(isAutoTimeout = false) {
        const exam = this.state.activeExam;
        if (!exam) return;

        this.stopSpeech();
        if (exam.timerInterval) {
            clearInterval(exam.timerInterval);
            exam.timerInterval = null;
        }

        // Tính điểm Listening & Reading theo thang 495 + 495 = 990
        let listeningCorrect = 0;
        let listeningTotal = 0;
        let readingCorrect = 0;
        let readingTotal = 0;

        exam.questions.forEach(q => {
            const userAns = exam.userAnswers[q.id];
            const isCorrect = userAns === q.correct;
            if (q.type === "listening" || q.type === "ets2020-listening") {
                listeningTotal++;
                if (isCorrect) listeningCorrect++;
            } else {
                readingTotal++;
                if (isCorrect) readingCorrect++;
            }
        });

        const listeningScore = listeningTotal > 0 ? Math.max(5, Math.round((listeningCorrect / listeningTotal) * 495 / 5) * 5) : 0;
        const readingScore = readingTotal > 0 ? Math.max(5, Math.round((readingCorrect / readingTotal) * 495 / 5) * 5) : 0;
        const totalScore = listeningScore + readingScore;
        const correctCount = listeningCorrect + readingCorrect;

        const spentSeconds = Math.max(1, exam.durationSeconds - exam.remainingSeconds);
        const now = new Date();
        const dateStr = `${String(now.getDate()).padStart(2, "0")}/${String(now.getMonth() + 1).padStart(2, "0")}/${now.getFullYear()} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;

        const resultRecord = {
            id: "hist-" + Date.now(),
            testId: exam.testId,
            testTitle: exam.title,
            date: dateStr,
            correctCount,
            totalQuestions: exam.questions.length,
            listeningScore,
            readingScore,
            totalScore,
            timeSpent: this.formatSeconds(spentSeconds)
        };

        exam.result = resultRecord;
        this.state.examHistory.unshift(resultRecord);
        this.state.streak++;
        this.saveState();

        if (isAutoTimeout) {
            this.showToast("Hết giờ làm bài! Hệ thống đã tự động thu bài và chấm điểm.");
        } else {
            this.showToast(`🎉 Chúc mừng bạn đã hoàn thành bài thi! Tổng điểm quy đổi: ${totalScore}/990.`);
        }

        this.navigate("exam-result");
    },

    // ================= 4. KẾT QUẢ THI & GIẢI THÍCH CHI TIẾT TỪNG CÂU =================
    renderExamResult(container) {
        const exam = this.state.activeExam;
        if (!exam || !exam.result) {
            this.navigate("mock-tests");
            return;
        }

        const res = exam.result;
        const accuracy = Math.round((res.correctCount / res.totalQuestions) * 100);

        const reviewCardsHtml = exam.questions.map((q, idx) => {
            const userAns = exam.userAnswers[q.id] || "Chưa chọn";
            const isCorrect = userAns === q.correct;

            const statusBadge = isCorrect
                ? `<span class="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold"><i class="fa-solid fa-check mr-1"></i>Đúng</span>`
                : `<span class="px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-extrabold"><i class="fa-solid fa-xmark mr-1"></i>Sai (Bạn chọn: ${userAns} • Đáp án: ${q.correct})</span>`;

            const vocabPills = (q.vocab || []).map(v => `
                <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs">
                    <button onclick="app.speakText('${this.escapeJsString(v.word)}')" class="text-brand-600 hover:text-brand-800"><i class="fa-solid fa-volume-high"></i></button>
                    <strong class="text-slate-900">${v.word}</strong>
                    <span class="text-slate-400 italic">(${v.pos})</span>:
                    <span class="text-slate-700">${v.meaning}</span>
                    <button onclick="app.saveWordToNotebook('${this.escapeJsString(v.word)}', '${this.escapeJsString(v.pos)}', '${this.escapeJsString(v.meaning)}')" title="Lưu vào sổ tay" class="text-amber-500 hover:text-amber-600 ml-1">
                        <i class="fa-solid fa-bookmark"></i>
                    </button>
                </div>
            `).join("");

            return `
                <div class="bg-white rounded-2xl border ${isCorrect ? 'border-emerald-200' : 'border-rose-200'} p-6 shadow-sm">
                    <div class="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-100">
                        <div class="flex items-center gap-2">
                            <span class="px-2.5 py-1 rounded-md bg-slate-900 text-white text-xs font-bold">Câu ${idx + 1}</span>
                            <span class="text-xs font-bold text-brand-700">${q.partName}</span>
                        </div>
                        ${statusBadge}
                    </div>

                    <p class="font-bold text-slate-900 text-sm sm:text-base mb-3">${q.questionText}</p>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
                        ${q.options.map(opt => {
                            let boxClass = "border-slate-200 bg-slate-50 text-slate-700";
                            if (opt.key === q.correct) {
                                boxClass = "border-emerald-500 bg-emerald-50 text-emerald-950 font-bold";
                            } else if (opt.key === userAns && !isCorrect) {
                                boxClass = "border-rose-400 bg-rose-50 text-rose-900 line-through";
                            }
                            return `<div class="p-3 rounded-xl border ${boxClass} text-xs sm:text-sm">${opt.text}</div>`;
                        }).join("")}
                    </div>

                    <!-- Giải thích chi tiết & Dịch song ngữ -->
                    <div class="bg-indigo-50/70 rounded-xl p-4 border border-indigo-100 space-y-3 text-xs sm:text-sm">
                        ${q.audioScript ? `
                            <div>
                                <div class="flex items-center justify-between">
                                    <strong class="text-indigo-950"><i class="fa-solid fa-headphones mr-1 text-brand-600"></i>Lời thoại Audio (Transcript):</strong>
                                    <button onclick="app.speakText('${this.escapeJsString(q.audioVoiceText)}')" class="text-xs font-bold text-brand-600 hover:underline"><i class="fa-solid fa-volume-high mr-1"></i>Nghe lại</button>
                                </div>
                                <p class="text-slate-700 whitespace-pre-line mt-1">${q.audioScript}</p>
                            </div>
                        ` : ""}
                        <div>
                            <strong class="text-indigo-950"><i class="fa-solid fa-language mr-1 text-emerald-600"></i>Tạm dịch Tiếng Việt:</strong>
                            <p class="text-slate-700 whitespace-pre-line mt-1">${q.translation}</p>
                        </div>
                        <div>
                            <strong class="text-indigo-950"><i class="fa-solid fa-lightbulb mr-1 text-amber-500"></i>Giải thích chi tiết đáp án (${q.correct}):</strong>
                            <p class="text-slate-800 whitespace-pre-line mt-1 leading-relaxed">${q.explanation}</p>
                        </div>
                        ${vocabPills ? `
                            <div class="pt-2 border-t border-indigo-100">
                                <span class="block text-xs font-bold text-slate-500 mb-2">Từ vựng quan trọng (Bấm <i class="fa-solid fa-bookmark text-amber-500"></i> để lưu vào sổ tay):</span>
                                <div class="flex flex-wrap gap-2">${vocabPills}</div>
                            </div>
                        ` : ""}
                    </div>
                </div>
            `;
        }).join("");

        container.innerHTML = `
            <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <!-- Tổng kết Điểm Số -->
                <div class="bg-gradient-to-br from-slate-900 via-indigo-950 to-brand-900 rounded-3xl p-6 sm:p-10 text-white shadow-xl mb-8">
                    <div class="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div>
                            <span class="px-3 py-1 rounded-full bg-emerald-400/20 text-emerald-300 text-xs font-extrabold uppercase">Hoàn thành xuất sắc</span>
                            <h1 class="text-2xl sm:text-3xl font-extrabold mt-2">${res.testTitle}</h1>
                            <p class="text-xs sm:text-sm text-slate-300 mt-1">Thời gian hoàn thành: <strong>${res.timeSpent}</strong> • Độ chính xác: <strong>${accuracy}% (${res.correctCount}/${res.totalQuestions} câu)</strong></p>
                        </div>
                        <div class="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 text-center min-w-[200px]">
                            <div class="text-xs uppercase tracking-wider text-amber-300 font-bold">Tổng Điểm TOEIC Quy Đổi</div>
                            <div class="text-4xl sm:text-5xl font-extrabold text-white my-1">${res.totalScore} <span class="text-lg font-normal text-slate-300">/990</span></div>
                            <div class="flex items-center justify-center gap-3 text-xs text-slate-200 mt-2">
                                <span>Listening: <strong>${res.listeningScore}</strong></span>
                                <span>•</span>
                                <span>Reading: <strong>${res.readingScore}</strong></span>
                            </div>
                        </div>
                    </div>

                    <div class="flex flex-wrap gap-3 mt-6 pt-6 border-t border-white/10">
                        <button onclick="app.startExam('${exam.testId}')" class="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm transition">
                            <i class="fa-solid fa-rotate-right mr-1"></i> Làm lại đề này
                        </button>
                        <button onclick="app.navigate('mock-tests')" class="px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-xs sm:text-sm transition">
                            Chọn đề thi khác
                        </button>
                        <button onclick="app.navigate('dashboard')" class="px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-xs sm:text-sm transition">
                            <i class="fa-solid fa-chart-line mr-1"></i> Xem bảng thống kê tiến độ
                        </button>
                    </div>
                </div>

                <!-- Chi tiết đáp án & giải thích -->
                <h2 class="text-xl font-extrabold text-slate-900 mb-4 flex items-center gap-2">
                    <i class="fa-solid fa-magnifying-glass-chart text-brand-600"></i>
                    <span>Đáp án chi tiết, Bản dịch song ngữ & Giải thích từng câu</span>
                </h2>
                <div class="space-y-5">
                    ${reviewCardsHtml}
                </div>
            </div>
        `;
    }
});
