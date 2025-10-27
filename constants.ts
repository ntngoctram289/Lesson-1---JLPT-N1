import type { Flashcard, QuizQuestion } from './types';

export const flashcardData: Flashcard[] = [
    // Vocabulary from PDF
    { jp: "実績", reading: "じっせき", vn: "Thành tích, thực tích", type: "N1 Từ Vựng (n.)" },
    { jp: "人柄", reading: "ひとがら", vn: "Nhân cách", type: "N1 Từ Vựng (n.)" },
    { jp: "自主", reading: "じしゅ", vn: "Tự giác, tự chủ", type: "N1 Từ Vựng (n.)" },
    { jp: "封鎖", reading: "ふうさ", vn: "Phong tỏa, đóng kín", type: "N1 Từ Vựng (n./vt.)" },
    { jp: "無実", reading: "むじつ", vn: "Vô tội", type: "N1 Từ Vựng (n./na-adj.)" },
    { jp: "認める", reading: "みとめる", vn: "Công nhận, chấp nhận", type: "N1 Từ Vựng (vt.)" },
    { jp: "儚い", reading: "はかない", vn: "Hão huyền, ngắn ngủi, mong manh", type: "N1 Từ Vựng (i-adj.)" },
    { jp: "魅了", reading: "みりょう", vn: "Quyến rũ, hấp dẫn", type: "N1 Từ Vựng (n./vt.)" },
    { jp: "紛らわしい", reading: "まぎらわしい", vn: "Dễ lẫn lộn, dễ nhầm lẫn", type: "N1 Từ Vựng (i-adj.)" },
    { jp: "もどかしい", reading: "もどかしい", vn: "Bứt rứt, khó chịu (vì không như ý)", type: "N1 Từ Vựng (i-adj.)" },
    { jp: "於いて", reading: "おいて", vn: "Ngoài...ra, loại trừ ra", type: "N1 Cụm từ" },
    { jp: "ドーピング", reading: "ドーピング", vn: "Doping, dùng thuốc kích thích", type: "N1 Từ Vựng (n.)" },
    { jp: "出場", reading: "しゅつじょう", vn: "Ra trận, ra thi đấu", type: "N1 Từ Vựng (n./vi.)" },
    { jp: "被災", reading: "ひさい", vn: "Bị thiên tai, bị tai họa", type: "N1 Từ Vựng (n./vi.)" },
    { jp: "捜査", reading: "そうさ", vn: "Điều tra", type: "N1 Từ Vựng (n./vt.)" },
    { jp: "失格", reading: "しっかく", vn: "Mất tư cách", type: "N1 Từ Vựng (n./vi.)" },
    { jp: "下地", reading: "したじ", vn: "Nền tảng, cơ sở hạ tầng", type: "N1 Từ Vựng (n.)" },
    { jp: "国籍", reading: "こくせき", vn: "Quốc tịch", type: "N1 Từ Vựng (n.)" },
    { jp: "有権者", reading: "ゆうけんしゃ", vn: "Người có quyền, cử tri", type: "N1 Từ Vựng (n.)" },
    { jp: "合唱", reading: "がっしょう", vn: "Hợp xướng", type: "N1 Từ Vựng (n./vt.)" },
    { jp: "空き巣", reading: "あきす", vn: "Ăn trộm lúc vắng nhà", type: "N1 Từ Vựng (n.)" },
    { jp: "防犯", reading: "ぼうはん", vn: "Phòng ngừa tội phạm", type: "N1 Từ Vựng (n.)" },
    { jp: "パトロール", reading: "パトロール", vn: "Tuần tra", type: "N1 Từ Vựng (n./vi.)" },
    { jp: "如何", reading: "いかん", vn: "Tùy thuộc vào", type: "N1 Từ Vựng (n.)" },
    { jp: "いかにも", reading: "いかにも", vn: "Quả thật là, đúng là", type: "N1 Từ Vựng (adv.)" },
    { jp: "あやふや", reading: "あやふや", vn: "Mơ hồ, không rõ ràng", type: "N1 Từ Vựng (na-adj.)" },
    { jp: "提携", reading: "ていけい", vn: "Liên kết, hợp tác", type: "N1 Từ Vựng (n./vi.)" },
    { jp: "医療", reading: "いりょう", vn: "Y học, y dược", type: "N1 Từ Vựng (n.)" },
    { jp: "事情", reading: "じじょう", vn: "Sự tình", type: "N1 Từ Vựng (n.)" },
    { jp: "器", reading: "うつわ", vn: "Chén, bát; năng lực, khí chất", type: "N1 Từ Vựng (n.)" },
    { jp: "押し切る", reading: "おしきる", vn: "Vượt lên đến cùng, bất chấp (phản đối)", type: "N1 Từ Vựng (vt.)" },
    { jp: "押し込む", reading: "おしこむ", vn: "Dồn, đẩy (đến đường cùng)", type: "N1 Từ Vựng (vi./vt.)" },
    { jp: "追い込む", reading: "おいこむ", vn: "Đuổi (đến đường cùng)", type: "N1 Từ Vựng (vt.)" },
    { jp: "華やか", reading: "はなやか", vn: "Lộng lẫy, rực rỡ", type: "N1 Từ Vựng (na-adj.)" },
    { jp: "上回る", reading: "うわまわる", vn: "Vượt quá, cao hơn (số liệu)", type: "N1 Từ Vựng (vi.)" },
    { jp: "下回る", reading: "したまわる", vn: "Thấp hơn (số liệu)", type: "N1 Từ Vựng (vi.)" },
    { jp: "背景", reading: "はいけい", vn: "Bối cảnh, cảnh nền", type: "N1 Từ Vựng (n.)" },
    { jp: "特許", reading: "とっきょ", vn: "Bằng sáng chế", type: "N1 Từ Vựng (n.)" },
    { jp: "揉める", reading: "もめる", vn: "Tranh cãi, xích mích", type: "N1 Từ Vựng (vi.)" },
    { jp: "総理大臣", reading: "そうりだいじん", vn: "Thủ tướng", type: "N1 Từ Vựng (n.)" },
    { jp: "象徴", reading: "しょうちょう", vn: "Tượng trưng", type: "N1 Từ Vựng (n.)" },
    { jp: "吹雪", reading: "ふぶき", vn: "Bão tuyết", type: "N1 Từ Vựng (n.)" },
    { jp: "由縁", reading: "ゆえん", vn: "Cơ duyên, nguyên do", type: "N1 Từ Vựng (n.)" },
    { jp: "語源", reading: "ごげん", vn: "Nguồn gốc của ngôn ngữ", type: "N1 Từ Vựng (n.)" },
    { jp: "俳句", reading: "はいく", vn: "Thơ haiku", type: "N1 Từ Vựng (n.)" },
    { jp: "散る", reading: "ちる", vn: "Rơi rụng, tàn", type: "N1 Từ Vựng (vi.)" },
    { jp: "心酔", reading: "しんすい", vn: "Say mê, mê muội", type: "N1 Từ Vựng (n./vi.)" },
    { jp: "間柄", reading: "あいだがら", vn: "Mối quan hệ", type: "N1 Từ Vựng (n.)" },
    { jp: "固有", reading: "こゆう", vn: "Cố hữu, vốn có", type: "N1 Từ Vựng (n./na-adj.)" },
    { jp: "従来", reading: "じゅうらい", vn: "Từ trước đến nay", type: "N1 Từ Vựng (n./adv.)" },
    { jp: "所持", reading: "しょじ", vn: "Sở hữu, mang theo", type: "N1 Từ Vựng (n./vt.)" },
    { jp: "騒がしい", reading: "さわがしい", vn: "Ồn ào, huyên náo", type: "N1 Từ Vựng (i-adj.)" },
    { jp: "ずらっと", reading: "ずらっと", vn: "(Xếp) thành một hàng dài", type: "N1 Từ Vựng (adv.)" },
    { jp: "ずばり", reading: "ずばり", vn: "Nói thẳng, nói trúng", type: "N1 Từ Vựng (adv.)" },
    { jp: "切実", reading: "せつじつ", vn: "Cấp bách, khẩn thiết", type: "N1 Từ Vựng (na-adj.)" },
    { jp: "束ねる", reading: "たばねる", vn: "Bó lại, buộc lại", type: "N1 Từ Vựng (vt.)" },
    { jp: "保つ", reading: "たもつ", vn: "Giữ, duy trì", type: "N1 Từ Vựng (vt./vi.)" },
    { jp: "多様", reading: "たよう", vn: "Đa dạng", type: "N1 Từ Vựng (na-adj.)" },
    { jp: "つくづく", reading: "つくづく", vn: "Tỉ mỉ, sâu sắc, thật sự", type: "N1 Từ Vựng (adv.)" },
    { jp: "貫く", reading: "つらぬく", vn: "Xuyên qua, giữ vững (quan điểm)", type: "N1 Từ Vựng (vt.)" },
    { jp: "定義", reading: "ていぎ", vn: "Định nghĩa", type: "N1 Từ Vựng (n./vi.)" },
    { jp: "惨め", reading: "みじめ", vn: "Thảm hại, đáng thương", type: "N1 Từ Vựng (na-adj.)" },
    { jp: "夜更け", reading: "よふけ", vn: "Đêm khuya", type: "N1 Từ Vựng (n.)" },
    { jp: "夜更かし", reading: "よふかし", vn: "Thức khuya", type: "N1 Từ Vựng (n./vi.)" },
    { jp: "据える", reading: "すえる", vn: "Đặt, lắp đặt", type: "N1 Từ Vựng (vt.)" },
    { jp: "悩ましい", reading: "なやましい", vn: "Phiền não, trăn trở, quyến rũ", type: "N1 Từ Vựng (i-adj.)" },
    { jp: "健やか", reading: "すこやか", vn: "Khỏe mạnh, lành mạnh", type: "N1 Từ Vựng (na-adj.)" },
    { jp: "ゆとり", reading: "ゆとり", vn: "Thoải mái, rộng rãi (về thời gian, không gian, tiền bạc)", type: "N1 Từ Vựng (n.)" },
    { jp: "余程", reading: "よほど", vn: "Rất nhiều, lắm", type: "N1 Từ Vựng (adv.)" },
    { jp: "野心", reading: "やしん", vn: "Dã tâm, tham vọng", type: "N1 Từ Vựng (n.)" },
    { jp: "くすぐったい", reading: "くすぐったい", vn: "Nhột, ngượng", type: "N1 Từ Vựng (i-adj.)" },
    
    // Grammar
    { jp: "Nをおいて", reading: "N をおいて", vn: "Ngoài N ra thì không còn... (Diễn tả sự độc nhất, không thể so sánh)", type: "N1 Ngữ Pháp" },
    { jp: "V-てからというもの", reading: "V-てからというもの", vn: "Từ khi V, trạng thái đó kéo dài. (Có bao hàm cảm xúc người nói)", type: "N1 Ngữ Pháp" },
    { jp: "N であれ", reading: "N であれ", vn: "Cho dù N đi nữa thì... (Diễn tả sự trái ngược)", type: "N1 Ngữ Pháp" },
    { jp: "N とはいえ", reading: "N とはいえ", vn: "Dù có nói là N đi nữa thì... (Chấp nhận vế trước nhưng đưa ra ý mâu thuẫn/khác biệt)", type: "N1 Ngữ Pháp" },
    { jp: "V-るべく", reading: "V-るべく", vn: "Cần phải.../Để (mục đích)", type: "N1 Ngữ Pháp" }
];

