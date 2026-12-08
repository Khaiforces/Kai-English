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

    formatPart6PassageHtml(passageHtml, activeBlankNumber) {
        if (!passageHtml) return "";
        const activeNum = Number(activeBlankNumber);
        const baseCls = "inline-flex items-baseline gap-1.5 px-2 py-0.5 mx-1 font-bold rounded border whitespace-nowrap";
        return String(passageHtml).replace(
            /<strong>\[(\d+)\](?:\s*_*)?<\/strong>(?:\s*_*)?/g,
            (_, numStr) => {
                const isActive = Number(numStr) === activeNum;
                const stateCls = isActive
                    ? "bg-amber-200 text-neutral-950 border-neutral-900 ring-2 ring-amber-400 shadow-sm"
                    : "bg-slate-100 text-slate-800 border-slate-300";
                const lineCls = isActive ? "tracking-widest text-neutral-950" : "tracking-widest text-slate-500";
                return `<span class="${baseCls} ${stateCls}">[${numStr}] <span class="${lineCls}">_______</span></span>`;
            }
        );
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
        const q = exam.questions[exam.currentIndex];
        const answeredCount = Object.keys(exam.userAnswers).length;
        const totalQ = exam.questions.length;

        // Hướng dẫn chuẩn đề thi ETS cho từng Part (Part 1 - Part 7)
        const etsDirectionsMap = {
            1: "<strong>PART 1 — Directions:</strong> For each question in this part, you will hear four statements about a picture in your test book. When you hear the statements, you must select the one statement that best describes what you see in the picture.",
            2: "<strong>PART 2 — Directions:</strong> You will hear a question or statement and three responses spoken in English. They will not be printed in your test book and will be spoken only one time. Select the best response to the question or statement.",
            3: "<strong>PART 3 — Directions:</strong> You will hear some conversations between two or more people. You will be asked to answer three questions about what the speakers say in each conversation. Select the best response to each question.",
            4: "<strong>PART 4 — Directions:</strong> You will hear some talks given by a single speaker. You will be asked to answer three questions about what the speaker says in each talk. Select the best response to each question.",
            5: "<strong>PART 5 — Directions:</strong> A word or phrase is missing in each of the sentences below. Four answer choices are given below each sentence. Select the best answer to complete the sentence.",
            6: "<strong>PART 6 — Directions:</strong> Read the texts that follow. A word, phrase, or sentence is missing in parts of each text. Four answer choices for each question are given below the text. Select the best answer to complete the text.",
            7: "<strong>PART 7 — Directions:</strong> In this part you will read a selection of texts, such as magazine and newspaper articles, e-mails, and instant messages. Each text or set of texts is followed by several questions. Select the best answer for each question."
        };
        const etsDirectionsHtml = etsDirectionsMap[q.part]
            ? `<div class="mb-4 border-2 border-neutral-800 bg-neutral-50 px-3.5 py-2.5 text-xs leading-relaxed text-neutral-800 font-serif">${etsDirectionsMap[q.part]}</div>`
            : "";

        // Minh họa hình ảnh trực quan cho câu hỏi Part 1 (chuẩn cấu trúc đề giấy ETS trắng đen)
        let visualIllustrationHtml = "";
        if (q.part === 1 && q.type !== "ets2020-listening") {
            const fallbackUrl = `assets/images/test-01/part1/q${((q.id - 1) % 6) + 1}.jpg`;
            const imgSrc = this.escapeHtml(q.imageUrl || fallbackUrl);
            visualIllustrationHtml = `
                <figure class="my-5 mx-auto max-w-2xl border-2 border-neutral-800 bg-white p-3 sm:p-4 shadow-sm">
                    <div class="border border-neutral-400 bg-neutral-100 overflow-hidden">
                        <img src="${imgSrc}" alt="Question ${q.id} photograph" class="block w-full max-h-[440px] object-contain mx-auto grayscale contrast-105" loading="lazy">
                    </div>
                </figure>
            `;
        }
        // Thanh điều khiển Audio cho các Part Listening (Part 1 - 4)
        let audioPlayerHtml = "";
        if (q.type === "ets2020-listening") {
            audioPlayerHtml = `
                <div class="bg-indigo-950 text-white p-4 rounded-xl mb-5 shadow-md">
                    <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <p class="font-extrabold">Audio gốc ETS TOEIC 2020</p>
                            <p class="mt-1 text-xs text-indigo-200">Bài nghe đầy đủ của Test ${String(exam.testId.split("-").pop()).padStart(2, "0")} • câu hỏi ${q.id}</p>
                        </div>
                        <a href="${this.escapeHtml(q.transcriptUrl)}" target="_blank" rel="noopener noreferrer" class="rounded-lg border border-white/20 px-3 py-2 text-xs font-bold text-amber-300 hover:bg-white/10">
                            <i class="fa-regular fa-file-pdf mr-1"></i>Mở transcript scan
                        </a>
                    </div>
                    <audio id="exam-ets2020-audio" controls preload="metadata" class="w-full" src="${this.escapeHtml(q.audioUrl)}">
                        Trình duyệt của bạn không hỗ trợ phát audio.
                    </audio>
                    <p class="mt-2 text-xs text-indigo-200">Audio là toàn bộ Part Listening, không phải clip riêng của câu này. Transcript PDF là bản scan.</p>
                </div>
            `;
        } else if (q.type === "listening") {
            const audioSrc = q.audioUrl ? this.escapeHtml(q.audioUrl) : "";
            audioPlayerHtml = `
                <div class="bg-indigo-950 text-white p-4 rounded-xl mb-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md">
                    <div class="flex-1 min-w-0">
                        ${audioSrc ? `
                            <p class="mb-2 text-xs font-extrabold uppercase tracking-wider text-amber-300">Audio câu ${q.id}</p>
                            <audio id="exam-audio-${q.id}" controls preload="metadata" class="w-full" src="${audioSrc}">
                                Trình duyệt của bạn không hỗ trợ phát audio.
                            </audio>
                        ` : `
                            <div class="flex items-center gap-3">
                                <button onclick="app.speakText('${this.escapeJsString(q.audioVoiceText)}')" class="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center gap-2 transition shrink-0">
                                    <i class="fa-solid fa-volume-high"></i> Phát Audio Câu Này
                                </button>
                                <button onclick="app.stopSpeech()" class="px-3 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition">
                                    <i class="fa-solid fa-stop"></i> Dừng
                                </button>
                                <div class="hidden sm:flex items-end gap-1 h-5 ml-2">
                                    <span class="wave-bar"></span><span class="wave-bar"></span><span class="wave-bar"></span><span class="wave-bar"></span>
                                </div>
                            </div>
                        `}
                    </div>
                    <div class="flex flex-wrap items-center gap-3 shrink-0">
                        ${(q.part === 1 || q.part === 2) ? `
                            <button onclick="app.toggleBlindListening()" class="text-xs px-2.5 py-1.5 rounded-lg border border-amber-300/40 text-amber-200 hover:bg-white/10 font-semibold transition">
                                <i class="fa-regular ${exam.showPart12Text ? 'fa-eye-slash' : 'fa-eye'} mr-1"></i> ${exam.showPart12Text ? 'Ẩn lời đáp án (Chuẩn ETS)' : 'Hiện lời đáp án (Hỗ trợ)'}
                            </button>
                        ` : ""}
                        <button onclick="document.getElementById('exam-audio-script').classList.toggle('hidden')" class="text-xs text-amber-300 hover:underline font-semibold shrink-0">
                            <i class="fa-regular fa-file-lines mr-1"></i> Hiện/Ẩn Transcript
                        </button>
                    </div>
                </div>
                <div id="exam-audio-script" class="hidden bg-amber-50 border border-amber-200 rounded-xl p-3.5 text-xs sm:text-sm text-slate-700 whitespace-pre-line mb-4">
                    <strong class="text-amber-900 block mb-1">Audio Script (Bản gỡ băng):</strong>${q.audioScript}
                </div>
            `;
        }

        // Đoạn văn cho Part 6, Part 7 hoặc bảng biểu đồ họa Part 3, 4
        let passageHtml = "";
        if (q.passageTitle || q.passageHtml) {
            let renderedPassageBody = q.passageHtml || "";
            if (q.part === 6 && renderedPassageBody) {
                renderedPassageBody = this.formatPart6PassageHtml(renderedPassageBody, q.id);
            }
            passageHtml = `
                <div class="mb-4">
                    ${q.passageTitle ? `<p class="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-neutral-900 mb-2">${q.passageTitle}</p>` : ""}
                    ${renderedPassageBody}
                </div>
            `;
        }

        // Chế độ ẩn chữ Part 1 & Part 2 giống hệt cuốn đề giấy ETS (trừ khi người học bật hỗ trợ)
        const isBlindEtsMode = (q.part === 1 || q.part === 2) && !exam.showPart12Text;
        const displayedQuestionText = isBlindEtsMode
            ? (q.part === 1
                ? `Question ${q.id}: Look at the picture and listen to the four statements. Choose the statement that best describes the picture.`
                : `Question ${q.id}: Mark your answer on your answer sheet.`)
            : q.questionText;

        // Các lựa chọn A, B, C, D
        const selectedKey = exam.userAnswers[q.id];
        const optionsHtml = q.options.map(opt => {
            const isSelected = selectedKey === opt.key;
            const btnStyle = isSelected
                ? "border-brand-600 bg-brand-50/80 ring-2 ring-brand-500/30 text-brand-950"
                : "border-slate-200 bg-white hover:border-brand-300 hover:bg-slate-50 text-slate-800";
            const circleStyle = isSelected
                ? "bg-brand-600 text-white border-brand-600"
                : "bg-slate-100 text-slate-700 border-slate-300";

            const optionLabel = isBlindEtsMode ? `(${opt.key})` : opt.text;

            return `
                <button onclick="app.selectExamOption(${q.id}, '${opt.key}')" class="w-full p-4 rounded-xl border-2 ${btnStyle} text-left transition flex items-center gap-3.5 group">
                    <span class="w-8 h-8 rounded-full border ${circleStyle} font-extrabold text-sm flex items-center justify-center shrink-0 transition">
                        ${opt.key}
                    </span>
                    <span class="text-sm sm:text-base font-semibold">${optionLabel}</span>
                </button>
            `;
        }).join("");

        // Bảng Palette 200 câu hỏi bên phải chia theo từng Part chuẩn phiếu trả lời ETS
        const partGroups = [
            { part: 1, title: "Part 1: Photographs (1–6)" },
            { part: 2, title: "Part 2: Question-Response (7–31)" },
            { part: 3, title: "Part 3: Conversations (32–70)" },
            { part: 4, title: "Part 4: Talks (71–100)" },
            { part: 5, title: "Part 5: Incomplete Sentences (101–130)" },
            { part: 6, title: "Part 6: Text Completion (131–146)" },
            { part: 7, title: "Part 7: Reading Comprehension (147–200)" }
        ];
        const paletteHtml = partGroups.map(group => {
            const itemsWithIdx = exam.questions
                .map((item, idx) => ({ item, idx }))
                .filter(entry => entry.item.part === group.part);
            if (!itemsWithIdx.length) return "";
            const buttons = itemsWithIdx.map(({ item, idx }) => {
                const isCurrent = idx === exam.currentIndex;
                const isAnswered = Boolean(exam.userAnswers[item.id]);
                const isFlagged = Boolean(exam.flaggedQuestions[item.id]);

                let cls = "bg-slate-100 text-slate-700 border-slate-200";
                if (isAnswered) cls = "bg-emerald-600 text-white border-emerald-600";
                if (isCurrent) cls += " ring-2 ring-offset-1 ring-brand-600 font-extrabold";

                return `
                    <button onclick="app.jumpToQuestion(${idx})" class="relative h-8 rounded-md border ${cls} text-[11px] font-bold flex items-center justify-center transition hover:scale-105">
                        ${item.id}
                        ${isFlagged ? `<span class="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-400 border border-white"></span>` : ""}
                    </button>
                `;
            }).join("");
            return `
                <div class="mb-3 last:mb-0">
                    <p class="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">${group.title}</p>
                    <div class="grid grid-cols-6 gap-1.5">${buttons}</div>
                </div>
            `;
        }).join("");

        container.innerHTML = `
            <div id="exam-room-focus-target" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <!-- Thanh trạng thái Phòng Thi -->
                <div class="bg-white rounded-2xl border border-slate-200 p-4 mb-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <span class="text-xs font-bold text-brand-600 uppercase">Phòng thi mô phỏng IIG / ETS (200 Câu Chuẩn Cấu Trúc Mới)</span>
                        <h2 class="text-base sm:text-lg font-extrabold text-slate-900">${exam.title}</h2>
                    </div>

                    <div class="flex items-center gap-3 sm:gap-5">
                        <div class="flex items-center gap-2 bg-slate-100 px-3.5 py-2 rounded-xl">
                            <i class="fa-regular fa-clock text-rose-600 font-bold"></i>
                            <span class="text-xs text-slate-500">Thời gian còn lại:</span>
                            <span id="exam-timer-display" class="font-mono font-extrabold text-base text-slate-900">${this.formatSeconds(exam.remainingSeconds)}</span>
                        </div>

                        <button onclick="app.submitExam(false)" class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm shadow-md shadow-emerald-600/20 transition flex items-center gap-2">
                            <i class="fa-solid fa-paper-plane"></i> Nộp bài & Chấm điểm (${answeredCount}/${totalQ})
                        </button>
                    </div>
                </div>

                <!-- Khu vực làm bài chính -->
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <!-- Cột Câu hỏi (8 cols) -->
                    <div class="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between">
                        <div>
                            <div class="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-slate-100">
                                <div class="flex items-center gap-2">
                                    <span class="px-3 py-1 rounded-lg bg-neutral-900 text-white font-extrabold text-xs">Question ${q.id} / ${totalQ}</span>
                                    <span class="text-xs sm:text-sm font-bold text-slate-700">${q.partName}</span>
                                </div>
                                <button onclick="app.toggleFlagQuestion(${q.id})" class="px-3 py-1.5 rounded-lg border ${exam.flaggedQuestions[q.id] ? 'bg-amber-100 border-amber-300 text-amber-800' : 'bg-slate-50 border-slate-200 text-slate-600'} text-xs font-bold transition">
                                    <i class="fa-solid fa-flag mr-1 ${exam.flaggedQuestions[q.id] ? 'text-amber-500' : ''}"></i> Đặt cờ xem lại
                                </button>
                            </div>

                            ${etsDirectionsHtml}
                            ${audioPlayerHtml}
                            ${visualIllustrationHtml}
                            ${passageHtml}

                            <h3 class="text-base sm:text-lg font-extrabold text-slate-900 mb-4">${displayedQuestionText}</h3>

                            <div class="space-y-3">
                                ${optionsHtml}
                            </div>
                        </div>

                        <!-- Điều hướng Câu trước / Câu tiếp -->
                        <div class="flex items-center justify-between pt-6 mt-8 border-t border-slate-100">
                            <button onclick="app.prevQuestion()" ${exam.currentIndex === 0 ? "disabled" : ""} class="px-4 py-2.5 rounded-xl border border-slate-200 font-bold text-xs sm:text-sm text-slate-700 hover:bg-slate-100 disabled:opacity-40 transition">
                                &larr; Câu trước
                            </button>
                            <span class="text-xs text-slate-400">Mẹo: Bạn có thể nộp bài bất cứ lúc nào để xem giải thích chi tiết</span>
                            ${exam.currentIndex < totalQ - 1
                                ? `<button onclick="app.nextQuestion()" class="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs sm:text-sm transition">
                                    Câu tiếp theo &rarr;
                                   </button>`
                                : `<button onclick="app.submitExam(false)" class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm transition">
                                    Hoàn thành & Chấm điểm <i class="fa-solid fa-check ml-1"></i>
                                   </button>`
                            }
                        </div>
                    </div>

                    <!-- Cột Bảng câu hỏi (Question Palette - 4 cols) -->
                    <div class="lg:col-span-4 space-y-4">
                        <div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                            <h4 class="font-extrabold text-sm text-slate-900 mb-3 flex items-center justify-between">
                                <span>Phiếu trả lời (Part 1 – Part 7)</span>
                                <span class="text-xs font-semibold text-emerald-600">Đã làm: ${answeredCount}/${totalQ}</span>
                            </h4>
                            <div class="max-h-[460px] overflow-y-auto pr-1 mb-4">
                                ${paletteHtml}
                            </div>
                            <div class="flex items-center justify-between text-[11px] text-slate-500 pt-3 border-t border-slate-100">
                                <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded bg-emerald-600 inline-block"></span> Đã chọn</span>
                                <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded bg-slate-200 inline-block"></span> Chưa làm</span>
                                <span class="flex items-center gap-1.5"><span class="w-3 h-3 rounded-full bg-amber-400 inline-block"></span> Đặt cờ</span>
                            </div>
                        </div>

                        <div class="bg-indigo-50 rounded-2xl border border-indigo-100 p-5 text-xs text-indigo-950 space-y-2">
                            <div class="font-extrabold text-sm flex items-center gap-1.5 text-indigo-900">
                                <i class="fa-solid fa-circle-info text-brand-600"></i> Cấu trúc Đề Thi Chuẩn ETS
                            </div>
                            <p>• <strong>Part 1 &amp; Part 2:</strong> Ẩn nội dung câu hỏi/đáp án trên đề giống hệt cuốn đề giấy ETS thật (bạn có thể bấm nút <em>"Hiện lời đáp án"</em> nếu muốn luyện tập).</p>
                            <p>• <strong>Part 3 &amp; Part 4:</strong> Tích hợp bảng biểu đồ họa (Visual Graphic) ở các nhóm câu cuối.</p>
                            <p>• <strong>Part 6 &amp; Part 7:</strong> Có câu điền nguyên câu vào đoạn văn (Sentence Insertion) và bộ 3 văn bản liên kết (Triple Passages Q186–200).</p>
                        </div>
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

    selectExamOption(questionId, key) {
        if (!this.state.activeExam) return;
        this.state.activeExam.userAnswers[questionId] = key;
        this.renderExamRoom(document.getElementById("app-main"));
    },

    toggleBlindListening() {
        if (!this.state.activeExam) return;
        this.state.activeExam.showPart12Text = !this.state.activeExam.showPart12Text;
        this.renderExamRoom(document.getElementById("app-main"));
    },

    toggleFlagQuestion(questionId) {
        if (!this.state.activeExam) return;
        this.state.activeExam.flaggedQuestions[questionId] = !this.state.activeExam.flaggedQuestions[questionId];
        this.renderExamRoom(document.getElementById("app-main"));
    },

    jumpToQuestion(index) {
        if (!this.state.activeExam) return;
        this.stopSpeech();
        this.state.activeExam.currentIndex = index;
        this.renderExamRoom(document.getElementById("app-main"));
    },

    prevQuestion() {
        if (!this.state.activeExam) return;
        if (this.state.activeExam.currentIndex > 0) {
            this.jumpToQuestion(this.state.activeExam.currentIndex - 1);
        }
    },

    nextQuestion() {
        if (!this.state.activeExam) return;
        if (this.state.activeExam.currentIndex < this.state.activeExam.questions.length - 1) {
            this.jumpToQuestion(this.state.activeExam.currentIndex + 1);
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
