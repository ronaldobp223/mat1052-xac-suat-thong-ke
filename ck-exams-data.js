/* =========================================================================
   UET.MAT1052 · BỘ 2 ĐỀ CUỐI KỲ CHUẨN FORM THI THẬT (20 TN + 4 TL · 90 PHÚT)
   - Phần I: 20 câu Trắc nghiệm (0.25đ/câu = 5.00đ · ~40 phút)
   - Phần II: 4 câu Tự luận (1.25đ/câu = 5.00đ · ~50 phút)
     Mỗi câu Tự luận gồm: ô nhập kết quả số chấm tự động (0.75đ)
     + khung trình bày tự luận + bảng tự chấm tiêu chí Rubric (0.50đ)
   - Đúng 100% trọng số Đề cương MAT1052:
     CLO1 20% (2.0đ) · CLO2 20% (2.0đ) · CLO3 40% (4.0đ) · CLO4 20% (2.0đ)
   ========================================================================= */

function buildCKExams(frac, mSqrt, SVG_DIAGRAMS) {
  return {
    ck1: {
      id: "ck1",
      group: "Cuối kỳ (Tuần 1–15 · 20 TN + 4 TL)",
      title: "Đề luyện Cuối kỳ 01 — Chuẩn form UET (20 Trắc nghiệm + 4 Tự luận)",
      shortTitle: "Đề CK-01",
      subtitle: "Đúng cấu trúc đề thi Cuối kỳ MAT1052: 90 phút · 20 câu TN (5.0đ) + 4 câu TL (5.0đ) · CLO1 20% · CLO2 20% · CLO3 40% · CLO4 20%.",
      durationMin: 90,
      scope: "Tuần 1–15",
      clos: {
        CLO1: { label: "CLO1 · Khám phá, Đồ thị & OLS mô tả (20%)", weight: 2.0, minutes: 18 },
        CLO2: { label: "CLO2 · Xác suất, Bayes, Phân phối & CLT (20%)", weight: 2.0, minutes: 18 },
        CLO3: { label: "CLO3 · KTC, Bootstrap, Hoán vị & Kiểm định (40%)", weight: 4.0, minutes: 36 },
        CLO4: { label: "CLO4 · Nhân quả, Thiết kế, Hồi quy bội & Logistic (20%)", weight: 2.0, minutes: 18 }
      },
      questions: [
        /* ===================== PHẦN I · 20 CÂU TRẮC NGHIỆM (5.0đ) ===================== */
        {
          id: "CK1-01", part: "TN", clo: "CLO1", week: "Tuần 01", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Bảng <code>server_logs</code> gồm <strong>5.000 dòng</strong> ghi nhận 100 thời điểm đo trên mỗi trong <strong>50 máy chủ</strong>, có cột <code>server_id</code> kiểu <code>int64</code> (mã 101–150). Kết luận nào <strong>ĐÚNG</strong>?</p>`,
          options: [
            "Vì <code>server_id</code> có kiểu <code>int64</code> nên là biến định lượng rời rạc, tính trung bình có nghĩa.",
            "<code>server_id</code> là biến định danh; đơn vị quan sát của bảng là lượt đo (5.000 dòng), không phải 5.000 máy chủ độc lập.",
            "Cỡ mẫu độc lập của khảo sát máy chủ là n = 5.000.",
            "Cột <code>server_id</code> là biến thứ bậc vì các số 101–150 sắp tăng dần."
          ],
          ans: 1,
          steps: `• Kiểu lưu trữ <code>int64</code> trong pandas không quyết định loại biến thống kê; mã máy chỉ để nhận diện nên là biến <strong>định danh</strong>.<br>• Mỗi máy lặp lại 100 dòng ⇒ chỉ có 50 máy chủ độc lập; muốn tóm tắt theo máy phải <code>groupby('server_id')</code>.`,
          trap: "Nhầm <code>dtype = int64</code> là biến định lượng hoặc đếm số dòng thành số cá thể độc lập.",
          source: "Tuần 01 · Slide Tuần 01 · Problem Set 01"
        },
        {
          id: "CK1-02", part: "TN", clo: "CLO1", week: "Tuần 02–03", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Trên một Histogram mật độ có các khoảng rộng không đều: khoảng <code>[0, 2)</code> chứa <strong>20%</strong> dữ liệu, khoảng <code>[2, 6)</code> chứa <strong>40%</strong> dữ liệu. So sánh chiều cao hai thanh trên trục mật độ:</p>`,
          options: [
            "Thanh <code>[2, 6)</code> cao gấp đôi thanh <code>[0, 2)</code> vì 40% gấp đôi 20%.",
            "Hai thanh có chiều cao <strong>bằng nhau</strong> (đều bằng 0.10/đơn vị), vì diện tích mới biểu diễn tỷ lệ.",
            "Thanh <code>[0, 2)</code> cao gấp đôi thanh <code>[2, 6)</code>.",
            "Không thể vẽ Histogram khi các khoảng có độ rộng khác nhau."
          ],
          ans: 1,
          steps: `• Mật độ = ${frac("Tỷ lệ", "Bề rộng")}.<br>• Thanh <code>[0, 2)</code>: ${frac("0.20", "2")} = 0.10; Thanh <code>[2, 6)</code>: ${frac("0.40", "4")} = 0.10 ⇒ hai thanh cao bằng nhau!`,
          trap: "Quên chia tỷ lệ cho bề rộng khoảng khi đọc chiều cao Histogram mật độ.",
          source: "Tuần 03 · Slide Tuần 03 · STAT20 Ch.5"
        },
        {
          id: "CK1-03", part: "TN", clo: "CLO1", week: "Tuần 04", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Cho đường hồi quy OLS dự báo y theo x có hệ số góc <code>b<sub>y|x</sub> = 3.0</code> và hệ số tương quan <code>r = 0.6</code>. Độ dốc <code>b<sub>x|y</sub></code> khi hồi quy ngược x theo y bằng:</p>`,
          options: [
            `${frac(1, 3)} ≈ 0.333 vì hai đường hồi quy là hàm ngược của nhau.`,
            "0.12 vì tích hai độ dốc thỏa mãn b<sub>y|x</sub> · b<sub>x|y</sub> = r² = 0.36.",
            "0.60 vì hệ số góc bằng đúng hệ số tương quan.",
            "1.80 vì lấy r × b<sub>y|x</sub>."
          ],
          ans: 1,
          steps: `• Ta có b<sub>y|x</sub> · b<sub>x|y</sub> = r² = 0.6² = 0.36 ⇒ b<sub>x|y</sub> = ${frac("0.36", "3.0")} = <strong>0.12</strong>.`,
          trap: "Nghịch đảo b<sub>y|x</sub> thành 1/3 — chỉ đúng khi |r| = 1.",
          source: "Tuần 04 · Slide Tuần 04 · Problem Set 04"
        },
        {
          id: "CK1-04", part: "TN", clo: "CLO2", week: "Tuần 05", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Cho hai biến cố A, B thỏa mãn <code>P(A) = 0.40</code>, <code>P(B) = 0.50</code> và <code>P(A ∪ B) = 0.70</code>. Kết luận nào <strong>ĐÚNG</strong>?</p>`,
          options: [
            "A và B xung khắc nhau.",
            "P(A ∩ B) = 0.20 = P(A)·P(B) nên A và B <strong>độc lập</strong> (không xung khắc).",
            "P(A ∩ B) = 0.30 nên A và B phụ thuộc nhau.",
            "P(A | B) = 0."
          ],
          ans: 1,
          steps: `• P(A ∩ B) = P(A) + P(B) − P(A ∪ B) = 0.40 + 0.50 − 0.70 = <strong>0.20</strong>.<br>• Vì 0.20 = 0.40 × 0.50 = P(A)·P(B) ⇒ A, B độc lập và không xung khắc.`,
          trap: "Đánh đồng xung khắc (A ∩ B = ∅) với độc lập (P(A ∩ B) = P(A)P(B)).",
          source: "Tuần 05 · Slide Tuần 05 · Problem Set 05"
        },
        {
          id: "CK1-05", part: "TN", clo: "CLO2", week: "Tuần 06", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Lô hàng có 20 bo mạch gồm 4 lỗi. Rút <strong>không hoàn lại</strong> 5 bo mạch, gọi X là số bo mạch lỗi. Biểu thức <code>scipy.stats</code> tính đúng <strong>P(X ≤ 1)</strong> là:</p>`,
          options: [
            "<code>hypergeom.cdf(1, M=20, n=4, N=5)</code>",
            "<code>hypergeom.cdf(2, M=20, n=4, N=5)</code>",
            "<code>hypergeom.cdf(1, M=20, n=5, N=4)</code>",
            "<code>binom.cdf(1, n=5, p=0.2)</code>"
          ],
          ans: 0,
          steps: `• Rút không hoàn lại ⇒ Siêu bội. Quy ước SciPy: <code>M = 20</code> (tổng thể), <code>n = 4</code> (số phần tử lỗi K), <code>N = 5</code> (cỡ mẫu rút).<br>• P(X ≤ 1) dùng trực tiếp <code>cdf(1, ...)</code>.`,
          trap: "Đảo vị trí n (K) với N (cỡ mẫu) hoặc dùng <code>binom</code> cho rút không hoàn lại.",
          source: "Tuần 06 · Slide Tuần 06 · Problem Set 06"
        },
        {
          id: "CK1-06", part: "TN", clo: "CLO2", week: "Tuần 07", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Cho hai biến ngẫu nhiên độc lập X, Y với <code>SD(X) = 3</code> và <code>SD(Y) = 4</code>. Độ lệch chuẩn của hiệu <strong>SD(X − Y)</strong> bằng:</p>`,
          options: [
            "1 (lấy |3 − 4|)",
            "5 (vì Var(X − Y) = 3² + 4² = 25)",
            "7 (lấy 3 + 4)",
            "25 (bằng tổng hai phương sai)"
          ],
          ans: 1,
          steps: `• Do X, Y độc lập: Var(X − Y) = Var(X) + Var(Y) = 3² + 4² = 25 ⇒ SD(X − Y) = ${mSqrt(25)} = <strong>5</strong>.`,
          trap: "Trừ hai độ lệch chuẩn hoặc cộng thẳng hai độ lệch chuẩn thay vì cộng phương sai.",
          source: "Tuần 07 · Slide Tuần 07 · Problem Set 07"
        },
        {
          id: "CK1-07", part: "TN", clo: "CLO3", week: "Tuần 09", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Từ một mẫu ngẫu nhiên n = 100 sinh viên, ta tính được khoảng tin cậy 95% cho chiều cao trung bình μ là <strong>(168.4, 171.6) cm</strong>. Diễn giải nào <strong>CHÍNH XÁC</strong>?</p>`,
          options: [
            "Có 95% sinh viên trong toàn trường có chiều cao nằm giữa 168.4 cm và 171.6 cm.",
            "Nếu lặp lại quy trình lấy mẫu ngẫu nhiên và dựng khoảng rất nhiều lần, khoảng 95% số khoảng tạo ra sẽ chứa trung bình tổng thể thật μ.",
            "Tham số μ dao động ngẫu nhiên trong khoảng (168.4, 171.6) với xác suất 95%.",
            "Trung bình mẫu x̄ của các lần lấy mẫu sau chắc chắn 95% rơi vào (168.4, 171.6)."
          ],
          ans: 1,
          steps: `• Khoảng tin cậy ước lượng <strong>tham số cố định μ</strong> của quần thể theo nghĩa tần suất lặp lại quy trình lấy mẫu, KHÔNG phải khoảng phủ 95% cá thể.`,
          trap: "Nhầm khoảng tin cậy cho trung bình μ với khoảng chứa 95% cá thể.",
          source: "Tuần 09 · Slide Tuần 09 · STAT20 Ch.21"
        },
        {
          id: "CK1-08", part: "TN", clo: "CLO3", week: "Tuần 09", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Giữ nguyên độ tin cậy và độ lệch chuẩn tổng thể σ. Muốn giảm bề rộng biên sai số (ME) của khoảng tin cậy đi <strong>3 lần</strong>, ta cần tăng cỡ mẫu n lên gấp bao nhiêu lần?</p>`,
          options: ["3 lần", "6 lần", "9 lần", `${mSqrt(3)} lần`],
          ans: 2,
          steps: `• Vì ME = z<sub>α/2</sub> · ${frac("σ", mSqrt("n"))} tỷ lệ nghịch với ${mSqrt("n")}, để ME giảm 3 lần cần ${mSqrt("n'")} = 3${mSqrt("n")} ⇒ n' = <strong>9n</strong>.`,
          trap: "Nghĩ tăng n lên 3 lần sẽ giảm ME đi 3 lần.",
          source: "Tuần 09 · Slide Tuần 09 · Problem Set 09"
        },
        {
          id: "CK1-09", part: "TN", clo: "CLO3", week: "Tuần 09", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Khi ước lượng khoảng tin cậy cho trung bình tổng thể μ (tổng thể gần chuẩn, <strong>chưa biết σ</strong>) từ mẫu SRS cỡ <strong>n = 25</strong>, ta dùng phân phối nào và bậc tự do bằng mấy?</p>`,
          options: [
            "Phân phối chuẩn tắc Z, không cần bậc tự do.",
            "Phân phối t-Student với bậc tự do df = n − 1 = 24.",
            "Phân phối t-Student với bậc tự do df = n = 25.",
            "Phân phối χ² với bậc tự do df = 24."
          ],
          ans: 1,
          steps: `• Khi chưa biết σ và phải ước lượng bằng độ lệch chuẩn mẫu s, thống kê tuân theo phân phối t-Student với df = n − 1 = 25 − 1 = <strong>24</strong>.`,
          trap: "Dùng df = n hoặc quên rằng thay σ bằng s làm đuôi phân phối dày hơn chuẩn Z.",
          source: "Tuần 09 · Slide Tuần 09 · Problem Set 09"
        },
        {
          id: "CK1-10", part: "TN", clo: "CLO3", week: "Tuần 10", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Mẫu khảo sát ban đầu gồm n = 30 người bị <strong>thiên lệch chọn mẫu</strong> (chỉ hỏi người tình nguyện). Nếu chạy Bootstrap với <code>B = 100.000</code> lần lặp, điều gì xảy ra?</p>`,
          options: [
            "Thiên lệch chọn mẫu được loại bỏ hoàn toàn vì B rất lớn.",
            "B lớn chỉ làm mượt sai số mô phỏng Monte Carlo quanh mẫu ban đầu, KHÔNG chữa được thiên lệch chọn mẫu.",
            "Sai số chuẩn SE sẽ tiến về 0 khi B → ∞.",
            "Cỡ mẫu hiệu dụng tăng từ 30 lên 100.000."
          ],
          ans: 1,
          steps: `• Bootstrap tái lấy mẫu từ <em>chính mẫu gốc</em> nên chỉ ước lượng độ biến thiên quanh mẫu đó; tăng B chỉ giảm nhiễu mô phỏng, không thể khử selection bias hay tăng cỡ mẫu gốc n.`,
          trap: "Nhầm số lần lặp Bootstrap B với cỡ mẫu thực tế n.",
          source: "Tuần 10 · Slide Tuần 10 · STAT20 Ch.22"
        },
        {
          id: "CK1-11", part: "TN", clo: "CLO3", week: "Tuần 10", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Điểm khác biệt cốt lõi về <strong>tâm phân phối</strong> giữa Bootstrap (lập KTC cho hiệu hai nhóm) và Kiểm định hoán vị (Permutation test cho H₀: μ<sub>A</sub> = μ<sub>B</sub>) là:</p>`,
          options: [
            "Cả hai đều đặt tâm quanh 0.",
            "Bootstrap đặt tâm quanh hiệu quan sát của mẫu (x̄<sub>A</sub> − x̄<sub>B</sub>); Hoán vị tráo nhãn nên đặt tâm quanh 0 (thế giới giả H₀).",
            "Bootstrap đặt tâm quanh 0; Hoán vị đặt tâm quanh hiệu quan sát.",
            "Bootstrap không cần rút có hoàn lại còn Hoán vị rút có hoàn lại."
          ],
          ans: 1,
          steps: `• Bootstrap rút có hoàn lại riêng từng nhóm ⇒ phân phối xoay quanh ước lượng mẫu.<br>• Permutation tráo nhãn A/B để mô phỏng giả thuyết không H₀ (hiệu bằng 0) để tính p-value.`,
          trap: "Lấy trực tiếp phân phối Bootstrap (tâm ≠ 0) để đếm tỷ lệ vượt t<sub>obs</sub> làm p-value.",
          source: "Tuần 10 · Slide Tuần 10 · Problem Set 10"
        },
        {
          id: "CK1-12", part: "TN", clo: "CLO3", week: "Tuần 10", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Trong một kiểm định giả thuyết, ta thu được <strong>p-value = 0.018</strong>. Phát biểu nào diễn giải <strong>ĐÚNG</strong> bản chất của con số này?</p>`,
          options: [
            "Xác suất giả thuyết không H₀ đúng là 1.8%.",
            "Xác suất giả thuyết đối H<sub>A</sub> đúng là 98.2%.",
            "Nếu H₀ thật sự đúng, xác suất thu được thống kê mẫu cực đoan bằng hoặc hơn mức đã quan sát (theo chiều H<sub>A</sub>) là 1.8%.",
            "Xác suất mắc sai lầm loại II là 1.8%."
          ],
          ans: 2,
          steps: `• Định nghĩa chuẩn: p-value = P(dữ liệu cực đoan ≥ quan sát | H₀ đúng), tuyệt đối KHÔNG phải P(H₀ đúng | dữ liệu).`,
          trap: "Đảo ngược xác suất có điều kiện thành P(H₀ đúng | dữ liệu).",
          source: "Tuần 10 · Slide Tuần 10 · STAT20 Ch.23"
        },
        {
          id: "CK1-13", part: "TN", clo: "CLO3", week: "Tuần 10", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Khi kiểm định giả thuyết một tỷ lệ <code>H₀: p = p₀</code> bằng thống kê Z, phát biểu nào sau đây <strong>ĐÚNG</strong>?</p>`,
          options: [
            "Mẫu số sai số chuẩn bắt buộc dùng p₀: SE₀ = " + mSqrt(frac("p₀(1 − p₀)", "n")) + ", và chiều kiểm định H<sub>A</sub> phải chốt TRƯỚC khi xem dữ liệu.",
            "Mẫu số luôn dùng p̂ của mẫu giống hệt khi lập Khoảng tin cậy.",
            "Nếu thấy dữ liệu mẫu nghiêng về phía dương, ta nên đổi H<sub>A</sub> từ hai phía sang một phía để giảm p-value đi một nửa.",
            "Không cần kiểm tra điều kiện cỡ mẫu n·p₀ ≥ 10 và n(1 − p₀) ≥ 10."
          ],
          ans: 0,
          steps: `• Kiểm định giả thuyết tính phân phối rỗng dưới giả định H₀ đúng ⇒ dùng p₀ cho SE₀.<br>• Đổi từ 2 phía sang 1 phía sau khi nhìn dữ liệu là gian lận p-hacking làm phình sai lầm loại I.`,
          trap: "Dùng p̂ thay cho p₀ trong mẫu số kiểm định 1 tỷ lệ.",
          source: "Tuần 10 · Slide Tuần 10 · Problem Set 10"
        },
        {
          id: "CK1-14", part: "TN", clo: "CLO3", week: "Tuần 11", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Để đánh giá hiệu quả bản cập nhật phần mềm, kỹ sư đo độ trễ trên <strong>cùng 15 chiếc điện thoại</strong> trước và sau khi cập nhật. Phép kiểm định phù hợp nhất là:</p>`,
          options: [
            "Kiểm định t hai mẫu độc lập (Independent two-sample t-test).",
            "Kiểm định t ghép cặp (Paired t-test trên dãy 15 hiệu dᵢ = Trướcᵢ − Sauᵢ, df = 14).",
            "Kiểm định χ² tính độc lập.",
            "Kiểm định so sánh hai tỷ lệ dùng tỷ lệ gộp."
          ],
          ans: 1,
          steps: `• Hai phép đo thực hiện trên cùng một thiết bị tạo thành cặp phụ thuộc ⇒ dùng Paired t-test quy về kiểm định t một mẫu cho hiệu dᵢ (df = n − 1 = 14).`,
          trap: "Xử lý nhầm hai cột Trước/Sau trên cùng đối tượng thành 2 mẫu độc lập.",
          source: "Tuần 11 · Slide Tuần 11 · Problem Set 11"
        },
        {
          id: "CK1-15", part: "TN", clo: "CLO3", week: "Tuần 11", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Thử nghiệm A/B độc lập: nhóm A có 30/100 người mua, nhóm B có 50/100 người mua. Khi kiểm định <code>H₀: p<sub>A</sub> = p<sub>B</sub></code>, tỷ lệ gộp <strong>p̂<sub>gộp</sub></strong> dùng trong sai số chuẩn SE₀ bằng:</p>`,
          options: ["0.30", "0.40", "0.50", "0.20"],
          ans: 1,
          steps: `• Dưới H₀: p<sub>A</sub> = p<sub>B</sub>, ta gộp chung số thành công và cỡ mẫu: p̂<sub>gộp</sub> = ${frac("30 + 50", "100 + 100")} = ${frac(80, 200)} = <strong>0.40</strong>.`,
          trap: "Dùng riêng từng p̂<sub>A</sub>, p̂<sub>B</sub> mà không gộp dưới H₀.",
          source: "Tuần 11 · Slide Tuần 11 · STAT20 Ch.24"
        },
        {
          id: "CK1-16", part: "TN", clo: "CLO3", week: "Tuần 11", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Trong kiểm định tính độc lập χ² trên một bảng liên hợp kích thước <strong>3 hàng × 4 cột</strong>, bậc tự do <code>df</code> và điều kiện xấp xỉ hợp lệ là:</p>`,
          options: [
            "df = 12 và mọi tần số quan sát O<sub>ij</sub> ≥ 5.",
            "df = (3 − 1)(4 − 1) = 6 và mọi tần số <em>kỳ vọng</em> E<sub>ij</sub> ≥ 5.",
            "df = 3 + 4 − 1 = 6 và mọi tần số quan sát O<sub>ij</sub> ≥ 5.",
            "df = 11 và tổng cỡ mẫu N ≥ 30."
          ],
          ans: 1,
          steps: `• Bảng r × c có df = (r − 1)(c − 1) = 2 × 3 = <strong>6</strong>.<br>• Điều kiện xấp xỉ χ² luôn kiểm trên <strong>tần số kỳ vọng E<sub>ij</sub> ≥ 5</strong>, không phải O<sub>ij</sub>.`,
          trap: "Kiểm tra điều kiện ≥ 5 trên ô quan sát O<sub>ij</sub> thay vì E<sub>ij</sub>.",
          source: "Tuần 11 · Slide Tuần 11 · STAT20 Ch.25"
        },
        {
          id: "CK1-17", part: "TN", clo: "CLO3", week: "Tuần 11", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Một kiểm định có mức ý nghĩa <code>α = 0.05</code> và xác suất mắc sai lầm loại II tại hiệu ứng mục tiêu là <code>β = 0.15</code>. Lực kiểm định (<strong>Power</strong>) và ý nghĩa của nó là:</p>`,
          options: [
            "Power = 1 − α = 0.95 (xác suất chấp nhận H₀ khi H₀ đúng).",
            "Power = 1 − β = 0.85 (xác suất bác bỏ đúng H₀ khi hiệu ứng thật sự tồn tại).",
            "Power = α + β = 0.20.",
            "Power = β = 0.15."
          ],
          ans: 1,
          steps: `• Lực kiểm định Power = 1 − β = 1 − 0.15 = <strong>0.85</strong> (85% cơ hội phát hiện được hiệu ứng thật khi H₀ sai).`,
          trap: "Nhầm Power = 1 − α thay vì 1 − β.",
          source: "Tuần 11 · Slide Tuần 11 · STAT20 Ch.26"
        },
        {
          id: "CK1-18", part: "TN", clo: "CLO4", week: "Tuần 12–13", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Trường đại học thử nghiệm phương pháp dạy mới trên <strong>10 lớp học</strong> (mỗi lớp 35 SV, tổng 350 SV) bằng cách bốc thăm chọn 5 lớp dạy mới và 5 lớp dạy cũ. Thiết kế này là gì và có bao nhiêu đơn vị thí nghiệm độc lập?</p>`,
          options: [
            "Phân khối (Block RCT); 350 đơn vị thí nghiệm độc lập.",
            "Phân cụm (Cluster RCT); <strong>10 lớp học</strong> là 10 đơn vị thí nghiệm độc lập (350 là số đơn vị quan sát).",
            "Ngẫu nhiên hoàn toàn (CRD); 350 đơn vị thí nghiệm độc lập.",
            "Nghiên cứu bệnh–chứng (Case–Control); 10 đơn vị."
          ],
          ans: 1,
          steps: `• Gán ngẫu nhiên được thực hiện ở cấp <strong>lớp học (cụm)</strong> ⇒ Cluster RCT với <strong>10 đơn vị thí nghiệm độc lập</strong>; sinh viên trong cùng lớp có tương quan nội cụm.`,
          trap: "Đếm 350 sinh viên thành 350 lần lặp độc lập làm đánh giá thấp SE.",
          source: "Tuần 13 · Slide Tuần 13 · Problem Set 13"
        },
        {
          id: "CK1-19", part: "TN", clo: "CLO4", week: "Tuần 13–14", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Phát biểu nào dưới đây <strong>SAI</strong> khi phân tích hồi quy đa biến và nghiên cứu quan sát?</p>`,
          options: [
            "Thêm một biến giải thích bất kỳ vào mô hình OLS làm R² không bao giờ giảm, nhưng R²<sub>hiệu chỉnh</sub> có thể giảm.",
            "Khi gọi <code>variance_inflation_factor</code> trong <code>statsmodels</code>, bắt buộc thêm cột hằng <code>sm.add_constant(X)</code>.",
            "Trong nghiên cứu Case–Control (chọn sẵn ca bệnh và ca chứng), ta chỉ ước lượng hợp lệ tỉ số chênh OR.",
            "Nếu hai nhóm có đường xu hướng song song trong DID thì mức điểm ban đầu trước can thiệp của hai nhóm bắt buộc phải bằng nhau."
          ],
          ans: 3,
          steps: `• Giả định xu hướng song song trong DID KHÔNG đòi hỏi mức xuất phát trước can thiệp bằng nhau — chỉ yêu cầu tốc độ biến thiên theo thời gian nếu không có can thiệp là như nhau.`,
          trap: "Hiểu nhầm xu hướng song song thành hai nhóm phải cùng điểm xuất phát.",
          source: "Tuần 13–14 · Slide Tuần 13 & 14"
        },
        {
          id: "CK1-20", part: "TN", clo: "CLO4", week: "Tuần 15", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Trong mô hình Hồi quy Logistic, biến <code>so_gio</code> có hệ số ước lượng <code>b = 0.25</code>. Khi <code>so_gio</code> tăng thêm 1 đơn vị (giữ biến khác cố định), kết luận nào <strong>ĐÚNG</strong>?</p>`,
          options: [
            "Xác suất dự đoán p̂ tăng cộng thêm đúng 0.25.",
            "Xác suất dự đoán p̂ nhân thêm e<sup>0.25</sup> ≈ 1.284 lần.",
            "Tỉ số chênh odds = " + frac("p̂", "1 − p̂") + " nhân thêm e<sup>0.25</sup> ≈ 1.284 lần.",
            "RMSE tập huấn luyện giảm đi 0.25."
          ],
          ans: 2,
          steps: `• Mô hình Logistic tuyến tính trên thang log-odds η = ln(odds) ⇒ tăng x thêm 1 làm log-odds cộng thêm b = 0.25, tương đương <strong>odds nhân e<sup>0.25</sup> ≈ 1.284 lần</strong>.`,
          trap: "Hiểu nhầm e<sup>b</sup> là nhân trực tiếp xác suất p̂.",
          source: "Tuần 15 · Slide Tuần 15 · Problem Set 15"
        },

        /* ===================== PHẦN II · 4 CÂU TỰ LUẬN (5.0đ) ===================== */
        {
          id: "CK1-TL1", part: "TL", clo: "CLO1", week: "Tuần 04", pts: 1.25, minutes: 12, type: "essay",
          prompt: `<p><strong>Câu Tự luận 1 (CLO1 · 1.25 điểm):</strong> Khảo sát <code>n = 40</code> sinh viên lập trình, ta thu được các đặc trưng mẫu của số giờ tự học <code>x</code> và số lỗi biên dịch <code>y</code>:</p>
                   <p><code>x̄ = 80 giờ, s<sub>x</sub> = 10</code> · <code>ȳ = 24 lỗi, s<sub>y</sub> = 6</code> · Hệ số tương quan Pearson <code>r = −0.8</code>.</p>
                   <p><strong>a)</strong> Tính hệ số góc <strong>b₁</strong> và hệ số chặn <strong>b₀</strong> của đường hồi quy OLS dự báo y theo x.<br>
                   <strong>b)</strong> Dùng mô hình trên dự báo số lỗi <strong>ŷ</strong> cho sinh viên tự học <strong>x = 85 giờ</strong>.<br>
                   <strong>c)</strong> Diễn giải ý nghĩa của b₁ trong ngữ cảnh bài toán, và giải thích ngắn gọn vì sao không nên dùng b₀ để kết luận về người học 0 giờ hay khẳng định ngay quan hệ nhân quả.</p>`,
          numParts: [
            { key: "a1", label: "Ý a1) Hệ số góc b₁ =", ans: -0.48, tol: 0.005, unit: "lỗi/giờ", pts: 0.25 },
            { key: "a2", label: "Ý a2) Hệ số chặn b₀ =", ans: 62.4, tol: 0.05, unit: "lỗi", pts: 0.25 },
            { key: "b", label: "Ý b) Dự báo ŷ(85) =", ans: 21.6, tol: 0.05, unit: "lỗi", pts: 0.25 }
          ],
          rubricItems: [
            { key: "r1", label: `Viết đúng công thức b₁ = r·${frac("s<sub>y</sub>", "s<sub>x</sub>")}, b₀ = ȳ − b₁x̄ và viết rõ phương trình ŷ = 62.4 − 0.48x.`, pts: 0.25 },
            { key: "r2", label: "Diễn giải chuẩn b₁ (tăng 1 giờ học ⇒ dự báo giảm 0.48 lỗi) + nêu rõ tránh ngoại suy tại x = 0 và tương quan quan sát ≠ nhân quả.", pts: 0.25 }
          ],
          steps: `• <strong>Ý a)</strong> b₁ = r · ${frac("s<sub>y</sub>", "s<sub>x</sub>")} = −0.8 × ${frac(6, 10)} = <strong>−0.48</strong> (lỗi/giờ).<br>
                  &nbsp;&nbsp;b₀ = ȳ − b₁·x̄ = 24 − (−0.48) × 80 = 24 + 38.4 = <strong>62.4</strong> ⇒ Phương trình OLS: <strong>ŷ = 62.4 − 0.48x</strong>.<br>
                  • <strong>Ý b)</strong> Tại x = 85: ŷ(85) = 62.4 − 0.48 × 85 = 62.4 − 40.8 = <strong>21.6 lỗi</strong>.<br>
                  • <strong>Ý c)</strong> Mỗi giờ tự học tăng thêm gắn với mức giảm dự báo trung bình 0.48 lỗi biên dịch. Không diễn giải b₀ = 62.4 như giá trị thật tại x = 0 vì ngoại suy xa miền dữ liệu (x̄ = 80), và dữ liệu quan sát chưa đủ kết luận nhân quả.`,
          trap: `Đảo ngược tỷ số thành ${frac("s<sub>x</sub>", "s<sub>y</sub>")} hoặc quên dấu trừ của r = −0.8.`,
          source: "Tuần 04 · Slide Tuần 04 · Problem Set 04"
        },
        {
          id: "CK1-TL2", part: "TL", clo: "CLO2", week: "Tuần 05 & 07", pts: 1.25, minutes: 12, type: "essay",
          viz: () => SVG_DIAGRAMS.bayes_tree("0.60", "0.40", "0.05", "0.10", "Máy M", "Máy N", "Lỗi"),
          prompt: `<p><strong>Câu Tự luận 2 (CLO2 · 1.25 điểm):</strong></p>
                   <p><strong>Phần 1 (Bayes):</strong> Nhà máy có 2 dây chuyền: dây chuyền <strong>M</strong> sản xuất <code>60%</code> sản lượng (tỷ lệ lỗi <code>5%</code>); dây chuyền <strong>N</strong> sản xuất <code>40%</code> (tỷ lệ lỗi <code>10%</code>). Lấy ngẫu nhiên 1 sản phẩm thấy nó <strong>ĐẠT CHUẨN (không lỗi)</strong>. Tính <strong>P(M | Không lỗi)</strong> (làm tròn 4 chữ số thập phân hoặc nhập phân số).</p>
                   <p><strong>Phần 2 (CLT):</strong> Khối lượng mỗi kiện hàng là các biến độc lập cùng phân phối với <code>μ = 12 kg, σ = 3 kg</code>. Một xe chở <code>n = 36</code> kiện, tổng khối lượng <strong>S₃₆ = ∑Xᵢ</strong>. Cho <code>Φ(1.0) = 0.8413</code>. Tính <strong>SD(S₃₆)</strong> và xác suất xe vượt tải <strong>P(S₃₆ &gt; 450 kg)</strong>.</p>`,
          numParts: [
            { key: "a", label: "Ý a) P(M | Không lỗi) =", ans: 19 / 31, tol: 0.002, unit: "", pts: 0.25 },
            { key: "b", label: "Ý b) SD(S₃₆) =", ans: 18, tol: 0.01, unit: "kg", pts: 0.25 },
            { key: "c", label: "Ý c) P(S₃₆ > 450) =", ans: 0.1587, tol: 0.002, unit: "", pts: 0.25 }
          ],
          rubricItems: [
            { key: "r1", label: "Tính đúng xác suất toàn phần P(Không lỗi) = 0.60×0.95 + 0.40×0.90 = 0.93 và viết đúng công thức Bayes.", pts: 0.25 },
            { key: "r2", label: `Áp dụng đúng CLT cho tổng S₃₆ ≈ N(432, 18²), chuẩn hóa Z = ${frac("450 − 432", 18)} = +1.0 và lấy đuôi phải 1 − Φ(1.0).`, pts: 0.25 }
          ],
          steps: `• <strong>Phần 1 (Bayes):</strong><br>
                  &nbsp;&nbsp;P(Không lỗi) = 0.60 × 0.95 + 0.40 × 0.90 = 0.57 + 0.36 = 0.93.<br>
                  &nbsp;&nbsp;P(M | Không lỗi) = ${frac("0.57", "0.93")} = ${frac(19, 31)} ≈ <strong>0.6129</strong>.<br>
                  • <strong>Phần 2 (CLT cho tổng):</strong><br>
                  &nbsp;&nbsp;E(S₃₆) = 36 × 12 = 432 kg; SD(S₃₆) = ${mSqrt(36)} × 3 = <strong>18 kg</strong>.<br>
                  &nbsp;&nbsp;Z = ${frac("450 − 432", 18)} = +1.0 ⇒ P(S₃₆ &gt; 450) ≈ 1 − Φ(1.0) = 1 − 0.8413 = <strong>0.1587</strong>.`,
          trap: `Tính nhầm P(M | Lỗi) = 3/7 thay vì P(M | Không lỗi), hoặc nhân 36 × 3 = 108 thay vì ${mSqrt(36)} × 3.`,
          source: "Tuần 05 & 07 · Slide Tuần 05, 07 · Problem Set 05, 07"
        },
        {
          id: "CK1-TL3", part: "TL", clo: "CLO3", week: "Tuần 09–10", pts: 1.25, minutes: 14, type: "essay",
          viz: () => SVG_DIAGRAMS.normal_tail("p₀ = 0.60", "p̂ = 0.68 (Z=2.0)", 2.0, "Z = +2.0", "Kiểm định một tỷ lệ dưới H₀: p = 0.60"),
          prompt: `<p><strong>Câu Tự luận 3 (CLO3 · 1.25 điểm):</strong></p>
                   <p><strong>a) Cỡ mẫu cho KTC:</strong> Nhóm nghiên cứu cần lập KTC <strong>95%</strong> (<code>z<sub>0.025</sub> = 1.96</code>) cho tỷ lệ người dùng ủng hộ tính năng mới với sai số biên tối đa <strong>E = 0.04</strong>. Do chưa có tỷ lệ sơ bộ, dùng cận an toàn <code>p = 0.5</code>. Tìm cỡ mẫu tối thiểu <strong>n</strong> (số nguyên).</p>
                   <p><strong>b) Kiểm định 1 tỷ lệ:</strong> Sau đó, nhóm khảo sát ngẫu nhiên <code>n = 150</code> người dùng và thấy <code>x = 102</code> người ủng hộ. Thực hiện kiểm định <code>H₀: p = 0.60</code> đối đầu <code>H<sub>A</sub>: p &gt; 0.60</code> ở mức ý nghĩa <code>α = 0.05</code> (<code>z<sub>0.05</sub> = 1.645</code>). Tính <strong>SE₀</strong> dưới H₀, thống kê <strong>Z</strong>, kiểm tra điều kiện xấp xỉ và nêu kết luận.</p>`,
          numParts: [
            { key: "a", label: "Ý a) Cỡ mẫu tối thiểu n =", ans: 601, tol: 0.01, unit: "người", pts: 0.25 },
            { key: "b1", label: "Ý b1) Sai số chuẩn dưới H₀ (SE₀) =", ans: 0.04, tol: 0.001, unit: "", pts: 0.25 },
            { key: "b2", label: "Ý b2) Thống kê kiểm định Z =", ans: 2.0, tol: 0.01, unit: "", pts: 0.25 }
          ],
          rubricItems: [
            { key: "r1", label: "Giải thích đúng quy tắc làm tròn LÊN (600.25 → 601) và kiểm tra điều kiện n·p₀ = 90 ≥ 10, n(1 − p₀) = 60 ≥ 10.", pts: 0.25 },
            { key: "r2", label: "So sánh Z = 2.0 > z₀.₀₅ = 1.645 (p-value ≈ 0.0228 < 0.05) và kết luận bác bỏ H₀: có đủ bằng chứng tỷ lệ ủng hộ > 60%.", pts: 0.25 }
          ],
          steps: `• <strong>Ý a)</strong> n ≥ ${frac("1.96² × 0.5 × 0.5", "0.04²")} = ${frac("0.9604", "0.0016")} = 600.25 ⇒ làm tròn lên <strong>n = 601 người</strong>.<br>
                  • <strong>Ý b)</strong> Tỷ lệ mẫu p̂ = ${frac(102, 150)} = 0.68. Điều kiện dưới H₀: 150×0.6 = 90 ≥ 10 và 150×0.4 = 60 ≥ 10 (thỏa mãn).<br>
                  &nbsp;&nbsp;SE₀ = ${mSqrt(frac("0.60 × 0.40", 150))} = ${mSqrt("0.0016")} = <strong>0.04</strong>.<br>
                  &nbsp;&nbsp;Z = ${frac("0.68 − 0.60", "0.04")} = <strong>2.0</strong> &gt; 1.645 (p-value = 1 − Φ(2.0) ≈ 0.0228 &lt; 0.05) ⇒ <strong>Bác bỏ H₀</strong> ở mức α = 5%.`,
          trap: "Làm tròn xuống thành 600, hoặc thay nhầm p̂ = 0.68 vào SE₀ thay vì p₀ = 0.60.",
          source: "Tuần 09–10 · Slide Tuần 09 & 10 · Problem Set 09–10"
        },
        {
          id: "CK1-TL4", part: "TL", clo: "CLO4", week: "Tuần 12, 14 & 15", pts: 1.25, minutes: 12, type: "essay",
          prompt: `<p><strong>Câu Tự luận 4 (CLO4 · 1.25 điểm):</strong></p>
                   <p><strong>a) Suy luận nhân quả:</strong> Đánh giá tác động nhân quả khóa học bằng chuẩn hóa theo tầng: Tầng Nền Cao chiếm <code>40%</code> tổng thể (hiệu ứng trong tầng <code>Δ = +6.0</code>), Tầng Nền Thấp chiếm <code>60%</code> (<code>Δ = +8.0</code>). Tính <strong>ATE</strong> và nêu 3 giả định nhận diện cần có.</p>
                   <p><strong>b) Hồi quy đa biến:</strong> Mô hình OLS có <code>n = 25</code> quan sát, <code>p = 3</code> biến giải thích, <code>RSS = 105</code> và <code>TSS = 600</code>. Tính <strong>R²<sub>hiệu chỉnh</sub></strong>.</p>
                   <p><strong>c) Đánh giá phân loại:</strong> Ma trận nhầm lẫn trên 100 mẫu có <code>TP = 18, FP = 2, FN = 6, TN = 74</code>. Tính <strong>F1-score</strong> (nhập thập phân 4 chữ số hoặc phân số).</p>`,
          numParts: [
            { key: "a", label: "Ý a) ATE chuẩn hóa =", ans: 7.2, tol: 0.01, unit: "điểm", pts: 0.25 },
            { key: "b", label: "Ý b) R² hiệu chỉnh =", ans: 0.80, tol: 0.005, unit: "", pts: 0.25 },
            { key: "c", label: "Ý c) F1-score =", ans: 9 / 11, tol: 0.002, unit: "", pts: 0.25 }
          ],
          rubricItems: [
            { key: "r1", label: "Nêu đầy đủ 3 giả định nhân quả trên dữ liệu quan sát: SUTVA, Ignorability (không còn nhiễu ẩn trong tầng X) và Positivity (0 < P(Z=1|X) < 1).", pts: 0.25 },
            { key: "r2", label: "Dùng đúng bậc tự do n − p − 1 = 21 khi tính R² hiệu chỉnh và trình bày đủ Precision = 0.90, Recall = 0.75 trước khi tính trung bình điều hòa F1.", pts: 0.25 }
          ],
          steps: `• <strong>Ý a)</strong> ATE = 0.40 × 6.0 + 0.60 × 8.0 = 2.4 + 4.8 = <strong>7.2 điểm</strong> (cần SUTVA, Ignorability, Positivity).<br>
                  • <strong>Ý b)</strong> R²<sub>hiệu chỉnh</sub> = 1 − ${frac(frac(105, "25 − 3 − 1"), frac(600, "25 − 1"))} = 1 − ${frac(frac(105, 21), frac(600, 24))} = 1 − ${frac(5, 25)} = <strong>0.80</strong>.<br>
                  • <strong>Ý c)</strong> Precision = ${frac(18, 20)} = 0.90; Recall = ${frac(18, 24)} = 0.75 ⇒ F1 = ${frac("2 × 0.90 × 0.75", "0.90 + 0.75")} = ${frac(9, 11)} ≈ <strong>0.8182</strong>.`,
          trap: "Lấy trung bình cộng (6+8)/2 = 7.0 cho ATE, chia nhầm n − p thay vì n − p − 1, hoặc lấy trung bình cộng (0.90+0.75)/2 cho F1.",
          source: "Tuần 12, 14, 15 · Slide Tuần 12, 14, 15"
        }
      ]
    },

    ck2: {
      id: "ck2",
      group: "Cuối kỳ (Tuần 1–15 · 20 TN + 4 TL)",
      title: "Đề luyện Cuối kỳ 02 — Chuẩn form UET (20 Trắc nghiệm + 4 Tự luận)",
      shortTitle: "Đề CK-02",
      subtitle: "Bộ đề Cuối kỳ số 02 chuẩn cấu trúc MAT1052: 90 phút · 20 câu TN (5.0đ) + 4 câu TL (5.0đ) · CLO1 20% · CLO2 20% · CLO3 40% · CLO4 20%.",
      durationMin: 90,
      scope: "Tuần 1–15",
      clos: {
        CLO1: { label: "CLO1 · Mô tả, Đồ thị plotnine & Biến giả OLS (20%)", weight: 2.0, minutes: 18 },
        CLO2: { label: "CLO2 · Phần bù, Poisson, Phân phối Chuẩn & PDF (20%)", weight: 2.0, minutes: 18 },
        CLO3: { label: "CLO3 · KTC t, Hoán vị, 2 tỷ lệ, χ² & Sai lầm (40%)", weight: 4.0, minutes: 36 },
        CLO4: { label: "CLO4 · Case–Control OR, Tương tác, VIF & Logistic (20%)", weight: 2.0, minutes: 18 }
      },
      questions: [
        /* ===================== PHẦN I · 20 CÂU TRẮC NGHIỆM (5.0đ) ===================== */
        {
          id: "CK2-01", part: "TN", clo: "CLO1", week: "Tuần 02", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Xét mẫu số liệu lệch phải rất mạnh có chứa ngoại lệ lớn. Cặp hàm mất mát / thước đo nào sau đây <strong>ĐÚNG</strong>?</p>`,
          options: [
            "Trung bình x̄ làm cực tiểu hàm mất mát L₁ = ∑|xᵢ − c|.",
            "Trung vị (Med) làm cực tiểu L₁ = ∑|xᵢ − c|; Trung bình (x̄) làm cực tiểu L₂ = ∑(xᵢ − c)²; cặp (Med, IQR) bền vững trước ngoại lệ hơn (x̄, s).",
            "Đầu râu trên Boxplot (<code>whis=1.5</code>) luôn vẽ kéo dài đến đúng vạch Q₃ + 1.5·IQR kể cả khi không có điểm dữ liệu ở đó.",
            "Hàm <code>np.std(x)</code> mặc định chia cho n − 1."
          ],
          ans: 1,
          steps: `• L₁ tối ưu tại Trung vị, L₂ tối ưu tại Trung bình; (Med, IQR) ít nhạy ngoại lệ. Đầu râu Boxplot dừng tại điểm thực tế ≤ hàng rào, và <code>np.std</code> mặc định <code>ddof=0</code>.`,
          trap: "Nhầm L₁ với L₂ hoặc quên <code>ddof=1</code> trong NumPy.",
          source: "Tuần 02 · Slide Tuần 02 · STAT20 Ch.3"
        },
        {
          id: "CK2-02", part: "TN", clo: "CLO1", week: "Tuần 03", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Trong Python (<code>pandas</code> và <code>plotnine</code>), phát biểu nào <strong>ĐÚNG</strong>?</p>`,
          options: [
            "<code>pd.crosstab(a, b, normalize='index')</code> tính phân phối có điều kiện theo từng <strong>hàng</strong> (mỗi hàng cộng lại bằng 1).",
            "<code>pd.crosstab(a, b, normalize='columns')</code> chia mọi ô cho tổng toàn bảng N.",
            "Muốn tô tất cả các điểm cùng màu xanh cố định, ta đặt <code>color='blue'</code> vào bên trong <code>aes()</code>.",
            "Nghịch lý Simpson không thể xảy ra nếu hai nhóm có tổng cỡ mẫu bằng nhau."
          ],
          ans: 0,
          steps: `• <code>normalize='index'</code> chuẩn hóa theo hàng; <code>'columns'</code> theo cột; <code>'all'</code> toàn bảng.<br>• Hằng số màu <code>color='blue'</code> đặt NGOÀI <code>aes()</code>.`,
          trap: "Đặt thuộc tính hằng số vào trong <code>aes()</code>.",
          source: "Tuần 02–03 · Slide Tuần 02 & 03"
        },
        {
          id: "CK2-03", part: "TN", clo: "CLO1", week: "Tuần 04", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Cho mô hình OLS: <code>Energy_hat = 120 + 2.5·Hours − 18·EcoMode</code> (<code>EcoMode = 1</code> khi bật chế độ tiết kiệm). Nhận định nào <strong>ĐÚNG</strong>?</p>`,
          options: [
            "Khi bật <code>EcoMode = 1</code>, độ dốc theo <code>Hours</code> giảm xuống còn 2.5 − 18 = −15.5.",
            "Ở cùng số giờ <code>Hours</code>, bật <code>EcoMode = 1</code> làm giảm dự báo trung bình 18 kWh (hai đường thẳng song song cùng độ dốc 2.5).",
            "Nếu tính ra r = 0 giữa hai biến thì chúng chắc chắn độc lập hoàn toàn.",
            "Tổng các phần dư của mô hình có hệ số chặn luôn khác 0."
          ],
          ans: 1,
          steps: `• Mô hình cộng tính (chưa có số hạng tương tác <code>Hours·EcoMode</code>) tạo hai đường song song cùng độ dốc 2.5, lệch tung độ đúng −18 kWh.`,
          trap: "Cộng/trừ hệ số biến giả vào độ dốc khi chưa có tương tác.",
          source: "Tuần 04 · Slide Tuần 04 · Problem Set 04"
        },
        {
          id: "CK2-04", part: "TN", clo: "CLO2", week: "Tuần 05–06", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Lắp <strong>n</strong> cảm biến hoạt động độc lập, mỗi cảm biến hỏng với xác suất <code>p = 0.2</code>. Số <strong>n nguyên nhỏ nhất</strong> để xác suất có <strong>ít nhất 1 cảm biến hỏng lớn hơn 0.50</strong> là:</p>`,
          options: [
            "n = 3 (vì 3 × 0.2 = 0.60 > 0.50).",
            "n = 4 (vì 1 − 0.8³ = 0.488 < 0.50, còn 1 − 0.8⁴ = 0.5904 > 0.50).",
            "n = 2 (vì 1 − 0.2² = 0.96 > 0.50).",
            "n = 5 (vì kỳ vọng np = 1)."
          ],
          ans: 1,
          steps: `• Dùng phần bù: P(ít nhất 1 hỏng) = 1 − (1 − 0.2)ⁿ = 1 − 0.8ⁿ. Thử n = 3 được 0.488 &lt; 0.50; n = 4 được 0.5904 &gt; 0.50 ⇒ <strong>n = 4</strong>.`,
          trap: "Dùng sai kỳ vọng np = 0.2n > 0.50 thay vì xác suất phần bù 1 − 0.8ⁿ.",
          source: "Tuần 05–06 · Slide Tuần 05 & 06"
        },
        {
          id: "CK2-05", part: "TN", clo: "CLO2", week: "Tuần 06", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Yêu cầu đến cổng thanh toán theo quá trình Poisson với tốc độ trung bình <strong>2 yêu cầu/phút</strong>. Lệnh Python nào tính đúng xác suất có <strong>ít nhất 2 yêu cầu</strong> trong khoảng <strong>2 phút</strong>?</p>`,
          options: [
            "<code>1 - poisson.cdf(1, mu=4)</code>",
            "<code>1 - poisson.cdf(2, mu=4)</code>",
            "<code>1 - poisson.cdf(1, mu=2)</code>",
            "<code>poisson.pmf(2, mu=4)</code>"
          ],
          ans: 0,
          steps: `• Trong 2 phút: λ = 2 × 2 = 4.<br>• P(X ≥ 2) = 1 − P(X ≤ 1) = <code>1 - poisson.cdf(1, mu=4)</code>.`,
          trap: "Quên nhân λ theo thời gian 2 phút hoặc viết nhầm <code>cdf(2)</code> làm mất X = 2.",
          source: "Tuần 06 · Slide Tuần 06 · Problem Set 06"
        },
        {
          id: "CK2-06", part: "TN", clo: "CLO2", week: "Tuần 07", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Cho biến chuẩn <code>X ~ N(μ = 100, σ² = 225)</code> (tức độ lệch chuẩn <code>σ = 15</code>). Khẳng định nào <strong>ĐÚNG</strong>?</p>`,
          options: [
            "Khởi tạo trong SciPy bằng <code>norm(loc=100, scale=225)</code>.",
            "Theo quy tắc 68–95–99.7, khoảng (85, 115) chứa xấp xỉ 68% xác suất và trong SciPy viết <code>norm(loc=100, scale=15)</code>.",
            "Xác suất P(X = 100) bằng 0.50.",
            "Hàm <code>rng.exponential(scale=λ)</code> nhận trực tiếp tốc độ λ."
          ],
          ans: 1,
          steps: `• Khoảng [μ − σ, μ + σ] = (85, 115) phủ ~68.27%. Trong SciPy, <code>norm(loc, scale)</code> luôn nhận <strong>SD σ = 15</strong>, không nhận σ² = 225.`,
          trap: "Truyền phương sai 225 vào tham số <code>scale</code> của <code>norm</code>.",
          source: "Tuần 07 · Slide Tuần 07 · Problem Set 07"
        },
        {
          id: "CK2-07", part: "TN", clo: "CLO3", week: "Tuần 09", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Khi phân biệt 3 cấp độ phân phối trong suy luận thống kê (Quần thể, Một mẫu quan sát, Phân phối mẫu của x̄), nhận định nào <strong>ĐÚNG</strong>?</p>`,
          options: [
            "Tham số quần thể μ thay đổi ngẫu nhiên sau mỗi lần lấy mẫu.",
            "Phân phối mẫu của x̄ mô tả độ dao động của x̄ qua vô số mẫu cùng cỡ n, có độ lệch chuẩn là sai số chuẩn SE = " + frac("σ", mSqrt("n")) + ".",
            "Độ lệch chuẩn mẫu s luôn nhỏ hơn sai số chuẩn SE.",
            "Tăng cỡ mẫu n khiến độ lệch chuẩn tổng thể σ giảm về 0."
          ],
          ans: 1,
          steps: `• Quần thể (μ, σ) là cố định; thống kê mẫu x̄ dao động giữa các mẫu với độ lệch chuẩn SE(x̄) = ${frac("σ", mSqrt("n"))}.`,
          trap: "Nhầm độ lệch chuẩn của dữ liệu gốc (s, σ) với sai số chuẩn của trung bình mẫu (SE).",
          source: "Tuần 09 · Slide Tuần 09"
        },
        {
          id: "CK2-08", part: "TN", clo: "CLO3", week: "Tuần 09", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Trên cùng một bộ dữ liệu mẫu, so sánh độ rộng của Khoảng tin cậy <strong>99%</strong> với Khoảng tin cậy <strong>95%</strong> cho trung bình μ:</p>`,
          options: [
            "KTC 99% hẹp hơn KTC 95% vì chính xác hơn.",
            "KTC 99% luôn <strong>rộng hơn</strong> KTC 95% vì giá trị tới hạn lớn hơn (vd z<sub>0.005</sub> = 2.576 &gt; z<sub>0.025</sub> = 1.960).",
            "Hai khoảng có độ rộng bằng nhau vì cùng cỡ mẫu n.",
            "Không so sánh được nếu không biết x̄."
          ],
          ans: 1,
          steps: `• Muốn tăng độ tin cậy phủ tham số thật từ 95% lên 99% trên cùng mẫu, ta buộc phải mở rộng biên sai số ME.`,
          trap: "Nghĩ độ tin cậy cao hơn thì khoảng hẹp hơn.",
          source: "Tuần 09 · Slide Tuần 09"
        },
        {
          id: "CK2-09", part: "TN", clo: "CLO3", week: "Tuần 09", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Khi tìm cỡ mẫu tối thiểu cho KTC tỷ lệ p với biên sai số E cho trước mà <em>chưa biết</em> ước lượng ban đầu của p, ta thay <code>p(1 − p)</code> bằng giá trị an toàn nào?</p>`,
          options: ["0.10", "0.25 (đạt cực đại tại p = 0.5)", "0.50", "1.00"],
          ans: 1,
          steps: `• Hàm p(1 − p) trên [0, 1] đạt cực đại bằng 0.5 × 0.5 = <strong>0.25</strong> ⇒ bảo đảm cỡ mẫu đủ lớn cho mọi giá trị p thật.`,
          trap: "Thay nhầm p(1 − p) = 0.5 thay vì 0.25.",
          source: "Tuần 09 · Slide Tuần 09"
        },
        {
          id: "CK2-10", part: "TN", clo: "CLO3", week: "Tuần 10", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Nếu lập trình Bootstrap từ mẫu cỡ n nhưng viết nhầm <code>replace=False</code> (rút đủ n phần tử <strong>không hoàn lại</strong>), điều gì xảy ra với phân phối trung bình các mẫu bootstrap?</p>`,
          options: [
            "Phân phối sẽ chuẩn hơn và chính xác hơn.",
            "Mọi mẫu lặp đều chứa đúng n giá trị ban đầu (chỉ đổi thứ tự) nên trung bình luôn y hệt nhau và phương sai bằng 0.",
            "Sai số chuẩn SE tăng gấp đôi.",
            "Phương sai tăng theo hệ số hiệu chỉnh tổng thể hữu hạn."
          ],
          ans: 1,
          steps: `• Bootstrap bắt buộc phải rút <strong>có hoàn lại</strong> (<code>replace=True</code>) để mỗi quan sát có thể xuất hiện từ 0 đến n lần.`,
          trap: "Quên tham số <code>replace=True</code> trong <code>rng.choice(...)</code>.",
          source: "Tuần 10 · Slide Tuần 10 · Problem Set 10"
        },
        {
          id: "CK2-11", part: "TN", clo: "CLO3", week: "Tuần 10", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Chạy mô phỏng kiểm định hoán vị <code>B = 500</code> lần và thấy <strong>0 lần</strong> nào cực đoan bằng hoặc hơn thống kê quan sát. Cách báo cáo đúng nhất là:</p>`,
          options: [
            "p-value = 0 tuyệt đối, chứng minh chắc chắn 100% H₀ sai.",
            "Báo cáo p-value &lt; " + frac(1, 500) + " = 0.002 (hoặc dùng " + frac("0 + 1", "500 + 1") + "), hoặc tăng số lần mô phỏng B.",
            "Không thể kết luận gì vì phải có ít nhất 5 lần vượt ngưỡng.",
            "Đổi sang Bootstrap để tính p-value."
          ],
          ans: 1,
          steps: `• Số lần mô phỏng hữu hạn B = 500 không cho phép kết luận xác suất bằng 0 tuyệt đối; chỉ báo cáo cận trên p &lt; 1/500 = 0.002.`,
          trap: "Viết p-value = 0 từ mô phỏng Monte Carlo hữu hạn.",
          source: "Tuần 10 · Slide Tuần 10 · STAT20 Ch.23"
        },
        {
          id: "CK2-12", part: "TN", clo: "CLO3", week: "Tuần 10", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Gán ngẫu nhiên 6 thiết bị thành 2 nhóm (3–3): A = <code>{7, 8, 9}</code>, B = <code>{10, 11, 12}</code>. Kiểm định <strong>hoán vị chính xác một phía</strong> cho <code>H<sub>A</sub>: μ<sub>B</sub> &gt; μ<sub>A</sub></code> thu được p-value bằng:</p>`,
          options: [
            frac(1, 20) + " = 0.05",
            frac(2, 20) + " = 0.10",
            frac(1, 6) + " ≈ 0.1667",
            frac(1, 720)
          ],
          ans: 0,
          steps: `• Có C(6, 3) = 20 cách chia nhóm đồng khả năng; chỉ duy nhất 1 cách chia {10, 11, 12} cho hiệu x̄<sub>B</sub> − x̄<sub>A</sub> ≥ +3 ⇒ p-value một phía = ${frac(1, 20)} = <strong>0.05</strong>.`,
          trap: "Tính nhầm kiểm định hai phía (2/20 = 0.10) khi đề ghi rõ một phía.",
          source: "Tuần 10 · Slide Tuần 10 · Problem Set 10"
        },
        {
          id: "CK2-13", part: "TN", clo: "CLO3", week: "Tuần 11", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Kiểm định t ghép cặp trên <strong>n = 9</strong> bệnh nhân cho trung bình hiệu <code>d̄ = 2.4</code> và độ lệch chuẩn mẫu <code>s<sub>D</sub> = 3.0</code> (<code>ddof=1</code>). Thống kê kiểm định T cho <code>H₀: μ<sub>D</sub> = 0</code> bằng:</p>`,
          options: ["0.8 (df = 8)", "2.4 (df = 8)", "7.2 (df = 8)", "2.4 (df = 16)"],
          ans: 1,
          steps: `• SE(d̄) = ${frac("s<sub>D</sub>", mSqrt("n"))} = ${frac("3.0", mSqrt(9))} = 1.0 ⇒ T = ${frac("2.4 − 0", "1.0")} = <strong>2.4</strong> với df = n − 1 = 8.`,
          trap: "Quên chia s<sub>D</sub> cho √9 hoặc lấy df = 2n − 2 = 16 như hai mẫu độc lập.",
          source: "Tuần 11 · Slide Tuần 11 · Problem Set 11"
        },
        {
          id: "CK2-14", part: "TN", clo: "CLO3", week: "Tuần 11", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Kiểm định độc lập χ² cho bảng <strong>3×3</strong> (mọi E<sub>ij</sub> ≥ 5) có <code>χ²<sub>qs</sub> = 12.6</code> và giá trị tới hạn <code>χ²<sub>0.05; 4</sub> = 9.488</code>. Kết luận đúng ở mức α = 0.05 là:</p>`,
          options: [
            "df = 9; không bác bỏ H₀.",
            "df = 4; vì 12.6 &gt; 9.488 nên <strong>bác bỏ H₀</strong> (có bằng chứng hai biến có liên hệ).",
            "df = 4; vì 12.6 &gt; 9.488 nên chấp nhận H₀.",
            "Không kết luận được vì chưa biết O<sub>ij</sub> ≥ 5."
          ],
          ans: 1,
          steps: `• df = (3 − 1)(3 − 1) = 4. Vì χ²<sub>qs</sub> = 12.6 nằm trong miền bác bỏ (&gt; 9.488) ⇒ bác bỏ H₀ ở mức α = 0.05.`,
          trap: "Lật ngược chiều bác bỏ của phân phối χ² (miền bác bỏ luôn nằm ở đuôi phải).",
          source: "Tuần 11 · Slide Tuần 11 · Problem Set 11"
        },
        {
          id: "CK2-15", part: "TN", clo: "CLO3", week: "Tuần 11", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Một kiểm định thu được <strong>p-value = 0.38 &gt; α = 0.05</strong>. Kết luận chuẩn xác nhất về mặt thống kê là:</p>`,
          options: [
            "Đã chứng minh chắc chắn H₀ hoàn toàn đúng.",
            "Chưa đủ bằng chứng thống kê để bác bỏ H₀ ở mức ý nghĩa 5%.",
            "Hiệu ứng thực tế chắc chắn bằng 0.",
            "Xác suất mắc sai lầm loại I là 38%."
          ],
          ans: 1,
          steps: `• “Không bác bỏ H₀” chỉ có nghĩa mẫu hiện tại chưa cung cấp đủ bằng chứng chống lại H₀ (có thể do cỡ mẫu nhỏ / Power thấp), KHÔNG chứng minh H₀ đúng.`,
          trap: "Khẳng định 'chấp nhận / chứng minh H₀ đúng' khi p &gt; α.",
          source: "Tuần 11 · Slide Tuần 11"
        },
        {
          id: "CK2-16", part: "TN", clo: "CLO3", week: "Tuần 11", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Giữ nguyên cỡ mẫu n và độ lớn hiệu ứng thật. Nếu hạ ngưỡng mức ý nghĩa <code>α</code> từ <strong>0.05 xuống 0.01</strong>, điều gì xảy ra với sai lầm loại II (β) và lực kiểm định (Power)?</p>`,
          options: [
            "β giảm và Power tăng.",
            "β tăng và Power giảm (đánh đổi giữa sai lầm loại I và loại II).",
            "Cả β và Power đều không đổi.",
            "Power luôn bằng 1 − α = 0.99."
          ],
          ans: 1,
          steps: `• Khi siết chặt α (khó bác bỏ H₀ hơn), ta giảm nguy cơ báo động giả nhưng đồng thời dễ bỏ sót hiệu ứng thật hơn ⇒ β tăng và Power = 1 − β giảm.`,
          trap: "Nhầm lẫn rằng giảm α sẽ đồng thời làm giảm β.",
          source: "Tuần 11 · Slide Tuần 11 · STAT20 Ch.26"
        },
        {
          id: "CK2-17", part: "TN", clo: "CLO3", week: "Tuần 11", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Một thử nghiệm A/B trên <code>n = 2.000.000</code> người dùng thấy nút mới tăng tỷ lệ bấm từ 5.00% lên 5.03% với <code>p-value = 0.0001</code>. Nhận xét chuyên môn nào chuẩn nhất?</p>`,
          options: [
            "Vì p-value rất nhỏ nên chắc chắn nút mới mang lại giá trị kinh tế vượt trội.",
            "Kết quả có <strong>ý nghĩa thống kê</strong> (do n rất lớn), nhưng cần đánh giá thêm <strong>ý nghĩa thực tiễn</strong> (mức tăng 0.03% có đủ bù chi phí triển khai không).",
            "p-value = 0.0001 chứng tỏ 99.99% người dùng thích nút mới.",
            "Cỡ mẫu quá lớn làm sai lệch công thức tính p-value."
          ],
          ans: 1,
          steps: `• Với cỡ mẫu cực lớn, ngay cả hiệu ứng nhỏ li ti cũng có thể cho p-value rất nhỏ; cần luôn tách bạch <em>ý nghĩa thống kê</em> với <em>ý nghĩa thực tiễn</em>.`,
          trap: "Đồng nhất p-value nhỏ với tầm quan trọng thực tiễn lớn.",
          source: "Tuần 11 · Slide Tuần 11"
        },
        {
          id: "CK2-18", part: "TN", clo: "CLO4", week: "Tuần 12–13", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Nghiên cứu <strong>bệnh–chứng (Case–Control)</strong> chọn cố định 100 ca bệnh (60 phơi nhiễm) và 100 ca chứng (25 phơi nhiễm). Nhận định nào <strong>ĐÚNG</strong>?</p>`,
          options: [
            "Nguy cơ mắc bệnh của người phơi nhiễm gấp " + frac(60, 25) + " = 2.4 lần.",
            "Tỉ số chênh OR = " + frac("60 × 75", "25 × 40") + " = 4.5; không đọc trực tiếp là Risk Ratio RR vì số ca bệnh/chứng bị cố định lúc chọn mẫu.",
            "Đây là thí nghiệm ngẫu nhiên đối chứng (RCT) nên suy ra ngay nhân quả.",
            "Tỷ lệ mắc bệnh của quần thể là 100/200 = 50%."
          ],
          ans: 1,
          steps: `• Bảng 2×2: a = 60, b = 25, c = 40, d = 75 ⇒ OR = ${frac("60 × 75", "25 × 40")} = <strong>4.5</strong>.<br>• Thiết kế bệnh–chứng không ước lượng trực tiếp được tỷ lệ mắc bệnh P(Y=1|Z) hay RR.`,
          trap: "Chia ngang 60/25 hoặc đọc OR thành RR.",
          source: "Tuần 13 · Slide Tuần 13 · Problem Set 13"
        },
        {
          id: "CK2-19", part: "TN", clo: "CLO4", week: "Tuần 14", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Khi chẩn đoán mô hình hồi quy đa biến, dấu hiệu nào cho thấy giả định <strong>phương sai sai số đồng nhất</strong> bị vi phạm, và cách chọn biến theo <strong>loại trừ lùi</strong> là gì?</p>`,
          options: [
            "Đồ thị phần dư phân tán đều như dải băng ngang; loại trừ lùi chọn bỏ biến làm R² thường tăng cao nhất.",
            "Đồ thị phần dư loe rộng hình cánh quạt/phễu; loại trừ lùi ưu tiên bỏ biến giúp <strong>R²<sub>hiệu chỉnh</sub></strong> sau khi bỏ đạt giá trị cao nhất (và cao hơn mô hình hiện tại).",
            "Đồ thị phần dư hình phễu chứng tỏ mô hình khớp hoàn hảo.",
            "Loại trừ lùi luôn giữ nguyên mọi biến vì bỏ biến luôn làm giảm R²."
          ],
          ans: 1,
          steps: `• Phần dư hình phễu báo hiệu phương sai sai số thay đổi (heteroscedasticity).<br>• Loại trừ lùi so sánh R²<sub>hiệu chỉnh</sub> (đã phạt bậc tự do p) chứ không dùng R² thường.`,
          trap: "Dùng R² thường trong thủ tục chọn biến.",
          source: "Tuần 14 · Slide Tuần 14 · Problem Set 14"
        },
        {
          id: "CK2-20", part: "TN", clo: "CLO4", week: "Tuần 15", pts: 0.25, minutes: 2, type: "mcq",
          prompt: `<p>Trên tập dữ liệu phát hiện gian lận chỉ có <strong>1% giao dịch gian lận</strong>, phát biểu nào sau đây <strong>ĐÚNG</strong>?</p>`,
          options: [
            "Mô hình luôn đoán 'Không gian lận' đạt Accuracy = 99% nên rất xuất sắc.",
            "Accuracy = 99% gây đánh lừa vì Recall lớp gian lận bằng 0; khi hạ ngưỡng phân loại p̂ ≥ c xuống thấp hơn sẽ tăng Recall nhưng thường làm tăng FP.",
            "Hạ ngưỡng phân loại c luôn làm tăng đồng thời cả Precision lẫn Recall.",
            "Đánh giá quá khớp nên chọn mô hình có RMSE tập huấn luyện nhỏ nhất."
          ],
          ans: 1,
          steps: `• Khi dữ liệu lệch mạnh 99%–1%, cần theo dõi Precision, Recall và F1 lớp dương. Hạ ngưỡng c giúp bắt thêm ca dương (tăng Recall, giảm FN) nhưng dễ kéo thêm báo động giả FP.`,
          trap: "Tin vào Accuracy trên tập mất cân bằng hoặc nghĩ hạ ngưỡng giảm FP.",
          source: "Tuần 15 · Slide Tuần 15 · Problem Set 15"
        },

        /* ===================== PHẦN II · 4 CÂU TỰ LUẬN (5.0đ) ===================== */
        {
          id: "CK2-TL1", part: "TL", clo: "CLO1", week: "Tuần 02 & 04", pts: 1.25, minutes: 12, type: "essay",
          viz: "gk1_ols",
          prompt: `<p><strong>Câu Tự luận 1 (CLO1 · 1.25 điểm):</strong></p>
                   <p><strong>a) Biến đổi tuyến tính:</strong> Điểm thi giữa kỳ thang 100 của lớp có <code>x̄ = 72</code>, độ lệch chuẩn <code>s<sub>x</sub> = 8</code>. Giảng viên quy đổi bằng công thức <code>y = 0.1·x + 0.5</code>. Tính tổng <strong>ȳ + s<sub>y</sub></strong>.</p>
                   <p><strong>b) Khớp OLS bằng tay:</strong> Cho 4 điểm dữ liệu <code>(1, 2), (2, 5), (3, 6), (4, 7)</code> (có <code>x̄ = 2.5, ȳ = 5.0</code>). Tính hệ số góc <strong>b₁</strong>, viết phương trình đường hồi quy OLS <strong>ŷ = b₀ + b₁x</strong> và tính tổng bình phương phần dư <strong>RSS = ∑(yᵢ − ŷᵢ)²</strong>.</p>`,
          numParts: [
            { key: "a", label: "Ý a) Tổng ȳ + s_y =", ans: 8.5, tol: 0.01, unit: "điểm", pts: 0.25 },
            { key: "b1", label: "Ý b1) Hệ số góc b₁ =", ans: 1.6, tol: 0.01, unit: "", pts: 0.25 },
            { key: "b2", label: "Ý b2) Tổng bình phương phần dư RSS =", ans: 1.2, tol: 0.01, unit: "", pts: 0.25 }
          ],
          rubricItems: [
            { key: "r1", label: "Giải thích đúng phép tịnh tiến +0.5 chỉ cộng vào ȳ = 7.7, KHÔNG đổi độ lệch chuẩn s<sub>y</sub> = 0.1 × 8 = 0.8.", pts: 0.25 },
            { key: "r2", label: "Tính đủ ∑(xᵢ−x̄)² = 5, ∑(xᵢ−x̄)(yᵢ−ȳ) = 8 ⇒ ŷ = 1.0 + 1.6x, liệt kê phần dư e = [−0.6, 0.8, 0.2, −0.4] (∑eᵢ = 0) ⇒ RSS = 1.2.", pts: 0.25 }
          ],
          steps: `• <strong>Ý a)</strong> ȳ = 0.1 × 72 + 0.5 = 7.7; s<sub>y</sub> = |0.1| × 8 = 0.8 ⇒ ȳ + s<sub>y</sub> = <strong>8.5 điểm</strong>.<br>
                  • <strong>Ý b)</strong> ∑(xᵢ − x̄)² = (−1.5)² + (−0.5)² + 0.5² + 1.5² = 5; ∑(xᵢ − x̄)(yᵢ − ȳ) = 4.5 + 0 + 0.5 + 3 = 8.<br>
                  &nbsp;&nbsp;b₁ = ${frac(8, 5)} = <strong>1.6</strong>; b₀ = 5.0 − 1.6 × 2.5 = <strong>1.0</strong> ⇒ ŷ = 1.0 + 1.6x.<br>
                  &nbsp;&nbsp;Giá trị dự báo: [2.6, 4.2, 5.8, 7.4] ⇒ phần dư e = [−0.6, 0.8, 0.2, −0.4] ⇒ RSS = 0.36 + 0.64 + 0.04 + 0.16 = <strong>1.2</strong>.`,
          trap: "Cộng +0.5 vào cả s<sub>y</sub>, hoặc cộng phần dư chưa bình phương (luôn bằng 0).",
          source: "Tuần 02 & 04 · Slide Tuần 02, 04"
        },
        {
          id: "CK2-TL2", part: "TL", clo: "CLO2", week: "Tuần 06 & 07", pts: 1.25, minutes: 12, type: "essay",
          viz: "gk2_pdf",
          prompt: `<p><strong>Câu Tự luận 2 (CLO2 · 1.25 điểm):</strong></p>
                   <p><strong>a) Biến rời rạc:</strong> Tung độc lập 3 lần đồng xu có xác suất Ngửa <code>p = 0.6</code>. Mỗi lần Ngửa thưởng <code>+10</code>, mỗi lần Sấp phạt <code>−5</code>. Gọi W là tổng điểm, tính xác suất <strong>P(W &gt; 0)</strong>.</p>
                   <p><strong>b) Biến liên tục:</strong> Biến ngẫu nhiên liên tục X có hàm mật độ <code>f(x) = c·x²</code> trên khoảng <code>(0, 2)</code> và bằng 0 ngoài khoảng đó. Tìm hằng số chuẩn hóa <strong>c</strong> và tính kỳ vọng <strong>E(X)</strong>.</p>`,
          numParts: [
            { key: "a", label: "Ý a) P(W > 0) =", ans: 0.648, tol: 0.002, unit: "", pts: 0.25 },
            { key: "b1", label: "Ý b1) Hằng số c =", ans: 0.375, tol: 0.002, unit: "", pts: 0.25 },
            { key: "b2", label: "Ý b2) Kỳ vọng E(X) =", ans: 1.5, tol: 0.01, unit: "", pts: 0.25 }
          ],
          rubricItems: [
            { key: "r1", label: "Thiết lập đúng W = 10K − 5(3 − K) = 15K − 15 > 0 ⇔ K ∈ {2, 3} với K ~ Binom(3, 0.6).", pts: 0.25 },
            { key: "r2", label: `Viết đúng điều kiện tích phân ∫₀² c·x² dx = 1 ⇒ c = ${frac(3, 8)} và tích phân kỳ vọng E(X) = ∫₀² x·${frac(3, 8)}x² dx = 1.5.`, pts: 0.25 }
          ],
          steps: `• <strong>Ý a)</strong> K ~ Binom(3, 0.6), W = 15K − 15 &gt; 0 ⇔ K ∈ {2, 3}.<br>
                  &nbsp;&nbsp;P(K=2) = 3 × 0.6² × 0.4 = 0.432; P(K=3) = 0.6³ = 0.216 ⇒ P(W &gt; 0) = <strong>0.648</strong>.<br>
                  • <strong>Ý b)</strong> ∫₀² c·x² dx = c · ${frac(8, 3)} = 1 ⇒ c = ${frac(3, 8)} = <strong>0.375</strong>.<br>
                  &nbsp;&nbsp;E(X) = ∫₀² x · ${frac(3, 8)}x² dx = ${frac(3, 8)} · ${frac(16, 4)} = <strong>1.5</strong>.`,
          trap: "Quên phạt −5 mỗi lần Sấp ở ý a, hoặc quên nhân thêm x bên trong tích phân E(X).",
          source: "Tuần 06 & 07 · Slide Tuần 06, 07"
        },
        {
          id: "CK2-TL3", part: "TL", clo: "CLO3", week: "Tuần 09 & 11", pts: 1.25, minutes: 14, type: "essay",
          viz: () => SVG_DIAGRAMS.chi2_tail(4.55, 7.815, 3),
          prompt: `<p><strong>Câu Tự luận 3 (CLO3 · 1.25 điểm):</strong></p>
                   <p><strong>a) Giải ngược KTC t:</strong> Mẫu <code>n = 9</code> (chuẩn, chưa biết σ) cho KTC 95% của μ là <strong>(215.388, 224.612)</strong> với <code>t<sub>0.025; 8</sub> = 2.306</code>. Khôi phục độ lệch chuẩn mẫu <strong>s</strong>.</p>
                   <p><strong>b) Kiểm định 2 tỷ lệ:</strong> Thử nghiệm A/B độc lập: A có ${frac(28, 200)} khách mua; B có ${frac(52, 200)} khách mua. Tính thống kê <strong>z</strong> kiểm định <code>H₀: p<sub>B</sub> − p<sub>A</sub> = 0</code> dùng tỷ lệ gộp.</p>
                   <p><strong>c) Kiểm định χ² GOF:</strong> Trên <code>n = 200</code> đơn hàng, phân phối kỳ vọng 4 nhóm là <code>(0.4, 0.3, 0.2, 0.1)</code> và tần số quan sát là <code>O = (70, 72, 42, 16)</code>. Tính <strong>χ²</strong> và kết luận ở <code>α = 0.05</code> (biết <code>χ²<sub>0.05; 3</sub> = 7.815</code>).</p>`,
          numParts: [
            { key: "a", label: "Ý a) Độ lệch chuẩn mẫu s =", ans: 6, tol: 0.02, unit: "", pts: 0.25 },
            { key: "b", label: "Ý b) Thống kê kiểm định 2 tỷ lệ z =", ans: 3.0, tol: 0.02, unit: "", pts: 0.25 },
            { key: "c", label: "Ý c) Thống kê χ² GOF =", ans: 4.55, tol: 0.02, unit: "", pts: 0.25 }
          ],
          rubricItems: [
            { key: "r1", label: `Tính đúng ME = 4.612 (chia đôi bề rộng), tính đúng tỷ lệ gộp p̂<sub>gộp</sub> = ${frac(80, 400)} = 0.20 và SE<sub>gộp</sub> = 0.04 ⇒ bác bỏ H₀: p<sub>B</sub> = p<sub>A</sub>.`, pts: 0.25 },
            { key: "r2", label: "Tính đủ E = (80, 60, 40, 20) đều ≥ 5, nêu đúng df = 4 − 1 = 3 và kết luận vì 4.55 < 7.815 nên chưa đủ bằng chứng bác bỏ H₀.", pts: 0.25 }
          ],
          steps: `• <strong>Ý a)</strong> ME = ${frac("224.612 − 215.388", 2)} = 4.612 = 2.306 · ${frac("s", mSqrt(9))} ⇒ s = <strong>6</strong>.<br>
                  • <strong>Ý b)</strong> p̂<sub>gộp</sub> = ${frac(80, 400)} = 0.20; SE<sub>gộp</sub> = ${mSqrt(`0.20 × 0.80 × (${frac(1, 200)} + ${frac(1, 200)})`)} = 0.04 ⇒ z = ${frac("0.26 − 0.14", "0.04")} = <strong>3.0</strong>.<br>
                  • <strong>Ý c)</strong> E = (80, 60, 40, 20) (đều ≥ 5, df = 3).<br>
                  &nbsp;&nbsp;χ² = ${frac(100, 80)} + ${frac(144, 60)} + ${frac(4, 40)} + ${frac(16, 20)} = 1.25 + 2.40 + 0.10 + 0.80 = <strong>4.55</strong> &lt; 7.815 ⇒ chưa bác bỏ H₀.`,
          trap: "Quên chia 2 để tìm ME, không dùng tỷ lệ gộp cho 2 tỷ lệ, hoặc tính χ² trên tỷ lệ thay vì số đếm O, E.",
          source: "Tuần 09 & 11 · Slide Tuần 09, 11 · Problem Set 09, 11"
        },
        {
          id: "CK2-TL4", part: "TL", clo: "CLO4", week: "Tuần 14 & 15", pts: 1.25, minutes: 12, type: "essay",
          viz: "interaction_lines",
          prompt: `<p><strong>Câu Tự luận 4 (CLO4 · 1.25 điểm):</strong></p>
                   <p><strong>a) Tương tác trong hồi quy bội:</strong> Cho mô hình <code>ŷ = 40 + 2·x + 8·D + 0.5·(x·D)</code> (<code>D ∈ {0, 1}</code>). Viết phương trình riêng cho hai nhóm và tính chênh lệch dự báo <strong>ŷ(12, D=1) − ŷ(12, D=0)</strong>.</p>
                   <p><strong>b) Đa cộng tuyến VIF:</strong> Hồi quy biến <code>x₁</code> theo các biến giải thích còn lại thu được <code>R₁² = 0.84</code>. Tính <strong>VIF₁</strong> và nhận xét.</p>
                   <p><strong>c) Hồi quy Logistic:</strong> Mô hình dự báo xác suất đỗ: <code>ln</code>(${frac("p", "1 − p")}) = <code>−3.0 + 0.4·x</code> (cho <code>e⁻¹ ≈ 0.36788</code>). Tính xác suất dự báo <strong>p̂</strong> tại <strong>x = 10</strong> và giải thích ý nghĩa hệ số <code>0.4</code>.</p>`,
          numParts: [
            { key: "a", label: "Ý a) Chênh lệch ŷ(12,1) − ŷ(12,0) =", ans: 14, tol: 0.01, unit: "", pts: 0.25 },
            { key: "b", label: "Ý b) Hệ số VIF₁ =", ans: 6.25, tol: 0.02, unit: "", pts: 0.25 },
            { key: "c", label: "Ý c) Xác suất dự báo p̂(10) =", ans: 0.7311, tol: 0.002, unit: "", pts: 0.25 }
          ],
          rubricItems: [
            { key: "r1", label: "Viết đúng 2 phương trình (D=0: 40 + 2x; D=1: 48 + 2.5x) và kết luận VIF₁ = 6.25 > 5 cảnh báo đa cộng tuyến mạnh.", pts: 0.25 },
            { key: "r2", label: `Chuyển đổi đúng từ logit = 1.0 sang p̂ = ${frac(1, "1 + e⁻¹")} và diễn giải đúng: tăng x thêm 1 ⇒ odds nhân e<sup>0.4</sup> ≈ 1.4918 lần (không nhân p).`, pts: 0.25 }
          ],
          steps: `• <strong>Ý a)</strong> Nhóm D = 0: ŷ = 40 + 2x (tại x=12 bằng 64); Nhóm D = 1: ŷ = 48 + 2.5x (tại x=12 bằng 78) ⇒ Chênh lệch = 78 − 64 = 8 + 0.5 × 12 = <strong>14</strong>.<br>
                  • <strong>Ý b)</strong> VIF₁ = ${frac(1, "1 − 0.84")} = ${frac(1, "0.16")} = <strong>6.25</strong> &gt; 5 ⇒ đa cộng tuyến mạnh.<br>
                  • <strong>Ý c)</strong> Tại x = 10: η = −3.0 + 4.0 = 1.0 ⇒ p̂ = ${frac(1, "1 + e⁻¹")} ≈ ${frac(1, "1.36788")} ≈ <strong>0.7311</strong>. Khi x tăng 1, <strong>odds</strong> nhân thêm e<sup>0.4</sup> ≈ 1.4918 lần.`,
          trap: `Bỏ quên số hạng tương tác 0.5·x·D (trả lời nhầm 8), hoặc nhầm dấu sigmoid thành ${frac(1, "1 + e<sup>+1</sup>")}.`,
          source: "Tuần 14 & 15 · Slide Tuần 14, 15 · Problem Set 14, 15"
        }
      ]
    }
  };
}

if (typeof window !== "undefined") {
  window.buildCKExams = buildCKExams;
}
