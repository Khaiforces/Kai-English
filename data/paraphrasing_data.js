/**
 * DAUENGLISH - Trọn bộ 240 Cặp Paraphrasing & Synonyms TOEIC (20 Chủ đề)
 * Tổng hợp các cặp diễn đạt đồng nghĩa xuất hiện dày đặc trong đề ETS TOEIC Part 3, 4 & 7.
 * Đầy đủ 4 Units × 5 Lessons × 12 cặp = 240 cặp (para1 .. para240).
 * Lưu ý thiết kế: Mỗi câu ví dụ (example) đều chứa nguyên văn cụm `word` để chế độ "Điền từ theo ngữ cảnh" hoạt động chính xác.
 */

window.TOEIC_PARAPHRASING_TOPICS = [
    // ================= UNIT 1: OFFICE, HR & MEETINGS (LESSONS 01-05) =================
    {
        id: "para-lesson-01",
        unit: "Unit 1: Office, HR & Meetings",
        name: "Lesson 01: Recruitment, Hiring & Careers (Tuyển dụng & Sự nghiệp)",
        icon: "fa-user-tie",
        color: "rose",
        level: "Unit 1 • Office & HR",
        words: [
            {
                id: "para1",
                word: "applicant",
                paraphrase: "job candidate",
                phonetic: "/ˈæp.lɪ.kənt/",
                pos: "n.",
                meaning: "ứng viên xin việc",
                example: "Each applicant must submit an updated portfolio before Friday.",
                exampleVi: "Mỗi ứng viên phải nộp hồ sơ năng lực cập nhật trước thứ Sáu.",
                paraphraseExample: "Each job candidate must submit an updated portfolio before Friday."
            },
            {
                id: "para2",
                word: "vacancy",
                paraphrase: "job opening",
                phonetic: "/ˈveɪ.kən.si/",
                pos: "n.",
                meaning: "vị trí tuyển dụng đang trống",
                example: "Human resources posted a new vacancy in the accounting department.",
                exampleVi: "Phòng nhân sự đã đăng một vị trí tuyển dụng mới ở bộ phận kế toán.",
                paraphraseExample: "Human resources posted a new job opening in the accounting department."
            },
            {
                id: "para3",
                word: "recruit",
                paraphrase: "hire new staff",
                phonetic: "/rɪˈkruːt/",
                pos: "v.",
                meaning: "tuyển dụng nhân sự",
                example: "The branch plans to recruit twelve software engineers this quarter.",
                exampleVi: "Chi nhánh dự kiến tuyển dụng mười hai kỹ sư phần mềm trong quý này.",
                paraphraseExample: "The branch plans to hire new staff for twelve software engineering roles this quarter."
            },
            {
                id: "para4",
                word: "qualified",
                paraphrase: "eligible for the role",
                phonetic: "/ˈkwɒl.ɪ.faɪd/",
                pos: "adj.",
                meaning: "đủ năng lực, đủ điều kiện",
                example: "Only qualified professionals with five years of experience will be interviewed.",
                exampleVi: "Chỉ những chuyên viên đủ điều kiện có năm năm kinh nghiệm mới được phỏng vấn.",
                paraphraseExample: "Only professionals eligible for the role with five years of experience will be interviewed."
            },
            {
                id: "para5",
                word: "resume",
                paraphrase: "curriculum vitae",
                phonetic: "/ˈrez.juː.meɪ/",
                pos: "n.",
                meaning: "sơ yếu lý lịch, hồ sơ xin việc",
                example: "Please attach your resume when applying through the company portal.",
                exampleVi: "Vui lòng đính kèm sơ yếu lý lịch khi ứng tuyển qua cổng thông tin công ty.",
                paraphraseExample: "Please attach your curriculum vitae when applying through the company portal."
            },
            {
                id: "para6",
                word: "reference",
                paraphrase: "recommendation letter",
                phonetic: "/ˈref.ər.əns/",
                pos: "n.",
                meaning: "thư giới thiệu, người tham chiếu",
                example: "Finalists are asked to provide at least one professional reference.",
                exampleVi: "Các ứng viên vòng cuối được yêu cầu cung cấp ít nhất một thư giới thiệu chuyên môn.",
                paraphraseExample: "Finalists are asked to provide at least one recommendation letter."
            },
            {
                id: "para7",
                word: "prior experience",
                paraphrase: "previous work background",
                phonetic: "/ˈpraɪər ɪkˈspɪə.ri.əns/",
                pos: "n.",
                meaning: "kinh nghiệm làm việc trước đây",
                example: "No prior experience in hospitality is needed for this entry-level position.",
                exampleVi: "Không cần kinh nghiệm trước đây trong ngành khách sạn cho vị trí khởi điểm này.",
                paraphraseExample: "No previous work background in hospitality is needed for this entry-level position."
            },
            {
                id: "para8",
                word: "probation",
                paraphrase: "trial period",
                phonetic: "/prəˈbeɪ.ʃən/",
                pos: "n.",
                meaning: "thời gian thử việc",
                example: "Newly hired technicians complete a three-month probation before full benefits apply.",
                exampleVi: "Kỹ thuật viên mới tuyển hoàn tất ba tháng thử việc trước khi hưởng đầy đủ phúc lợi.",
                paraphraseExample: "Newly hired technicians complete a three-month trial period before full benefits apply."
            },
            {
                id: "para9",
                word: "promote",
                paraphrase: "advance to a higher rank",
                phonetic: "/prəˈməʊt/",
                pos: "v.",
                meaning: "thăng chức, đề bạt",
                example: "Management decided to promote Ms. Chen to senior operations director.",
                exampleVi: "Ban giám đốc quyết định thăng chức cho bà Chen lên giám đốc vận hành cấp cao.",
                paraphraseExample: "Management decided to advance Ms. Chen to a higher rank as operations director."
            },
            {
                id: "para10",
                word: "resign",
                paraphrase: "step down",
                phonetic: "/rɪˈzaɪn/",
                pos: "v.",
                meaning: "từ chức, xin nghỉ việc",
                example: "Mr. Park chose to resign after accepting an advisory role overseas.",
                exampleVi: "Ông Park chọn xin nghỉ việc sau khi nhận vai trò cố vấn ở nước ngoài.",
                paraphraseExample: "Mr. Park chose to step down after accepting an advisory role overseas."
            },
            {
                id: "para11",
                word: "retire",
                paraphrase: "leave the workforce",
                phonetic: "/rɪˈtaɪər/",
                pos: "v.",
                meaning: "nghỉ hưu",
                example: "Our chief accountant will retire at the end of next month.",
                exampleVi: "Kế toán trưởng của chúng tôi sẽ nghỉ hưu vào cuối tháng tới.",
                paraphraseExample: "Our chief accountant will leave the workforce at the end of next month."
            },
            {
                id: "para12",
                word: "replacement",
                paraphrase: "successor",
                phonetic: "/rɪˈpleɪs.mənt/",
                pos: "n.",
                meaning: "người kế nhiệm, người thay thế",
                example: "The board has already interviewed a strong replacement for the outgoing CEO.",
                exampleVi: "Hội đồng đã phỏng vấn một người thay thế sáng giá cho giám đốc điều hành sắp rời nhiệm.",
                paraphraseExample: "The board has already interviewed a strong successor for the outgoing CEO."
            }
        ]
    },
    {
        id: "para-lesson-02",
        unit: "Unit 1: Office, HR & Meetings",
        name: "Lesson 02: Workplace Policies & Management (Chính sách & Quản lý)",
        icon: "fa-building-shield",
        color: "pink",
        level: "Unit 1 • Office & HR",
        words: [
            {
                id: "para13",
                word: "mandatory",
                paraphrase: "required by rule",
                phonetic: "/ˈmæn.də.tər.i/",
                pos: "adj.",
                meaning: "bắt buộc theo quy định",
                example: "Wearing a security badge is mandatory inside all laboratory rooms.",
                exampleVi: "Đeo thẻ an ninh là bắt buộc bên trong mọi phòng thí nghiệm.",
                paraphraseExample: "Wearing a security badge is required by rule inside all laboratory rooms."
            },
            {
                id: "para14",
                word: "comply with",
                paraphrase: "adhere to",
                phonetic: "/kəmˈplaɪ wɪð/",
                pos: "v.",
                meaning: "tuân thủ theo",
                example: "All contractors must comply with local environmental safety standards.",
                exampleVi: "Mọi nhà thầu phải tuân thủ các tiêu chuẩn an toàn môi trường địa phương.",
                paraphraseExample: "All contractors must adhere to local environmental safety standards."
            },
            {
                id: "para15",
                word: "prohibit",
                paraphrase: "forbid strictly",
                phonetic: "/prəˈhɪb.ɪt/",
                pos: "v.",
                meaning: "nghiêm cấm",
                example: "Company guidelines prohibit staff from sharing internal passwords.",
                exampleVi: "Quy định công ty nghiêm cấm nhân viên chia sẻ mật khẩu nội bộ.",
                paraphraseExample: "Company guidelines forbid strictly staff from sharing internal passwords."
            },
            {
                id: "para16",
                word: "authorize",
                paraphrase: "grant official approval",
                phonetic: "/ˈɔː.θər.aɪz/",
                pos: "v.",
                meaning: "ủy quyền, phê duyệt chính thức",
                example: "Only department heads can authorize overtime hours during weekends.",
                exampleVi: "Chỉ trưởng bộ phận mới có thể phê duyệt giờ làm thêm vào cuối tuần.",
                paraphraseExample: "Only department heads can grant official approval for overtime hours during weekends."
            },
            {
                id: "para17",
                word: "supervise",
                paraphrase: "oversee",
                phonetic: "/ˈsuː.pə.vaɪz/",
                pos: "v.",
                meaning: "giám sát, trông coi",
                example: "Two team leads will supervise the night shift at the packaging plant.",
                exampleVi: "Hai trưởng nhóm sẽ giám sát ca đêm tại nhà máy đóng gói.",
                paraphraseExample: "Two team leads will oversee the night shift at the packaging plant."
            },
            {
                id: "para18",
                word: "delegate",
                paraphrase: "assign duties",
                phonetic: "/ˈdel.ɪ.ɡeɪt/",
                pos: "v.",
                meaning: "giao phó nhiệm vụ",
                example: "Effective managers delegate routine tasks to junior coordinators.",
                exampleVi: "Các quản lý hiệu quả giao phó công việc thường nhật cho điều phối viên trẻ.",
                paraphraseExample: "Effective managers assign duties of a routine nature to junior coordinators."
            },
            {
                id: "para19",
                word: "confidential",
                paraphrase: "strictly private",
                phonetic: "/ˌkɒn.fɪˈden.ʃəl/",
                pos: "adj.",
                meaning: "bảo mật, kín",
                example: "Client financial records remain confidential at all times.",
                exampleVi: "Hồ sơ tài chính của khách hàng luôn được giữ bảo mật mọi lúc.",
                paraphraseExample: "Client financial records remain strictly private at all times."
            },
            {
                id: "para20",
                word: "revise",
                paraphrase: "update and modify",
                phonetic: "/rɪˈvaɪz/",
                pos: "v.",
                meaning: "chỉnh sửa, rà soát lại",
                example: "The legal office will revise the employee handbook next month.",
                exampleVi: "Văn phòng pháp chế sẽ chỉnh sửa sổ tay nhân viên vào tháng tới.",
                paraphraseExample: "The legal office will update and modify the employee handbook next month."
            },
            {
                id: "para21",
                word: "implement",
                paraphrase: "put into effect",
                phonetic: "/ˈɪm.plɪ.ment/",
                pos: "v.",
                meaning: "triển khai, áp dụng",
                example: "We plan to implement the flexible work schedule starting Monday.",
                exampleVi: "Chúng tôi dự kiến triển khai lịch làm việc linh hoạt bắt đầu từ thứ Hai.",
                paraphraseExample: "We plan to put into effect the flexible work schedule starting Monday."
            },
            {
                id: "para22",
                word: "terminate",
                paraphrase: "end immediately",
                phonetic: "/ˈtɜː.mɪ.neɪt/",
                pos: "v.",
                meaning: "chấm dứt, kết thúc",
                example: "Either party may terminate the service agreement with thirty days notice.",
                exampleVi: "Một trong hai bên có thể chấm dứt hợp đồng dịch vụ với thông báo trước ba mươi ngày.",
                paraphraseExample: "Either party may end immediately the service agreement after thirty days notice."
            },
            {
                id: "para23",
                word: "exempt from",
                paraphrase: "excused from",
                phonetic: "/ɪɡˈzempt frɒm/",
                pos: "adj.",
                meaning: "được miễn khỏi",
                example: "Part-time interns are exempt from attending the executive briefing.",
                exampleVi: "Thực tập sinh bán thời gian được miễn tham dự buổi họp ban điều hành.",
                paraphraseExample: "Part-time interns are excused from attending the executive briefing."
            },
            {
                id: "para24",
                word: "personnel",
                paraphrase: "workforce",
                phonetic: "/ˌpɜː.sənˈel/",
                pos: "n.",
                meaning: "nhân sự, đội ngũ nhân viên",
                example: "Additional personnel were brought in to handle the seasonal rush.",
                exampleVi: "Nhân sự bổ sung đã được điều động để xử lý đợt cao điểm theo mùa.",
                paraphraseExample: "Additional workforce members were brought in to handle the seasonal rush."
            }
        ]
    },
    {
        id: "para-lesson-03",
        unit: "Unit 1: Office, HR & Meetings",
        name: "Lesson 03: Meetings, Schedules & Deadlines (Họp hành & Lịch trình)",
        icon: "fa-calendar-check",
        color: "fuchsia",
        level: "Unit 1 • Office & HR",
        words: [
            {
                id: "para25",
                word: "postpone",
                paraphrase: "put off until later",
                phonetic: "/pəʊstˈpəʊn/",
                pos: "v.",
                meaning: "hoãn lại sang thời điểm sau",
                example: "Due to flight delays, we must postpone the budget review until Thursday.",
                exampleVi: "Do trễ chuyến bay, chúng ta phải hoãn cuộc rà soát ngân sách sang thứ Năm.",
                paraphraseExample: "Due to flight delays, we must put off until later the budget review."
            },
            {
                id: "para26",
                word: "reschedule",
                paraphrase: "move to another time",
                phonetic: "/ˌriːˈʃed.juːl/",
                pos: "v.",
                meaning: "đổi lịch sang giờ/ngày khác",
                example: "Please call reception if you need to reschedule your afternoon appointment.",
                exampleVi: "Vui lòng gọi lễ tân nếu bạn cần đổi lịch cuộc hẹn buổi chiều.",
                paraphraseExample: "Please call reception if you need to move to another time your afternoon appointment."
            },
            {
                id: "para27",
                word: "cancel",
                paraphrase: "call off",
                phonetic: "/ˈkæn.səl/",
                pos: "v.",
                meaning: "hủy bỏ",
                example: "The organizer had to cancel the outdoor workshop because of heavy rain.",
                exampleVi: "Ban tổ chức buộc phải hủy buổi hội thảo ngoài trời vì mưa lớn.",
                paraphraseExample: "The organizer had to call off the outdoor workshop because of heavy rain."
            },
            {
                id: "para28",
                word: "agenda",
                paraphrase: "meeting outline",
                phonetic: "/əˈdʒen.də/",
                pos: "n.",
                meaning: "chương trình nghị sự, nội dung họp",
                example: "Ms. Sato distributed the agenda twenty minutes before the conference began.",
                exampleVi: "Bà Sato đã phát chương trình họp hai mươi phút trước khi hội nghị bắt đầu.",
                paraphraseExample: "Ms. Sato distributed the meeting outline twenty minutes before the conference began."
            },
            {
                id: "para29",
                word: "minutes",
                paraphrase: "written meeting record",
                phonetic: "/ˈmɪn.ɪts/",
                pos: "n.",
                meaning: "biên bản cuộc họp",
                example: "David took detailed minutes during the quarterly board session.",
                exampleVi: "David đã ghi biên bản chi tiết trong suốt phiên họp hội đồng quý.",
                paraphraseExample: "David kept a written meeting record during the quarterly board session."
            },
            {
                id: "para30",
                word: "attend",
                paraphrase: "be present at",
                phonetic: "/əˈtend/",
                pos: "v.",
                meaning: "tham dự, có mặt tại",
                example: "All branch managers are expected to attend the morning briefing.",
                exampleVi: "Mọi trưởng chi nhánh dự kiến sẽ tham dự buổi họp ngắn buổi sáng.",
                paraphraseExample: "All branch managers are expected to be present at the morning briefing."
            },
            {
                id: "para31",
                word: "punctual",
                paraphrase: "on time",
                phonetic: "/ˈpʌŋk.tʃu.əl/",
                pos: "adj.",
                meaning: "đúng giờ",
                example: "Clients appreciate vendors who remain punctual for every site visit.",
                exampleVi: "Khách hàng đánh giá cao những nhà cung cấp luôn đúng giờ trong mọi chuyến khảo sát.",
                paraphraseExample: "Clients appreciate vendors who arrive on time for every site visit."
            },
            {
                id: "para32",
                word: "ahead of schedule",
                paraphrase: "earlier than planned",
                phonetic: "/əˈhed əv ˈʃed.juːl/",
                pos: "phr.",
                meaning: "trước thời hạn dự kiến",
                example: "The renovation crew finished the lobby flooring ahead of schedule.",
                exampleVi: "Đội thi công cải tạo đã hoàn thành sàn sảnh chính trước thời hạn.",
                paraphraseExample: "The renovation crew finished the lobby flooring earlier than planned."
            },
            {
                id: "para33",
                word: "behind schedule",
                paraphrase: "running late",
                phonetic: "/bɪˈhaɪnd ˈʃed.juːl/",
                pos: "phr.",
                meaning: "chậm tiến độ",
                example: "Severe winter storms pushed the construction timeline behind schedule.",
                exampleVi: "Bão tuyết nghiêm trọng đã đẩy tiến độ xây dựng bị chậm so với kế hoạch.",
                paraphraseExample: "Severe winter storms left the construction timeline running late."
            },
            {
                id: "para34",
                word: "extend the deadline",
                paraphrase: "allow more time",
                phonetic: "/ɪkˈstend ðə ˈded.laɪn/",
                pos: "phr.",
                meaning: "gia hạn thời hạn nộp",
                example: "The committee agreed to extend the deadline for grant applications by one week.",
                exampleVi: "Ủy ban đồng ý gia hạn nộp hồ sơ tài trợ thêm một tuần.",
                paraphraseExample: "The committee agreed to allow more time for grant applications by one week."
            },
            {
                id: "para35",
                word: "briefly",
                paraphrase: "for a short while",
                phonetic: "/ˈbriːf.li/",
                pos: "adv.",
                meaning: "ngắn gọn, trong chốc lát",
                example: "The director stopped by briefly to greet our visiting partners.",
                exampleVi: "Giám đốc ghé qua trong chốc lát để chào hỏi các đối tác đến thăm.",
                paraphraseExample: "The director stopped by for a short while to greet our visiting partners."
            },
            {
                id: "para36",
                word: "conflict",
                paraphrase: "overlapping appointment",
                phonetic: "/ˈkɒn.flɪkt/",
                pos: "n.",
                meaning: "sự trùng lịch",
                example: "I have a scheduling conflict at three o'clock, so let us meet at four.",
                exampleVi: "Tôi bị trùng lịch lúc ba giờ, nên chúng ta hãy gặp lúc bốn giờ nhé.",
                paraphraseExample: "I have an overlapping appointment at three o'clock, so let us meet at four."
            }
        ]
    },
    {
        id: "para-lesson-04",
        unit: "Unit 1: Office, HR & Meetings",
        name: "Lesson 04: Announcements, Memos & Requests (Thông báo & Yêu cầu)",
        icon: "fa-bullhorn",
        color: "purple",
        level: "Unit 1 • Office & HR",
        words: [
            {
                id: "para37",
                word: "notify",
                paraphrase: "inform in advance",
                phonetic: "/ˈnəʊ.tɪ.faɪ/",
                pos: "v.",
                meaning: "thông báo cho ai biết",
                example: "Tenants should notify building management before moving large furniture.",
                exampleVi: "Người thuê cần thông báo cho ban quản lý tòa nhà trước khi chuyển nội thất lớn.",
                paraphraseExample: "Tenants should inform in advance building management before moving large furniture."
            },
            {
                id: "para38",
                word: "announce",
                paraphrase: "make a public statement",
                phonetic: "/əˈnaʊns/",
                pos: "v.",
                meaning: "công bố, thông báo chính thức",
                example: "Management will announce the merger details at tomorrow's assembly.",
                exampleVi: "Ban lãnh đạo sẽ công bố chi tiết việc sáp nhập tại buổi họp toàn thể ngày mai.",
                paraphraseExample: "Management will make a public statement on the merger details at tomorrow's assembly."
            },
            {
                id: "para39",
                word: "remind",
                paraphrase: "prompt someone to remember",
                phonetic: "/rɪˈmaɪnd/",
                pos: "v.",
                meaning: "nhắc nhở",
                example: "This memo serves to remind employees to submit expense receipts by Friday.",
                exampleVi: "Thông báo này nhằm nhắc nhở nhân viên nộp hóa đơn công tác trước thứ Sáu.",
                paraphraseExample: "This memo serves to prompt someone to remember to submit expense receipts by Friday."
            },
            {
                id: "para40",
                word: "inquire about",
                paraphrase: "ask for details on",
                phonetic: "/ɪnˈkwaɪər əˈbaʊt/",
                pos: "v.",
                meaning: "hỏi thăm, tìm hiểu thông tin về",
                example: "Customers frequently call to inquire about warranty coverage options.",
                exampleVi: "Khách hàng thường gọi điện để hỏi thông tin về các gói bảo hành.",
                paraphraseExample: "Customers frequently call to ask for details on warranty coverage options."
            },
            {
                id: "para41",
                word: "submit",
                paraphrase: "turn in",
                phonetic: "/səbˈmɪt/",
                pos: "v.",
                meaning: "nộp, đệ trình",
                example: "Interns must submit their weekly summaries to the coordinator.",
                exampleVi: "Thực tập sinh phải nộp báo cáo tóm tắt hằng tuần cho điều phối viên.",
                paraphraseExample: "Interns must turn in their weekly summaries to the coordinator."
            },
            {
                id: "para42",
                word: "attach",
                paraphrase: "include along with",
                phonetic: "/əˈtætʃ/",
                pos: "v.",
                meaning: "đính kèm theo",
                example: "Do not forget to attach the signed invoice to your reimbursement form.",
                exampleVi: "Đừng quên đính kèm hóa đơn đã ký vào biểu mẫu hoàn ứng.",
                paraphraseExample: "Do not forget to include along with your reimbursement form the signed invoice."
            },
            {
                id: "para43",
                word: "clarify",
                paraphrase: "explain more clearly",
                phonetic: "/ˈklær.ɪ.faɪ/",
                pos: "v.",
                meaning: "làm rõ, giải thích rõ thêm",
                example: "Could you clarify the delivery instructions listed on page three?",
                exampleVi: "Bạn có thể làm rõ hướng dẫn giao hàng được liệt kê ở trang ba không?",
                paraphraseExample: "Could you explain more clearly the delivery instructions listed on page three?"
            },
            {
                id: "para44",
                word: "confirm",
                paraphrase: "verify in writing",
                phonetic: "/kənˈfɜːm/",
                pos: "v.",
                meaning: "xác nhận lại",
                example: "Please reply by noon to confirm your seat for the leadership dinner.",
                exampleVi: "Vui lòng phản hồi trước trưa để xác nhận chỗ ngồi cho bữa tối lãnh đạo.",
                paraphraseExample: "Please reply by noon to verify in writing your seat for the leadership dinner."
            },
            {
                id: "para45",
                word: "acknowledge",
                paraphrase: "confirm receipt of",
                phonetic: "/əkˈnɒl.ɪdʒ/",
                pos: "v.",
                meaning: "xác nhận đã nhận được",
                example: "Our support desk sends an automated message to acknowledge each ticket.",
                exampleVi: "Bộ phận hỗ trợ gửi tin nhắn tự động để xác nhận đã nhận mỗi yêu cầu.",
                paraphraseExample: "Our support desk sends an automated message to confirm receipt of each ticket."
            },
            {
                id: "para46",
                word: "distribute",
                paraphrase: "hand out",
                phonetic: "/dɪˈstrɪb.juːt/",
                pos: "v.",
                meaning: "phân phát, phát ra",
                example: "Volunteers will distribute printed programs at the auditorium entrance.",
                exampleVi: "Tình nguyện viên sẽ phát tài liệu chương trình bản in tại lối vào hội trường.",
                paraphraseExample: "Volunteers will hand out printed programs at the auditorium entrance."
            },
            {
                id: "para47",
                word: "urgent",
                paraphrase: "requiring immediate attention",
                phonetic: "/ˈɜː.dʒənt/",
                pos: "adj.",
                meaning: "khẩn cấp, cần xử lý ngay",
                example: "Please forward any urgent client messages directly to the regional manager.",
                exampleVi: "Vui lòng chuyển tiếp ngay mọi tin nhắn khẩn của khách hàng cho quản lý khu vực.",
                paraphraseExample: "Please forward any client messages requiring immediate attention to the regional manager."
            },
            {
                id: "para48",
                word: "enclosed",
                paraphrase: "placed inside",
                phonetic: "/ɪnˈkləʊzd/",
                pos: "adj.",
                meaning: "được gửi kèm bên trong phong bì/thư",
                example: "The enclosed brochure outlines all membership tiers and discounts.",
                exampleVi: "Tài liệu gửi kèm bên trong trình bày mọi hạng thành viên và mức giảm giá.",
                paraphraseExample: "The brochure placed inside outlines all membership tiers and discounts."
            }
        ]
    },
    {
        id: "para-lesson-05",
        unit: "Unit 1: Office, HR & Meetings",
        name: "Lesson 05: Training, Performance & Awards (Đào tạo & Khen thưởng)",
        icon: "fa-award",
        color: "indigo",
        level: "Unit 1 • Office & HR",
        words: [
            {
                id: "para49",
                word: "seminar",
                paraphrase: "training workshop",
                phonetic: "/ˈsem.ɪ.nɑːr/",
                pos: "n.",
                meaning: "hội thảo chuyên đề, buổi tập huấn",
                example: "New sales associates attend a two-day seminar on negotiation skills.",
                exampleVi: "Nhân viên kinh doanh mới tham dự hội thảo hai ngày về kỹ năng đàm phán.",
                paraphraseExample: "New sales associates attend a two-day training workshop on negotiation skills."
            },
            {
                id: "para50",
                word: "mentor",
                paraphrase: "experienced advisor",
                phonetic: "/ˈmen.tɔːr/",
                pos: "n.",
                meaning: "người hướng dẫn chuyên môn",
                example: "Every junior analyst is paired with a mentor during their first year.",
                exampleVi: "Mỗi chuyên viên phân tích mới được ghép cặp với một người hướng dẫn trong năm đầu.",
                paraphraseExample: "Every junior analyst is paired with an experienced advisor during their first year."
            },
            {
                id: "para51",
                word: "evaluate",
                paraphrase: "assess performance",
                phonetic: "/ɪˈvæl.ju.eɪt/",
                pos: "v.",
                meaning: "đánh giá kết quả",
                example: "Supervisors evaluate quarterly goals with each staff member individually.",
                exampleVi: "Người giám sát đánh giá mục tiêu quý riêng với từng nhân viên.",
                paraphraseExample: "Supervisors assess performance against quarterly goals with each staff member."
            },
            {
                id: "para52",
                word: "recognition",
                paraphrase: "public appreciation",
                phonetic: "/ˌrek.əɡˈnɪʃ.ən/",
                pos: "n.",
                meaning: "sự ghi nhận, tuyên dương",
                example: "She received company recognition for reducing shipping errors by half.",
                exampleVi: "Cô ấy nhận được sự ghi nhận của công ty nhờ giảm một nửa lỗi giao hàng.",
                paraphraseExample: "She received public appreciation for reducing shipping errors by half."
            },
            {
                id: "para53",
                word: "incentive",
                paraphrase: "motivational bonus",
                phonetic: "/ɪnˈsen.tɪv/",
                pos: "n.",
                meaning: "chính sách khuyến khích, thưởng khích lệ",
                example: "The agency offered a cash incentive for exceeding annual targets.",
                exampleVi: "Công ty đưa ra khoản thưởng khích lệ bằng tiền mặt khi vượt chỉ tiêu năm.",
                paraphraseExample: "The agency offered a cash motivational bonus for exceeding annual targets."
            },
            {
                id: "para54",
                word: "proficient",
                paraphrase: "highly skilled",
                phonetic: "/prəˈfɪʃ.ənt/",
                pos: "adj.",
                meaning: "thành thạo, giỏi chuyên môn",
                example: "Candidates should be proficient in spreadsheet modeling and data visualization.",
                exampleVi: "Ứng viên cần thành thạo lập mô hình bảng tính và trực quan hóa dữ liệu.",
                paraphraseExample: "Candidates should be highly skilled in spreadsheet modeling and data visualization."
            },
            {
                id: "para55",
                word: "collaborate",
                paraphrase: "work together closely",
                phonetic: "/kəˈlæb.ə.reɪt/",
                pos: "v.",
                meaning: "cộng tác, phối hợp",
                example: "Designers and engineers collaborate closely on every product update.",
                exampleVi: "Nhà thiết kế và kỹ sư phối hợp chặt chẽ trong mỗi bản cập nhật sản phẩm.",
                paraphraseExample: "Designers and engineers work together closely on every product update."
            },
            {
                id: "para56",
                word: "productive",
                paraphrase: "efficient and fruitful",
                phonetic: "/prəˈdʌk.tɪv/",
                pos: "adj.",
                meaning: "năng suất, hiệu quả",
                example: "Clear agendas help keep Monday meetings short and productive.",
                exampleVi: "Chương trình họp rõ ràng giúp giữ các buổi họp thứ Hai ngắn gọn và hiệu quả.",
                paraphraseExample: "Clear agendas help keep Monday meetings short, efficient and fruitful."
            },
            {
                id: "para57",
                word: "dedication",
                paraphrase: "strong commitment",
                phonetic: "/ˌded.ɪˈkeɪ.ʃən/",
                pos: "n.",
                meaning: "sự tận tụy, cống hiến",
                example: "We thank Mr. Nguyen for twenty years of dedication to client care.",
                exampleVi: "Chúng tôi cảm ơn ông Nguyễn vì hai mươi năm tận tụy chăm sóc khách hàng.",
                paraphraseExample: "We thank Mr. Nguyen for twenty years of strong commitment to client care."
            },
            {
                id: "para58",
                word: "orient",
                paraphrase: "introduce to the workplace",
                phonetic: "/ˈɔː.ri.ent/",
                pos: "v.",
                meaning: "định hướng, hướng dẫn hòa nhập",
                example: "Human resources will orient new hires during the morning session.",
                exampleVi: "Phòng nhân sự sẽ định hướng cho nhân viên mới trong buổi sáng.",
                paraphraseExample: "Human resources will introduce to the workplace all new hires during the morning session."
            },
            {
                id: "para59",
                word: "accomplish",
                paraphrase: "complete successfully",
                phonetic: "/əˈkʌm.plɪʃ/",
                pos: "v.",
                meaning: "hoàn thành xuất sắc",
                example: "Small cross-functional teams often accomplish complex projects faster.",
                exampleVi: "Các nhóm liên phòng ban quy mô nhỏ thường hoàn thành dự án phức tạp nhanh hơn.",
                paraphraseExample: "Small cross-functional teams often complete successfully complex projects faster."
            },
            {
                id: "para60",
                word: "certificate",
                paraphrase: "official credential",
                phonetic: "/səˈtɪf.ɪ.kət/",
                pos: "n.",
                meaning: "chứng chỉ, giấy chứng nhận",
                example: "Participants earn a completion certificate after passing the final exam.",
                exampleVi: "Học viên nhận chứng chỉ hoàn thành sau khi vượt qua bài thi cuối khóa.",
                paraphraseExample: "Participants earn an official credential after passing the final exam."
            }
        ]
    },

    // ================= UNIT 2: BUSINESS, FINANCE & SALES (LESSONS 06-10) =================
    {
        id: "para-lesson-06",
        unit: "Unit 2: Business, Finance & Sales",
        name: "Lesson 06: Pricing, Discounts & Fees (Giá cả, Ưu đãi & Phí)",
        icon: "fa-tags",
        color: "rose",
        level: "Unit 2 • Finance & Sales",
        words: [
            {
                id: "para61",
                word: "complimentary",
                paraphrase: "free of charge",
                phonetic: "/ˌkɒm.plɪˈmen.tər.i/",
                pos: "adj.",
                meaning: "miễn phí, tặng kèm",
                example: "Hotel guests receive a complimentary breakfast buffet every morning.",
                exampleVi: "Khách lưu trú được phục vụ tiệc sáng miễn phí mỗi buổi sáng.",
                paraphraseExample: "Hotel guests receive a breakfast buffet free of charge every morning."
            },
            {
                id: "para62",
                word: "affordable",
                paraphrase: "reasonably priced",
                phonetic: "/əˈfɔː.də.bəl/",
                pos: "adj.",
                meaning: "giá cả phải chăng",
                example: "The café offers affordable lunch specials for nearby office workers.",
                exampleVi: "Quán cà phê có các suất ăn trưa giá phải chăng cho nhân viên văn phòng gần đó.",
                paraphraseExample: "The café offers reasonably priced lunch specials for nearby office workers."
            },
            {
                id: "para63",
                word: "discount",
                paraphrase: "price reduction",
                phonetic: "/ˈdɪs.kaʊnt/",
                pos: "n.",
                meaning: "khoản giảm giá, chiết khấu",
                example: "Subscribers enjoy a twenty percent discount on annual magazine renewals.",
                exampleVi: "Người đăng ký được giảm giá hai mươi phần trăm khi gia hạn tạp chí hằng năm.",
                paraphraseExample: "Subscribers enjoy a twenty percent price reduction on annual magazine renewals."
            },
            {
                id: "para64",
                word: "surcharge",
                paraphrase: "extra fee",
                phonetic: "/ˈsɜː.tʃɑːdʒ/",
                pos: "n.",
                meaning: "phụ phí phát sinh",
                example: "Orders under thirty dollars carry a small delivery surcharge.",
                exampleVi: "Các đơn hàng dưới ba mươi đô la chịu một khoản phụ phí giao hàng nhỏ.",
                paraphraseExample: "Orders under thirty dollars carry a small delivery extra fee."
            },
            {
                id: "para65",
                word: "waive",
                paraphrase: "drop the fee",
                phonetic: "/weɪv/",
                pos: "v.",
                meaning: "miễn (phí, điều kiện)",
                example: "The bank agreed to waive the monthly maintenance charge for student accounts.",
                exampleVi: "Ngân hàng đồng ý miễn phí duy trì hằng tháng cho tài khoản sinh viên.",
                paraphraseExample: "The bank agreed to drop the fee for monthly maintenance on student accounts."
            },
            {
                id: "para66",
                word: "quotation",
                paraphrase: "cost estimate",
                phonetic: "/kwəʊˈteɪ.ʃən/",
                pos: "n.",
                meaning: "báo giá chi tiết",
                example: "Please send a written quotation before our team begins the electrical work.",
                exampleVi: "Vui lòng gửi báo giá bằng văn bản trước khi đội của chúng tôi bắt đầu thi công điện.",
                paraphraseExample: "Please send a written cost estimate before our team begins the electrical work."
            },
            {
                id: "para67",
                word: "bargain",
                paraphrase: "great value deal",
                phonetic: "/ˈbɑː.ɡɪn/",
                pos: "n.",
                meaning: "món hời, mức giá rất tốt",
                example: "At half the retail rate, these office chairs are an absolute bargain.",
                exampleVi: "Với giá bằng một nửa giá bán lẻ, những chiếc ghế văn phòng này là một món hời.",
                paraphraseExample: "At half the retail rate, these office chairs are a great value deal."
            },
            {
                id: "para68",
                word: "wholesale",
                paraphrase: "bulk pricing",
                phonetic: "/ˈhəʊl.seɪl/",
                pos: "adj.",
                meaning: "bán sỉ, giá sỉ số lượng lớn",
                example: "Restaurants buy fresh coffee beans at wholesale rates from local roasters.",
                exampleVi: "Các nhà hàng mua hạt cà phê tươi theo giá sỉ từ nhà rang xay địa phương.",
                paraphraseExample: "Restaurants buy fresh coffee beans with bulk pricing from local roasters."
            },
            {
                id: "para69",
                word: "rebate",
                paraphrase: "partial cash back",
                phonetic: "/ˈriː.beɪt/",
                pos: "n.",
                meaning: "tiền hoàn lại sau mua hàng",
                example: "Buyers can claim a fifty-dollar rebate by registering their appliance online.",
                exampleVi: "Người mua có thể nhận khoản hoàn tiền năm mươi đô la khi đăng ký thiết bị trực tuyến.",
                paraphraseExample: "Buyers can claim fifty-dollar partial cash back by registering their appliance online."
            },
            {
                id: "para70",
                word: "overpriced",
                paraphrase: "excessively expensive",
                phonetic: "/ˌəʊ.vəˈpraɪst/",
                pos: "adj.",
                meaning: "định giá quá cao, đắt đỏ",
                example: "Several reviewers noted that the airport snacks felt overpriced.",
                exampleVi: "Nhiều người đánh giá nhận xét rằng đồ ăn nhẹ tại sân bay bị bán giá quá cao.",
                paraphraseExample: "Several reviewers noted that the airport snacks felt excessively expensive."
            },
            {
                id: "para71",
                word: "valid",
                paraphrase: "currently usable",
                phonetic: "/ˈvæl.ɪd/",
                pos: "adj.",
                meaning: "còn hiệu lực sử dụng",
                example: "This promotional coupon remains valid through the end of October.",
                exampleVi: "Phiếu khuyến mãi này còn hiệu lực đến hết tháng Mười.",
                paraphraseExample: "This promotional coupon remains currently usable through the end of October."
            },
            {
                id: "para72",
                word: "expire",
                paraphrase: "become invalid",
                phonetic: "/ɪkˈspaɪər/",
                pos: "v.",
                meaning: "hết hạn hiệu lực",
                example: "Unused gift vouchers will expire twelve months after the purchase date.",
                exampleVi: "Phiếu quà tặng chưa dùng sẽ hết hạn mười hai tháng sau ngày mua.",
                paraphraseExample: "Unused gift vouchers will become invalid twelve months after the purchase date."
            }
        ]
    },
    {
        id: "para-lesson-07",
        unit: "Unit 2: Business, Finance & Sales",
        name: "Lesson 07: Payments, Invoices & Budgets (Thanh toán & Ngân sách)",
        icon: "fa-file-invoice-dollar",
        color: "pink",
        level: "Unit 2 • Finance & Sales",
        words: [
            {
                id: "para73",
                word: "invoice",
                paraphrase: "itemized bill",
                phonetic: "/ˈɪn.vɔɪs/",
                pos: "n.",
                meaning: "hóa đơn thanh toán",
                example: "Accounting issued an electronic invoice immediately after shipment.",
                exampleVi: "Phòng kế toán đã xuất hóa đơn điện tử ngay sau khi giao hàng.",
                paraphraseExample: "Accounting issued an itemized bill immediately after shipment."
            },
            {
                id: "para74",
                word: "reimburse",
                paraphrase: "pay back expenses",
                phonetic: "/ˌriː.ɪmˈbɜːs/",
                pos: "v.",
                meaning: "hoàn trả chi phí",
                example: "The company will reimburse employees for train tickets during client visits.",
                exampleVi: "Công ty sẽ hoàn trả tiền vé tàu cho nhân viên trong các chuyến thăm khách hàng.",
                paraphraseExample: "The company will pay back expenses for train tickets during client visits."
            },
            {
                id: "para75",
                word: "overdue",
                paraphrase: "past the due date",
                phonetic: "/ˌəʊ.vəˈdjuː/",
                pos: "adj.",
                meaning: "quá hạn thanh toán",
                example: "Automated reminders go out whenever an account balance is overdue.",
                exampleVi: "Nhắc nhở tự động được gửi đi bất cứ khi nào số dư tài khoản bị quá hạn.",
                paraphraseExample: "Automated reminders go out whenever an account balance is past the due date."
            },
            {
                id: "para76",
                word: "settle",
                paraphrase: "pay in full",
                phonetic: "/ˈset.əl/",
                pos: "v.",
                meaning: "thanh toán dứt điểm",
                example: "Customers may settle their monthly statement online or at any branch.",
                exampleVi: "Khách hàng có thể thanh toán dứt điểm bảng kê hằng tháng trực tuyến hoặc tại chi nhánh.",
                paraphraseExample: "Customers may pay in full their monthly statement online or at any branch."
            },
            {
                id: "para77",
                word: "deposit",
                paraphrase: "upfront partial payment",
                phonetic: "/dɪˈpɒz.ɪt/",
                pos: "n.",
                meaning: "tiền đặt cọc",
                example: "Catering bookings require a twenty percent deposit at reservation.",
                exampleVi: "Đặt tiệc yêu cầu khoản tiền đặt cọc hai mươi phần trăm lúc đặt chỗ.",
                paraphraseExample: "Catering bookings require a twenty percent upfront partial payment at reservation."
            },
            {
                id: "para78",
                word: "installment",
                paraphrase: "scheduled partial payment",
                phonetic: "/ɪnˈstɔːl.mənt/",
                pos: "n.",
                meaning: "khoản trả góp theo kỳ",
                example: "Buyers can split the equipment cost into six monthly installment plans.",
                exampleVi: "Người mua có thể chia chi phí thiết bị thành sáu kỳ trả góp hằng tháng.",
                paraphraseExample: "Buyers can split the equipment cost into six monthly scheduled partial payment plans."
            },
            {
                id: "para79",
                word: "revenue",
                paraphrase: "total income",
                phonetic: "/ˈrev.ən.juː/",
                pos: "n.",
                meaning: "doanh thu",
                example: "Online subscription revenue grew eighteen percent in the third quarter.",
                exampleVi: "Doanh thu từ gói đăng ký trực tuyến tăng mười tám phần trăm trong quý ba.",
                paraphraseExample: "Online subscription total income grew eighteen percent in the third quarter."
            },
            {
                id: "para80",
                word: "expenditure",
                paraphrase: "total spending",
                phonetic: "/ɪkˈspen.dɪ.tʃər/",
                pos: "n.",
                meaning: "khoản chi tiêu, kinh phí",
                example: "Lower energy bills helped trim overall operating expenditure.",
                exampleVi: "Hóa đơn điện thấp hơn đã giúp cắt giảm tổng chi tiêu vận hành.",
                paraphraseExample: "Lower energy bills helped trim overall operating total spending."
            },
            {
                id: "para81",
                word: "allocate",
                paraphrase: "set aside funds",
                phonetic: "/ˈæl.ə.keɪt/",
                pos: "v.",
                meaning: "phân bổ ngân sách",
                example: "Executives plan to allocate more funding to cybersecurity upgrades.",
                exampleVi: "Ban điều hành dự định phân bổ thêm kinh phí cho việc nâng cấp an ninh mạng.",
                paraphraseExample: "Executives plan to set aside funds for cybersecurity upgrades."
            },
            {
                id: "para82",
                word: "audit",
                paraphrase: "financial inspection",
                phonetic: "/ˈɔː.dɪt/",
                pos: "n.",
                meaning: "kiểm toán tài chính",
                example: "An external firm conducts an annual audit of our branch ledgers.",
                exampleVi: "Một công ty độc lập tiến hành kiểm toán hằng năm sổ sách chi nhánh của chúng tôi.",
                paraphraseExample: "An external firm conducts an annual financial inspection of our branch ledgers."
            },
            {
                id: "para83",
                word: "profitable",
                paraphrase: "generating net gains",
                phonetic: "/ˈprɒf.ɪ.tə.bəl/",
                pos: "adj.",
                meaning: "sinh lời, có lãi",
                example: "Opening the downtown kiosk quickly proved profitable for the bakery.",
                exampleVi: "Việc mở quầy bán ở trung tâm nhanh chóng mang lại lợi nhuận cho tiệm bánh.",
                paraphraseExample: "Opening the downtown kiosk quickly proved to be generating net gains for the bakery."
            },
            {
                id: "para84",
                word: "receipt",
                paraphrase: "proof of purchase",
                phonetic: "/rɪˈsiːt/",
                pos: "n.",
                meaning: "biên lai mua hàng",
                example: "Please keep your original receipt in case an exchange is necessary.",
                exampleVi: "Vui lòng giữ lại biên lai gốc phòng trường hợp cần đổi hàng.",
                paraphraseExample: "Please keep your original proof of purchase in case an exchange is necessary."
            }
        ]
    },
    {
        id: "para-lesson-08",
        unit: "Unit 2: Business, Finance & Sales",
        name: "Lesson 08: Marketing, Sales & Competition (Tiếp thị & Bán hàng)",
        icon: "fa-chart-line",
        color: "fuchsia",
        level: "Unit 2 • Finance & Sales",
        words: [
            {
                id: "para85",
                word: "publicize",
                paraphrase: "advertise widely",
                phonetic: "/ˈpʌb.lɪ.saɪz/",
                pos: "v.",
                meaning: "quảng bá, tuyên truyền rộng rãi",
                example: "Social media campaigns help publicize our autumn clothing line.",
                exampleVi: "Các chiến dịch mạng xã hội giúp quảng bá dòng trang phục mùa thu của chúng tôi.",
                paraphraseExample: "Social media campaigns help advertise widely our autumn clothing line."
            },
            {
                id: "para86",
                word: "launch",
                paraphrase: "introduce to the market",
                phonetic: "/lɔːntʃ/",
                pos: "v.",
                meaning: "ra mắt thị trường",
                example: "The electronics maker will launch its lightweight tablet next spring.",
                exampleVi: "Hãng điện tử sẽ ra mắt mẫu máy tính bảng siêu nhẹ vào mùa xuân tới.",
                paraphraseExample: "The electronics maker will introduce to the market its lightweight tablet next spring."
            },
            {
                id: "para87",
                word: "merchandise",
                paraphrase: "retail goods",
                phonetic: "/ˈmɜː.tʃən.daɪz/",
                pos: "n.",
                meaning: "hàng hóa bày bán",
                example: "Store clerks rearrange seasonal merchandise near the front window.",
                exampleVi: "Nhân viên cửa hàng sắp xếp lại hàng hóa theo mùa gần cửa kính mặt tiền.",
                paraphraseExample: "Store clerks rearrange seasonal retail goods near the front window."
            },
            {
                id: "para88",
                word: "competitor",
                paraphrase: "rival business",
                phonetic: "/kəmˈpet.ɪ.tər/",
                pos: "n.",
                meaning: "đối thủ cạnh tranh",
                example: "Our closest competitor lowered shipping fees to attract online shoppers.",
                exampleVi: "Đối thủ gần nhất của chúng tôi đã giảm phí vận chuyển để thu hút người mua trực tuyến.",
                paraphraseExample: "Our closest rival business lowered shipping fees to attract online shoppers."
            },
            {
                id: "para89",
                word: "appeal to",
                paraphrase: "attract interest from",
                phonetic: "/əˈpiːl tuː/",
                pos: "v.",
                meaning: "thu hút, hấp dẫn đối tượng nào",
                example: "Compact packaging tends to appeal to frequent business travelers.",
                exampleVi: "Bao bì nhỏ gọn có xu hướng thu hút những người thường xuyên đi công tác.",
                paraphraseExample: "Compact packaging tends to attract interest from frequent business travelers."
            },
            {
                id: "para90",
                word: "boost",
                paraphrase: "increase significantly",
                phonetic: "/buːst/",
                pos: "v.",
                meaning: "thúc đẩy, tăng mạnh",
                example: "Weekend flash sales helped boost foot traffic at the mall branch.",
                exampleVi: "Các đợt giảm giá chớp nhoáng cuối tuần giúp tăng mạnh lượng khách đến chi nhánh trung tâm thương mại.",
                paraphraseExample: "Weekend flash sales helped increase significantly foot traffic at the mall branch."
            },
            {
                id: "para91",
                word: "survey",
                paraphrase: "customer questionnaire",
                phonetic: "/ˈsɜː.veɪ/",
                pos: "n.",
                meaning: "bảng khảo sát ý kiến",
                example: "After checkout, shoppers receive a brief survey about service quality.",
                exampleVi: "Sau khi thanh toán, người mua nhận được một khảo sát ngắn về chất lượng dịch vụ.",
                paraphraseExample: "After checkout, shoppers receive a brief customer questionnaire about service quality."
            },
            {
                id: "para92",
                word: "endorse",
                paraphrase: "publicly recommend",
                phonetic: "/ɪnˈdɔːs/",
                pos: "v.",
                meaning: "chứng thực, đại diện quảng bá",
                example: "Several national chefs endorse our nonstick cookware series.",
                exampleVi: "Nhiều đầu bếp nổi tiếng cả nước đại diện khuyên dùng dòng nồi chảo chống dính của chúng tôi.",
                paraphraseExample: "Several national chefs publicly recommend our nonstick cookware series."
            },
            {
                id: "para93",
                word: "exclusively",
                paraphrase: "solely and uniquely",
                phonetic: "/ɪkˈskluː.sɪv.li/",
                pos: "adv.",
                meaning: "độc quyền, chỉ dành riêng",
                example: "This collector edition is sold exclusively through our flagship website.",
                exampleVi: "Phiên bản sưu tầm này được bán độc quyền qua trang web chính thức của chúng tôi.",
                paraphraseExample: "This collector edition is sold solely and uniquely through our flagship website."
            },
            {
                id: "para94",
                word: "demand",
                paraphrase: "consumer interest",
                phonetic: "/dɪˈmɑːnd/",
                pos: "n.",
                meaning: "nhu cầu thị trường",
                example: "Strong demand for electric bikes kept local workshops busy all summer.",
                exampleVi: "Nhu cầu lớn đối với xe đạp điện khiến các xưởng địa phương bận rộn suốt mùa hè.",
                paraphraseExample: "Strong consumer interest for electric bikes kept local workshops busy all summer."
            },
            {
                id: "para95",
                word: "brochure",
                paraphrase: "informational booklet",
                phonetic: "/ˈbrəʊ.ʃər/",
                pos: "n.",
                meaning: "tờ gấp, sách nhỏ quảng cáo",
                example: "Pick up a free brochure at the reception counter for tour schedules.",
                exampleVi: "Hãy lấy một tờ rơi giới thiệu miễn phí tại quầy lễ tân để xem lịch trình tham quan.",
                paraphraseExample: "Pick up a free informational booklet at the reception counter for tour schedules."
            },
            {
                id: "para96",
                word: "brand loyalty",
                paraphrase: "repeat customer commitment",
                phonetic: "/brænd ˈlɔɪ.əl.ti/",
                pos: "n.",
                meaning: "sự trung thành với thương hiệu",
                example: "Consistent product quality builds lasting brand loyalty among families.",
                exampleVi: "Chất lượng sản phẩm ổn định tạo dựng lòng trung thành thương hiệu bền vững nơi các gia đình.",
                paraphraseExample: "Consistent product quality builds lasting repeat customer commitment among families."
            }
        ]
    },
    {
        id: "para-lesson-09",
        unit: "Unit 2: Business, Finance & Sales",
        name: "Lesson 09: Contracts, Agreements & Partners (Hợp đồng & Đối tác)",
        icon: "fa-handshake",
        color: "purple",
        level: "Unit 2 • Finance & Sales",
        words: [
            {
                id: "para97",
                word: "agreement",
                paraphrase: "signed contract",
                phonetic: "/əˈɡriː.mənt/",
                pos: "n.",
                meaning: "hợp đồng, thỏa thuận",
                example: "Both companies signed a two-year distribution agreement yesterday.",
                exampleVi: "Cả hai công ty đã ký một thỏa thuận phân phối hai năm vào hôm qua.",
                paraphraseExample: "Both companies executed a two-year signed contract yesterday."
            },
            {
                id: "para98",
                word: "negotiate",
                paraphrase: "discuss terms",
                phonetic: "/nɪˈɡəʊ.ʃi.eɪt/",
                pos: "v.",
                meaning: "đàm phán, thương lượng",
                example: "Procurement officers will negotiate bulk shipping rates with carriers.",
                exampleVi: "Chuyên viên thu mua sẽ đàm phán mức cước vận chuyển số lượng lớn với đơn vị vận tải.",
                paraphraseExample: "Procurement officers will discuss terms for bulk shipping rates with carriers."
            },
            {
                id: "para99",
                word: "renew",
                paraphrase: "extend the term of",
                phonetic: "/rɪˈnjuː/",
                pos: "v.",
                meaning: "gia hạn hợp đồng/thuê bao",
                example: "We decided to renew our office lease for another three years.",
                exampleVi: "Chúng tôi quyết định gia hạn hợp đồng thuê văn phòng thêm ba năm nữa.",
                paraphraseExample: "We decided to extend the term of our office lease for another three years."
            },
            {
                id: "para100",
                word: "clause",
                paraphrase: "contractual condition",
                phonetic: "/klɔːz/",
                pos: "n.",
                meaning: "điều khoản trong hợp đồng",
                example: "Please review the confidentiality clause on page four before signing.",
                exampleVi: "Vui lòng xem kỹ điều khoản bảo mật ở trang bốn trước khi ký.",
                paraphraseExample: "Please review the confidentiality contractual condition on page four before signing."
            },
            {
                id: "para101",
                word: "merge",
                paraphrase: "combine into one company",
                phonetic: "/mɜːdʒ/",
                pos: "v.",
                meaning: "sáp nhập doanh nghiệp",
                example: "Two regional banks agreed to merge in order to expand digital services.",
                exampleVi: "Hai ngân hàng khu vực đồng ý sáp nhập để mở rộng dịch vụ số.",
                paraphraseExample: "Two regional banks agreed to combine into one company to expand digital services."
            },
            {
                id: "para102",
                word: "collaborate with",
                paraphrase: "partner alongside",
                phonetic: "/kəˈlæb.ə.reɪt wɪð/",
                pos: "v.",
                meaning: "hợp tác với đối tác",
                example: "Our studio will collaborate with local architects on the museum wing.",
                exampleVi: "Xưởng thiết kế của chúng tôi sẽ hợp tác với các kiến trúc sư địa phương cho khu bảo tàng mới.",
                paraphraseExample: "Our studio will partner alongside local architects on the museum wing."
            },
            {
                id: "para103",
                word: "obligated",
                paraphrase: "legally bound",
                phonetic: "/ˈɒb.lɪ.ɡeɪ.tɪd/",
                pos: "adj.",
                meaning: "có nghĩa vụ ràng buộc",
                example: "Suppliers are obligated to report any material defects within 48 hours.",
                exampleVi: "Nhà cung cấp có nghĩa vụ báo cáo mọi lỗi vật liệu trong vòng 48 giờ.",
                paraphraseExample: "Suppliers are legally bound to report any material defects within 48 hours."
            },
            {
                id: "para104",
                word: "mutual",
                paraphrase: "shared by both sides",
                phonetic: "/ˈmjuː.tʃu.əl/",
                pos: "adj.",
                meaning: "lẫn nhau, song phương",
                example: "The settlement was reached through mutual consent during mediation.",
                exampleVi: "Thỏa thuận đạt được nhờ sự đồng thuận song phương trong quá trình hòa giải.",
                paraphraseExample: "The settlement was reached through consent shared by both sides during mediation."
            },
            {
                id: "para105",
                word: "draft",
                paraphrase: "preliminary version",
                phonetic: "/drɑːft/",
                pos: "n.",
                meaning: "bản thảo sơ bộ",
                example: "Legal counsel shared an initial draft of the licensing document.",
                exampleVi: "Cố vấn pháp lý đã chia sẻ bản thảo ban đầu của tài liệu cấp phép.",
                paraphraseExample: "Legal counsel shared an initial preliminary version of the licensing document."
            },
            {
                id: "para106",
                word: "representative",
                paraphrase: "authorized agent",
                phonetic: "/ˌrep.rɪˈzen.tə.tɪv/",
                pos: "n.",
                meaning: "người đại diện",
                example: "A regional representative will attend the trade summit on Friday.",
                exampleVi: "Một đại diện khu vực sẽ tham dự hội nghị thương mại vào thứ Sáu.",
                paraphraseExample: "An authorized agent from the region will attend the trade summit on Friday."
            },
            {
                id: "para107",
                word: "comply",
                paraphrase: "follow regulations",
                phonetic: "/kəmˈplaɪ/",
                pos: "v.",
                meaning: "chấp hành, làm đúng quy định",
                example: "Vendors must comply when customs officers request origin paperwork.",
                exampleVi: "Nhà cung cấp phải chấp hành khi hải quan yêu cầu giấy tờ xuất xứ.",
                paraphraseExample: "Vendors must follow regulations when customs officers request origin paperwork."
            },
            {
                id: "para108",
                word: "breach",
                paraphrase: "contract violation",
                phonetic: "/briːtʃ/",
                pos: "n.",
                meaning: "hành vi vi phạm hợp đồng",
                example: "Unauthorized disclosure of client data constitutes a serious breach.",
                exampleVi: "Tiết lộ trái phép dữ liệu khách hàng cấu thành một vi phạm nghiêm trọng.",
                paraphraseExample: "Unauthorized disclosure of client data constitutes a serious contract violation."
            }
        ]
    },
    {
        id: "para-lesson-10",
        unit: "Unit 2: Business, Finance & Sales",
        name: "Lesson 10: Growth, Expansion & Strategy (Tăng trưởng & Chiến lược)",
        icon: "fa-rocket",
        color: "indigo",
        level: "Unit 2 • Finance & Sales",
        words: [
            {
                id: "para109",
                word: "expand",
                paraphrase: "grow in scale",
                phonetic: "/ɪkˈspænd/",
                pos: "v.",
                meaning: "mở rộng quy mô",
                example: "The logistics firm intends to expand into three neighboring provinces.",
                exampleVi: "Công ty logistics dự định mở rộng sang ba tỉnh lân cận.",
                paraphraseExample: "The logistics firm intends to grow in scale across three neighboring provinces."
            },
            {
                id: "para110",
                word: "branch",
                paraphrase: "regional office",
                phonetic: "/brɑːntʃ/",
                pos: "n.",
                meaning: "chi nhánh địa phương",
                example: "Our newest branch opens next Tuesday near the central train station.",
                exampleVi: "Chi nhánh mới nhất của chúng tôi khai trương thứ Ba tới gần ga tàu trung tâm.",
                paraphraseExample: "Our newest regional office opens next Tuesday near the central train station."
            },
            {
                id: "para111",
                word: "relocate",
                paraphrase: "move to a new site",
                phonetic: "/ˌriː.ləʊˈkeɪt/",
                pos: "v.",
                meaning: "chuyển địa điểm, dời trụ sở",
                example: "The design studio will relocate to a larger warehouse district next fall.",
                exampleVi: "Xưởng thiết kế sẽ chuyển đến khu nhà kho rộng hơn vào mùa thu tới.",
                paraphraseExample: "The design studio will move to a new site in the warehouse district next fall."
            },
            {
                id: "para112",
                word: "acquire",
                paraphrase: "purchase ownership of",
                phonetic: "/əˈkwaɪər/",
                pos: "v.",
                meaning: "mua lại, thâu tóm",
                example: "Media Group plans to acquire a boutique publishing house this year.",
                exampleVi: "Tập đoàn Media dự định mua lại một nhà xuất bản chuyên biệt trong năm nay.",
                paraphraseExample: "Media Group plans to purchase ownership of a boutique publishing house this year."
            },
            {
                id: "para113",
                word: "forecast",
                paraphrase: "projected outlook",
                phonetic: "/ˈfɔː.kɑːst/",
                pos: "n.",
                meaning: "dự báo kinh doanh",
                example: "Analysts updated their annual sales forecast after strong spring orders.",
                exampleVi: "Các nhà phân tích đã cập nhật dự báo doanh số năm sau lượng đơn hàng mùa xuân khả quan.",
                paraphraseExample: "Analysts updated their annual sales projected outlook after strong spring orders."
            },
            {
                id: "para114",
                word: "initiative",
                paraphrase: "new strategic program",
                phonetic: "/ɪˈnɪʃ.ə.tɪv/",
                pos: "n.",
                meaning: "sáng kiến, chương trình mới",
                example: "The green packaging initiative cut plastic usage by forty percent.",
                exampleVi: "Chương trình bao bì xanh đã cắt giảm bốn mươi phần trăm lượng nhựa sử dụng.",
                paraphraseExample: "The green packaging new strategic program cut plastic usage by forty percent."
            },
            {
                id: "para115",
                word: "feasible",
                paraphrase: "practically achievable",
                phonetic: "/ˈfiː.zə.bəl/",
                pos: "adj.",
                meaning: "khả thi về mặt thực tế",
                example: "Engineers confirmed that solar rooftop panels are financially feasible.",
                exampleVi: "Kỹ sư xác nhận rằng lắp đặt tấm pin mặt trời trên mái là khả thi về tài chính.",
                paraphraseExample: "Engineers confirmed that solar rooftop panels are practically achievable financially."
            },
            {
                id: "para116",
                word: "streamline",
                paraphrase: "simplify the workflow",
                phonetic: "/ˈstriːm.laɪn/",
                pos: "v.",
                meaning: "tinh gọn quy trình",
                example: "Automated billing software helped streamline monthly client invoicing.",
                exampleVi: "Phần mềm lập hóa đơn tự động đã giúp tinh gọn quy trình xuất hóa đơn hằng tháng.",
                paraphraseExample: "Automated billing software helped simplify the workflow for monthly client invoicing."
            },
            {
                id: "para117",
                word: "outperform",
                paraphrase: "exceed expectations against",
                phonetic: "/ˌaʊt.pəˈfɔːm/",
                pos: "v.",
                meaning: "vượt trội hơn",
                example: "Smaller neighborhood stores continue to outperform flagship locations.",
                exampleVi: "Các cửa hàng khu dân cư quy mô nhỏ tiếp tục đạt hiệu quả vượt trội hơn cửa hàng lớn.",
                paraphraseExample: "Smaller neighborhood stores continue to exceed expectations against flagship locations."
            },
            {
                id: "para118",
                word: "venture",
                paraphrase: "business undertaking",
                phonetic: "/ˈven.tʃər/",
                pos: "n.",
                meaning: "dự án kinh doanh mạo hiểm",
                example: "Two former colleagues started a cloud-kitchen venture downtown.",
                exampleVi: "Hai đồng nghiệp cũ đã khởi động dự án bếp đám mây ở trung tâm thành phố.",
                paraphraseExample: "Two former colleagues started a cloud-kitchen business undertaking downtown."
            },
            {
                id: "para119",
                word: "milestone",
                paraphrase: "key achievement point",
                phonetic: "/ˈmaɪl.stəʊn/",
                pos: "n.",
                meaning: "cột mốc quan trọng",
                example: "Reaching one million active users marked a major milestone for the app.",
                exampleVi: "Đạt một triệu người dùng hoạt động đánh dấu cột mốc lớn cho ứng dụng.",
                paraphraseExample: "Reaching one million active users marked a key achievement point for the app."
            },
            {
                id: "para120",
                word: "sustainable",
                paraphrase: "environmentally responsible",
                phonetic: "/səˈsteɪ.nə.bəl/",
                pos: "adj.",
                meaning: "bền vững, thân thiện môi trường",
                example: "Consumers increasingly prefer brands using sustainable shipping materials.",
                exampleVi: "Người tiêu dùng ngày càng ưu tiên các thương hiệu dùng vật liệu đóng gói bền vững.",
                paraphraseExample: "Consumers increasingly prefer brands using environmentally responsible shipping materials."
            }
        ]
    },

    // ================= UNIT 3: OPERATIONS, ORDERS & FACILITIES (LESSONS 11-15) =================
    {
        id: "para-lesson-11",
        unit: "Unit 3: Operations, Orders & Facilities",
        name: "Lesson 11: Ordering, Shipping & Delivery (Đặt hàng & Giao nhận)",
        icon: "fa-truck-fast",
        color: "rose",
        level: "Unit 3 • Operations",
        words: [
            {
                id: "para121",
                word: "shipment",
                paraphrase: "dispatched goods",
                phonetic: "/ˈʃɪp.mənt/",
                pos: "n.",
                meaning: "lô hàng vận chuyển",
                example: "The morning shipment of ceramic tiles arrived without any breakage.",
                exampleVi: "Lô hàng gạch men buổi sáng đã tới nơi mà không có bất kỳ hư hỏng nào.",
                paraphraseExample: "The morning dispatched goods of ceramic tiles arrived without any breakage."
            },
            {
                id: "para122",
                word: "courier",
                paraphrase: "delivery carrier",
                phonetic: "/ˈkʊr.i.ər/",
                pos: "n.",
                meaning: "đơn vị / nhân viên giao phát nhanh",
                example: "An express courier picked up the signed contracts before noon.",
                exampleVi: "Một nhân viên chuyển phát nhanh đã đến nhận các hợp đồng đã ký trước trưa.",
                paraphraseExample: "An express delivery carrier picked up the signed contracts before noon."
            },
            {
                id: "para123",
                word: "dispatch",
                paraphrase: "send out promptly",
                phonetic: "/dɪˈspætʃ/",
                pos: "v.",
                meaning: "xuất kho, gửi đi",
                example: "Our fulfillment center can dispatch online orders within twenty-four hours.",
                exampleVi: "Trung tâm xử lý đơn hàng có thể xuất kho đơn trực tuyến trong vòng hai mươi bốn giờ.",
                paraphraseExample: "Our fulfillment center can send out promptly online orders within twenty-four hours."
            },
            {
                id: "para124",
                word: "in transit",
                paraphrase: "on the way",
                phonetic: "/ɪn ˈtræn.zɪt/",
                pos: "phr.",
                meaning: "đang trên đường vận chuyển",
                example: "According to the tracking page, your replacement monitor is currently in transit.",
                exampleVi: "Theo trang theo dõi đơn, màn hình thay thế của bạn hiện đang trên đường vận chuyển.",
                paraphraseExample: "According to the tracking page, your replacement monitor is currently on the way."
            },
            {
                id: "para125",
                word: "out of stock",
                paraphrase: "temporarily unavailable",
                phonetic: "/aʊt əv stɒk/",
                pos: "phr.",
                meaning: "tạm hết hàng trong kho",
                example: "Unfortunately, the wireless keyboard model is out of stock until Friday.",
                exampleVi: "Rất tiếc, mẫu bàn phím không dây đang tạm hết hàng cho đến thứ Sáu.",
                paraphraseExample: "Unfortunately, the wireless keyboard model is temporarily unavailable until Friday."
            },
            {
                id: "para126",
                word: "backorder",
                paraphrase: "pending restock request",
                phonetic: "/ˈbæk.ɔː.dər/",
                pos: "n.",
                meaning: "đơn đặt chờ hàng về",
                example: "Customers placed the popular espresso machine on backorder for May delivery.",
                exampleVi: "Khách hàng đã đặt chờ mẫu máy pha cà phê phổ biến để giao vào tháng Năm.",
                paraphraseExample: "Customers placed the popular espresso machine as a pending restock request for May."
            },
            {
                id: "para127",
                word: "fragile",
                paraphrase: "easily breakable",
                phonetic: "/ˈfrædʒ.aɪl/",
                pos: "adj.",
                meaning: "dễ vỡ, cần nhẹ tay",
                example: "Packers marked every crate containing glassware as fragile.",
                exampleVi: "Nhân viên đóng gói đã dán nhãn dễ vỡ cho mọi thùng chứa đồ thủy tinh.",
                paraphraseExample: "Packers marked every crate containing glassware as easily breakable."
            },
            {
                id: "para128",
                word: "expedite",
                paraphrase: "speed up delivery",
                phonetic: "/ˈek.spə.daɪt/",
                pos: "v.",
                meaning: "đẩy nhanh tiến độ giao",
                example: "Air freight was selected to expedite the urgent medical supplies.",
                exampleVi: "Vận tải hàng không được chọn để đẩy nhanh lô vật tư y tế khẩn cấp.",
                paraphraseExample: "Air freight was selected to speed up delivery of the urgent medical supplies."
            },
            {
                id: "para129",
                word: "recipient",
                paraphrase: "person receiving the parcel",
                phonetic: "/rɪˈsɪp.i.ənt/",
                pos: "n.",
                meaning: "người nhận hàng",
                example: "A signature from the recipient is required for high-value packages.",
                exampleVi: "Chữ ký của người nhận là bắt buộc đối với các kiện hàng giá trị cao.",
                paraphraseExample: "A signature from the person receiving the parcel is required for high-value packages."
            },
            {
                id: "para130",
                word: "tracking number",
                paraphrase: "shipment reference code",
                phonetic: "/ˈtræk.ɪŋ ˈnʌm.bər/",
                pos: "n.",
                meaning: "mã vận đơn theo dõi",
                example: "Check your confirmation email to find the parcel tracking number.",
                exampleVi: "Kiểm tra email xác nhận để tìm mã vận đơn theo dõi bưu kiện.",
                paraphraseExample: "Check your confirmation email to find the parcel shipment reference code."
            },
            {
                id: "para131",
                word: "customs",
                paraphrase: "border inspection",
                phonetic: "/ˈkʌs.təmz/",
                pos: "n.",
                meaning: "hải quan kiểm tra xuất nhập khẩu",
                example: "International parcels sometimes wait two days at customs before clearance.",
                exampleVi: "Bưu kiện quốc tế đôi khi phải chờ hai ngày ở hải quan trước khi thông quan.",
                paraphraseExample: "International parcels sometimes wait two days at border inspection before clearance."
            },
            {
                id: "para132",
                word: "verify the contents",
                paraphrase: "check the delivered items",
                phonetic: "/ˈver.ɪ.faɪ ðə ˈkɒn.tents/",
                pos: "phr.",
                meaning: "kiểm tra hàng bên trong kiện",
                example: "Warehouse clerks verify the contents of every pallet against the packing slip.",
                exampleVi: "Nhân viên kho kiểm tra hàng bên trong mỗi kiện so với phiếu đóng gói.",
                paraphraseExample: "Warehouse clerks check the delivered items of every pallet against the packing slip."
            }
        ]
    },
    {
        id: "para-lesson-12",
        unit: "Unit 3: Operations, Orders & Facilities",
        name: "Lesson 12: Inventory, Manufacturing & Quality (Kho bãi & Sản xuất)",
        icon: "fa-industry",
        color: "pink",
        level: "Unit 3 • Operations",
        words: [
            {
                id: "para133",
                word: "inventory",
                paraphrase: "stocked merchandise",
                phonetic: "/ˈɪn.vən.tər.i/",
                pos: "n.",
                meaning: "hàng tồn kho",
                example: "Store managers conduct a complete inventory count on the last Sunday of each quarter.",
                exampleVi: "Quản lý cửa hàng thực hiện kiểm kê toàn bộ hàng tồn kho vào Chủ nhật cuối mỗi quý.",
                paraphraseExample: "Store managers conduct a complete count of stocked merchandise on the last Sunday."
            },
            {
                id: "para134",
                word: "defective",
                paraphrase: "faulty or flawed",
                phonetic: "/dɪˈfek.tɪv/",
                pos: "adj.",
                meaning: "bị lỗi kỹ thuật, hư hỏng",
                example: "Inspectors pulled twelve defective circuit boards from the assembly batch.",
                exampleVi: "Thanh tra đã loại bỏ mười hai bảng mạch bị lỗi khỏi lô lắp ráp.",
                paraphraseExample: "Inspectors pulled twelve faulty or flawed circuit boards from the assembly batch."
            },
            {
                id: "para135",
                word: "assemble",
                paraphrase: "put together",
                phonetic: "/əˈsem.bəl/",
                pos: "v.",
                meaning: "lắp ráp các bộ phận",
                example: "Technicians assemble custom desktop computers inside our Austin facility.",
                exampleVi: "Kỹ thuật viên lắp ráp máy tính để bàn theo yêu cầu bên trong cơ sở ở Austin.",
                paraphraseExample: "Technicians put together custom desktop computers inside our Austin facility."
            },
            {
                id: "para136",
                word: "manufacture",
                paraphrase: "produce at a plant",
                phonetic: "/ˌmæn.jəˈfæk.tʃər/",
                pos: "v.",
                meaning: "sản xuất công nghiệp",
                example: "The company decided to manufacture aluminum frames closer to domestic buyers.",
                exampleVi: "Công ty quyết định sản xuất khung nhôm gần hơn với khách hàng nội địa.",
                paraphraseExample: "The company decided to produce at a plant aluminum frames closer to domestic buyers."
            },
            {
                id: "para137",
                word: "replenish",
                paraphrase: "restock supplies",
                phonetic: "/rɪˈplen.ɪʃ/",
                pos: "v.",
                meaning: "bổ sung, nạp đầy lại kho",
                example: "Night staff replenish display shelves before the store opens at eight.",
                exampleVi: "Nhân viên ca đêm bổ sung đầy các kệ trưng bày trước khi cửa hàng mở lúc tám giờ.",
                paraphraseExample: "Night staff restock supplies on display shelves before the store opens at eight."
            },
            {
                id: "para138",
                word: "durable",
                paraphrase: "built to last",
                phonetic: "/ˈdʒʊə.rə.bəl/",
                pos: "adj.",
                meaning: "bền chắc, sử dụng lâu dài",
                example: "Outdoor backpacks require durable zippers that resist heavy rain.",
                exampleVi: "Ba lô dã ngoại đòi hỏi khóa kéo bền chắc chống chịu được mưa lớn.",
                paraphraseExample: "Outdoor backpacks require zippers built to last that resist heavy rain."
            },
            {
                id: "para139",
                word: "malfunction",
                paraphrase: "stop working properly",
                phonetic: "/ˌmælˈfʌŋk.ʃən/",
                pos: "v.",
                meaning: "gặp trục trặc, hỏng hóc",
                example: "Sensors alert operators whenever conveyor motors begin to malfunction.",
                exampleVi: "Cảm biến cảnh báo người vận hành bất cứ khi nào động cơ băng chuyền bắt đầu trục trặc.",
                paraphraseExample: "Sensors alert operators whenever conveyor motors stop working properly."
            },
            {
                id: "para140",
                word: "inspect",
                paraphrase: "examine carefully",
                phonetic: "/ɪnˈspekt/",
                pos: "v.",
                meaning: "kiểm tra kỹ lưỡng",
                example: "Quality specialists inspect every stitched seam before packaging.",
                exampleVi: "Chuyên viên chất lượng kiểm tra kỹ mọi đường may trước khi đóng gói.",
                paraphraseExample: "Quality specialists examine carefully every stitched seam before packaging."
            },
            {
                id: "para141",
                word: "shortage",
                paraphrase: "insufficient supply",
                phonetic: "/ˈʃɔː.tɪdʒ/",
                pos: "n.",
                meaning: "sự thiếu hụt nguồn cung",
                example: "A global glass shortage slowed bottling schedules across the region.",
                exampleVi: "Tình trạng thiếu hụt thủy tinh toàn cầu làm chậm lịch đóng chai trong khu vực.",
                paraphraseExample: "A global glass insufficient supply slowed bottling schedules across the region."
            },
            {
                id: "para142",
                word: "storage",
                paraphrase: "warehouse space",
                phonetic: "/ˈstɔː.rɪdʒ/",
                pos: "n.",
                meaning: "không gian lưu trữ, kho chứa",
                example: "Seasonal decorations were moved into basement storage after January.",
                exampleVi: "Đồ trang trí theo mùa đã được chuyển xuống kho chứa tầng hầm sau tháng Một.",
                paraphraseExample: "Seasonal decorations were moved into basement warehouse space after January."
            },
            {
                id: "para143",
                word: "recall",
                paraphrase: "withdraw from sale",
                phonetic: "/rɪˈkɔːl/",
                pos: "v.",
                meaning: "thu hồi sản phẩm lỗi",
                example: "The automaker chose to recall early models to replace faulty brake sensors.",
                exampleVi: "Hãng xe quyết định thu hồi các mẫu đầu để thay cảm biến phanh lỗi.",
                paraphraseExample: "The automaker chose to withdraw from sale early models to replace faulty brake sensors."
            },
            {
                id: "para144",
                word: "specification",
                paraphrase: "technical requirement",
                phonetic: "/ˌspes.ɪ.fɪˈkeɪ.ʃən/",
                pos: "n.",
                meaning: "thông số kỹ thuật",
                example: "Each custom steel beam must match the engineer's exact specification.",
                exampleVi: "Mỗi dầm thép đặt làm riêng phải khớp đúng thông số kỹ thuật của kỹ sư.",
                paraphraseExample: "Each custom steel beam must match the engineer's exact technical requirement."
            }
        ]
    },
    {
        id: "para-lesson-13",
        unit: "Unit 3: Operations, Orders & Facilities",
        name: "Lesson 13: Maintenance, Repairs & Renovations (Bảo trì & Cải tạo)",
        icon: "fa-screwdriver-wrench",
        color: "fuchsia",
        level: "Unit 3 • Operations",
        words: [
            {
                id: "para145",
                word: "renovate",
                paraphrase: "remodel and modernize",
                phonetic: "/ˈren.ə.veɪt/",
                pos: "v.",
                meaning: "cải tạo, nâng cấp không gian",
                example: "City officials plan to renovate the historic library reading room this summer.",
                exampleVi: "Giới chức thành phố dự kiến cải tạo phòng đọc thư viện cổ vào mùa hè này.",
                paraphraseExample: "City officials plan to remodel and modernize the historic library reading room this summer."
            },
            {
                id: "para146",
                word: "out of order",
                paraphrase: "not functioning",
                phonetic: "/aʊt əv ˈɔː.dər/",
                pos: "phr.",
                meaning: "đang bị hỏng, ngừng hoạt động",
                example: "The elevator beside the east stairwell is temporarily out of order.",
                exampleVi: "Thang máy cạnh cầu thang bộ phía đông hiện đang tạm ngừng hoạt động.",
                paraphraseExample: "The elevator beside the east stairwell is temporarily not functioning."
            },
            {
                id: "para147",
                word: "maintenance",
                paraphrase: "routine upkeep",
                phonetic: "/ˈmeɪn.tən.əns/",
                pos: "n.",
                meaning: "công tác bảo trì định kỳ",
                example: "Scheduled maintenance on the cooling system will take place on Sunday.",
                exampleVi: "Công tác bảo trì định kỳ hệ thống làm mát sẽ diễn ra vào Chủ nhật.",
                paraphraseExample: "Scheduled routine upkeep on the cooling system will take place on Sunday."
            },
            {
                id: "para148",
                word: "repair",
                paraphrase: "fix the damage",
                phonetic: "/rɪˈpeər/",
                pos: "v.",
                meaning: "sửa chữa hỏng hóc",
                example: "A licensed plumber will arrive at nine to repair the leaking pipe.",
                exampleVi: "Một thợ sửa ống nước có chứng chỉ sẽ đến lúc chín giờ để sửa đường ống rò rỉ.",
                paraphraseExample: "A licensed plumber will arrive at nine to fix the damage on the leaking pipe."
            },
            {
                id: "para149",
                word: "install",
                paraphrase: "set up equipment",
                phonetic: "/ɪnˈstɔːl/",
                pos: "v.",
                meaning: "lắp đặt thiết bị",
                example: "Electricians will install energy-saving lighting across the third floor.",
                exampleVi: "Thợ điện sẽ lắp đặt hệ thống đèn tiết kiệm năng lượng khắp tầng ba.",
                paraphraseExample: "Electricians will set up equipment for energy-saving lighting across the third floor."
            },
            {
                id: "para150",
                word: "outage",
                paraphrase: "service interruption",
                phonetic: "/ˈaʊ.tɪdʒ/",
                pos: "n.",
                meaning: "sự cố mất điện / gián đoạn dịch vụ",
                example: "Backup generators kept hospital monitors running during the power outage.",
                exampleVi: "Máy phát điện dự phòng giúp màn hình bệnh viện hoạt động suốt sự cố mất điện.",
                paraphraseExample: "Backup generators kept hospital monitors running during the power service interruption."
            },
            {
                id: "para151",
                word: "restrict access",
                paraphrase: "close off an area",
                phonetic: "/rɪˈstrɪkt ˈæk.ses/",
                pos: "phr.",
                meaning: "hạn chế lối vào khu vực",
                example: "Safety cones restrict access to the freshly painted parking lane.",
                exampleVi: "Cọc tiêu an toàn hạn chế lối vào làn đỗ xe vừa mới sơn.",
                paraphraseExample: "Safety cones close off an area along the freshly painted parking lane."
            },
            {
                id: "para152",
                word: "detour",
                paraphrase: "alternate route",
                phonetic: "/ˈdiː.tʊər/",
                pos: "n.",
                meaning: "lối đi vòng thay thế",
                example: "Drivers must follow a marked detour while workers repave Oak Avenue.",
                exampleVi: "Tài xế phải đi theo lối vòng có biển chỉ dẫn trong khi công nhân trải nhựa lại đại lộ Oak.",
                paraphraseExample: "Drivers must follow a marked alternate route while workers repave Oak Avenue."
            },
            {
                id: "para153",
                word: "inspect the premises",
                paraphrase: "check the building",
                phonetic: "/ɪnˈspekt ðə ˈprem.ɪ.sɪz/",
                pos: "phr.",
                meaning: "kiểm tra cơ sở vật chất tòa nhà",
                example: "Fire marshals inspect the premises twice each year for safety compliance.",
                exampleVi: "Cán bộ phòng cháy kiểm tra tòa nhà hai lần mỗi năm để đảm bảo tuân thủ an toàn.",
                paraphraseExample: "Fire marshals check the building twice each year for safety compliance."
            },
            {
                id: "para154",
                word: "vacate",
                paraphrase: "clear out of",
                phonetic: "/veɪˈkeɪt/",
                pos: "v.",
                meaning: "rời khỏi, dọn trống khu vực",
                example: "Staff must vacate the north wing by six so carpet cleaners can work.",
                exampleVi: "Nhân viên phải rời khỏi khu cánh bắc trước sáu giờ để đội giặt thảm làm việc.",
                paraphraseExample: "Staff must clear out of the north wing by six so carpet cleaners can work."
            },
            {
                id: "para155",
                word: "demolish",
                paraphrase: "tear down",
                phonetic: "/dɪˈmɒl.ɪʃ/",
                pos: "v.",
                meaning: "phá dỡ công trình cũ",
                example: "Contractors will demolish the old annex before building the new garage.",
                exampleVi: "Nhà thầu sẽ phá dỡ khu nhà phụ cũ trước khi xây bãi đỗ xe mới.",
                paraphraseExample: "Contractors will tear down the old annex before building the new garage."
            },
            {
                id: "para156",
                word: "noise disturbance",
                paraphrase: "loud construction sound",
                phonetic: "/nɔɪz dɪˈstɜː.bəns/",
                pos: "n.",
                meaning: "tiếng ồn gây phiền nhiễu",
                example: "We apologize for any noise disturbance caused by drilling this afternoon.",
                exampleVi: "Chúng tôi xin lỗi vì bất kỳ tiếng ồn nào do việc khoan đục chiều nay gây ra.",
                paraphraseExample: "We apologize for any loud construction sound caused by drilling this afternoon."
            }
        ]
    },
    {
        id: "para-lesson-14",
        unit: "Unit 3: Operations, Orders & Facilities",
        name: "Lesson 14: IT, Software & Technical Support (CNTT & Phần mềm)",
        icon: "fa-laptop-code",
        color: "purple",
        level: "Unit 3 • Operations",
        words: [
            {
                id: "para157",
                word: "upgrade",
                paraphrase: "install a newer version",
                phonetic: "/ʌpˈɡreɪd/",
                pos: "v.",
                meaning: "nâng cấp hệ thống / phần mềm",
                example: "IT staff will upgrade all office workstations to the latest operating system.",
                exampleVi: "Nhân viên CNTT sẽ nâng cấp toàn bộ máy trạm văn phòng lên hệ điều hành mới nhất.",
                paraphraseExample: "IT staff will install a newer version on all office workstations."
            },
            {
                id: "para158",
                word: "compatible",
                paraphrase: "able to work together",
                phonetic: "/kəmˈpæt.ə.bəl/",
                pos: "adj.",
                meaning: "tương thích với thiết bị khác",
                example: "Make sure the wireless adapter is compatible with your laptop model.",
                exampleVi: "Hãy đảm bảo bộ thu không dây tương thích với mẫu máy tính xách tay của bạn.",
                paraphraseExample: "Make sure the wireless adapter is able to work together with your laptop model."
            },
            {
                id: "para159",
                word: "glitch",
                paraphrase: "minor software bug",
                phonetic: "/ɡlɪtʃ/",
                pos: "n.",
                meaning: "lỗi kỹ thuật nhỏ",
                example: "A brief glitch prevented users from downloading PDF invoices last night.",
                exampleVi: "Một lỗi nhỏ thoáng qua đã khiến người dùng không thể tải hóa đơn PDF tối qua.",
                paraphraseExample: "A brief minor software bug prevented users from downloading PDF invoices last night."
            },
            {
                id: "para160",
                word: "troubleshoot",
                paraphrase: "diagnose technical issues",
                phonetic: "/ˈtrʌb.əl.ʃuːt/",
                pos: "v.",
                meaning: "khắc phục sự cố kỹ thuật",
                example: "Remote agents can troubleshoot printer connection errors within minutes.",
                exampleVi: "Nhân viên hỗ trợ từ xa có thể khắc phục lỗi kết nối máy in trong vài phút.",
                paraphraseExample: "Remote agents can diagnose technical issues with printer connections within minutes."
            },
            {
                id: "para161",
                word: "restore",
                paraphrase: "bring back to normal",
                phonetic: "/rɪˈstɔːr/",
                pos: "v.",
                meaning: "khôi phục dữ liệu / hoạt động",
                example: "Engineers worked overnight to restore cloud access for all branches.",
                exampleVi: "Các kỹ sư đã làm việc xuyên đêm để khôi phục quyền truy cập đám mây cho mọi chi nhánh.",
                paraphraseExample: "Engineers worked overnight to bring back to normal cloud access for all branches."
            },
            {
                id: "para162",
                word: "back up",
                paraphrase: "save a duplicate copy",
                phonetic: "/bæk ʌp/",
                pos: "v.",
                meaning: "sao lưu dữ liệu",
                example: "Remember to back up project folders before replacing your hard drive.",
                exampleVi: "Hãy nhớ sao lưu các thư mục dự án trước khi thay ổ cứng.",
                paraphraseExample: "Remember to save a duplicate copy of project folders before replacing your hard drive."
            },
            {
                id: "para163",
                word: "credentials",
                paraphrase: "login details",
                phonetic: "/krɪˈden.ʃəlz/",
                pos: "n.",
                meaning: "thông tin đăng nhập / xác thực",
                example: "Never enter your banking credentials on an unverified public computer.",
                exampleVi: "Không bao giờ nhập thông tin đăng nhập ngân hàng trên máy tính công cộng chưa xác thực.",
                paraphraseExample: "Never enter your banking login details on an unverified public computer."
            },
            {
                id: "para164",
                word: "obsolete",
                paraphrase: "outdated and no longer used",
                phonetic: "/ˌɒb.səˈliːt/",
                pos: "adj.",
                meaning: "lỗi thời, ngưng hỗ trợ",
                example: "Paper punch cards became obsolete once digital badges were introduced.",
                exampleVi: "Thẻ chấm công giấy trở nên lỗi thời ngay khi thẻ từ kỹ thuật số được áp dụng.",
                paraphraseExample: "Paper punch cards became outdated and no longer used once digital badges were introduced."
            },
            {
                id: "para165",
                word: "user-friendly",
                paraphrase: "easy to operate",
                phonetic: "/ˌjuː.zəˈfrend.li/",
                pos: "adj.",
                meaning: "thân thiện với người dùng, dễ thao tác",
                example: "Clients praised the app's clean layout and user-friendly dashboard.",
                exampleVi: "Khách hàng khen ngợi bố cục gọn gàng và bảng điều khiển dễ dùng của ứng dụng.",
                paraphraseExample: "Clients praised the app's clean layout and dashboard that is easy to operate."
            },
            {
                id: "para166",
                word: "automate",
                paraphrase: "run without manual input",
                phonetic: "/ˈɔː.tə.meɪt/",
                pos: "v.",
                meaning: "tự động hóa quy trình",
                example: "Scripts help our analytics team automate weekly performance reports.",
                exampleVi: "Các tập lệnh giúp nhóm phân tích tự động hóa báo cáo hiệu suất hằng tuần.",
                paraphraseExample: "Scripts help our analytics team run without manual input weekly performance reports."
            },
            {
                id: "para167",
                word: "restrict",
                paraphrase: "limit permissions",
                phonetic: "/rɪˈstrɪkt/",
                pos: "v.",
                meaning: "giới hạn quyền truy cập",
                example: "Administrators restrict download permissions on confidential research files.",
                exampleVi: "Quản trị viên giới hạn quyền tải xuống đối với các tệp nghiên cứu mật.",
                paraphraseExample: "Administrators limit permissions for downloads on confidential research files."
            },
            {
                id: "para168",
                word: "manual",
                paraphrase: "instruction guide",
                phonetic: "/ˈmæn.ju.əl/",
                pos: "n.",
                meaning: "sách hướng dẫn sử dụng",
                example: "You can download a digital manual from the manufacturer's support portal.",
                exampleVi: "Bạn có thể tải sách hướng dẫn bản số từ cổng hỗ trợ của nhà sản xuất.",
                paraphraseExample: "You can download a digital instruction guide from the manufacturer's support portal."
            }
        ]
    },
    {
        id: "para-lesson-15",
        unit: "Unit 3: Operations, Orders & Facilities",
        name: "Lesson 15: Customer Service, Complaints & Refunds (CSKH & Hoàn tiền)",
        icon: "fa-headset",
        color: "indigo",
        level: "Unit 3 • Operations",
        words: [
            {
                id: "para169",
                word: "refund",
                paraphrase: "return the money",
                phonetic: "/ˈriː.fʌnd/",
                pos: "n.",
                meaning: "khoản tiền hoàn lại",
                example: "Passengers whose flights are canceled receive a full refund within five days.",
                exampleVi: "Hành khách bị hủy chuyến sẽ nhận khoản hoàn tiền đầy đủ trong vòng năm ngày.",
                paraphraseExample: "Passengers whose flights are canceled have the company return the money within five days."
            },
            {
                id: "para170",
                word: "exchange",
                paraphrase: "swap for another item",
                phonetic: "/ɪksˈtʃeɪndʒ/",
                pos: "v.",
                meaning: "đổi sang sản phẩm khác",
                example: "Shoppers may exchange unworn shoes for a different size within thirty days.",
                exampleVi: "Người mua có thể đổi giày chưa qua sử dụng sang cỡ khác trong vòng ba mươi ngày.",
                paraphraseExample: "Shoppers may swap for another item any unworn shoes within thirty days."
            },
            {
                id: "para171",
                word: "dissatisfied",
                paraphrase: "unhappy with service",
                phonetic: "/dɪsˈsæt.ɪs.faɪd/",
                pos: "adj.",
                meaning: "không hài lòng",
                example: "Any customer dissatisfied with the installation can request a follow-up visit.",
                exampleVi: "Bất kỳ khách hàng nào không hài lòng với việc lắp đặt đều có thể yêu cầu kỹ thuật viên quay lại.",
                paraphraseExample: "Any customer unhappy with service during installation can request a follow-up visit."
            },
            {
                id: "para172",
                word: "resolve",
                paraphrase: "settle a problem",
                phonetic: "/rɪˈzɒlv/",
                pos: "v.",
                meaning: "giải quyết vấn đề ổn thỏa",
                example: "Our support team aims to resolve billing errors on the first phone call.",
                exampleVi: "Đội ngũ hỗ trợ hướng tới giải quyết sai sót hóa đơn ngay trong cuộc gọi đầu tiên.",
                paraphraseExample: "Our support team aims to settle a problem with billing on the first phone call."
            },
            {
                id: "para173",
                word: "compensate",
                paraphrase: "make up for loss",
                phonetic: "/ˈkɒm.pən.seɪt/",
                pos: "v.",
                meaning: "đền bù, bồi thường",
                example: "The hotel offered meal vouchers to compensate guests for the noisy elevator.",
                exampleVi: "Khách sạn tặng phiếu ăn để đền bù cho khách vì thang máy gây ồn.",
                paraphraseExample: "The hotel offered meal vouchers to make up for loss of comfort from the noisy elevator."
            },
            {
                id: "para174",
                word: "warranty",
                paraphrase: "repair guarantee",
                phonetic: "/ˈwɒr.ən.ti/",
                pos: "n.",
                meaning: "chính sách bảo hành",
                example: "Every kitchen blender includes a two-year manufacturer warranty.",
                exampleVi: "Mỗi máy xay sinh tố đều đi kèm bảo hành hai năm từ nhà sản xuất.",
                paraphraseExample: "Every kitchen blender includes a two-year manufacturer repair guarantee."
            },
            {
                id: "para175",
                word: "courteous",
                paraphrase: "polite and respectful",
                phonetic: "/ˈkɜː.ti.əs/",
                pos: "adj.",
                meaning: "lịch sự, nhã nhặn",
                example: "Patients commended the clinic receptionists for their courteous attitude.",
                exampleVi: "Bệnh nhân khen ngợi các lễ tân phòng khám vì thái độ nhã nhặn.",
                paraphraseExample: "Patients commended the clinic receptionists for their polite and respectful attitude."
            },
            {
                id: "para176",
                word: "feedback",
                paraphrase: "customer comments",
                phonetic: "/ˈfiːd.bæk/",
                pos: "n.",
                meaning: "ý kiến phản hồi",
                example: "We rely on honest feedback from diners to refine our seasonal menu.",
                exampleVi: "Chúng tôi dựa vào phản hồi chân thành từ thực khách để hoàn thiện thực đơn theo mùa.",
                paraphraseExample: "We rely on honest customer comments from diners to refine our seasonal menu."
            },
            {
                id: "para177",
                word: "inconvenience",
                paraphrase: "trouble or disruption",
                phonetic: "/ˌɪn.kənˈviː.ni.əns/",
                pos: "n.",
                meaning: "sự bất tiện",
                example: "Please accept our sincere apology for the inconvenience during roadwork.",
                exampleVi: "Xin vui lòng chấp nhận lời xin lỗi chân thành vì sự bất tiện trong thời gian làm đường.",
                paraphraseExample: "Please accept our sincere apology for the trouble or disruption during roadwork."
            },
            {
                id: "para178",
                word: "promptly",
                paraphrase: "without delay",
                phonetic: "/ˈprɒmpt.li/",
                pos: "adv.",
                meaning: "nhanh chóng, kịp thời",
                example: "Our technicians respond promptly to emergency heating requests.",
                exampleVi: "Kỹ thuật viên của chúng tôi phản hồi nhanh chóng các yêu cầu sửa máy sưởi khẩn cấp.",
                paraphraseExample: "Our technicians respond without delay to emergency heating requests."
            },
            {
                id: "para179",
                word: "assist",
                paraphrase: "help out",
                phonetic: "/əˈsɪst/",
                pos: "v.",
                meaning: "hỗ trợ, giúp đỡ",
                example: "Bilingual staff are available at Gate 4 to assist international travelers.",
                exampleVi: "Nhân viên song ngữ có mặt tại Cổng 4 để hỗ trợ hành khách quốc tế.",
                paraphraseExample: "Bilingual staff are available at Gate 4 to help out international travelers."
            },
            {
                id: "para180",
                word: "eligible",
                paraphrase: "qualifying for benefits",
                phonetic: "/ˈel.ɪ.dʒə.bəl/",
                pos: "adj.",
                meaning: "đủ điều kiện hưởng quyền lợi",
                example: "Gold members are eligible for priority boarding on all domestic routes.",
                exampleVi: "Hội viên hạng Vàng đủ điều kiện lên máy bay ưu tiên trên mọi đường bay nội địa.",
                paraphraseExample: "Gold members are qualifying for benefits like priority boarding on all domestic routes."
            }
        ]
    },

    // ================= UNIT 4: TRAVEL, EVENTS & ETS PART 7 TRAPS (LESSONS 16-20) =================
    {
        id: "para-lesson-16",
        unit: "Unit 4: Travel, Events & ETS Part 7 Traps",
        name: "Lesson 16: Travel, Flights & Accommodations (Công tác & Lưu trú)",
        icon: "fa-plane-departure",
        color: "rose",
        level: "Unit 4 • Travel & Events",
        words: [
            {
                id: "para181",
                word: "itinerary",
                paraphrase: "travel schedule",
                phonetic: "/aɪˈtɪn.ər.ər.i/",
                pos: "n.",
                meaning: "lịch trình chuyến đi",
                example: "The travel coordinator emailed the finalized itinerary to every speaker.",
                exampleVi: "Điều phối viên du lịch đã gửi email lịch trình chốt cuối cùng cho mọi diễn giả.",
                paraphraseExample: "The travel coordinator emailed the finalized travel schedule to every speaker."
            },
            {
                id: "para182",
                word: "accommodation",
                paraphrase: "hotel lodging",
                phonetic: "/əˌkɒm.əˈdeɪ.ʃən/",
                pos: "n.",
                meaning: "chỗ ở, phòng lưu trú",
                example: "Conference registration includes three nights of accommodation near the hall.",
                exampleVi: "Phí đăng ký hội nghị bao gồm ba đêm lưu trú gần hội trường.",
                paraphraseExample: "Conference registration includes three nights of hotel lodging near the hall."
            },
            {
                id: "para183",
                word: "reservation",
                paraphrase: "advance booking",
                phonetic: "/ˌrez.əˈveɪ.ʃən/",
                pos: "n.",
                meaning: "đặt chỗ trước",
                example: "You should make a dinner reservation before Saturday evening.",
                exampleVi: "Bạn nên đặt bàn ăn tối trước tối thứ Bảy.",
                paraphraseExample: "You should make a dinner advance booking before Saturday evening."
            },
            {
                id: "para184",
                word: "board",
                paraphrase: "get onto the vehicle",
                phonetic: "/bɔːd/",
                pos: "v.",
                meaning: "lên máy bay / tàu / xe",
                example: "Passengers in Group A may begin to board through Gate 12.",
                exampleVi: "Hành khách nhóm A có thể bắt đầu lên máy bay qua Cổng 12.",
                paraphraseExample: "Passengers in Group A may begin to get onto the vehicle through Gate 12."
            },
            {
                id: "para185",
                word: "luggage",
                paraphrase: "personal baggage",
                phonetic: "/ˈlʌɡ.ɪdʒ/",
                pos: "n.",
                meaning: "hành lý mang theo",
                example: "Guests arriving early may store luggage at the concierge desk.",
                exampleVi: "Khách đến sớm có thể gửi hành lý tại quầy hỗ trợ khách.",
                paraphraseExample: "Guests arriving early may store personal baggage at the concierge desk."
            },
            {
                id: "para186",
                word: "depart",
                paraphrase: "leave on schedule",
                phonetic: "/dɪˈpɑːt/",
                pos: "v.",
                meaning: "khởi hành",
                example: "The shuttle bus will depart from the main terminal every thirty minutes.",
                exampleVi: "Xe trung chuyển sẽ khởi hành từ nhà ga chính mỗi ba mươi phút.",
                paraphraseExample: "The shuttle bus will leave on schedule from the main terminal every thirty minutes."
            },
            {
                id: "para187",
                word: "destination",
                paraphrase: "final arrival point",
                phonetic: "/ˌdes.tɪˈneɪ.ʃən/",
                pos: "n.",
                meaning: "điểm đến cuối cùng",
                example: "Direct express trains reach the coastal destination in two hours.",
                exampleVi: "Tàu tốc hành chạy thẳng tới điểm đến ven biển trong hai giờ.",
                paraphraseExample: "Direct express trains reach the coastal final arrival point in two hours."
            },
            {
                id: "para188",
                word: "commute",
                paraphrase: "travel to work daily",
                phonetic: "/kəˈmjuːt/",
                pos: "v.",
                meaning: "đi lại hằng ngày giữa nhà và nơi làm việc",
                example: "Many consultants commute by subway to avoid downtown traffic.",
                exampleVi: "Nhiều chuyên gia tư vấn đi làm hằng ngày bằng tàu điện ngầm để tránh kẹt xe trung tâm.",
                paraphraseExample: "Many consultants travel to work daily by subway to avoid downtown traffic."
            },
            {
                id: "para189",
                word: "adjacent",
                paraphrase: "next door to",
                phonetic: "/əˈdʒeɪ.sənt/",
                pos: "adj.",
                meaning: "nằm sát bên cạnh",
                example: "The convention center sits adjacent to a five-story parking garage.",
                exampleVi: "Trung tâm hội nghị nằm ngay sát cạnh một nhà để xe năm tầng.",
                paraphraseExample: "The convention center sits next door to a five-story parking garage."
            },
            {
                id: "para190",
                word: "amenity",
                paraphrase: "guest convenience feature",
                phonetic: "/əˈmiː.nə.ti/",
                pos: "n.",
                meaning: "tiện nghi phục vụ khách",
                example: "High-speed fiber internet is the most requested amenity among corporate guests.",
                exampleVi: "Internet cáp quang tốc độ cao là tiện nghi được khách doanh nhân yêu cầu nhiều nhất.",
                paraphraseExample: "High-speed fiber internet is the most requested guest convenience feature among corporate guests."
            },
            {
                id: "para191",
                word: "check-in",
                paraphrase: "arrival registration",
                phonetic: "/ˈtʃek.ɪn/",
                pos: "n.",
                meaning: "thủ tục nhận phòng / làm thủ tục bay",
                example: "Standard hotel check-in begins at three o'clock in the afternoon.",
                exampleVi: "Giờ nhận phòng tiêu chuẩn của khách sạn bắt đầu từ ba giờ chiều.",
                paraphraseExample: "Standard hotel arrival registration begins at three o'clock in the afternoon."
            },
            {
                id: "para192",
                word: "round-trip",
                paraphrase: "two-way journey",
                phonetic: "/ˌraʊndˈtrɪp/",
                pos: "adj.",
                meaning: "khứ hồi hai chiều",
                example: "Booking a round-trip rail pass saves twenty percent over single tickets.",
                exampleVi: "Đặt vé tàu khứ hồi tiết kiệm hai mươi phần trăm so với mua vé lẻ từng chiều.",
                paraphraseExample: "Booking a two-way journey rail pass saves twenty percent over single tickets."
            }
        ]
    },
    {
        id: "para-lesson-17",
        unit: "Unit 4: Travel, Events & ETS Part 7 Traps",
        name: "Lesson 17: Events, Conferences & Venues (Sự kiện & Hội nghị)",
        icon: "fa-microphone-lines",
        color: "pink",
        level: "Unit 4 • Travel & Events",
        words: [
            {
                id: "para193",
                word: "venue",
                paraphrase: "event location",
                phonetic: "/ˈven.juː/",
                pos: "n.",
                meaning: "địa điểm tổ chức sự kiện",
                example: "Organizers selected a waterfront venue capable of seating six hundred guests.",
                exampleVi: "Ban tổ chức đã chọn một địa điểm ven sông có sức chứa sáu trăm khách.",
                paraphraseExample: "Organizers selected a waterfront event location capable of seating six hundred guests."
            },
            {
                id: "para194",
                word: "keynote speaker",
                paraphrase: "main presenter",
                phonetic: "/ˈkiː.nəʊt ˈspiː.kər/",
                pos: "n.",
                meaning: "diễn giả chính của hội nghị",
                example: "Dr. Patel will appear as the keynote speaker on opening morning.",
                exampleVi: "Tiến sĩ Patel sẽ xuất hiện với vai trò diễn giả chính vào sáng khai mạc.",
                paraphraseExample: "Dr. Patel will appear as the main presenter on opening morning."
            },
            {
                id: "para195",
                word: "admission",
                paraphrase: "entry ticket access",
                phonetic: "/ədˈmɪʃ.ən/",
                pos: "n.",
                meaning: "vé vào cửa, quyền tham dự",
                example: "Museum admission is free for local residents on the first Sunday monthly.",
                exampleVi: "Vé vào cửa bảo tàng miễn phí cho cư dân địa phương vào Chủ nhật đầu tiên mỗi tháng.",
                paraphraseExample: "Museum entry ticket access is free for local residents on the first Sunday monthly."
            },
            {
                id: "para196",
                word: "attendee",
                paraphrase: "event participant",
                phonetic: "/əˌtenˈdiː/",
                pos: "n.",
                meaning: "người tham dự sự kiện",
                example: "Every attendee receives a tote bag containing the exhibition map.",
                exampleVi: "Mỗi người tham dự nhận một túi vải đựng bản đồ triển lãm.",
                paraphraseExample: "Every event participant receives a tote bag containing the exhibition map."
            },
            {
                id: "para197",
                word: "exhibition",
                paraphrase: "public display show",
                phonetic: "/ˌek.sɪˈbɪʃ.ən/",
                pos: "n.",
                meaning: "cuộc triển lãm, trưng bày",
                example: "The photography exhibition remains open in Gallery B until November.",
                exampleVi: "Triển lãm nhiếp ảnh tiếp tục mở cửa tại Phòng trưng bày B đến tháng Mười Một.",
                paraphraseExample: "The photography public display show remains open in Gallery B until November."
            },
            {
                id: "para198",
                word: "register",
                paraphrase: "sign up",
                phonetic: "/ˈredʒ.ɪ.stər/",
                pos: "v.",
                meaning: "đăng ký tham gia",
                example: "Guests must register online by Friday to guarantee printed name badges.",
                exampleVi: "Khách phải đăng ký trực tuyến trước thứ Sáu để đảm bảo có bảng tên in sẵn.",
                paraphraseExample: "Guests must sign up online by Friday to guarantee printed name badges."
            },
            {
                id: "para199",
                word: "sold out",
                paraphrase: "no tickets left",
                phonetic: "/səʊld aʊt/",
                pos: "adj.",
                meaning: "đã bán hết vé / hết chỗ",
                example: "Saturday's evening concert is completely sold out, so an extra show was added.",
                exampleVi: "Buổi hòa nhạc tối thứ Bảy đã hoàn toàn hết vé nên ban tổ chức đã thêm một suất diễn.",
                paraphraseExample: "Saturday's evening concert has no tickets left, so an extra show was added."
            },
            {
                id: "para200",
                word: "reception",
                paraphrase: "welcome gathering",
                phonetic: "/rɪˈsep.ʃən/",
                pos: "n.",
                meaning: "tiệc tiếp đón chào mừng",
                example: "A networking reception will follow the afternoon panel discussion.",
                exampleVi: "Một buổi tiệc giao lưu tiếp đón sẽ diễn ra ngay sau phiên thảo luận chiều.",
                paraphraseExample: "A networking welcome gathering will follow the afternoon panel discussion."
            },
            {
                id: "para201",
                word: "capacity",
                paraphrase: "maximum seating limit",
                phonetic: "/kəˈpæs.ə.ti/",
                pos: "n.",
                meaning: "sức chứa tối đa",
                example: "Because room capacity is limited to eighty people, early arrival is advised.",
                exampleVi: "Vì sức chứa phòng giới hạn ở tám mươi người, mọi người nên đến sớm.",
                paraphraseExample: "Because the room's maximum seating limit is eighty people, early arrival is advised."
            },
            {
                id: "para202",
                word: "sponsor",
                paraphrase: "financial supporter",
                phonetic: "/ˈspɒn.sər/",
                pos: "n.",
                meaning: "nhà tài trợ chương trình",
                example: "A regional bank served as the lead sponsor for the charity marathon.",
                exampleVi: "Một ngân hàng khu vực đóng vai trò nhà tài trợ chính cho giải chạy từ thiện.",
                paraphraseExample: "A regional bank served as the lead financial supporter for the charity marathon."
            },
            {
                id: "para203",
                word: "demonstration",
                paraphrase: "live product showcase",
                phonetic: "/ˌdem.ənˈstreɪ.ʃən/",
                pos: "n.",
                meaning: "buổi trình diễn dùng thử",
                example: "Booth 14 hosts a live demonstration of our cordless kitchen mixer.",
                exampleVi: "Gian hàng 14 tổ chức buổi trình diễn trực tiếp máy trộn bột không dây của chúng tôi.",
                paraphraseExample: "Booth 14 hosts a live product showcase of our cordless kitchen mixer."
            },
            {
                id: "para204",
                word: "ceremony",
                paraphrase: "formal celebration",
                phonetic: "/ˈser.ɪ.mə.ni/",
                pos: "n.",
                meaning: "buổi lễ trang trọng",
                example: "The annual awards ceremony begins promptly at seven in the grand ballroom.",
                exampleVi: "Lễ trao giải thường niên bắt đầu đúng bảy giờ tại đại sảnh tiệc.",
                paraphraseExample: "The annual awards formal celebration begins promptly at seven in the grand ballroom."
            }
        ]
    },
    {
        id: "para-lesson-18",
        unit: "Unit 4: Travel, Events & ETS Part 7 Traps",
        name: "Lesson 18: Dining, Catering & Facilities (Ẩm thực & Tiện ích)",
        icon: "fa-utensils",
        color: "fuchsia",
        level: "Unit 4 • Travel & Events",
        words: [
            {
                id: "para205",
                word: "cuisine",
                paraphrase: "style of cooking",
                phonetic: "/kwɪˈziːn/",
                pos: "n.",
                meaning: "ẩm thực, phong cách nấu nướng",
                example: "The bistro specializes in coastal Mediterranean cuisine using local seafood.",
                exampleVi: "Quán ăn nhỏ chuyên về ẩm thực Địa Trung Hải ven biển dùng hải sản địa phương.",
                paraphraseExample: "The bistro specializes in a coastal Mediterranean style of cooking using local seafood."
            },
            {
                id: "para206",
                word: "beverage",
                paraphrase: "cold or hot drink",
                phonetic: "/ˈbev.ər.ɪdʒ/",
                pos: "n.",
                meaning: "đồ uống, thức uống",
                example: "Each lunch box comes with a sandwich, fresh fruit, and one beverage.",
                exampleVi: "Mỗi hộp ăn trưa gồm một bánh mì kẹp, trái cây tươi và một đồ uống.",
                paraphraseExample: "Each lunch box comes with a sandwich, fresh fruit, and one cold or hot drink."
            },
            {
                id: "para207",
                word: "refreshments",
                paraphrase: "light snacks and drinks",
                phonetic: "/rɪˈfreʃ.mənts/",
                pos: "n.",
                meaning: "đồ ăn nhẹ và nước giải khát",
                example: "Complimentary refreshments will be served in the hallway between sessions.",
                exampleVi: "Đồ ăn nhẹ và nước uống miễn phí sẽ được phục vụ ở hành lang giữa các phiên.",
                paraphraseExample: "Complimentary light snacks and drinks will be served in the hallway between sessions."
            },
            {
                id: "para208",
                word: "dietary restriction",
                paraphrase: "special food requirement",
                phonetic: "/ˈdaɪ.ə.tər.i rɪˈstrɪk.ʃən/",
                pos: "n.",
                meaning: "chế độ ăn kiêng / dị ứng thực phẩm",
                example: "Please indicate any dietary restriction on the banquet RSVP card.",
                exampleVi: "Vui lòng ghi rõ mọi yêu cầu ăn kiêng trên thẻ xác nhận dự tiệc.",
                paraphraseExample: "Please indicate any special food requirement on the banquet RSVP card."
            },
            {
                id: "para209",
                word: "banquet",
                paraphrase: "formal group dinner",
                phonetic: "/ˈbæŋ.kwɪt/",
                pos: "n.",
                meaning: "tiệc lớn trang trọng",
                example: "Two hundred guests attended the retirement banquet at the Grand Hotel.",
                exampleVi: "Hai trăm khách đã tham dự tiệc mừng nghỉ hưu tại khách sạn Grand.",
                paraphraseExample: "Two hundred guests attended the retirement formal group dinner at the Grand Hotel."
            },
            {
                id: "para210",
                word: "chef",
                paraphrase: "head kitchen cook",
                phonetic: "/ʃef/",
                pos: "n.",
                meaning: "đầu bếp trưởng",
                example: "Our pastry chef creates seasonal tarts using organic orchard berries.",
                exampleVi: "Đầu bếp bánh ngọt của chúng tôi sáng tạo bánh tart theo mùa từ quả mọng hữu cơ.",
                paraphraseExample: "Our pastry head kitchen cook creates seasonal tarts using organic orchard berries."
            },
            {
                id: "para211",
                word: "ingredient",
                paraphrase: "recipe component",
                phonetic: "/ɪnˈɡriː.di.ənt/",
                pos: "n.",
                meaning: "nguyên liệu nấu ăn",
                example: "Olive oil is the primary ingredient in all of our house dressings.",
                exampleVi: "Dầu ô liu là nguyên liệu chính trong mọi loại nước xốt tự pha của quán.",
                paraphraseExample: "Olive oil is the primary recipe component in all of our house dressings."
            },
            {
                id: "para212",
                word: "patio",
                paraphrase: "outdoor seating terrace",
                phonetic: "/ˈpæt.i.əʊ/",
                pos: "n.",
                meaning: "sân hiên ngồi ngoài trời",
                example: "Diners enjoy live acoustic music on the garden patio every Friday.",
                exampleVi: "Thực khách thưởng thức nhạc acoustic trực tiếp tại sân hiên vườn mỗi thứ Sáu.",
                paraphraseExample: "Diners enjoy live acoustic music on the garden outdoor seating terrace every Friday."
            },
            {
                id: "para213",
                word: "cater",
                paraphrase: "supply event meals",
                phonetic: "/ˈkeɪ.tər/",
                pos: "v.",
                meaning: "cung cấp dịch vụ tiệc lưu động",
                example: "Green Leaf Bistro can cater corporate luncheons for up to three hundred guests.",
                exampleVi: "Green Leaf Bistro có thể phục vụ tiệc trưa doanh nghiệp cho tới ba trăm khách.",
                paraphraseExample: "Green Leaf Bistro can supply event meals for up to three hundred corporate guests."
            },
            {
                id: "para214",
                word: "appetite",
                paraphrase: "desire for food",
                phonetic: "/ˈæp.ɪ.taɪt/",
                pos: "n.",
                meaning: "cảm giác ngon miệng, khẩu vị",
                example: "Generous sample platters ensure every visitor leaves with a satisfied appetite.",
                exampleVi: "Các đĩa dùng thử hào phóng đảm bảo mọi vị khách ra về đều hài lòng.",
                paraphraseExample: "Generous sample platters ensure every visitor satisfies their desire for food."
            },
            {
                id: "para215",
                word: "vegetarian",
                paraphrase: "meat-free option",
                phonetic: "/ˌvedʒ.ɪˈteə.ri.ən/",
                pos: "adj.",
                meaning: "chay, không có thịt",
                example: "The cafeteria always stocks at least two hot vegetarian dishes at lunch.",
                exampleVi: "Nhà ăn luôn chuẩn bị ít nhất hai món chay nóng vào buổi trưa.",
                paraphraseExample: "The cafeteria always stocks at least two hot meat-free option dishes at lunch."
            },
            {
                id: "para216",
                word: "takeout",
                paraphrase: "food packed to go",
                phonetic: "/ˈteɪk.aʊt/",
                pos: "n.",
                meaning: "đồ ăn mua mang về",
                example: "Busy commuters order takeout online and collect it at the side counter.",
                exampleVi: "Người đi làm bận rộn đặt đồ ăn mang về trực tuyến và lấy tại quầy bên.",
                paraphraseExample: "Busy commuters order food packed to go online and collect it at the side counter."
            }
        ]
    },
    {
        id: "para-lesson-19",
        unit: "Unit 4: Travel, Events & ETS Part 7 Traps",
        name: "Lesson 19: Time, Frequency & Quantity (Thời gian, Tần suất & Số lượng)",
        icon: "fa-clock-rotate-left",
        color: "purple",
        level: "Unit 4 • Travel & Events",
        words: [
            {
                id: "para217",
                word: "annually",
                paraphrase: "once a year",
                phonetic: "/ˈæn.ju.ə.li/",
                pos: "adv.",
                meaning: "hằng năm, mỗi năm một lần",
                example: "Safety inspectors review fire alarms across the complex annually.",
                exampleVi: "Thanh tra an toàn kiểm tra chuông báo cháy khắp khu phức hợp mỗi năm một lần.",
                paraphraseExample: "Safety inspectors review fire alarms across the complex once a year."
            },
            {
                id: "para218",
                word: "quarterly",
                paraphrase: "every three months",
                phonetic: "/ˈkwɔː.tə.li/",
                pos: "adv.",
                meaning: "theo quý (3 tháng một lần)",
                example: "Shareholders receive financial performance summaries quarterly.",
                exampleVi: "Cổ đông nhận báo cáo tóm tắt kết quả tài chính theo từng quý.",
                paraphraseExample: "Shareholders receive financial performance summaries every three months."
            },
            {
                id: "para219",
                word: "biweekly",
                paraphrase: "every two weeks",
                phonetic: "/baɪˈwiː.kli/",
                pos: "adj.",
                meaning: "hai tuần một lần",
                example: "Payroll deposits are processed on a biweekly schedule throughout the year.",
                exampleVi: "Tiền lương được chuyển khoản theo lịch hai tuần một lần suốt cả năm.",
                paraphraseExample: "Payroll deposits are processed on an every two weeks schedule throughout the year."
            },
            {
                id: "para220",
                word: "temporary",
                paraphrase: "short-term",
                phonetic: "/ˈtem.pər.ər.i/",
                pos: "adj.",
                meaning: "tạm thời, ngắn hạn",
                example: "Visitors receive a temporary badge valid until five o'clock.",
                exampleVi: "Khách đến thăm nhận thẻ tạm thời có hiệu lực đến năm giờ chiều.",
                paraphraseExample: "Visitors receive a short-term badge valid until five o'clock."
            },
            {
                id: "para221",
                word: "permanent",
                paraphrase: "long-lasting",
                phonetic: "/ˈpɜː.mə.nənt/",
                pos: "adj.",
                meaning: "lâu dài, chính thức cố định",
                example: "After six months, contract staff may apply for a permanent position.",
                exampleVi: "Sau sáu tháng, nhân viên hợp đồng có thể ứng tuyển vị trí chính thức lâu dài.",
                paraphraseExample: "After six months, contract staff may apply for a long-lasting position."
            },
            {
                id: "para222",
                word: "prior to",
                paraphrase: "before",
                phonetic: "/ˈpraɪər tuː/",
                pos: "prep.",
                meaning: "trước thời điểm nào đó",
                example: "Please turn off mobile phones prior to entering the recording studio.",
                exampleVi: "Vui lòng tắt điện thoại di động trước khi bước vào phòng thu âm.",
                paraphraseExample: "Please turn off mobile phones before entering the recording studio."
            },
            {
                id: "para223",
                word: "subsequently",
                paraphrase: "later on",
                phonetic: "/ˈsʌb.sɪ.kwənt.li/",
                pos: "adv.",
                meaning: "sau đó, tiếp theo đó",
                example: "The prototype passed testing and subsequently entered mass production.",
                exampleVi: "Mẫu thử đã vượt qua kiểm định và sau đó bước vào sản xuất hàng loạt.",
                paraphraseExample: "The prototype passed testing and later on entered mass production."
            },
            {
                id: "para224",
                word: "approximately",
                paraphrase: "roughly",
                phonetic: "/əˈprɒk.sɪ.mət.li/",
                pos: "adv.",
                meaning: "xấp xỉ, khoảng chừng",
                example: "Repaving the south parking lot will take approximately four days.",
                exampleVi: "Việc trải nhựa lại bãi đỗ xe phía nam sẽ mất khoảng bốn ngày.",
                paraphraseExample: "Repaving the south parking lot will take roughly four days."
            },
            {
                id: "para225",
                word: "exceed",
                paraphrase: "go beyond",
                phonetic: "/ɪkˈsiːd/",
                pos: "v.",
                meaning: "vượt quá giới hạn",
                example: "Carry-on bags must not exceed twenty-two inches in total height.",
                exampleVi: "Hành lý xách tay không được vượt quá hai mươi hai inch chiều cao tổng thể.",
                paraphraseExample: "Carry-on bags must not go beyond twenty-two inches in total height."
            },
            {
                id: "para226",
                word: "ample",
                paraphrase: "more than enough",
                phonetic: "/ˈæm.pəl/",
                pos: "adj.",
                meaning: "dư dả, phong phú",
                example: "The riverside campus provides ample parking for all seminar guests.",
                exampleVi: "Khuôn viên ven sông cung cấp chỗ đỗ xe dư dả cho mọi khách dự hội thảo.",
                paraphraseExample: "The riverside campus provides more than enough parking for all seminar guests."
            },
            {
                id: "para227",
                word: "simultaneously",
                paraphrase: "at the same time",
                phonetic: "/ˌsɪm.əlˈteɪ.ni.əs.li/",
                pos: "adv.",
                meaning: "đồng thời, cùng một lúc",
                example: "Two translators worked simultaneously during the international press briefing.",
                exampleVi: "Hai phiên dịch viên làm việc đồng thời trong suốt buổi họp báo quốc tế.",
                paraphraseExample: "Two translators worked at the same time during the international press briefing."
            },
            {
                id: "para228",
                word: "duration",
                paraphrase: "length of time",
                phonetic: "/djʊəˈreɪ.ʃən/",
                pos: "n.",
                meaning: "khoảng thời gian kéo dài",
                example: "Library silence rules remain in effect for the duration of final exams.",
                exampleVi: "Nội quy giữ yên lặng thư viện có hiệu lực trong suốt thời gian thi cuối kỳ.",
                paraphraseExample: "Library silence rules remain in effect for the length of time of final exams."
            }
        ]
    },
    {
        id: "para-lesson-20",
        unit: "Unit 4: Travel, Events & ETS Part 7 Traps",
        name: "Lesson 20: High-Frequency ETS Traps 750–900+ (Bẫy Paraphrase ETS)",
        icon: "fa-bolt",
        color: "indigo",
        level: "Unit 4 • Travel & Events",
        words: [
            {
                id: "para229",
                word: "indicate",
                paraphrase: "point out",
                phonetic: "/ˈɪn.dɪ.keɪt/",
                pos: "v.",
                meaning: "cho thấy, chỉ ra rằng",
                example: "Recent surveys indicate strong customer interest in weekend delivery.",
                exampleVi: "Các khảo sát gần đây cho thấy sự quan tâm lớn của khách hàng tới giao hàng cuối tuần.",
                paraphraseExample: "Recent surveys point out strong customer interest in weekend delivery."
            },
            {
                id: "para230",
                word: "reluctant",
                paraphrase: "hesitant to agree",
                phonetic: "/rɪˈlʌk.tənt/",
                pos: "adj.",
                meaning: "do dự, miễn cưỡng",
                example: "Small retailers were reluctant to adopt expensive point-of-sale hardware.",
                exampleVi: "Các nhà bán lẻ nhỏ còn ngần ngại áp dụng phần cứng bán hàng đắt tiền.",
                paraphraseExample: "Small retailers were hesitant to agree to adopt expensive point-of-sale hardware."
            },
            {
                id: "para231",
                word: "anticipate",
                paraphrase: "expect beforehand",
                phonetic: "/ænˈtɪs.ɪ.peɪt/",
                pos: "v.",
                meaning: "lường trước, dự đoán trước",
                example: "Managers anticipate higher foot traffic once the subway extension opens.",
                exampleVi: "Các quản lý dự đoán lưu lượng khách cao hơn ngay khi tuyến tàu điện mở rộng khai trương.",
                paraphraseExample: "Managers expect beforehand higher foot traffic once the subway extension opens."
            },
            {
                id: "para232",
                word: "substitute",
                paraphrase: "use instead of",
                phonetic: "/ˈsʌb.stɪ.tjuːt/",
                pos: "v.",
                meaning: "thay thế cho món/thứ khác",
                example: "Bakers can substitute almond flour for wheat flour in this cookie recipe.",
                exampleVi: "Thợ làm bánh có thể dùng bột hạnh nhân thay thế bột mì trong công thức bánh này.",
                paraphraseExample: "Bakers can use instead of wheat flour some almond flour in this cookie recipe."
            },
            {
                id: "para233",
                word: "substantial",
                paraphrase: "considerably large",
                phonetic: "/səbˈstæn.ʃəl/",
                pos: "adj.",
                meaning: "đáng kể, lớn lao",
                example: "Solar panels produced substantial electricity savings over twelve months.",
                exampleVi: "Các tấm pin mặt trời tạo ra mức tiết kiệm điện đáng kể suốt mười hai tháng.",
                paraphraseExample: "Solar panels produced considerably large electricity savings over twelve months."
            },
            {
                id: "para234",
                word: "discrepancy",
                paraphrase: "unexpected difference",
                phonetic: "/dɪˈskrep.ən.si/",
                pos: "n.",
                meaning: "sự chênh lệch, sai khác số liệu",
                example: "Auditors noticed a minor discrepancy between the invoice and shipping log.",
                exampleVi: "Kiểm toán viên phát hiện sự chênh lệch nhỏ giữa hóa đơn và nhật ký giao hàng.",
                paraphraseExample: "Auditors noticed a minor unexpected difference between the invoice and shipping log."
            },
            {
                id: "para235",
                word: "tentative",
                paraphrase: "subject to change",
                phonetic: "/ˈten.tə.tɪv/",
                pos: "adj.",
                meaning: "tạm dự kiến, chưa chốt hẳn",
                example: "The June launch date remains tentative until safety testing finishes.",
                exampleVi: "Ngày ra mắt vào tháng Sáu vẫn là dự kiến tạm thời cho đến khi hoàn tất thử nghiệm an toàn.",
                paraphraseExample: "The June launch date remains subject to change until safety testing finishes."
            },
            {
                id: "para236",
                word: "comprehensive",
                paraphrase: "thorough and complete",
                phonetic: "/ˌkɒm.prɪˈhen.sɪv/",
                pos: "adj.",
                meaning: "toàn diện, bao quát đầy đủ",
                example: "The handbook gives a comprehensive overview of workplace safety protocols.",
                exampleVi: "Cuốn sổ tay cung cấp cái nhìn toàn diện về các quy trình an toàn nơi làm việc.",
                paraphraseExample: "The handbook gives a thorough and complete overview of workplace safety protocols."
            },
            {
                id: "para237",
                word: "discontinue",
                paraphrase: "stop producing",
                phonetic: "/ˌdɪs.kənˈtɪn.juː/",
                pos: "v.",
                meaning: "ngừng sản xuất / ngừng cung cấp",
                example: "The company announced plans to discontinue its legacy desktop printer line.",
                exampleVi: "Công ty thông báo kế hoạch ngừng sản xuất dòng máy in để bàn đời cũ.",
                paraphraseExample: "The company announced plans to stop producing its legacy desktop printer line."
            },
            {
                id: "para238",
                word: "unanimous",
                paraphrase: "agreed by everyone",
                phonetic: "/juːˈnæn.ɪ.məs/",
                pos: "adj.",
                meaning: "nhất trí hoàn toàn",
                example: "Board members reached a unanimous vote to fund the new research lab.",
                exampleVi: "Các thành viên hội đồng đạt phiếu bầu nhất trí hoàn toàn để tài trợ phòng thí nghiệm mới.",
                paraphraseExample: "Board members reached a decision agreed by everyone to fund the new research lab."
            },
            {
                id: "para239",
                word: "remedy",
                paraphrase: "corrective solution",
                phonetic: "/ˈrem.ə.di/",
                pos: "n.",
                meaning: "biện pháp khắc phục",
                example: "Adding an express checkout lane proved an effective remedy for long queues.",
                exampleVi: "Việc bổ sung làn thanh toán nhanh chứng tỏ là giải pháp khắc phục hiệu quả cho hàng chờ dài.",
                paraphraseExample: "Adding an express checkout lane proved an effective corrective solution for long queues."
            },
            {
                id: "para240",
                word: "contingent on",
                paraphrase: "dependent upon",
                phonetic: "/kənˈtɪn.dʒənt ɒn/",
                pos: "adj.",
                meaning: "phụ thuộc vào điều kiện",
                example: "The outdoor festival schedule is contingent on favorable weather conditions.",
                exampleVi: "Lịch trình lễ hội ngoài trời phụ thuộc vào điều kiện thời tiết thuận lợi.",
                paraphraseExample: "The outdoor festival schedule is dependent upon favorable weather conditions."
            }
        ]
    }
];