export const quizData: QuizQuestion[] = [
    {
        question: "Ai là người duy nhất thích hợp cho vị trí Tổng giám đốc thì ngoài anh ấy ra không thể nghĩ ra ai khác nữa. Câu này sử dụng ngữ pháp N1 nào?",
        correctAnswer: "彼をおいては考えられない。",
        options: [
            { text: "彼をおいては考えられない。", rationale: "Cấu trúc 'Nをおいて' thường đi kèm với phủ định 'Nをおいて...ほかにいない/ない' để nhấn mạnh N là độc nhất, không gì/ai sánh bằng." },
            { text: "彼をともない考えられない。", rationale: "Đây không phải là cấu trúc ngữ pháp N1 chính xác trong ngữ cảnh này. 'ともない' (cùng với) không diễn tả ý 'ngoài...ra'." },
            { text: "彼であっても考えられない。", rationale: "'Nであっても' có nghĩa là 'Cho dù là N đi nữa', không truyền tải ý nghĩa 'duy nhất thích hợp'." },
            { text: "彼をめぐって考えられない。", rationale: "'Nをめぐって' có nghĩa là 'xoay quanh N', không phù hợp với ý nghĩa của câu." }
        ]
    },
    {
        question: "Điền vào chỗ trống: スキーで転んで＿＿、どうも足の調子が悪い。 (Từ lúc bị té khi đi trượt tuyết, thì cái chân cứ không khỏe làm sao đó.)",
        correctAnswer: "からというもの",
        options: [
            { text: "からというもの", rationale: "Cấu trúc 'V-てからというもの' dùng để nói về một thay đổi lớn làm thay đổi trạng thái kéo dài sau đó, thường mang cảm xúc của người nói." },
            { text: "ときたら", rationale: "'Nときたら' dùng để nêu ra một chủ đề có ý chê bai, không phải để diễn tả sự thay đổi kéo dài từ một sự kiện." },
            { text: "にあって", rationale: "'Nにあって' có nghĩa là 'Trong hoàn cảnh/điều kiện N', không diễn tả ý 'kể từ khi'." },
            { text: "どころか", rationale: "'Nどころか' có nghĩa là 'không chỉ N mà còn...', diễn tả sự phủ định mức độ, không phù hợp với ngữ cảnh." }
        ]
    },
    {
        question: "Chọn câu đúng có sử dụng ngữ pháp 'Nであれ' hoặc 'Nであろうと'.",
        correctAnswer: "たとえ貧乏であろうと、私があなたを愛していることにかわりない。",
        options: [
            { text: "たとえ貧乏であろうと、私があなたを愛していることにかわりない。", rationale: "Cấu trúc 'Nであれ/Nであろうと' (cho dù là N đi nữa) diễn tả sự trái ngược và thường đi kèm với 'たとえ' là hoàn toàn chính xác." },
            { text: "貧乏をめぐって、私があなたを愛していることにかわりない。", rationale: "'Nをめぐって' (xoay quanh N) không phù hợp. 'Cho dù' không phải là 'xoay quanh'." },
            { text: "貧乏にしたがって、私があなたを愛していることにかわりない。", rationale: "'Nにしたがって' (theo N) không truyền tải ý nghĩa trái ngược/nhượng bộ." },
            { text: "貧乏でさえ、私があなたを愛していることにかわりない。", rationale: "'Nでさえ' (đến cả N) nhấn mạnh một ví dụ, không diễn tả ý nghĩa 'cho dù' với sự trái ngược rõ rệt như 'Nであろうt'." }
        ]
    },
    {
        question: "Dù nói là đang nhập viện, nhưng tôi được bảo là có thể xuất viện trong vòng khoảng 3 ngày. Chọn cấu trúc ngữ pháp đúng.",
        correctAnswer: "入院とはいえ、3日ほどで退院できるそうだから。",
        options: [
            { text: "入院とはいえ、3日ほどで退院できるそうだから。", rationale: "Cấu trúc 'Nとはいえ' (Dù có nói là N đi nữa) chấp nhận vế trước ('nhập viện') nhưng đưa ra một ý mâu thuẫn/khác biệt ('chỉ 3 ngày là xuất viện'), rất phù hợp trong ngữ cảnh này." },
            { text: "入院につれて、3日ほどで退院できるそうだから。", rationale: "'Nにつれて' (càng N, càng...) diễn tả sự thay đổi tỷ lệ thuận, không phải sự trái ngược." },
            { text: "入院ばかりに、3日ほどで退院できるそうだから。", rationale: "'Nばかりに' (chỉ vì N) diễn tả nguyên nhân, thường dẫn đến kết quả tiêu cực, không phù hợp." },
            { text: "入院にかかわる、3日ほどで退院できるそうだから。", rationale: "'Nにかかわる' (liên quan đến N) không phải là cấu trúc ngữ pháp diễn tả sự trái ngược." }
        ]
    },
    {
        question: "Điền trợ từ thích hợp vào câu sau: 公共の場所 ＿＿ は、マナーが重んじられる。(Ở nơi công cộng, cách hành xử luôn được coi trọng.)",
        correctAnswer: "において",
        options: [
            { text: "において", rationale: "Trợ từ ghép 'において' (thường dùng dưới dạng 'に於いて') diễn tả nơi chốn ('ở nơi công cộng'), thời gian, hoặc sự liên quan đến sự vật/sự việc." },
            { text: "とともに", rationale: "'Nとともに' (cùng với N) không phù hợp với ý nghĩa 'ở nơi chốn'." },
            { text: "にとって", rationale: "'Nにとって' (đối với N) diễn tả quan điểm, không phải nơi chốn." },
            { text: "に関して", rationale: "'Nに関して' (liên quan đến N) diễn tả chủ đề, không phù hợp bằng 'において' khi diễn tả nơi chốn." }
        ]
    }
];