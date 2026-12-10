/* =========================================================================
   UET.MAT1052 · DỮ LIỆU BÀI GIẢNG 15 TUẦN CHUYÊN SÂU
   - Hệ ký hiệu toán học chuẩn: phân số gạch ngang dọc (.m-frac), căn thức
     liền nét (.m-sqrt), ký hiệu mũ/gạch ngang đầu chuẩn vị trí (.m-hat, .m-bar)
   - Mỗi tuần gồm: Mục tiêu + Hình trực quan + 3 phần Vừa học vừa làm BT
     + Bài tập Tổng hợp cuối bài (MCQ, Đúng/Sai nhiều ý, Trả lời ngắn).
   ========================================================================= */

const M = {
  frac(num, den) {
    return `<span class="m-frac"><span class="m-num">${num}</span><span class="m-den">${den}</span></span>`;
  },
  sqrt(inner) {
    return `<span class="m-sqrt"><svg class="m-rad-svg" viewBox="0 0 12 24" preserveAspectRatio="none" aria-hidden="true"><path d="M1,14 L3.8,12.6 L7,22.8 L11.5,0.25 L12,0.25" vector-effect="non-scaling-stroke" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="m-rad-body">${inner}</span></span>`;
  },
  parens(inner) {
    return `<span class="m-parens"><svg class="m-p-svg" viewBox="0 0 10 36" preserveAspectRatio="none" aria-hidden="true"><path d="M8.2,1.5 Q2.2,18 8.2,34.5" vector-effect="non-scaling-stroke" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round"/></svg><span class="m-p-body">${inner}</span><svg class="m-p-svg" viewBox="0 0 10 36" preserveAspectRatio="none" aria-hidden="true"><path d="M1.8,1.5 Q7.8,18 1.8,34.5" vector-effect="non-scaling-stroke" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round"/></svg></span>`;
  },
  bar(sym) {
    return `<span class="m-var">${sym}\u0304</span>`;
  },
  hat(sym) {
    return `<span class="m-var">${sym}\u0302</span>`;
  },
  sub(base, s) {
    return `<span class="m-var">${base}</span><sub>${s}</sub>`;
  },
  var(sym) {
    return `<span class="m-var">${sym}</span>`;
  },
  sup(base, p) {
    return `<span class="m-var">${base}</span><sup>${p}</sup>`;
  },
  sum(sub = "", sup = "") {
    if (!sub && !sup) return `<span class="m-sum-inline">∑</span>`;
    return `<span class="m-sum"><span class="m-sum-sup">${sup}</span><span class="m-sum-sym">∑</span><span class="m-sum-sub">${sub}</span></span>`;
  },
  binom(n, k) {
    return `<span class="m-binom"><span class="m-paren">(</span><span class="m-binom-col"><span>${n}</span><span>${k}</span></span><span class="m-paren">)</span></span>`;
  },
  abs(inner) {
    return `<span class="m-abs">|${inner}|</span>`;
  },
  code(s) {
    return `<code class="py-inline">${s}</code>`;
  }
};

/* Biểu đồ SVG trực quan thích ứng Dark/Light cho cả 15 tuần */
const WEEK_SVGS = {
  1: `<svg viewBox="0 0 640 200" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="8" width="624" height="184" rx="12" fill="var(--svg-surface)" stroke="var(--line)"/>
    <text x="24" y="34" font-size="13" font-weight="700" fill="var(--svg-ink)">Khung dữ liệu chuẩn (Data Frame): Quan sát theo hàng · Biến theo cột</text>
    <rect x="24" y="48" width="350" height="126" rx="8" fill="var(--svg-bg)" stroke="var(--line-strong)"/>
    <rect x="24" y="48" width="350" height="28" rx="8" fill="var(--svg-primary-soft)"/>
    <text x="40" y="66" font-size="11.5" font-weight="700" fill="var(--svg-primary)">sv_id (Định danh)</text>
    <text x="155" y="66" font-size="11.5" font-weight="700" fill="var(--svg-primary)">nhom (Định danh)</text>
    <text x="275" y="66" font-size="11.5" font-weight="700" fill="var(--svg-primary)">diem (Liên tục)</text>
    <text x="45" y="96" font-size="12" fill="var(--svg-ink)">2302001</text><text x="175" y="96" font-size="12" fill="var(--svg-ink)">A</text><text x="298" y="96" font-size="12" fill="var(--svg-ink)">8.5</text>
    <line x1="24" y1="106" x2="374" y2="106" stroke="var(--svg-grid)"/>
    <text x="45" y="126" font-size="12" fill="var(--svg-ink)">2302001</text><text x="175" y="126" font-size="12" fill="var(--svg-ink)">A</text><text x="298" y="126" font-size="12" fill="var(--svg-ink)">9.0</text>
    <line x1="24" y1="136" x2="374" y2="136" stroke="var(--svg-grid)"/>
    <text x="45" y="156" font-size="12" fill="var(--svg-ink)">2302002</text><text x="175" y="156" font-size="12" fill="var(--svg-ink)">B</text><text x="298" y="156" font-size="12" fill="var(--svg-ink)">7.5</text>
    <rect x="394" y="48" width="222" height="56" rx="8" fill="var(--pine-tint)" stroke="var(--svg-teal)"/>
    <text x="406" y="70" font-size="12" font-weight="700" fill="var(--svg-teal)">✓ Đơn vị hàng ≠ Đối tượng</text>
    <text x="406" y="90" font-size="11.5" fill="var(--svg-ink)">1 SV có 2 lượt đo ⇒ cần groupby('sv_id')</text>
    <rect x="394" y="114" width="222" height="60" rx="8" fill="var(--bad-bg)" stroke="var(--svg-accent)"/>
    <text x="406" y="136" font-size="12" font-weight="700" fill="var(--svg-accent)">⚠ Bẫy dtype trong pandas</text>
    <text x="406" y="156" font-size="11.5" fill="var(--svg-ink)">sv_id là int64 nhưng KHÔNG tính mean()</text>
  </svg>`,

  2: `<svg viewBox="0 0 640 205" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="8" width="624" height="189" rx="12" fill="var(--svg-surface)" stroke="var(--line)"/>
    <text x="24" y="32" font-size="13" font-weight="700" fill="var(--svg-ink)">Giải phẫu Boxplot (whis = 1.5): Đầu râu dừng tại điểm dữ liệu thực tế ≤ Q₃ + 1.5·IQR</text>
    <line x1="50" y1="138" x2="590" y2="138" stroke="var(--svg-axis)" stroke-width="1.5"/>
    <line x1="95" y1="90" x2="185" y2="90" stroke="var(--svg-ink)" stroke-width="2"/>
    <line x1="95" y1="78" x2="95" y2="102" stroke="var(--svg-ink)" stroke-width="2"/>
    <rect x="185" y="68" width="145" height="44" rx="4" fill="var(--svg-primary-soft)" stroke="var(--svg-primary)" stroke-width="2"/>
    <line x1="250" y1="68" x2="250" y2="112" stroke="var(--svg-teal)" stroke-width="3"/>
    <line x1="330" y1="90" x2="415" y2="90" stroke="var(--svg-ink)" stroke-width="2"/>
    <line x1="415" y1="78" x2="415" y2="102" stroke="var(--svg-teal)" stroke-width="2.5"/>
    <line x1="465" y1="58" x2="465" y2="122" stroke="var(--svg-warn)" stroke-dasharray="4 4" stroke-width="1.8"/>
    <circle cx="415" cy="90" r="4.5" fill="var(--svg-teal)"/>
    <circle cx="545" cy="90" r="5" fill="var(--svg-accent)"/>
    <text x="86" y="158" font-size="11.5" fill="var(--svg-ink)">Min hợp lệ</text>
    <text x="178" y="158" font-size="11.5" fill="var(--svg-primary)">Q₁</text>
    <text x="239" y="158" font-size="11.5" font-weight="700" fill="var(--svg-teal)">Med</text>
    <text x="323" y="158" font-size="11.5" fill="var(--svg-primary)">Q₃</text>
    <text x="372" y="176" font-size="11" font-weight="700" fill="var(--svg-teal)">Đầu râu trên (điểm thật ≤ hàng rào)</text>
    <text x="444" y="48" font-size="11" font-weight="700" fill="var(--svg-warn)">Q₃ + 1.5·IQR</text>
    <text x="520" y="158" font-size="11.5" font-weight="700" fill="var(--svg-accent)">Ngoại lệ</text>
  </svg>`,

  3: `<svg viewBox="0 0 640 205" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="8" width="624" height="189" rx="12" fill="var(--svg-surface)" stroke="var(--line)"/>
    <text x="24" y="32" font-size="13" font-weight="700" fill="var(--svg-ink)">Histogram Mật độ (bin không đều): Diện tích thanh = Rộng × Mật độ = Tỷ lệ</text>
    <line x1="55" y1="158" x2="355" y2="158" stroke="var(--svg-axis)" stroke-width="1.5"/>
    <line x1="55" y1="48" x2="55" y2="158" stroke="var(--svg-axis)" stroke-width="1.5"/>
    <rect x="65" y="118" width="40" height="40" fill="var(--svg-primary-soft)" stroke="var(--svg-primary)" stroke-width="1.5"/>
    <rect x="105" y="68" width="40" height="90" fill="var(--svg-primary)" fill-opacity="0.82" stroke="var(--svg-primary)" stroke-width="1.5"/>
    <rect x="145" y="98" width="80" height="60" fill="var(--pine-tint)" stroke="var(--svg-teal)" stroke-width="1.5"/>
    <rect x="225" y="138" width="110" height="20" fill="var(--svg-grid)" stroke="var(--svg-muted)" stroke-width="1.5"/>
    <text x="155" y="128" font-size="11" font-weight="700" fill="var(--svg-teal)">Rộng = 4, Diện tích = 30%</text>
    <text x="155" y="143" font-size="11" fill="var(--svg-teal)">⇒ Cao = 7.5%/đv</text>
    <text x="64" y="175" font-size="11" fill="var(--svg-muted)">0</text>
    <text x="103" y="175" font-size="11" fill="var(--svg-muted)">2</text>
    <text x="143" y="175" font-size="11" fill="var(--svg-muted)">4</text>
    <text x="223" y="175" font-size="11" fill="var(--svg-muted)">8</text>
    <text x="328" y="175" font-size="11" fill="var(--svg-muted)">14</text>
    <rect x="380" y="48" width="234" height="128" rx="9" fill="var(--svg-bg)" stroke="var(--line-strong)"/>
    <text x="394" y="72" font-size="12.5" font-weight="700" fill="var(--svg-accent)">Nghịch lý Simpson</text>
    <text x="394" y="94" font-size="11.5" fill="var(--svg-ink)">Tầng Dễ: Y thắng X (90% &gt; 80%)</text>
    <text x="394" y="114" font-size="11.5" fill="var(--svg-ink)">Tầng Khó: Y thắng X (30% &gt; 20%)</text>
    <text x="394" y="138" font-size="11.5" font-weight="700" fill="var(--svg-primary)">Gộp chung: X lại cao hơn Y (60% &gt; 40%)</text>
    <text x="394" y="158" font-size="11" fill="var(--svg-muted)">Do trọng số ca dễ/khó hai nhóm lệch nhau!</text>
  </svg>`,

  4: `<svg viewBox="0 0 640 205" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="8" width="624" height="189" rx="12" fill="var(--svg-surface)" stroke="var(--line)"/>
    <text x="24" y="32" font-size="13" font-weight="700" fill="var(--svg-ink)">Đường OLS đi qua (x̄, ȳ) · Phần dư eᵢ = yᵢ − ŷᵢ (đo thẳng đứng)</text>
    <line x1="60" y1="168" x2="360" y2="168" stroke="var(--svg-axis)" stroke-width="1.5"/>
    <line x1="60" y1="45" x2="60" y2="168" stroke="var(--svg-axis)" stroke-width="1.5"/>
    <line x1="78" y1="148" x2="342" y2="62" stroke="var(--svg-primary)" stroke-width="2.5"/>
    <circle cx="110" cy="138" r="4" fill="var(--svg-ink)"/>
    <circle cx="165" cy="90" r="4.5" fill="var(--svg-teal)"/>
    <line x1="165" y1="90" x2="165" y2="119" stroke="var(--svg-accent)" stroke-width="2" stroke-dasharray="3 2"/>
    <text x="172" y="106" font-size="11.5" font-weight="700" fill="var(--svg-accent)">eᵢ &gt; 0</text>
    <circle cx="215" cy="103" r="5.5" fill="var(--svg-warn)"/>
    <text x="223" y="118" font-size="11.5" font-weight="700" fill="var(--svg-warn)">(x̄, ȳ)</text>
    <circle cx="285" cy="108" r="4.5" fill="var(--svg-teal)"/>
    <line x1="285" y1="81" x2="285" y2="108" stroke="var(--svg-accent)" stroke-width="2" stroke-dasharray="3 2"/>
    <rect x="382" y="50" width="232" height="122" rx="9" fill="var(--svg-bg)" stroke="var(--line-strong)"/>
    <text x="396" y="74" font-size="12" font-weight="700" fill="var(--svg-primary)">Nhớ kỹ 3 tính chất:</text>
    <text x="396" y="98" font-size="11.5" fill="var(--svg-ink)">1. Tổng phần dư ∑eᵢ = 0</text>
    <text x="396" y="120" font-size="11.5" fill="var(--svg-ink)">2. Điểm đòn bẩy có xᵢ rất xa x̄</text>
    <text x="396" y="142" font-size="11.5" fill="var(--svg-ink)">3. b(y|x) · b(x|y) = r² (≠ 1)</text>
  </svg>`,

  5: `<svg viewBox="0 0 640 205" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="8" width="624" height="189" rx="12" fill="var(--svg-surface)" stroke="var(--line)"/>
    <text x="24" y="32" font-size="13" font-weight="700" fill="var(--svg-ink)">So sánh Xung khắc vs Có giao · Cây xác suất Bayes</text>
    <rect x="24" y="46" width="280" height="134" rx="8" fill="var(--svg-bg)" stroke="var(--line)"/>
    <text x="38" y="66" font-size="12" font-weight="700" fill="var(--svg-primary)">Hợp hai biến cố: P(A ∪ B)</text>
    <circle cx="130" cy="118" r="38" fill="var(--svg-primary)" fill-opacity="0.20" stroke="var(--svg-primary)" stroke-width="2"/>
    <circle cx="182" cy="118" r="38" fill="var(--svg-teal)" fill-opacity="0.20" stroke="var(--svg-teal)" stroke-width="2"/>
    <text x="106" y="122" font-size="13" font-weight="700" fill="var(--svg-primary)">A</text>
    <text x="195" y="122" font-size="13" font-weight="700" fill="var(--svg-teal)">B</text>
    <text x="145" y="122" font-size="11" font-weight="700" fill="var(--svg-accent)">A∩B</text>
    <text x="38" y="170" font-size="11" fill="var(--svg-muted)">Xung khắc ⇔ A∩B = ∅ (khác Độc lập!)</text>
    <rect x="320" y="46" width="296" height="134" rx="8" fill="var(--svg-bg)" stroke="var(--line)"/>
    <text x="334" y="64" font-size="12" font-weight="700" fill="var(--svg-teal)">Sơ đồ nhánh Toàn phần &amp; Bayes</text>
    <line x1="348" y1="122" x2="430" y2="96" stroke="var(--svg-primary)" stroke-width="2"/>
    <line x1="348" y1="122" x2="430" y2="152" stroke="var(--svg-muted)" stroke-width="2"/>
    <line x1="430" y1="96" x2="525" y2="88" stroke="var(--svg-accent)" stroke-width="2"/>
    <line x1="430" y1="152" x2="525" y2="146" stroke="var(--svg-accent)" stroke-width="2"/>
    <text x="378" y="102" font-size="11" fill="var(--svg-primary)">P(H)</text>
    <text x="378" y="156" font-size="11" fill="var(--svg-muted)">P(Hᶜ)</text>
    <text x="462" y="84" font-size="11" fill="var(--svg-accent)">P(E|H)</text>
    <text x="530" y="92" font-size="11.5" font-weight="700" fill="var(--svg-ink)">P(H∩E)</text>
    <text x="462" y="140" font-size="11" fill="var(--svg-accent)">P(E|Hᶜ)</text>
    <text x="530" y="150" font-size="11.5" font-weight="700" fill="var(--svg-ink)">P(Hᶜ∩E)</text>
  </svg>`,

  6: `<svg viewBox="0 0 640 205" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="8" width="624" height="189" rx="12" fill="var(--svg-surface)" stroke="var(--line)"/>
    <text x="24" y="32" font-size="13" font-weight="700" fill="var(--svg-ink)">Chọn đúng phân phối rời rạc theo cơ chế sinh dữ liệu</text>
    <rect x="24" y="48" width="186" height="130" rx="9" fill="var(--svg-primary-soft)" stroke="var(--svg-primary)"/>
    <text x="38" y="72" font-size="12.5" font-weight="700" fill="var(--svg-primary)">Binom(n, p)</text>
    <text x="38" y="94" font-size="11.5" fill="var(--svg-ink)">• n lần thử cố định</text>
    <text x="38" y="114" font-size="11.5" fill="var(--svg-ink)">• Độc lập (có hoàn lại)</text>
    <text x="38" y="134" font-size="11.5" fill="var(--svg-ink)">• E = np, Var = np(1−p)</text>
    <text x="38" y="160" font-size="11" font-weight="700" fill="var(--svg-primary)">binom.pmf(k, n, p)</text>
    <rect x="226" y="48" width="188" height="130" rx="9" fill="var(--pine-tint)" stroke="var(--svg-teal)"/>
    <text x="240" y="72" font-size="12.5" font-weight="700" fill="var(--svg-teal)">Hypergeom(M, K, N)</text>
    <text x="240" y="94" font-size="11.5" fill="var(--svg-ink)">• Rút KHÔNG hoàn lại</text>
    <text x="240" y="114" font-size="11.5" fill="var(--svg-ink)">• Tổng M, tốt K, rút N</text>
    <text x="240" y="134" font-size="11.5" fill="var(--svg-ink)">• Xác suất mỗi lần đổi</text>
    <text x="240" y="160" font-size="11" font-weight="700" fill="var(--svg-teal)">hypergeom.pmf(k,M,K,N)</text>
    <rect x="430" y="48" width="186" height="130" rx="9" fill="var(--warn-bg)" stroke="var(--svg-warn)"/>
    <text x="444" y="72" font-size="12.5" font-weight="700" fill="var(--svg-warn)">Poisson(λ)</text>
    <text x="444" y="94" font-size="11.5" fill="var(--svg-ink)">• Đếm trên khoảng Δt</text>
    <text x="444" y="114" font-size="11.5" fill="var(--svg-ink)">• Không giới hạn trên n</text>
    <text x="444" y="134" font-size="11.5" fill="var(--svg-ink)">• E(X) = Var(X) = λ</text>
    <text x="444" y="160" font-size="11" font-weight="700" fill="var(--svg-warn)">poisson.pmf(k, mu=λ)</text>
  </svg>`,

  7: `<svg viewBox="0 0 640 205" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="8" width="624" height="189" rx="12" fill="var(--svg-surface)" stroke="var(--line)"/>
    <text x="24" y="32" font-size="13" font-weight="700" fill="var(--svg-ink)">Quy tắc 68–95–99.7 của Phân phối Chuẩn &amp; Hiệu ứng co cụm CLT (SE = σ / √n)</text>
    <line x1="40" y1="158" x2="400" y2="158" stroke="var(--svg-axis)" stroke-width="1.5"/>
    <path d="M50,156 C95,155 125,130 155,88 C185,48 202,42 220,42 C238,42 255,48 285,88 C315,130 345,155 390,156 Z" fill="var(--svg-primary)" fill-opacity="0.18" stroke="var(--svg-primary)" stroke-width="2.2"/>
    <line x1="220" y1="42" x2="220" y2="158" stroke="var(--svg-teal)" stroke-width="2" stroke-dasharray="4 3"/>
    <text x="215" y="175" font-size="11.5" font-weight="700" fill="var(--svg-teal)">μ</text>
    <text x="155" y="175" font-size="11" fill="var(--svg-muted)">μ−σ</text>
    <text x="268" y="175" font-size="11" fill="var(--svg-muted)">μ+σ</text>
    <text x="198" y="114" font-size="12" font-weight="700" fill="var(--svg-primary)">68.3%</text>
    <rect x="422" y="48" width="194" height="126" rx="9" fill="var(--svg-bg)" stroke="var(--line)"/>
    <text x="434" y="72" font-size="12" font-weight="700" fill="var(--svg-teal)">Định lý Giới hạn Trung tâm</text>
    <text x="434" y="96" font-size="11.5" fill="var(--svg-ink)">X̄ₙ ≈ N(μ, SE = σ / √n)</text>
    <text x="434" y="118" font-size="11.5" fill="var(--svg-ink)">Sₙ ≈ N(nμ, SD = σ√n)</text>
    <text x="434" y="142" font-size="11" fill="var(--svg-accent)">Cỡ mẫu ×4 ⇒ SE giảm ÷2</text>
    <text x="434" y="160" font-size="11" fill="var(--svg-muted)">Mũ nhớ không: P(X&gt;s+t|X&gt;s)=P(X&gt;t)</text>
  </svg>`,

  8: `<svg viewBox="0 0 640 195" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="8" width="624" height="179" rx="12" fill="var(--svg-surface)" stroke="var(--line)"/>
    <text x="24" y="34" font-size="13" font-weight="700" fill="var(--svg-ink)">Bản đồ Đề thi Giữa kỳ MAT1052: 60 phút · 10 câu · 10 điểm</text>
    <rect x="24" y="52" width="286" height="116" rx="10" fill="var(--svg-primary-soft)" stroke="var(--svg-primary)" stroke-width="1.5"/>
    <text x="40" y="78" font-size="14" font-weight="700" fill="var(--svg-primary)">CLO1 · 5.0 điểm (~30 phút)</text>
    <text x="40" y="102" font-size="12" fill="var(--svg-ink)">• Đơn vị quan sát &amp; phân loại biến</text>
    <text x="40" y="122" font-size="12" fill="var(--svg-ink)">• L₁/L₂, Boxplot, Histogram mật độ</text>
    <text x="40" y="142" font-size="12" fill="var(--svg-ink)">• Nghịch lý Simpson &amp; OLS (r, b₁, b₀)</text>
    <rect x="330" y="52" width="286" height="116" rx="10" fill="var(--pine-tint)" stroke="var(--svg-teal)" stroke-width="1.5"/>
    <text x="346" y="78" font-size="14" font-weight="700" fill="var(--svg-teal)">CLO2 · 5.0 điểm (~30 phút)</text>
    <text x="346" y="102" font-size="12" fill="var(--svg-ink)">• Xác suất điều kiện &amp; Toàn phần / Bayes</text>
    <text x="346" y="122" font-size="12" fill="var(--svg-ink)">• Binom, Hypergeom, Poisson, Mũ</text>
    <text x="346" y="142" font-size="12" fill="var(--svg-ink)">• E(X), Var(aX−bY), Chuẩn hóa Z &amp; CLT</text>
  </svg>`,

  9: `<svg viewBox="0 0 640 205" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="8" width="624" height="189" rx="12" fill="var(--svg-surface)" stroke="var(--line)"/>
    <text x="24" y="32" font-size="13" font-weight="700" fill="var(--svg-ink)">Khoảng tin cậy 95%: 95% số khoảng lặp lại chứa tham số cố định μ (KHÔNG phải μ nhảy!)</text>
    <line x1="215" y1="45" x2="215" y2="178" stroke="var(--svg-accent)" stroke-width="2" stroke-dasharray="4 3"/>
    <text x="208" y="191" font-size="12" font-weight="700" fill="var(--svg-accent)">μ thật (cố định)</text>
    <line x1="150" y1="64" x2="260" y2="64" stroke="var(--svg-teal)" stroke-width="2.5"/><circle cx="205" cy="64" r="3.5" fill="var(--svg-teal)"/>
    <line x1="170" y1="88" x2="280" y2="88" stroke="var(--svg-teal)" stroke-width="2.5"/><circle cx="225" cy="88" r="3.5" fill="var(--svg-teal)"/>
    <line x1="228" y1="112" x2="338" y2="112" stroke="var(--svg-accent)" stroke-width="2.5"/><circle cx="283" cy="112" r="3.5" fill="var(--svg-accent)"/>
    <text x="346" y="116" font-size="11" font-weight="700" fill="var(--svg-accent)">Khoảng trật (~5%)</text>
    <line x1="135" y1="136" x2="245" y2="136" stroke="var(--svg-teal)" stroke-width="2.5"/><circle cx="190" cy="136" r="3.5" fill="var(--svg-teal)"/>
    <rect x="442" y="50" width="174" height="122" rx="9" fill="var(--svg-bg)" stroke="var(--line)"/>
    <text x="454" y="74" font-size="12" font-weight="700" fill="var(--svg-primary)">Nhớ quy tắc cỡ mẫu:</text>
    <text x="454" y="98" font-size="11.5" fill="var(--svg-ink)">Giảm biên E đi 2 lần</text>
    <text x="454" y="116" font-size="11.5" font-weight="700" fill="var(--svg-teal)">⇒ Cần tăng n gấp 4 lần!</text>
    <text x="454" y="142" font-size="11" fill="var(--svg-muted)">Tìm n tối thiểu luôn</text>
    <text x="454" y="158" font-size="11" fill="var(--svg-muted)">làm tròn LÊN (ceil).</text>
  </svg>`,

  10: `<svg viewBox="0 0 640 205" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="8" width="624" height="189" rx="12" fill="var(--svg-surface)" stroke="var(--line)"/>
    <text x="24" y="32" font-size="13" font-weight="700" fill="var(--svg-ink)">Bootstrap (đặt tâm quanh ước lượng mẫu x̄, p̂) vs Hoán vị (mô phỏng thế giới giả H₀)</text>
    <rect x="24" y="48" width="286" height="132" rx="9" fill="var(--svg-primary-soft)" stroke="var(--svg-primary)"/>
    <text x="38" y="72" font-size="13" font-weight="700" fill="var(--svg-primary)">Bootstrap · Lập KTC</text>
    <text x="38" y="95" font-size="11.5" fill="var(--svg-ink)">• Rút lại n phần tử CÓ HOÀN LẠI</text>
    <text x="38" y="115" font-size="11.5" fill="var(--svg-ink)">• Tâm nằm quanh p̂ hoặc x̄ của mẫu</text>
    <text x="38" y="135" font-size="11.5" fill="var(--svg-ink)">• B lớn giảm nhiễu Monte Carlo</text>
    <text x="38" y="158" font-size="11" font-weight="700" fill="var(--svg-accent)">✕ Không chữa được mẫu thiên lệch!</text>
    <rect x="330" y="48" width="286" height="132" rx="9" fill="var(--pine-tint)" stroke="var(--svg-teal)"/>
    <text x="344" y="72" font-size="13" font-weight="700" fill="var(--svg-teal)">Kiểm định Hoán vị · Tính p-value</text>
    <text x="344" y="95" font-size="11.5" fill="var(--svg-ink)">• Giữ kết quả, tráo NHÃN nhóm (A/B)</text>
    <text x="344" y="115" font-size="11.5" fill="var(--svg-ink)">• Tâm nằm tại H₀ (hiệu bằng 0)</text>
    <text x="344" y="135" font-size="11.5" fill="var(--svg-ink)">• p-value = tỷ lệ cực đoan ≥ |t<tspan dy="3" font-size="8.5">obs</tspan><tspan dy="-3">|</tspan></text>
    <text x="344" y="158" font-size="11" font-weight="700" fill="var(--svg-teal)">✓ Kiểm tra giả thuyết không H₀</text>
  </svg>`,

  11: `<svg viewBox="0 0 640 205" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="8" width="624" height="189" rx="12" fill="var(--svg-surface)" stroke="var(--line)"/>
    <text x="24" y="32" font-size="13" font-weight="700" fill="var(--svg-ink)">Cán cân quyết định: Sai lầm Loại I (α) · Sai lầm Loại II (β) · Lực kiểm định (Power = 1 − β)</text>
    <rect x="24" y="48" width="380" height="130" rx="8" fill="var(--svg-bg)" stroke="var(--line-strong)"/>
    <line x1="24" y1="84" x2="404" y2="84" stroke="var(--line-strong)"/>
    <line x1="150" y1="48" x2="150" y2="178" stroke="var(--line-strong)"/>
    <line x1="278" y1="48" x2="278" y2="178" stroke="var(--line-strong)"/>
    <text x="38" y="70" font-size="11.5" font-weight="700" fill="var(--svg-muted)">Thực tế \ Quyết định</text>
    <text x="166" y="70" font-size="11.5" font-weight="700" fill="var(--svg-ink)">Chưa bác bỏ H₀</text>
    <text x="304" y="70" font-size="11.5" font-weight="700" fill="var(--svg-ink)">Bác bỏ H₀</text>
    <text x="42" y="114" font-size="12" font-weight="700" fill="var(--svg-primary)">H₀ thật sự ĐÚNG</text>
    <text x="166" y="114" font-size="11.5" fill="var(--svg-teal)">Đúng (1 − α)</text>
    <text x="292" y="114" font-size="11.5" font-weight="700" fill="var(--svg-accent)">Sai lầm Loại I (α)</text>
    <line x1="24" y1="132" x2="404" y2="132" stroke="var(--svg-grid)"/>
    <text x="42" y="158" font-size="12" font-weight="700" fill="var(--svg-warn)">H₀ thật sự SAI</text>
    <text x="166" y="158" font-size="11.5" font-weight="700" fill="var(--svg-warn)">Sai lầm Loại II (β)</text>
    <text x="292" y="158" font-size="11.5" font-weight="700" fill="var(--svg-teal)">Power = 1 − β</text>
    <rect x="420" y="48" width="196" height="130" rx="8" fill="var(--warn-bg)" stroke="var(--svg-warn)"/>
    <text x="432" y="74" font-size="12" font-weight="700" fill="var(--svg-warn)">Kiểm định χ² Bảng đếm</text>
    <text x="432" y="98" font-size="11.5" fill="var(--svg-ink)">• df = (hàng − 1)(cột − 1)</text>
    <text x="432" y="120" font-size="11.5" fill="var(--svg-ink)">• Điều kiện: mọi Eᵢⱼ ≥ 5</text>
    <text x="432" y="142" font-size="11.5" fill="var(--svg-accent)">• Check trên E, KHÔNG trên O!</text>
    <text x="432" y="164" font-size="11" fill="var(--svg-muted)">• p &gt; α ≠ chứng minh H₀ đúng</text>
  </svg>`,

  12: `<svg viewBox="0 0 640 205" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="8" width="624" height="189" rx="12" fill="var(--svg-surface)" stroke="var(--line)"/>
    <text x="24" y="32" font-size="13" font-weight="700" fill="var(--svg-ink)">Khung Kết quả Tiềm năng (Phản thực) &amp; 3 Giả định trong Dữ liệu Quan sát</text>
    <rect x="24" y="48" width="264" height="130" rx="9" fill="var(--svg-bg)" stroke="var(--line-strong)"/>
    <text x="38" y="70" font-size="12" font-weight="700" fill="var(--svg-primary)">Tác động cá thể: τᵢ = Yᵢ(1) − Yᵢ(0)</text>
    <text x="38" y="96" font-size="11.5" fill="var(--svg-ink)">• Nếu Zᵢ = 1: thấy Yᵢ(1), ẩn Yᵢ(0)</text>
    <text x="38" y="118" font-size="11.5" fill="var(--svg-ink)">• Nếu Zᵢ = 0: thấy Yᵢ(0), ẩn Yᵢ(1)</text>
    <text x="38" y="144" font-size="11.5" font-weight="700" fill="var(--svg-teal)">ATE = P(Z=1)·ATT + P(Z=0)·ATC</text>
    <rect x="304" y="48" width="312" height="130" rx="9" fill="var(--pine-tint)" stroke="var(--svg-teal)"/>
    <text x="318" y="70" font-size="12" font-weight="700" fill="var(--svg-teal)">3 Giả định nhận diện từ Quan sát</text>
    <text x="318" y="94" font-size="11.5" fill="var(--svg-ink)">1. SUTVA: không tràn/nhiễu chéo giữa đơn vị</text>
    <text x="318" y="116" font-size="11.5" fill="var(--svg-ink)">2. Ignorability: đủ biến X, hết nhiễu ẩn</text>
    <text x="318" y="138" font-size="11.5" fill="var(--svg-ink)">3. Positivity: mọi tầng có 0 &lt; P(Z=1|X) &lt; 1</text>
    <text x="318" y="162" font-size="11" fill="var(--svg-accent)">⚠ Chồng lấn yếu ⇒ có tầng chỉ có 1 nhóm!</text>
  </svg>`,

  13: `<svg viewBox="0 0 640 205" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="8" width="624" height="189" rx="12" fill="var(--svg-surface)" stroke="var(--line)"/>
    <text x="24" y="32" font-size="13" font-weight="700" fill="var(--svg-ink)">Thiết kế Thí nghiệm (Block vs Cluster) &amp; Nghiên cứu Dịch tễ (Cohort vs Case–Control)</text>
    <rect x="24" y="48" width="286" height="130" rx="9" fill="var(--svg-primary-soft)" stroke="var(--svg-primary)"/>
    <text x="38" y="70" font-size="12.5" font-weight="700" fill="var(--svg-primary)">Phân khối (Block) vs Phân cụm (Cluster)</text>
    <text x="38" y="94" font-size="11.5" fill="var(--svg-ink)">• Block: Chia tầng → bốc thăm TRONG khối</text>
    <text x="38" y="114" font-size="11.5" fill="var(--svg-muted)">  ⇒ Đơn vị thí nghiệm vẫn là từng cá nhân</text>
    <text x="38" y="138" font-size="11.5" fill="var(--svg-ink)">• Cluster: Bốc thăm gán CẢ LỚP / CỤM</text>
    <text x="38" y="158" font-size="11.5" font-weight="700" fill="var(--svg-accent)">  ⇒ Đơn vị thí nghiệm độc lập là CỤM!</text>
    <rect x="328" y="48" width="288" height="130" rx="9" fill="var(--pine-tint)" stroke="var(--svg-teal)"/>
    <text x="342" y="70" font-size="12.5" font-weight="700" fill="var(--svg-teal)">Cohort vs Case–Control</text>
    <text x="342" y="94" font-size="11.5" fill="var(--svg-ink)">• Cohort (theo phơi nhiễm): Tính RD, RR</text>
    <text x="342" y="116" font-size="11.5" fill="var(--svg-ink)">• Case–Control (chọn ca bệnh &amp; chứng):</text>
    <text x="342" y="136" font-size="11.5" font-weight="700" fill="var(--svg-accent)">  Chỉ ước lượng hợp lệ Tỉ số chênh OR!</text>
    <text x="342" y="158" font-size="11" fill="var(--svg-muted)">• DID cần giả định xu hướng song song</text>
  </svg>`,

  14: `<svg viewBox="0 0 640 205" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="8" width="624" height="189" rx="12" fill="var(--svg-surface)" stroke="var(--line)"/>
    <text x="24" y="32" font-size="13" font-weight="700" fill="var(--svg-ink)">Đánh giá &amp; Cải thiện Hồi quy: Kiểm định t · Đa cộng tuyến VIF · R² hiệu chỉnh · Tương tác</text>
    <rect x="24" y="48" width="286" height="130" rx="9" fill="var(--svg-bg)" stroke="var(--line-strong)"/>
    <text x="38" y="72" font-size="12.5" font-weight="700" fill="var(--svg-primary)">Tương tác x·D thay đổi độ dốc</text>
    <line x1="46" y1="162" x2="286" y2="162" stroke="var(--svg-axis)" stroke-width="1.5"/>
    <line x1="58" y1="152" x2="268" y2="122" stroke="var(--svg-muted)" stroke-width="2.2"/>
    <line x1="58" y1="142" x2="268" y2="74" stroke="var(--svg-teal)" stroke-width="2.5"/>
    <text x="195" y="142" font-size="11" fill="var(--svg-muted)">D = 0 (độ dốc b₁)</text>
    <text x="160" y="92" font-size="11" font-weight="700" fill="var(--svg-teal)">D = 1 (độ dốc b₁ + b₃)</text>
    <rect x="328" y="48" width="288" height="130" rx="9" fill="var(--warn-bg)" stroke="var(--svg-warn)"/>
    <text x="342" y="72" font-size="12.5" font-weight="700" fill="var(--svg-warn)">R² vs R² hiệu chỉnh &amp; VIF</text>
    <text x="342" y="96" font-size="11.5" fill="var(--svg-ink)">• Thêm biến: R² không giảm, R²<tspan dy="3" font-size="8.5">adj</tspan><tspan dy="-3"> có thể giảm</tspan></text>
    <text x="342" y="118" font-size="11.5" fill="var(--svg-ink)">• VIFⱼ = 1 / (1 − Rⱼ²) &gt; 5 ⇒ đa cộng tuyến cao</text>
    <text x="342" y="142" font-size="11" font-weight="700" fill="var(--svg-accent)">⚠ variance_inflation_factor(sm.add_constant(X))</text>
    <text x="342" y="160" font-size="11" fill="var(--svg-muted)">bắt buộc phải truyền cột hằng số!</text>
  </svg>`,

  15: `<svg viewBox="0 0 640 205" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="8" width="624" height="189" rx="12" fill="var(--svg-surface)" stroke="var(--line)"/>
    <text x="24" y="32" font-size="13" font-weight="700" fill="var(--svg-ink)">Quá khớp (Train giảm mãi vs Test/CV chữ U) &amp; Hồi quy Logistic chuyển Log-odds thành p̂</text>
    <rect x="24" y="48" width="280" height="130" rx="9" fill="var(--svg-bg)" stroke="var(--line)"/>
    <text x="38" y="68" font-size="12" font-weight="700" fill="var(--svg-primary)">Chọn độ phức tạp theo k-fold CV</text>
    <line x1="48" y1="162" x2="282" y2="162" stroke="var(--svg-axis)"/>
    <path d="M55,95 Q155,142 275,155" fill="none" stroke="var(--svg-teal)" stroke-width="2.2"/>
    <path d="M55,90 Q145,152 182,118 Q222,94 275,86" fill="none" stroke="var(--svg-accent)" stroke-width="2.5"/>
    <circle cx="152" cy="129" r="4.5" fill="var(--svg-warn)"/>
    <text x="208" y="145" font-size="10.5" fill="var(--svg-teal)">RMSE Train</text>
    <text x="176" y="84" font-size="10.5" font-weight="700" fill="var(--svg-accent)">RMSE CV (Quá khớp)</text>
    <rect x="320" y="48" width="296" height="130" rx="9" fill="var(--svg-primary-soft)" stroke="var(--svg-primary)"/>
    <text x="334" y="70" font-size="12" font-weight="700" fill="var(--svg-primary)">Logistic &amp; Đánh giá phân loại</text>
    <text x="334" y="94" font-size="11.5" fill="var(--svg-ink)">• p̂ = 1 / (1 + e<tspan dy="-4" font-size="8.5">−η</tspan><tspan dy="4">)  |  odds = p̂ / (1 − p̂)</tspan></text>
    <text x="334" y="114" font-size="11.5" font-weight="700" fill="var(--svg-teal)">• xⱼ tăng 1 ⇒ odds nhân e<tspan dy="-4" font-size="8.5">bⱼ</tspan><tspan dy="4"> lần</tspan></text>
    <text x="334" y="136" font-size="11.5" fill="var(--svg-ink)">• Precision = TP/(TP+FP) | Recall = TP/(TP+FN)</text>
    <text x="334" y="158" font-size="11" fill="var(--svg-muted)">• Giảm ngưỡng c ⇒ tăng Recall, giảm Precision</text>
  </svg>`
};

const LESSONS_15 = [
  /* ============================== TUẦN 1 ============================== */
  {
    w: 1, clo: "CLO1", scope: "gk",
    title: "Câu hỏi thống kê, 4 Khẳng định & Đơn vị quan sát",
    subtitle: "Xác định đúng đối tượng cần trả lời và bản chất từng cột dữ liệu trước khi viết lệnh tính.",
    objectives: [
      "Phân biệt rạch ròi 4 loại khẳng định: Mô tả, Khái quát, Nhân quả và Dự đoán.",
      "Phân loại đúng biến theo ý nghĩa đo lường thay vì nhìn kiểu lưu (dtype) trong Python.",
      "Xác định đúng đơn vị quan sát trên mỗi dòng để không gộp trùng số liệu."
    ],
    sections: [
      {
        title: "Phần 1 · Bốn loại khẳng định thống kê & Phạm vi suy rộng",
        blocks: [
          {
            type: "prose",
            html: `Mọi phân tích đều bắt đầu từ câu hỏi: <em>“Tôi muốn biết điều gì, về ai, từ dữ liệu nào?”</em> Tùy vào cách thu thập dữ liệu, kết luận chỉ được phép đứng ở một trong 4 mức sau:`
          },
          {
            type: "table",
            headers: ["Loại khẳng định", "Câu hỏi trả lời", "Điều kiện bằng chứng cần có"],
            rows: [
              ["<strong>Mô tả</strong>", "Trong mẫu hiện có chuyện gì đang xảy ra?", "Không cần mẫu ngẫu nhiên hay can thiệp; chỉ mô tả đúng tập đã ghi."],
              ["<strong>Khái quát</strong>", "Đặc trưng đó ở toàn bộ tổng thể là bao nhiêu?", "Cần chọn mẫu ngẫu nhiên đại diện từ đúng tổng thể mục tiêu."],
              ["<strong>Nhân quả</strong>", "Can thiệp X có trực tiếp gây ra thay đổi ở Y?", "Cần thí nghiệm ngẫu nhiên (RCT) hoặc giả định nhân quả chặt chẽ."],
              ["<strong>Dự đoán</strong>", "Biết thông tin x hiện có, ước lượng y sắp tới là mấy?", "Đánh giá trên dữ liệu chưa thấy (test/CV); chỉ dùng biến có sẵn lúc dự đoán."]
            ]
          },
          {
            type: "trap",
            html: `Khảo sát tiện lợi 60 sinh viên ngồi hàng đầu rồi kết luận cho “toàn bộ sinh viên UET” là nhảy cóc từ <strong>Mô tả</strong> sang <strong>Khái quát</strong> mà thiếu chọn mẫu đại diện.`
          }
        ],
        checkpoint: [
          {
            id: "w1-c1", type: "mcq",
            prompt: `Một nghiên cứu thấy các quận có nhiều trạm cứu hỏa hơn thường ghi nhận nhiều vụ cháy lớn hơn. Phát biểu: <em>“Trong các quận đã khảo sát, số trạm cứu hỏa và số vụ cháy có liên hệ cùng chiều”</em> thuộc loại khẳng định nào?`,
            options: ["Khẳng định nhân quả", "Khẳng định mô tả", "Khẳng định dự đoán", "Khẳng định kiểm định giả thuyết"],
            ans: 1,
            explain: `Phát biểu chỉ tường thuật mối liên hệ quan sát được trong tập quận đã khảo sát, chưa suy tác động hay ngoại suy tổng thể ⇒ đó là <strong>khẳng định mô tả</strong>.`
          }
        ]
      },
      {
        title: "Phần 2 · Phân loại biến theo ý nghĩa vs Kiểu lưu (dtype) & Đơn vị quan sát",
        blocks: [
          {
            type: "prose",
            html: `Trong ${M.code("pandas")}, một cột có thể lưu dưới dạng ${M.code("int64")}, ${M.code("float64")} hay ${M.code("object")}. Tuy nhiên <strong>loại biến thống kê phụ thuộc vào ý nghĩa đo lường</strong>, không phụ thuộc vào con số được gán làm nhãn.`
          },
          {
            type: "formulaGrid",
            items: [
              { name: "Phân loại · Định danh (Nominal)", formula: "ma_sv, nha_mang ∈ {'A','B'}", note: "Chỉ phân loại tên gọi; không có thứ tự tự nhiên; KHÔNG tính trung bình." },
              { name: "Phân loại · Thứ bậc (Ordinal)", formula: "Mức độ ∈ {1: Thấp < 2: TB < 3: Cao}", note: "Có thứ tự hơn/kém rõ ràng, nhưng hiệu khoảng cách giữa 1–2 và 2–3 chưa chắc đều." },
              { name: "Định lượng · Rời rạc (Discrete)", formula: "so_loi ∈ {0, 1, 2, …}", note: "Đếm số nguyên không âm (bước nhảy rõ); phép cộng và trung bình mang nghĩa thực tế." },
              { name: "Định lượng · Liên tục (Continuous)", formula: "thoi_gian ∈ (0, +∞) giây", note: "Nhận giá trị thực trên khoảng đo liên tục; tính trung bình, trung vị, độ lệch chuẩn." }
            ]
          },
          {
            type: "worked",
            html: `<strong>Ví dụ xử lý đúng đơn vị quan sát:</strong> Một bảng ${M.code("logs")} gồm <strong>30 dòng</strong> ghi nhận điểm kiểm tra 3 lần của <strong>10 sinh viên</strong> (mỗi sinh viên có 3 dòng).<br>
            • Đơn vị ở mỗi dòng: <em>1 lượt làm bài</em> (30 dòng).<br>
            • Nếu muốn tính điểm trung bình theo từng sinh viên rồi mới tính trung bình cả lớp:<br>
            ${M.code("df.groupby('sv_id')['diem'].mean().mean()")} (chia đều trọng số 10 sinh viên thay vì 30 lượt đo).`
          },
          {
            type: "trap",
            html: `Mã số ${M.code("server_id = 101, 102, …")} dù hiển thị ${M.code("dtype = int64")} vẫn là biến <strong>định danh</strong>. Tính ${M.code("df['server_id'].mean()")} hoàn toàn vô nghĩa.`
          }
        ],
        checkpoint: [
          {
            id: "w1-c2", type: "tf",
            prompt: `Bảng dữ liệu cảm biến ${M.code("sensor_log")} có 400 dòng: đo liên tiếp 20 lần trên mỗi trong 20 thiết bị. Các cột gồm ${M.code("device_id")} (${M.code("int64")}), ${M.code("grade")} ('A'/'B'/'C'), ${M.code("temp_c")} (${M.code("float64")}). Đánh giá từng nhận định:`,
            statements: [
              { text: `a) Cột ${M.code("device_id")} có ${M.code("dtype = int64")} nên là biến định lượng rời rạc.`, ans: false, why: `Mã số thiết bị chỉ để nhận diện từng máy; là biến <strong>định danh</strong>.` },
              { text: `b) Bảng có 400 đơn vị quan sát theo lần đo, không phải 400 thiết bị độc lập.`, ans: true, why: `Mỗi thiết bị lặp lại 20 dòng ⇒ chỉ có 20 thiết bị độc lập.` },
              { text: `c) Để so sánh nhiệt độ trung bình giữa các thiết bị, cần tóm tắt ${M.code("groupby('device_id')")} trước.`, ans: true, why: `Gộp về cấp thiết bị giúp mỗi thiết bị đóng góp cùng trọng số ${M.frac(1, 20)}.` }
            ]
          }
        ]
      }
    ],
    capstone: [
      {
        id: "w1-cap1", type: "mcq",
        prompt: `Trong bài toán khảo sát chiều cao sinh viên: mỗi hàng trong bảng ghi <code>[sv_id, gioi_tinh, chieu_cao_cm, xep_loai_suc_khoe]</code>, trong đó <code>xep_loai_suc_khoe</code> nhận các mức {Yếu, Trung bình, Khá, Tốt}. Tổ hợp phân loại đúng cho 4 cột theo thứ tự là:`,
        options: [
          "Định danh · Định danh · Rời rạc · Thứ bậc",
          "Định danh · Định danh · Liên tục · Thứ bậc",
          "Rời rạc · Định danh · Liên tục · Định danh",
          "Định danh · Thứ bậc · Liên tục · Định danh"
        ],
        ans: 1,
        explain: `<code>sv_id</code> và <code>gioi_tinh</code> là biến <strong>định danh</strong>; <code>chieu_cao_cm</code> đo trên thang số thực nên là <strong>liên tục</strong>; <code>xep_loai_suc_khoe</code> có thứ tự tăng dần nên là <strong>thứ bậc</strong>.`
      },
      {
        id: "w1-cap2", type: "num",
        prompt: `Một bảng kết quả đo có tổng <strong>420</strong> dòng, ghi nhận các lần đo lặp lại đều nhau cho <strong>35</strong> bệnh nhân. Hỏi mỗi bệnh nhân xuất hiện bao nhiêu dòng trong bảng?`,
        ans: 12, tol: 0.001, unit: "dòng",
        explain: `Số dòng mỗi bệnh nhân = ${M.frac("420 dòng", "35 bệnh nhân")} = <strong>12 dòng</strong>.`
      },
      {
        id: "w1-cap3", type: "tf",
        prompt: `Nhận định Đúng / Sai về câu hỏi và bằng chứng:`,
        statements: [
          { text: "a) Nếu mẫu được chọn ngẫu nhiên đơn giản từ danh sách toàn trường, ta có cơ sở khái quát tỷ lệ ra toàn trường.", ans: true, why: "Chọn mẫu ngẫu nhiên hỗ trợ suy rộng từ mẫu ra tổng thể đích." },
          { text: "b) Quan sát thấy học sinh học thêm nhiều giờ có điểm cao hơn đủ để khẳng định việc học thêm tự động làm tăng điểm.", ans: false, why: "Dữ liệu quan sát còn có thể lẫn yếu tố gây nhiễu (như động lực, năng lực nền) nên chưa kết luận nhân quả ngay." }
        ]
      }
    ]
  },

  /* ============================== TUẦN 2 ============================== */
  {
    w: 2, clo: "CLO1", scope: "gk",
    title: "Bảng Tỷ lệ, Hàm mất mát L₁/L₂, Phương sai & Boxplot",
    subtitle: "Làm chủ 3 loại tỷ lệ theo mẫu số, lý do trung vị tối ưu L₁, trung bình tối ưu L₂ và cách đọc Boxplot.",
    objectives: [
      "Tính chính xác tỷ lệ đồng thời, tỷ lệ biên và tỷ lệ có điều kiện từ bảng liên hợp.",
      "Nắm chắc tính chất cực tiểu của Trung vị (L₁) và Trung bình (L₂), độ bền vững trước ngoại lệ.",
      "Tính đúng phương sai mẫu (chia n − 1) và xác định đúng đầu râu Boxplot (whis = 1.5)."
    ],
    sections: [
      {
        title: "Phần 1 · Ba loại tỷ lệ trong Bảng liên hợp hai chiều",
        blocks: [
          {
            type: "prose",
            html: `Cho bảng gồm ${M.var("N")} quan sát chia theo hàng ${M.var("A")} và cột ${M.var("B")}. Mọi sai sót khi đọc bảng đều đến từ việc <strong>chọn nhầm mẫu số</strong>:`
          },
          {
            type: "formulaGrid",
            items: [
              { name: "Tỷ lệ đồng thời", formula: `${M.var("P")}(${M.var("A")} ∩ ${M.var("B")}) = ${M.frac(M.sub("n", "ij"), M.var("N"))}`, note: "Thỏa mãn ĐỒNG THỜI cả A và B trên toàn bộ bảng N." },
              { name: "Tỷ lệ biên", formula: `${M.var("P")}(${M.var("A")}) = ${M.frac(M.sub("n", "i•"), M.var("N"))}`, note: "Chỉ xét một chiều (hàng hoặc cột) trên toàn bộ N." },
              { name: "Tỷ lệ có điều kiện", formula: `${M.var("P")}(${M.var("A")} | ${M.var("B")}) = ${M.frac(M.sub("n", "ij"), M.sub("n", "•j"))}`, note: "Chỉ xét TRONG NHÓM ĐÃ BIẾT B ⇒ mẫu số thu hẹp còn tổng nhóm B." }
            ]
          },
          {
            type: "worked",
            html: `<strong>Ví dụ:</strong> Trong 100 sinh viên: 30 dùng Linux (trong đó 18 biết Python, 12 chưa biết), 70 dùng Windows (12 biết Python, 58 chưa biết).<br>
            • Tỷ lệ đồng thời “Linux <em>và</em> biết Python” = ${M.frac("18", "100")} = 18%.<br>
            • Tỷ lệ biên “dùng Linux” = ${M.frac("30", "100")} = 30%.<br>
            • Tỷ lệ có điều kiện “<em>trong nhóm dùng Linux</em>, bao nhiêu biết Python?” = ${M.frac("18", "30")} = 60%.`
          }
        ],
        checkpoint: [
          {
            id: "w2-c1", type: "num",
            prompt: `Phân xưởng I có 20 sản phẩm với 4 sản phẩm lỗi; Phân xưởng II có 80 sản phẩm với 16 sản phẩm lỗi. Tính tỷ lệ sản phẩm lỗi chung của <strong>cả 100 sản phẩm</strong> (nhập số thập phân, ví dụ 0.25).`,
            ans: 0.20, tol: 0.001, unit: "(tỷ lệ)",
            explain: `Gộp tử số và mẫu số chung: ${M.frac("4 + 16", "20 + 80")} = ${M.frac("20", "100")} = <strong>0.20</strong> (20%).`
          }
        ]
      },
      {
        title: "Phần 2 · Hàm mất mát L₁/L₂, Độ lệch chuẩn & Giải phẫu Boxplot",
        blocks: [
          {
            type: "prose",
            html: `Khi tóm tắt một biến định lượng bằng một số ${M.var("c")} duy nhất, cách đo sai số quyết định trực tiếp ta nên chọn số đo tâm nào:`
          },
          {
            type: "formulaGrid",
            items: [
              { name: "Hàm mất mát L₁ (tổng trị tuyệt đối)", formula: `L₁(c) = ${M.sum("i=1", "n")} ${M.abs(M.sub("x", "i") + " − c")}`, note: "Đạt cực tiểu tại Trung vị (Med). Ít bị kéo bởi giá trị ngoại lệ." },
              { name: "Hàm mất mát L₂ (tổng bình phương)", formula: `L₂(c) = ${M.sum("i=1", "n")} (${M.sub("x", "i")} − c)²`, note: "Đạt cực tiểu tại Trung bình mẫu x̄. Nhạy mạnh với ngoại lệ lớn." },
              { name: "Phương sai & Độ lệch chuẩn mẫu", formula: `s² = ${M.frac(M.sum("i=1", "n") + "(" + M.sub("x", "i") + " − " + M.bar("x") + ")²", "n − 1")} ,  s = ${M.sqrt("s²")}`, note: "Trong NumPy/pandas dùng ddof = 1 (mẫu số n − 1)." },
              { name: "Hàng rào Boxplot (whis = 1.5)", formula: `IQR = Q₃ − Q₁  |  Hàng rào: [Q₁ − 1.5·IQR , Q₃ + 1.5·IQR]`, note: "Hai đầu râu dừng tại ĐIỂM DỮ LIỆU THỰC TẾ nằm bên trong gần hai hàng rào nhất!" }
            ]
          },
          {
            type: "trap",
            html: `Python ${M.code("np.std(x)")} mặc định dùng ${M.code("ddof=0")} (chia cho ${M.var("n")}). Muốn tính độ lệch chuẩn mẫu phải viết ${M.code("np.std(x, ddof=1)")} (trong khi ${M.code("df['col'].std()")} của pandas mặc định sẵn ${M.code("ddof=1")}).`
          }
        ],
        checkpoint: [
          {
            id: "w2-c2", type: "mcq",
            prompt: `Cho mẫu 9 giá trị đã sắp xếp: 2, 4, 5, 6, 7, 8, 9, 11, 22 (có phân vị 25%–75%: Q₁ = 5, Q₃ = 9 ⇒ IQR = 4, hàng rào trên = 9 + 1.5 × 4 = 15). Đầu râu trên của Boxplot dừng tại giá trị nào?`,
            options: ["15 (đúng vị trí hàng rào trên)", "11 (điểm quan sát lớn nhất ≤ 15)", "22 (giá trị lớn nhất của mẫu)", "9 (giá trị Q₃)"],
            ans: 1,
            explain: `Hàng rào trên là 15, điểm 22 > 15 là ngoại lệ. Đầu râu trên phải dừng tại <strong>điểm thực tế lớn nhất không vượt quá 15</strong> ⇒ đó là <strong>11</strong>.`
          }
        ]
      }
    ],
    capstone: [
      {
        id: "w2-cap1", type: "num",
        prompt: `Cho 5 thời gian xử lý (ms): <strong>3, 5, 5, 7, 30</strong>. Giá trị hằng số <em>c</em> làm cực tiểu tổng sai số tuyệt đối ${M.sum("i=1", "5")} |xᵢ − c| bằng bao nhiêu?`,
        ans: 5, tol: 0.001, unit: "ms",
        explain: `Hàm mất mát L₁ đạt cực tiểu tại <strong>Trung vị</strong>. Dãy gồm 5 số đã sắp xếp nên số chính giữa (vị trí thứ 3) là <strong>5</strong> (khác với trung bình ${M.frac("50", "5")} = 10 bị ngoại lệ 30 kéo lên).`
      },
      {
        id: "w2-cap2", type: "num",
        prompt: `Cho mẫu 4 số: <strong>2, 4, 6, 8</strong> (có trung bình ${M.bar("x")} = 5). Tính <strong>phương sai mẫu s²</strong> (lưu ý chia n − 1, nhập phân số hoặc số thập phân).`,
        ans: 20 / 3, tol: 0.01, unit: "",
        explain: `Tổng bình phương độ lệch = (2−5)² + (4−5)² + (6−5)² + (8−5)² = 9 + 1 + 1 + 9 = 20.<br>Phương sai mẫu = ${M.frac("20", "4 − 1")} = ${M.frac("20", "3")} ≈ <strong>6.6667</strong>.`
      },
      {
        id: "w2-cap3", type: "tf",
        prompt: `Cho mẫu 200 sinh viên gồm 120 Nam (80 đạt điểm A) và 80 Nữ (40 đạt điểm A). Đánh giá từng khẳng định:`,
        statements: [
          { text: `a) Tỷ lệ đồng thời “Nữ và đạt điểm A” là ${M.frac("40", "200")} = 20%.`, ans: true, why: `Cả 2 điều kiện đồng thời xét trên tổng mẫu 200 người ⇒ ${M.frac("40", "200")} = 20%.` },
          { text: `b) Biết sinh viên đạt điểm A, xác suất người đó là Nam là ${M.frac("80", "120")} = ${M.frac("2", "3")}.`, ans: true, why: `Tổng số sinh viên đạt A = 80 + 40 = 120. Trong nhóm đạt A, có 80 Nam ⇒ ${M.frac("80", "120")} = ${M.frac("2", "3")}.` },
          { text: `c) Nếu thêm một điểm ngoại lệ rất lớn vào mẫu, IQR thay đổi mạnh hơn Độ lệch chuẩn s.`, ans: false, why: `Ngược lại: <strong>s</strong> bình phương sai số nên rất nhạy ngoại lệ, còn <strong>IQR</strong> chỉ dựa vào 50% ở giữa nên bền vững hơn.` }
        ]
      },
      {
        id: "w2-cap4", type: "mcq",
        prompt: `Trong một tập dữ liệu lệch phải rất mạnh (chứa nhiều giá trị cực lớn ở đuôi trên), cặp đặc trưng nào <strong>ít bị kéo lệch nhất</strong> để mô tả tâm và độ phân tán?`,
        options: ["Trung bình (x̄) và Độ lệch chuẩn (s)", "Trung vị (Med) và Khoảng tứ phân vị (IQR)", "Mốt và Phương sai (s²)", "Trung bình và Khoảng biến thiên (Max − Min)"],
        ans: 1,
        explain: `Trung vị và IQR chỉ dựa trên thứ tự vị trí giữa nên bền vững trước giá trị ngoại lệ cực đoan ở đuôi.`
      }
    ]
  },

  /* ============================== TUẦN 3 ============================== */
  {
    w: 3, clo: "CLO1", scope: "gk",
    title: "Ngữ pháp đồ họa plotnine, Histogram mật độ & Nghịch lý Simpson",
    subtitle: "Hiểu bản chất diện tích trong Histogram và lý do tỷ lệ theo tầng bị lật ngược khi gộp chung.",
    objectives: [
      "Tính chính xác chiều cao cột Histogram theo thang mật độ khi độ rộng bin không bằng nhau.",
      "Phân biệt ánh xạ theo biến (trong aes) và cài đặt hằng số (ngoài aes) trong plotnine.",
      "Nhận diện và giải thích được Nghịch lý Simpson thông qua trọng số các tầng."
    ],
    sections: [
      {
        title: "Phần 1 · Histogram mật độ & Công thức diện tích thanh",
        blocks: [
          {
            type: "prose",
            html: `Khi các khoảng chia (bins) của Histogram có độ rộng <strong>khác nhau</strong>, nếu vẽ trục tung bằng tần số đếm thì thanh rộng sẽ phình to một cách giả tạo. Quy tắc chuẩn của Histogram mật độ:`
          },
          {
            type: "formulaGrid",
            items: [
              { name: "Chiều cao thanh mật độ", formula: `Mật độ = ${M.frac("Tỷ lệ quan sát trong khoảng", "Bề rộng khoảng")}`, note: "Mọi tỷ lệ thực tế đọc từ DIỆN TÍCH (Rộng × Cao), không phải chiều cao." },
              { name: "Tìm tỷ lệ từ biểu đồ", formula: `Tỷ lệ (%) = Bề rộng × Chiều cao (mật độ)`, note: "Cẩn thận: một thanh thấp nhưng rất rộng có thể chứa nhiều dữ liệu hơn thanh cao hẹp." }
            ]
          },
          {
            type: "worked",
            html: `<strong>Ví dụ:</strong> Trong 200 thí nghiệm, có <strong>50</strong> kết quả rơi vào khoảng [2, 6).<br>
            • Tỷ lệ = ${M.frac("50", "200")} = 0.25 (25%). Bề rộng khoảng = 6 − 2 = 4.<br>
            • Chiều cao thanh trên trục mật độ = ${M.frac("0.25", "4")} = <strong>0.0625</strong> (= 6.25%/đơn vị).`
          }
        ],
        checkpoint: [
          {
            id: "w3-c1", type: "num",
            prompt: `Trên Histogram mật độ (đơn vị trục tung: tỷ lệ/giây) của 100 quan sát, khoảng [4, 9) có chiều cao mật độ là <strong>0.08</strong>. Hỏi có <strong>bao nhiêu quan sát</strong> nằm trong khoảng [4, 9)?`,
            ans: 40, tol: 0.01, unit: "quan sát",
            explain: `Tỷ lệ trong khoảng = (9 − 4) × 0.08 = 5 × 0.08 = 0.40 (40%).<br>Số quan sát = 40% × 100 = <strong>40 quan sát</strong>.`
          }
        ]
      },
      {
        title: "Phần 2 · Ngữ pháp plotnine (aes) & Nghịch lý Simpson",
        blocks: [
          {
            type: "prose",
            html: `Trong ${M.code("plotnine")} (Grammar of Graphics): có 3 lớp tối thiểu là <strong>Dữ liệu</strong>, <strong>Ánh xạ thẩm mỹ (aes)</strong> và <strong>Dạng hình học (geom)</strong>.`
          },
          {
            type: "table",
            headers: ["Tình huống code plotnine", "Vị trí đặt tham số", "Hành vi kết quả"],
            rows: [
              ["Tô màu khác nhau theo cột nhóm ngành", `${M.code("aes(color='nganh')")}`, "Tạo ánh xạ dữ liệu & bảng chú giải từng ngành."],
              ["Tô toàn bộ mọi điểm thành màu xanh lam", `${M.code("geom_point(color='blue')")}`, "Cài đặt hằng số cố định (đặt NGOÀI aes)."],
              ["Lọc bớt 1 nhóm trước khi tính tỷ lệ", `${M.code("df[df['x'] > 0]")}`, "Mẫu số của các tỷ lệ mới thu nhỏ theo dữ liệu sau lọc."]
            ]
          },
          {
            type: "prose",
            html: `<strong>Nghịch lý Simpson:</strong> Một phương pháp thắng ở <em>mỗi nhóm nhỏ tách riêng</em> nhưng lại thua khi <em>gộp tất cả lại</em>. Nguyên nhân: biến ẩn phân nhóm (như độ khó bài thi hay mức độ bệnh ban đầu) làm <strong>tỷ trọng mẫu số giữa các tầng lệch hẳn nhau</strong>.`
          }
        ],
        checkpoint: [
          {
            id: "w3-c2", type: "tf",
            prompt: `Đánh giá các câu sau về đồ thị ${M.code("plotnine")} và Nghịch lý Simpson:`,
            statements: [
              { text: `a) Muốn tất cả các cột bar đều có độ trong suốt 0.6, ta viết ${M.code("aes(alpha=0.6)")}.`, ans: false, why: `Hằng số cố định không gắn vào cột dữ liệu phải đặt <strong>ngoài aes()</strong>: ${M.code("geom_bar(alpha=0.6)")}.` },
              { text: `b) Khi Nghịch lý Simpson xuất hiện, không thể chọn đại một trung bình cộng giản đơn mà phải xét cơ cấu trọng số từng tầng.`, ans: true, why: `Sự đảo dấu đến từ trọng số nhóm trong mỗi tầng khác nhau.` }
            ]
          }
        ]
      }
    ],
    capstone: [
      {
        id: "w3-cap1", type: "num",
        prompt: `Một bảng thống kê 200 người chạy: khoảng [0, 2) có 40 người; khoảng [2, 6) có 80 người. Tính chiều cao thanh [2, 6) theo thang <strong>mật độ (tỷ lệ/đơn vị)</strong> (nhập số thập phân, ví dụ 0.25).`,
        ans: 0.1, tol: 0.001, unit: "",
        explain: `Tỷ lệ ở [2, 6) = ${M.frac("80", "200")} = 0.40; bề rộng = 6 − 2 = 4.<br>Mật độ = ${M.frac("0.40", "4")} = <strong>0.10</strong>.`
      },
      {
        id: "w3-cap2", type: "mcq",
        prompt: `Thuật toán A đạt chính xác 90% ở bộ test Dễ (làm 10 câu) và 50% ở bộ Khó (làm 90 câu). Thuật toán B đạt 85% ở bộ Dễ (làm 80 câu) và 40% ở bộ Khó (làm 20 câu). Phát biểu nào đúng?`,
        options: [
          "A tốt hơn B ở cả hai tầng nên tỷ lệ đúng gộp chung của A chắc chắn cao hơn B.",
          "B có tỷ lệ gộp chung cao hơn A dù A thắng trong cả hai tầng — đây là Nghịch lý Simpson.",
          `Trung bình đúng gộp của A là ${M.frac("90% + 50%", "2")} = 70%.`,
          "Số câu của A và B đều bằng 100 nên không thể xảy ra Nghịch lý Simpson."
        ],
        ans: 1,
        explain: `Gộp của A = ${M.frac("9 + 45", "100")} = 54%; gộp của B = ${M.frac("68 + 8", "100")} = 76%. A thắng ở từng tầng nhưng B thi nhiều câu dễ hơn hẳn ⇒ xảy ra <strong>Nghịch lý Simpson</strong>.`
      },
      {
        id: "w3-cap3", type: "mcq",
        prompt: `Biểu đồ nào giữ nguyên được <strong>đầy đủ cặp giá trị số</strong> (giờ học, điểm thi) của từng sinh viên đồng thời phân biệt màu theo giới tính?`,
        options: ["Biểu đồ tròn ghép đôi", "Biểu đồ phân tán (Scatterplot) ánh xạ color='gioi_tinh'", "Histogram chồng lấn", "Boxplot hai nhóm"],
        ans: 1,
        explain: `Mỗi chấm trong Scatterplot ứng với đúng 1 cặp tọa độ (x, y) của từng sinh viên.`
      },
      {
        id: "w3-cap4", type: "tf",
        prompt: `Đánh giá Đúng / Sai về Histogram mật độ và lọc dữ liệu:`,
        statements: [
          { text: `a) Khi lọc dữ liệu để giữ lại riêng nhóm sinh viên năm 2, mẫu số của mọi tỷ lệ điều kiện cũng thu hẹp về riêng nhóm năm 2.`, ans: true, why: `Thay đổi phạm vi quan sát đồng thời làm thay đổi mẫu số của tỷ lệ.` },
          { text: `b) Trên Histogram mật độ có các khoảng rộng không đều, hai thanh có cùng chiều cao chắc chắn chứa tỷ lệ quan sát bằng nhau.`, ans: false, why: `Tỷ lệ nằm ở <strong>diện tích = bề rộng × chiều cao</strong>, không phải chiều cao.` }
        ]
      }
    ]
  },

  /* ============================== TUẦN 4 ============================== */
  {
    w: 4, clo: "CLO1", scope: "gk",
    title: "Hệ số tương quan Pearson r & Hồi quy tuyến tính OLS mô tả",
    subtitle: "Vẽ đồ thị trước khi tính r, tính chính xác đường OLS và tránh bẫy ngoại suy / đảo hai đường hồi quy.",
    objectives: [
      "Diễn giải chuẩn r ∈ [−1, 1] và nhận biết khi nào r bỏ sót mối liên hệ phi tuyến.",
      "Tính đường OLS (b₁, b₀), phần dư eᵢ = yᵢ − ŷᵢ và đọc hệ số biến giả trong hồi quy bội.",
      "Phân biệt hai đường OLS (y theo x) vs (x theo y) và hiểu điểm đòn bẩy cao."
    ],
    sections: [
      {
        title: "Phần 1 · Hệ số tương quan r & Công thức đường OLS đơn",
        blocks: [
          {
            type: "prose",
            html: `Hệ số tương quan Pearson ${M.var("r")} đo hướng và độ mạnh của mối liên hệ <strong>tuyến tính</strong> giữa 2 biến số. Đường hồi quy OLS tìm ${M.hat("y")} = ${M.sub("b", "0")} + ${M.sub("b", "1")}${M.var("x")} sao cho tổng bình phương phần dư ${M.var("RSS")} (cũng ký hiệu ${M.var("SSE")}) = ${M.sum("", "")}(${M.sub("y", "i")} − ${M.hat("y")}<sub>i</sub>)² nhỏ nhất.`
          },
          {
            type: "formulaGrid",
            items: [
              { name: "Hệ số góc OLS", formula: `${M.sub("b", "1")} = ${M.var("r")} · ${M.frac(M.sub("s", "y"), M.sub("s", "x"))}`, note: "Dấu của b₁ trùng hoàn toàn với dấu của r." },
              { name: "Hệ số chặn (qua (x̄, ȳ))", formula: `${M.sub("b", "0")} = ${M.bar("y")} − ${M.sub("b", "1")}·${M.bar("x")}`, note: "Đường OLS luôn đi qua trung tâm (x̄, ȳ)." },
              { name: "Phần dư (Residual)", formula: `${M.sub("e", "i")} = ${M.sub("y", "i")} − ${M.hat("y")}<sub>i</sub>`, note: "Thực tế trừ dự đoán; khi có b₀ thì ∑eᵢ = 0." },
              { name: "Quan hệ 2 đường OLS", formula: `${M.sub("b", "y|x")} · ${M.sub("b", "x|y")} = ${M.sup("r", "2")}`, note: "Hai đường KHÔNG là hàm ngược của nhau (trừ khi |r| = 1)." }
            ]
          },
          {
            type: "worked",
            html: `<strong>Ví dụ tính tay:</strong> Biết ${M.bar("x")} = 10, ${M.sub("s", "x")} = 2; ${M.bar("y")} = 50, ${M.sub("s", "y")} = 12 và ${M.var("r")} = −0.5.<br>
            • ${M.sub("b", "1")} = −0.5 × ${M.frac("12", "2")} = <strong>−3</strong>.<br>
            • ${M.sub("b", "0")} = 50 − (−3) × 10 = <strong>80</strong> ⇒ Phương trình OLS: ${M.hat("y")} = 80 − 3x.<br>
            • Tại x = 12, dự đoán ${M.hat("y")} = 44. Nếu thực tế y = 41 ⇒ phần dư e = 41 − 44 = <strong>−3</strong>.`
          }
        ],
        checkpoint: [
          {
            id: "w4-c1", type: "num",
            prompt: `Hồi quy y theo x có <strong>${M.bar("x")} = 4, ${M.bar("y")} = 20, ${M.sub("s", "x")} = 2, ${M.sub("s", "y")} = 10, r = 0.6</strong>. Tính giá trị dự đoán <strong>${M.hat("y")}</strong> tại <strong>x = 7</strong>.`,
            ans: 29, tol: 0.01, unit: "",
            explain: `${M.sub("b", "1")} = 0.6 × ${M.frac("10", "2")} = 3; ${M.sub("b", "0")} = 20 − 3 × 4 = 8 ⇒ ${M.hat("y")}(7) = 8 + 3 × 7 = <strong>29</strong>.`
          }
        ]
      },
      {
        title: "Phần 2 · Hồi quy bội mô tả, Biến giả (Dummy) & Điểm đòn bẩy",
        blocks: [
          {
            type: "prose",
            html: `Khi đưa thêm biến chỉ báo (dummy ${M.var("D")} ∈ {0, 1}) vào mô hình cộng tính ${M.hat("y")} = ${M.sub("b", "0")} + ${M.sub("b", "1")}${M.var("x")} + ${M.sub("b", "2")}${M.var("D")}, ta thu được <strong>hai đường thẳng song song</strong> cùng độ dốc ${M.sub("b", "1")} (với nhóm ${M.var("D")} = 1 dịch lên/xuống một đoạn ${M.sub("b", "2")} so với mức tham chiếu ${M.var("D")} = 0).`
          },
          {
            type: "trap",
            html: `(1) Tuyệt đối không kết luận ${M.var("r")} = 0 nghĩa là hai biến độc lập (quan hệ hình parabol y = x² đối xứng cho r = 0!).<br>(2) Không ngoại suy ra ngoài vùng giá trị đã quan sát của x.<br>(3) Hệ số hồi quy mô tả chỉ nói “khi giữ biến khác cố định”, chưa tự động chứng minh quan hệ nhân quả.`
          }
        ],
        checkpoint: [
          {
            id: "w4-c2", type: "tf",
            prompt: `Cho mô hình dự đoán giá trị: ${M.hat("y")} = 15 + 2.5x − 6D (D = 1 nếu sản phẩm cũ, D = 0 nếu mới). Xét các ý:`,
            statements: [
              { text: `a) Ở cùng mức x, sản phẩm cũ được dự đoán thấp hơn sản phẩm mới đúng 6 đơn vị.`, ans: true, why: `Thay D = 1 trừ D = 0 thu được −6.` },
              { text: `b) Nếu đường hồi quy y theo x có độ dốc ${M.sub("b", "y|x")} = 4 và |r| = 0.5, thì độ dốc đường x theo y bằng ${M.frac(1, 4)} = 0.25.`, ans: false, why: `${M.sub("b", "x|y")} = ${M.frac(M.sup("r", "2"), M.sub("b", "y|x"))} = ${M.frac("0.25", "4")} = 0.0625 ≠ 0.25.` }
            ]
          }
        ]
      }
    ],
    capstone: [
      {
        id: "w4-cap1", type: "num",
        prompt: `Mô hình OLS trên lớp học cho ${M.hat("y")} = 3.2 + 0.7x (x là số giờ ôn). Một bạn ôn x = 6 giờ và đạt điểm thực tế y = 8.5. Tính <strong>phần dư e</strong> của bạn đó.`,
        ans: 1.1, tol: 0.001, unit: "điểm",
        explain: `${M.hat("y")}(6) = 3.2 + 0.7 × 6 = 7.4.<br>Phần dư e = y − ${M.hat("y")} = 8.5 − 7.4 = <strong>1.1 điểm</strong>.`
      },
      {
        id: "w4-cap2", type: "mcq",
        prompt: `Trong một bộ dữ liệu, các cặp (x, y) nằm chính xác trên đường cong y = x² với x ∈ {−3, −2, −1, 0, 1, 2, 3}. Khi tính Pearson r ta nhận được r = 0. Kết luận đúng là:`,
        options: [
          "x và y độc lập hoàn toàn với nhau.",
          "r chỉ đo liên hệ tuyến tính nên bằng 0 do tính đối xứng, dù y phụ thuộc tất định vào x.",
          "Chứng tỏ có lỗi tính toán vì r luôn khác 0 khi y là hàm của x.",
          "Đường OLS nằm thẳng đứng."
        ],
        ans: 1,
        explain: `r = 0 chỉ nói không có xu hướng đường thẳng đơn điệu; quan hệ parabol đối xứng triệt tiêu tích độ lệch dương và âm.`
      },
      {
        id: "w4-cap3", type: "num",
        prompt: `Hồi quy y theo x cho độ dốc ${M.sub("b", "y|x")} = 2.0 và hệ số tương quan <strong>r = 0.8</strong>. Tính độ dốc <strong>${M.sub("b", "x|y")}</strong> khi hồi quy ngược x theo y.`,
        ans: 0.32, tol: 0.001, unit: "",
        explain: `Ta có ${M.sub("b", "y|x")} · ${M.sub("b", "x|y")} = r² = 0.8² = 0.64 ⇒ ${M.sub("b", "x|y")} = ${M.frac("0.64", "2.0")} = <strong>0.32</strong> (chứ không phải ${M.frac("1", "2.0")} = 0.5).`
      },
      {
        id: "w4-cap4", type: "tf",
        prompt: `Kiểm tra Đúng / Sai về tính chất OLS mô tả:`,
        statements: [
          { text: `a) Một điểm dữ liệu có giá trị hoành độ x nằm tách biệt rất xa ${M.bar("x")} được gọi là điểm đòn bẩy (leverage) cao vì dễ kéo xoay độ dốc đường OLS.`, ans: true, why: `Điểm xa ${M.bar("x")} có trọng số lớn trong công thức độ dốc bình phương tối thiểu.` },
          { text: `b) Nếu nhân đôi mọi giá trị biến x (x' = 2x), hệ số tương quan r giữa x' và y cũng tăng gấp đôi.`, ans: false, why: `r không có đơn vị và bất biến khi nhân biến với hằng số dương.` }
        ]
      }
    ]
  },

  /* ============================== TUẦN 5 ============================== */
  {
    w: 5, clo: "CLO2", scope: "gk",
    title: "Biến cố, Xác suất có điều kiện & Định lý Bayes",
    subtitle: "Đếm đúng không gian mẫu đồng khả năng, tách biệt Xung khắc vs Độc lập và tính xác suất ngược Bayes.",
    objectives: [
      "Xác định đúng không gian mẫu đồng khả năng (có kể thứ tự khi gieo/rút từng vật).",
      "Phân biệt rành mạch Xung khắc với Độc lập; thành thạo quy tắc cộng, nhân, phần bù.",
      "Giải chính xác các bài toán xét nghiệm / phân cụm máy chủ bằng Toàn phần và Bayes."
    ],
    sections: [
      {
        title: "Phần 1 · Tiên đề xác suất, Quy tắc Cộng–Nhân & Phần bù",
        blocks: [
          {
            type: "prose",
            html: `Khi mọi kết quả cơ bản trong không gian mẫu ${M.var("Ω")} đồng khả năng, ${M.var("P")}(${M.var("A")}) = ${M.frac("|A|", "|Ω|")}. Nếu tung 2 xúc xắc, <strong>phải xét thứ tự (xúc xắc 1, xúc xắc 2)</strong> để có 36 cặp đồng khả năng — các tổng từ 2 đến 12 không đồng khả năng.`
          },
          {
            type: "formulaGrid",
            items: [
              { name: "Quy tắc cộng tổng quát", formula: `${M.var("P")}(A ∪ B) = P(A) + P(B) − P(A ∩ B)`, note: "Luôn trừ phần giao P(A ∩ B) để không đếm đúp." },
              { name: "Xác suất có điều kiện", formula: `${M.var("P")}(A | B) = ${M.frac("P(A ∩ B)", "P(B)")}`, note: "Thu gọn không gian mẫu về chỉ còn biến cố B (P(B) > 0)." },
              { name: "Quy tắc phần bù", formula: `${M.var("P")}(“ít nhất 1”) = 1 − P(“không có cái nào”)`, note: "Giảm đáng kể phép đếm khi bài toán hỏi “ít nhất 1”." },
              { name: "Xung khắc vs Độc lập", formula: `Xung khắc: A ∩ B = ∅ (⇒ P(A∩B) = 0)  |  Độc lập: P(A∩B) = P(A)·P(B)`, note: "Với P(A), P(B) > 0: đã xung khắc thì KHÔNG thể độc lập!" }
            ]
          }
        ],
        checkpoint: [
          {
            id: "w5-c1", type: "num",
            prompt: `Hộp chứa 4 thẻ {1, 2, 3, 4}, rút ngẫu nhiên <strong>không hoàn lại</strong> lần lượt 2 thẻ. Gọi A = {thẻ thứ nhất số chẵn}, B = {thẻ thứ hai ≥ 3}. Tính xác suất có điều kiện <strong>P(B | A)</strong> (nhập số thập phân hoặc phân số).`,
            ans: 0.5, tol: 0.001, unit: "",
            explain: `Khi biết A xảy ra (thẻ 1 ∈ {2, 4}), không gian thu gọn có 2 × 3 = 6 cặp:<br>• Nếu thẻ 1 = 2 ⇒ thẻ 2 ∈ {1, 3, 4} ⇒ có <strong>2</strong> thẻ ≥ 3.<br>• Nếu thẻ 1 = 4 ⇒ thẻ 2 ∈ {1, 2, 3} ⇒ có <strong>1</strong> thẻ ≥ 3.<br>Vậy P(B | A) = ${M.frac("2 + 1", "6")} = ${M.frac("3", "6")} = <strong>0.5</strong>.`
          }
        ]
      },
      {
        title: "Phần 2 · Công thức Xác suất Toàn phần & Định lý Bayes",
        blocks: [
          {
            type: "prose",
            html: `Nếu các biến cố giả thuyết ${M.sub("H", "1")}, ${M.sub("H", "2")}, …, ${M.sub("H", "k")} phân hoạch ${M.var("Ω")} (đôi một xung khắc, hợp bằng ${M.var("Ω")}, với P(${M.sub("H", "i")}) &gt; 0), ta tính được xác suất chung của bằng chứng ${M.var("E")} rồi đảo ngược điều kiện bằng Bayes:`
          },
          {
            type: "formulaGrid",
            items: [
              { name: "Xác suất toàn phần", formula: `P(E) = ${M.sum("i=1", "k")} P(E | Hᵢ) · P(Hᵢ)`, note: "Cộng theo trọng số xác suất của từng nhánh nguyên nhân." },
              { name: "Định lý Bayes", formula: `P(H₁ | E) = ${M.frac("P(E | H₁) · P(H₁)", "P(E)")}`, note: "Đảo từ P(E | H₁) sang P(H₁ | E) sau khi quan sát thấy E." }
            ]
          },
          {
            type: "worked",
            html: `<strong>Ví dụ kinh điển:</strong> Dây chuyền M sản xuất 60% lượng hàng (tỷ lệ lỗi 5%); N sản xuất 40% (lỗi 10%). Lấy ngẫu nhiên 1 sản phẩm thấy nó <strong>bị lỗi</strong>. Xác suất sản phẩm đó từ dây chuyền M là:<br>
            • P(Lỗi) = 0.60 × 0.05 + 0.40 × 0.10 = 0.03 + 0.04 = 0.07.<br>
            • P(M | Lỗi) = ${M.frac("0.60 × 0.05", "0.07")} = ${M.frac("3", "7")} ≈ <strong>0.4286</strong> (dù M làm nhiều hơn nhưng lại lỗi ít hơn N!).`
          }
        ],
        checkpoint: [
          {
            id: "w5-c2", type: "num",
            prompt: `Tỷ lệ mắc một bệnh hiếm là <strong>P(B) = 0.01</strong>. Xét nghiệm dương tính đúng với người bệnh <strong>P(+ | B) = 0.99</strong>, và dương tính giả với người khỏe <strong>P(+ | Bᶜ) = 0.05</strong>. Một người có kết quả dương tính (+), tính xác suất người đó thực sự mắc bệnh <strong>P(B | +)</strong> (làm tròn 4 chữ số thập phân).`,
            ans: 0.0099 / (0.0099 + 0.99 * 0.05), tol: 0.002, unit: "",
            explain: `P(+) = 0.01 × 0.99 + 0.99 × 0.05 = 0.0099 + 0.0495 = 0.0594.<br>Theo Bayes: P(B | +) = ${M.frac("0.0099", "0.0594")} = ${M.frac("1", "6")} ≈ <strong>0.1667</strong> (chỉ ~16.7% chứ không phải 99%!).`
          }
        ]
      }
    ],
    capstone: [
      {
        id: "w5-cap1", type: "mcq",
        prompt: `Cho hai biến cố A, B có P(A) = 0.4 và P(B) = 0.5. Nếu A và B <strong>độc lập</strong>, P(A ∪ B) bằng bao nhiêu?`,
        options: ["0.90", "0.70", "0.20", "0.50"],
        ans: 1,
        explain: `Độc lập ⇒ P(A ∩ B) = 0.4 × 0.5 = 0.20.<br>P(A ∪ B) = 0.4 + 0.5 − 0.20 = <strong>0.70</strong>.`
      },
      {
        id: "w5-cap2", type: "num",
        prompt: `Ba server độc lập có xác suất chạy ổn định trong ngày lần lượt là 0.9, 0.8 và 0.7. Tính xác suất <strong>có ít nhất 1 server bị sập</strong> trong ngày.`,
        ans: 1 - 0.9 * 0.8 * 0.7, tol: 0.001, unit: "",
        explain: `Dùng phần bù: P(Ít nhất 1 sập) = 1 − P(Cả 3 ổn định) = 1 − (0.9 × 0.8 × 0.7) = 1 − 0.504 = <strong>0.496</strong>.`
      },
      {
        id: "w5-cap3", type: "tf",
        prompt: `Đánh giá các phát biểu sau về Xác suất:`,
        statements: [
          { text: `a) Nếu A và B xung khắc với P(A) = 0.3 và P(B) = 0.4 thì P(A | B) = 0.`, ans: true, why: `Xung khắc ⇒ A ∩ B = ∅ ⇒ P(A | B) = ${M.frac("0", "0.4")} = 0.` },
          { text: `b) Khi tung đồng thời 2 xúc xắc cân đối 6 mặt, xác suất thu được tổng bằng 7 gấp 6 lần xác suất thu được tổng bằng 2.`, ans: true, why: `Tổng 7 có 6 cặp {(1,6)..(6,1)} ⇒ ${M.frac("6", "36")}; tổng 2 chỉ có 1 cặp {(1,1)} ⇒ ${M.frac("1", "36")}.` }
        ]
      }
    ]
  },

  /* ============================== TUẦN 6 ============================== */
  {
    w: 6, clo: "CLO2", scope: "gk",
    title: "Biến ngẫu nhiên rời rạc & 4 Phân phối kinh điển",
    subtitle: "Thành thạo PMF/CDF, chọn đúng Bernoulli · Nhị thức · Siêu bội · Poisson và tránh bẫy tham số SciPy.",
    objectives: [
      "Lập bảng PMF, kiểm tra ∑p(x) = 1 và đọc đúng CDF F(t) = P(X ≤ t).",
      "Phân biệt rạch ròi mẫu có hoàn lại (Nhị thức) với mẫu không hoàn lại (Siêu bội).",
      "Vận dụng Poisson(λ) đúng khoảng đo và truyền đúng thứ tự tham số trong scipy.stats."
    ],
    sections: [
      {
        title: "Phần 1 · PMF, CDF & Quy tắc đếm Nhị thức vs Siêu bội",
        blocks: [
          {
            type: "prose",
            html: `Hàm khối xác suất <strong>PMF</strong>: ${M.sub("p", "X")}(x) = P(X = x) thỏa mãn p(x) ≥ 0 và ${M.sum("", "")} p(x) = 1. Hàm phân phối tích lũy <strong>CDF</strong>: ${M.var("F")}(t) = P(X ≤ t) là hàm không giảm trên toàn ℝ (luôn lấy dấu ≤).`
          },
          {
            type: "table",
            headers: ["Phân phối", "Công thức PMF & Điều kiện", "Kỳ vọng & Phương sai", "Cú pháp SciPy (Cẩn thận!)"],
            rows: [
              ["<strong>Bernoulli</strong> Bern(p)", `p<sup>k</sup>(1 − p)<sup>1−k</sup> &nbsp;(k ∈ {0, 1})`, `E = p<br>Var = p(1 − p)`, `${M.code("bernoulli.pmf(k, p)")}`],
              ["<strong>Nhị thức</strong> Binom(n, p)", `${M.binom("n", "k")} p<sup>k</sup>(1 − p)<sup>n−k</sup> &nbsp;(0 ≤ k ≤ n)`, `E = np<br>Var = np(1 − p)`, `${M.code("binom.pmf(k, n, p)")}`],
              ["<strong>Siêu bội</strong> Hyper(M, K, N)", `${M.frac(M.binom("K", "k") + "·" + M.binom("M − K", "N − k"), M.binom("M", "N"))}`, `E = N·${M.frac("K", "M")}<br>Var = N·${M.frac("K", "M")}(1−${M.frac("K", "M")})·${M.frac("M−N", "M−1")}`, `${M.code("hypergeom.pmf(k, M, n=K, N)")}`],
              ["<strong>Poisson</strong> Pois(λ)", `${M.frac("e<sup>−λ</sup> · λ<sup>k</sup>", "k!")} &nbsp;(k = 0,1,2,…; λ > 0)`, `E = λ , Var = λ`, `${M.code("poisson.pmf(k, mu=λ)")}`]
            ]
          },
          {
            type: "trap",
            html: `<strong>Bẫy hypergeom trong SciPy:</strong> ${M.code("hypergeom.pmf(k, M, n, N)")} dùng chữ <code>M</code> = tổng số phần tử lô, <code>n</code> = số phần tử đặc biệt (K), <code>N</code> = cỡ mẫu rút ra!`
          }
        ],
        checkpoint: [
          {
            id: "w6-c1", type: "num",
            prompt: `Một lô hàng có <strong>10 sản phẩm</strong>, trong đó có <strong>3 phế phẩm</strong>. Lấy ngẫu nhiên <strong>không hoàn lại 2 sản phẩm</strong>. Tính xác suất gặp <strong>đúng 1 phế phẩm</strong> (nhập số thập phân hoặc phân số).`,
            ans: 21 / 45, tol: 0.002, unit: "",
            explain: `Dùng phân phối Siêu bội (không hoàn lại): ${M.frac(M.binom("3", "1") + " · " + M.binom("7", "1"), M.binom("10", "2"))} = ${M.frac("3 × 7", "45")} = ${M.frac("21", "45")} = ${M.frac("7", "15")} ≈ <strong>0.4667</strong>.`
          }
        ]
      },
      {
        title: "Phần 2 · Phân phối Poisson & Quy đổi tham số tốc độ λ",
        blocks: [
          {
            type: "prose",
            html: `Phân phối <strong>Poisson(λ)</strong> mô hình hóa số lần một sự kiện hiếm xảy ra độc lập trong một khoảng thời gian/không gian với tốc độ trung bình ${M.var("λ")} cố định. Giá trị k có thể chạy vô hạn 0, 1, 2, …`
          },
          {
            type: "worked",
            html: `<strong>Ví dụ quy đổi khoảng thời gian:</strong> Máy chủ nhận trung bình <strong>1.5 lỗi/giờ</strong>. Xác suất nhận ít nhất 1 lỗi trong <strong>2 giờ</strong>:<br>
            • Tốc độ trong 2 giờ là λ = 1.5 × 2 = <strong>3.0</strong>.<br>
            • P(X ≥ 1) = 1 − P(X = 0) = 1 − ${M.frac("e<sup>−3</sup> · 3<sup>0</sup>", "0!")} = 1 − e<sup>−3</sup> ≈ 1 − 0.0498 = <strong>0.9502</strong>.`
          }
        ],
        checkpoint: [
          {
            id: "w6-c2", type: "mcq",
            prompt: `Đề bài cho trung bình mỗi phút có 2 cuộc gọi tới tổng đài. Lệnh Python nào tính đúng xác suất nhận <strong>ít nhất 4 cuộc gọi</strong> trong <strong>3 phút</strong> (tức λ = 6)?`,
            options: [
              `${M.code("1 - poisson.cdf(4, mu=6)")}`,
              `${M.code("1 - poisson.cdf(3, mu=6)")}`,
              `${M.code("poisson.pmf(4, mu=2)")}`,
              `${M.code("poisson.cdf(3, mu=6)")}`
            ],
            ans: 1,
            explain: `Với biến nguyên rời rạc, P(X ≥ 4) = 1 − P(X ≤ 3) = ${M.code("1 - poisson.cdf(3, mu=6)")}. Dùng <code>cdf(4)</code> sẽ làm mất X = 4!`
          }
        ]
      }
    ],
    capstone: [
      {
        id: "w6-cap1", type: "num",
        prompt: `Biến rời rạc X nhận các giá trị {−1, 0, 2, 5} với xác suất tương ứng {0.15, 0.35, 0.30, p}. Tính giá trị CDF <strong>F(1.8) = P(X ≤ 1.8)</strong>.`,
        ans: 0.50, tol: 0.001, unit: "",
        explain: `Các giá trị X ≤ 1.8 là −1 và 0 ⇒ F(1.8) = P(X = −1) + P(X = 0) = 0.15 + 0.35 = <strong>0.50</strong>.`
      },
      {
        id: "w6-cap2", type: "mcq",
        prompt: `Chọn <strong>một</strong> phát biểu sai trong các phép mô hình hóa dưới đây:`,
        options: [
          "Tung đồng xu thiên lệch (p = 0.6) 10 lần độc lập, đếm số mặt ngửa ⇒ Binom(10, 0.6).",
          "Rút 5 lá bài không hoàn lại từ bộ bài 52 lá, đếm số lá Át ⇒ Hypergeom(52, 4, 5).",
          "Nếu dùng phép thử không hoàn lại từ lô 10 sản phẩm có 2 lỗi, độ lệch chuẩn của số lỗi vẫn tính bằng √[5 × 0.2 × 0.8].",
          "Với Poisson(λ = 4), cả kỳ vọng lẫn phương sai đều bằng 4."
        ],
        ans: 2,
        explain: `Rút 5 từ 10 (50% tổng thể) không hoàn lại làm các lần rút phụ thuộc nhau mạnh, phương sai Siêu bội nhỏ hơn Nhị thức (nhân thêm hệ số hiệu chỉnh tổng thể hữu hạn ${M.frac("10 − 5", "10 − 1")}).`
      },
      {
        id: "w6-cap3", type: "num",
        prompt: `Gieo đồng xu cân đối 4 lần độc lập. Tính xác suất thu được <strong>đúng 3 mặt ngửa</strong> (nhập phân số hoặc số thập phân).`,
        ans: 0.25, tol: 0.001, unit: "",
        explain: `X ~ Binom(4, ${M.frac(1, 2)}) ⇒ P(X = 3) = ${M.binom(4, 3)} · (${M.frac(1, 2)})<sup>4</sup> = ${M.frac("4", "16")} = <strong>0.25</strong>.`
      },
      {
        id: "w6-cap4", type: "tf",
        prompt: `Đánh giá Đúng / Sai về các phân phối rời rạc:`,
        statements: [
          { text: `a) Với hàm tích lũy CDF F(t) = P(X ≤ t), nếu t₁ &lt; t₂ thì luôn có F(t₁) ≤ F(t₂).`, ans: true, why: `CDF là hàm không giảm trên toàn bộ ℝ.` },
          { text: `b) Hàm ${M.code("hypergeom.pmf(k, M, n, N)")} truyền M là cỡ mẫu rút ra và N là kích thước tổng thể.`, ans: false, why: `Ngược lại: trong SciPy, <code>M</code> là kích thước tổng thể, <code>n</code> là số phần tử loại quan tâm (K) và <code>N</code> mới là cỡ mẫu rút.` }
        ]
      }
    ]
  },

  /* ============================== TUẦN 7 ============================== */
  {
    w: 7, clo: "CLO2", scope: "gk",
    title: "Kỳ vọng, Phương sai, Biến liên tục & Định lý giới hạn trung tâm (CLT)",
    subtitle: "Làm chủ phép biến đổi kỳ vọng/phương sai, phân phối Mũ – Chuẩn và hội tụ CLT cho trung bình/tổng.",
    objectives: [
      "Áp dụng E(aX + bY) = aE(X) + bE(Y) (không cần độc lập) và Var(aX − bY) = a²Var(X) + b²Var(Y) (khi độc lập).",
      "Tính xác suất liên tục theo diện tích (Đều, Mũ không nhớ, Chuẩn chuẩn hóa Z).",
      "Phân biệt SD của 1 quan sát (σ), của tổng Sₙ (σ√n) và của trung bình X̄ₙ (σ/√n)."
    ],
    sections: [
      {
        title: "Phần 1 · Tính chất Kỳ vọng & Phương sai của tổ hợp biến",
        blocks: [
          {
            type: "formulaGrid",
            items: [
              { name: "Kỳ vọng & Phương sai", formula: `E(X) = ${M.sum("", "")} x · p(x)  |  Var(X) = E(X²) − [E(X)]²`, note: "Luôn nhớ: E(X²) ≠ [E(X)]²!" },
              { name: "Biến đổi tuyến tính", formula: `E(aX + b) = aE(X) + b  |  Var(aX + b) = a²Var(X)`, note: "Cộng hằng số b không làm biến thiên độ phân tán!" },
              { name: "Hiệu 2 biến ĐỘC LẬP", formula: `Var(X − Y) = Var(X) + Var(Y)`, note: "Tổng quát: Var(aX − bY) = a²Var(X) + b²Var(Y) − 2ab·Cov(X,Y); khi độc lập Cov = 0 nên phương sai vẫn CỘNG!" }
            ]
          },
          {
            type: "worked",
            html: `<strong>Ví dụ:</strong> X có E(X) = 10, SD(X) = 3; Y độc lập X có E(Y) = 4, SD(Y) = 4. Xét hiệu D = 2X − Y + 5:<br>
            • E(D) = 2(10) − 4 + 5 = <strong>21</strong>.<br>
            • Var(D) = 2²·Var(X) + (−1)²·Var(Y) = 4 × 9 + 1 × 16 = 52 ⇒ SD(D) = ${M.sqrt("52")} ≈ <strong>7.211</strong>.`
          }
        ],
        checkpoint: [
          {
            id: "w7-c1", type: "num",
            prompt: `Hai thiết bị hoạt động độc lập có thời gian xử lý X₁, X₂ đều có độ lệch chuẩn bằng <strong>6 ms</strong>. Tính độ lệch chuẩn của hiệu <strong>SD(X₁ − X₂)</strong> (làm tròn 2 chữ số thập phân).`,
            ans: Math.sqrt(72), tol: 0.02, unit: "ms",
            explain: `Var(X₁ − X₂) = Var(X₁) + Var(X₂) = 6² + 6² = 72 ⇒ SD(X₁ − X₂) = ${M.sqrt("72")} ≈ <strong>8.49 ms</strong>.`
          }
        ]
      },
      {
        title: "Phần 2 · Phân phối liên tục (Đều, Mũ, Chuẩn) & Định lý CLT",
        blocks: [
          {
            type: "table",
            headers: ["Phân phối", "Công thức đặc trưng", "Tham số Python dễ nhầm!"],
            rows: [
              ["<strong>Đều</strong> U(a, b)", `Mật độ f(x) = ${M.frac("1", "b − a")} trên [a, b], E = ${M.frac("a + b", "2")}, Var = ${M.frac("(b − a)²", "12")}`, `${M.code("uniform(loc=a, scale=b-a)")}`],
              ["<strong>Mũ</strong> Exp(λ)", `f(x) = λe<sup>−λx</sup> (x ≥ 0, λ > 0); P(X > x) = e<sup>−λx</sup>; E = SD = ${M.frac("1", "λ")}`, `${M.code("rng.exponential(scale=1/λ)")} (nhận <strong>${M.frac("1", "λ")}</strong>!)`],
              ["<strong>Chuẩn</strong> N(μ, σ) / N(μ, σ²)", `Z = ${M.frac("X − μ", "σ")} ~ N(0, 1)`, `${M.code("norm(loc=μ, scale=σ)")} (luôn truyền <strong>SD σ</strong>, không phải σ²!)`]
            ]
          },
          {
            type: "prose",
            html: `<strong>Định lý Giới hạn Trung tâm (CLT):</strong> Với n quan sát i.i.d. (trung bình μ, độ lệch chuẩn σ hữu hạn), khi n đủ lớn:<br>
            • Trung bình mẫu: ${M.bar("X")}<sub>n</sub> ≈ N(μ, SE = ${M.frac("σ", M.sqrt("n"))}) · Tổng mẫu: S<sub>n</sub> ≈ N(nμ, SD = σ${M.sqrt("n")}).`
          },
          {
            type: "trap",
            html: `<strong>Bẫy ký hiệu Chuẩn N(μ, σ) vs N(μ, σ²):</strong> Giáo trình Stat 20 thường viết tham số thứ 2 là <em>độ lệch chuẩn</em> σ, còn nhiều sách/đề thi truyền thống viết <em>phương sai</em> σ² — luôn đọc kỹ chú giải bài toán để không nhầm khi truyền <code>scale=σ</code> vào SciPy.`
          }
        ],
        checkpoint: [
          {
            id: "w7-c2", type: "num",
            prompt: `Thời gian chờ xe buýt X ~ Exp(λ) có trung bình <strong>12 phút</strong>. Biết một người đã chờ được 10 phút mà xe chưa tới. Tính xác suất người đó phải chờ <strong>thêm ít nhất 12 phút nữa</strong> (P(X > 22 | X > 10), dùng e⁻¹ ≈ 0.3679).`,
            ans: Math.exp(-1), tol: 0.002, unit: "",
            explain: `Nhờ tính chất <strong>không nhớ (memoryless)</strong> của phân phối Mũ (λ = ${M.frac("1", "12")}): P(X > 10 + 12 | X > 10) = P(X > 12) = e<sup>−1</sup> ≈ <strong>0.3679</strong>.`
          }
        ]
      }
    ],
    capstone: [
      {
        id: "w7-cap1", type: "num",
        prompt: `Khối lượng mỗi gói hàng là X với μ = 500 g và σ = 20 g. Lấy ngẫu nhiên độc lập <strong>n = 100 gói</strong>. Tính xác suất trung bình mẫu ${M.bar("X")} nằm vượt quá 504 g (cho 1 − Φ(2.0) = 0.0228).`,
        ans: 0.0228, tol: 0.001, unit: "",
        explain: `Theo CLT: SE(${M.bar("X")}) = ${M.frac("20", M.sqrt("100"))} = ${M.frac("20", "10")} = 2 g.<br>Z = ${M.frac("504 − 500", "2")} = 2.0 ⇒ P(${M.bar("X")} > 504) = 1 − Φ(2.0) = <strong>0.0228</strong>.`
      },
      {
        id: "w7-cap2", type: "mcq",
        prompt: `Trong một kỳ thi thử có điểm X ~ N(7.0, σ = 1.5). Muốn mô phỏng trong Python ${M.code("scipy.stats.norm")}, cách khởi tạo nào đúng?`,
        options: [
          `${M.code("norm(loc=7.0, scale=2.25)")}`,
          `${M.code("norm(loc=7.0, scale=1.5)")}`,
          `${M.code("norm(loc=1.5, scale=7.0)")}`,
          `${M.code("norm(loc=7.0, scale=1/1.5)")}`
        ],
        ans: 1,
        explain: `Tham số <code>scale</code> của <code>scipy.stats.norm</code> luôn là độ lệch chuẩn σ = 1.5, không phải phương sai σ² = 2.25.`
      },
      {
        id: "w7-cap3", type: "tf",
        prompt: `Đánh giá các câu sau về Biến liên tục và CLT:`,
        statements: [
          { text: `a) Với biến ngẫu nhiên liên tục X, P(X = 5) = 0 nên P(X ≤ 5) = P(X < 5).`, ans: true, why: `Xác suất tại một điểm đơn lẻ bằng 0 vì diện tích một đường thẳng bằng 0.` },
          { text: `b) Theo định lý CLT, bản thân phân phối dữ liệu gốc Xᵢ luôn tự biến thành hình chuông khi cỡ mẫu n lớn.`, ans: false, why: `Phân phối của <em>trung bình mẫu</em> ${M.bar("X")} mới tiến về chuẩn; dữ liệu gốc vẫn giữ hình dáng ban đầu.` }
        ]
      }
    ]
  },

  /* ============================== TUẦN 8 ============================== */
  {
    w: 8, clo: "CLO1–2", scope: "gk",
    title: "Tổng ôn & Chiến thuật giải đề Giữa kỳ (Tuần 1–7)",
    subtitle: "Tuần ôn tập giữa kỳ: nối liền CLO1 + CLO2, kiểm soát 6 bẫy Python và luyện nhịp làm đề 60 phút.",
    objectives: [
      "Nhận diện nhanh dạng bài trộn giữa Khám phá dữ liệu (CLO1) và Xác suất/Phân phối (CLO2).",
      "Kiểm tra 6 quy ước hàm Python/SciPy thường gặp trước khi bấm đáp án.",
      "Phân bổ hợp lý 60 phút cho 10 câu (CLO1 ~30p + CLO2 ~30p)."
    ],
    sections: [
      {
        title: "Phần 1 · Quy trình 3 bước đọc đề & Phân biệt bẫy trộn bài",
        blocks: [
          {
            type: "prose",
            html: `Tuần 8 là tuần kiểm tra Giữa kỳ (không có Slide/PDF bài mới riêng). Khi đọc đề hỗn hợp, đừng lao vào bấm máy ngay; hãy rà nhanh <strong>3 câu hỏi tự kiểm</strong>:`
          },
          {
            type: "formulaGrid",
            items: [
              { name: "Bước 1 · Đơn vị & Cơ chế", formula: "1 dòng là ai? Có hoàn lại hay không?", note: "Tránh nhầm groupby (CLO1) hoặc Binom vs Hypergeom (CLO2)." },
              { name: "Bước 2 · Mẫu số & Ký hiệu", formula: `P(A | B) dùng mẫu B · SE = ${M.frac("σ", M.sqrt("n"))}`, note: "Không chia tổng bảng khi đã có điều kiện; phân biệt SD với SE." },
              { name: "Bước 3 · Kiểm ranh giới rời rạc", formula: `P(X ≥ k) = 1 − F(k − 1)`, note: "Với biến nguyên đếm, phần bù của ≥ k phải dừng ở k − 1!" }
            ]
          }
        ],
        checkpoint: [
          {
            id: "w8-c1", type: "mcq",
            prompt: `Đề bài hỏi xác suất một tổng đài nhận <strong>tối đa 5 cuộc gọi</strong> trong 1 giờ (λ = 3). Biểu thức Python nào đúng?`,
            options: [
              `${M.code("poisson.pmf(5, mu=3)")}`,
              `${M.code("poisson.cdf(5, mu=3)")}`,
              `${M.code("1 - poisson.cdf(5, mu=3)")}`,
              `${M.code("poisson.cdf(4, mu=3)")}`
            ],
            ans: 1,
            explain: `“Tối đa 5” nghĩa là X ≤ 5 ⇒ lấy trực tiếp hàm phân phối tích lũy ${M.code("poisson.cdf(5, mu=3)")}.`
          }
        ]
      },
      {
        title: "Phần 2 · Bảng kiểm 6 Bẫy Python/SciPy Giữa kỳ",
        blocks: [
          {
            type: "table",
            headers: ["Hàm / Thuộc tính", "Quy ước chuẩn 2026", "Lỗi thường gặp"],
            rows: [
              [`${M.code("np.std / np.var")}`, `Thêm ${M.code("ddof=1")} cho mẫu`, "Để mặc định ddof=0 chia cho n thay vì n−1"],
              [`${M.code("boxplot(whis=1.5)")}`, "Đầu râu dừng tại điểm dữ liệu thực tế trong [Q₁ − 1.5·IQR, Q₃ + 1.5·IQR]", "Vẽ râu chạm vạch hàng rào dù không có điểm"],
              [`${M.code("plotnine aes()")}`, "Hằng số (color='red') đặt NGOÀI aes()", "Nhét color='red' vào aes() tạo chú giải sai"],
              [`${M.code("hypergeom.pmf")}`, "Thứ tự (k, M<sub>tổng</sub>, n<sub>tốt</sub>, N<sub>rút</sub>)", "Đảo nhầm N<sub>rút</sub> và n<sub>tốt</sub>"],
              [`${M.code("scipy.stats.norm")}`, `${M.code("scale = σ")} (độ lệch chuẩn)`, "Truyền phương sai σ² vào scale"],
              [`${M.code("rng.exponential")}`, `${M.code("scale = ")} ${M.frac("1", "λ")} (trung bình)`, "Truyền trực tiếp λ thay vì nghịch đảo"]
            ]
          }
        ],
        checkpoint: [
          {
            id: "w8-c2", type: "tf",
            prompt: `Kiểm tra nhanh 2 câu chốt trước khi bấm giờ thi Giữa kỳ:`,
            statements: [
              { text: `a) Giá trị thống kê trong lệnh ${M.code("np.random.default_rng().exponential(scale=4)")} mô phỏng biến có trung bình E(X) = 4 và tốc độ λ = ${M.frac(1, 4)}.`, ans: true, why: `NumPy exponential nhận <code>scale = 1/λ = E(X)</code>.` },
              { text: `b) Nếu mỗi biến trong tổng S₁₆ = X₁ + … + X₁₆ (độc lập, cùng phân phối) có độ lệch chuẩn σ = 2 thì độ lệch chuẩn của S₁₆ bằng 2${M.sqrt("16")} = 8.`, ans: true, why: `SD(Sₙ) = σ${M.sqrt("n")} = 2 × 4 = 8 (còn SE(${M.bar("X")}) = ${M.frac("2", "4")} = 0.5).` }
            ]
          }
        ]
      }
    ],
    capstone: [
      {
        id: "w8-cap1", type: "num",
        prompt: `Hỗn hợp CLO1–2: Đường OLS dự đoán điểm cuối kỳ từ giờ tự học là ${M.hat("y")} = 4.0 + 0.5x với r = 0.7, ${M.sub("s", "x")} = 4. Tính độ lệch chuẩn của điểm <strong>${M.sub("s", "y")}</strong> (làm tròn ít nhất 2 chữ số thập phân, ví dụ 2.86).`,
        ans: 2 / 0.7, tol: 0.02, unit: "điểm",
        explain: `Từ công thức ${M.sub("b", "1")} = r · ${M.frac(M.sub("s", "y"), M.sub("s", "x"))} ⇒ 0.5 = 0.7 × ${M.frac(M.sub("s", "y"), "4")} ⇒ ${M.sub("s", "y")} = ${M.frac("4 × 0.5", "0.7")} = ${M.frac("2.0", "0.7")} ≈ <strong>2.857 điểm</strong>.`
      },
      {
        id: "w8-cap2", type: "mcq",
        prompt: `Một trạm kiểm thử có 120 thiết bị trong đó 30 chiếc loại cũ (tỷ lệ hỏng 20%) và 90 chiếc loại mới (tỷ lệ hỏng 4%). Chọn ngẫu nhiên 1 chiếc thấy nó <strong>bị hỏng</strong>. Xác suất chiếc đó là loại cũ bằng:`,
        options: [`${M.frac("6", "9.6")} = 0.625`, `${M.frac("30", "120")} = 0.25`, `${M.frac("6", "120")} = 0.05`, `${M.frac("3.6", "9.6")} = 0.375`],
        ans: 0,
        explain: `Số hỏng ở cũ = 30 × 0.20 = 6; số hỏng ở mới = 90 × 0.04 = 3.6 (tổng 9.6). P(Cũ | Hỏng) = ${M.frac("6", "6 + 3.6")} = ${M.frac("6", "9.6")} = <strong>0.625</strong>.`
      },
      {
        id: "w8-cap3", type: "tf",
        prompt: `Ôn rà nhanh các quy ước Giữa kỳ (CLO1–2):`,
        statements: [
          { text: `a) Với biến nhị thức X ~ Binom(10, 0.3), biểu thức Python cho P(X ≥ 3) là ${M.code("1 - binom.cdf(2, 10, 0.3)")}.`, ans: true, why: `Phần bù của X ≥ 3 trên tập số nguyên là X ≤ 2.` },
          { text: `b) Nếu biến X nhận giá trị dương với E(X) = 4, ta luôn có E(X²) = 4² = 16.`, ans: false, why: `E(X²) = Var(X) + [E(X)]², chỉ bằng 16 khi Var(X) = 0.` }
        ]
      }
    ]
  },

  /* ============================== TUẦN 9 ============================== */
  {
    w: 9, clo: "CLO3", scope: "ck",
    title: "Từ Mẫu đến Quần thể, Phân phối mẫu & Khoảng tin cậy (CI)",
    subtitle: "Tách bạch tham số cố định với thống kê mẫu, hiểu bản chất lặp lại của CI và cách tính cỡ mẫu tối thiểu.",
    objectives: [
      "Phân biệt 3 phân phối: Quần thể (μ, σ), Một mẫu (x̄, s) và Phân phối mẫu của thống kê (SE).",
      "Diễn giải chuẩn xác Khoảng tin cậy 95% (và tránh sai lầm gán cho 95% cá thể).",
      "Tính CI cho trung bình (dùng t* hoặc z*), tỷ lệ và cỡ mẫu tối thiểu cho biên sai số E."
    ],
    sections: [
      {
        title: "Phần 1 · Quần thể, Độ chệch (Bias), Biến thiên (SE) & 3 Phân phối",
        blocks: [
          {
            type: "table",
            headers: ["Cấp độ", "Đại lượng đặc trưng", "Bản chất dao động"],
            rows: [
              ["<strong>1. Quần thể đích</strong>", "Tham số thật μ, p, σ", "<strong>Cố định</strong> (chưa biết), không thay đổi qua các lần lấy mẫu."],
              ["<strong>2. Một mẫu quan sát</strong>", `Thống kê mẫu ${M.bar("x")}, ${M.hat("p")}, s`, "Dao động ngẫu nhiên giữa các lần lấy mẫu khác nhau."],
              ["<strong>3. Phân phối mẫu</strong>", `Sai số chuẩn ${M.sub("SE", "x̄")} = ${M.frac("σ", M.sqrt("n"))}`, "Đo mức tản mạn của thống kê qua vô số mẫu cùng cỡ n."]
            ]
          },
          {
            type: "trap",
            html: `<strong>Độ chệch (Bias) vs Biến thiên (Variance):</strong> Khảo sát lệch nguồn dù tăng cỡ mẫu lên 100.000 người vẫn giữ nguyên <strong>độ chệch chọn mẫu</strong> (cỡ mẫu lớn chỉ giảm sai số chuẩn ngẫu nhiên!).`
          }
        ],
        checkpoint: [
          {
            id: "w9-c1", type: "num",
            prompt: `Một tổng thể có độ lệch chuẩn σ = 24. Lấy mẫu ngẫu nhiên n = 36 cho SE = 4. Muốn sai số chuẩn SE giảm xuống chỉ còn <strong>1</strong> thì cần cỡ mẫu <strong>n</strong> bằng bao nhiêu?`,
            ans: 576, tol: 0.01, unit: "quan sát",
            explain: `SE = ${M.frac("σ", M.sqrt("n"))} = ${M.frac("24", M.sqrt("n"))} = 1 ⇒ ${M.sqrt("n")} = 24 ⇒ n = 24² = <strong>576</strong> (giảm SE 4 lần cần tăng cỡ mẫu 4² = 16 lần).`
          }
        ]
      },
      {
        title: "Phần 2 · Công thức Khoảng tin cậy (CI) & Cỡ mẫu tối thiểu",
        blocks: [
          {
            type: "formulaGrid",
            items: [
              { name: "CI cho Trung bình μ (σ chưa biết)", formula: `${M.bar("x")} ± t<sub>α/2; n−1</sub> · ${M.frac("s", M.sqrt("n"))}`, note: "Dùng với mẫu SRS (tổng thể gần chuẩn hoặc n đủ lớn theo CLT); df = n − 1 (α/2 = 0.025 với KTC 95%)." },
              { name: "CI cho Tỷ lệ p (mẫu đủ lớn)", formula: `${M.hat("p")} ± z<sub>α/2</sub> · ${M.sqrt(M.frac(`${M.hat("p")}(1 − ${M.hat("p")})`, "n"))}`, note: "Điều kiện xấp xỉ chuẩn: n·p̂ ≥ 10 và n·(1 − p̂) ≥ 10 (z<sub>α/2</sub> = Φ⁻¹(1 − α/2), vd KTC 95%: z<sub>0.025</sub> = 1.96)." },
              { name: "Cỡ mẫu tối thiểu với biên E", formula: `n = ⌈ (${M.frac("z<sub>α/2</sub> · σ", "E")})² ⌉`, note: "Với tỷ lệ chưa rõ p, lấy trường hợp xấu nhất p(1 − p) = 0.25!" }
            ]
          },
          {
            type: "worked",
            html: `<strong>Tìm cỡ mẫu cho tỷ lệ:</strong> Muốn ước lượng tỷ lệ hài lòng với độ tin cậy 95% (z* = 1.96) và sai số biên không quá E = 0.04 (chưa biết tỷ lệ trước):<br>
            n ≥ ${M.frac("1.96² × 0.25", "0.04²")} = ${M.frac("0.9604", "0.0016")} = 600.25 ⇒ làm tròn lên <strong>n = 601</strong>.`
          }
        ],
        checkpoint: [
          {
            id: "w9-c2", type: "tf",
            prompt: `Một nhóm tính được KTC 95% cho chiều cao trung bình sinh viên nam là (168.4, 171.6) cm từ n = 100 sinh viên. Xét từng phát biểu:`,
            statements: [
              { text: `a) Khoảng 95% sinh viên nam trong toàn trường có chiều cao nằm trong khoảng (168.4, 171.6) cm.`, ans: false, why: `SAI: Khoảng tin cậy ước lượng <em>trung bình μ</em> của tổng thể, không phải khoảng phủ cá thể.` },
              { text: `b) Độ rộng biên sai số (ME) bằng ${M.frac("171.6 − 168.4", "2")} = 1.6 cm.`, ans: true, why: `Điểm giữa là 170.0 cm, biên ME bằng nửa độ rộng khoảng = 1.6 cm.` }
            ]
          }
        ]
      }
    ],
    capstone: [
      {
        id: "w9-cap1", type: "num",
        prompt: `Khảo sát ngẫu nhiên n = 16 máy thu được ${M.bar("x")} = 52 ms và độ lệch chuẩn mẫu s = 8 ms. Cho ${M.sub("t", "0.025; 15")} ≈ 2.131. Tính <strong>cận trên</strong> của KTC 95% cho μ (làm tròn 3 chữ số thập phân).`,
        ans: 52 + 2.131 * (8 / 4), tol: 0.01, unit: "ms",
        explain: `SE = ${M.frac("8", M.sqrt("16"))} = 2 ms. Biên sai số ME = 2.131 × 2 = 4.262 ms.<br>Cận trên = 52 + 4.262 = <strong>56.262 ms</strong>.`
      },
      {
        id: "w9-cap2", type: "num",
        prompt: `Muốn ước lượng điểm trung bình (biết σ = 10) với độ tin cậy 95% (z* = 1.96) sao cho biên sai số E ≤ 2.0 điểm. Tính cỡ mẫu tối thiểu <strong>n</strong> (nhập số nguyên đã làm tròn lên).`,
        ans: 97, tol: 0.01, unit: "quan sát",
        explain: `n ≥ (${M.frac("1.96 × 10", "2.0")})² = 9.8² = 96.04 ⇒ luôn làm tròn lên thành <strong>97</strong>.`
      },
      {
        id: "w9-cap3", type: "mcq",
        prompt: `Khi tìm n tối thiểu để dựng KTC 95% cho tỷ lệ p với biên E = 0.02 mà <em>chưa biết</em> giá trị p ước lượng ban đầu, ta thay p(1 − p) bằng mốc an toàn nào?`,
        options: [`0.10`, `0.25 (tại p = ${M.frac("1", "2")})`, `0.50`, `1.00`],
        ans: 1,
        explain: `Hàm p(1 − p) đạt cực đại bằng ${M.frac("1", "2")} × ${M.frac("1", "2")} = <strong>0.25</strong>, bảo đảm cỡ mẫu đủ lớn cho mọi p ∈ [0, 1].`
      },
      {
        id: "w9-cap4", type: "tf",
        prompt: `Đánh giá Đúng / Sai về Phân phối mẫu và Khoảng tin cậy:`,
        statements: [
          { text: `a) Với cùng một mẫu dữ liệu, KTC 99% luôn rộng hơn KTC 95% vì giá trị tới hạn z<sub>0.005</sub> = 2.576 &gt; z<sub>0.025</sub> = 1.960.`, ans: true, why: `Tăng độ tin cậy đòi hỏi tăng giá trị tới hạn z<sub>α/2</sub> (Φ⁻¹(0.995) &gt; Φ⁻¹(0.975)) nên mở rộng biên sai số ME.` },
          { text: `b) Tham số quần thể μ thay đổi ngẫu nhiên qua từng mẫu nên mới nằm ngoài KTC 5% số lần.`, ans: false, why: `μ là hằng số cố định; chính <strong>hai cận của khoảng tin cậy mẫu</strong> thay đổi qua các lần lấy mẫu.` }
        ]
      }
    ]
  },

  /* ============================== TUẦN 10 ============================== */
  {
    w: 10, clo: "CLO3", scope: "ck",
    title: "Bootstrap & Mở đầu Kiểm định giả thuyết",
    subtitle: "Hiểu cơ chế lấy mẫu có hoàn lại của Bootstrap, cách tách bạch với Hoán vị dưới H₀ và đọc chuẩn p-value.",
    objectives: [
      "Thực hiện được bằng tay & Python bước rút mẫu Bootstrap có hoàn lại cỡ n từ mẫu gốc.",
      "Phân biệt mục đích & tâm phân phối giữa Bootstrap (lập KTC quanh p̂/x̄) và Permutation (kiểm định dưới H₀).",
      "Phát biểu H₀/H<sub>A</sub> trước khi xem dữ liệu, tính Z cho 1 tỷ lệ (dùng SE₀ theo p₀) và diễn giải đúng p-value."
    ],
    sections: [
      {
        title: "Phần 1 · Phân phối Bootstrap & Khoảng phân vị (Percentile CI)",
        blocks: [
          {
            type: "prose",
            html: `<strong>Bootstrap</strong> dùng mẫu thực nghiệm n quan sát làm “bản sao thu nhỏ” của tổng thể, rồi rút lại đúng <strong>n vị trí có hoàn lại</strong> lặp B lần (thường B = 10.000).`
          },
          {
            type: "formulaGrid",
            items: [
              { name: "Số lần 1 giá trị xuất hiện", formula: "Từ 0 đến n lần trong 1 mẫu bootstrap", note: "Nếu rút KHÔNG hoàn lại n từ n thì trung bình luôn y hệt mẫu gốc!" },
              { name: "Code Bootstrap chuẩn 2026", formula: `${M.code("rng.choice(x, size=(B, n), replace=True)")}`, note: "Tính SD với ddof=1; KTC phân vị dùng np.quantile(..., [0.025, 0.975])." }
            ]
          },
          {
            type: "trap",
            html: `<strong>Tăng B lên 1.000.000 có sửa được mẫu thiên lệch không?</strong> KHÔNG! B lớn chỉ làm mượt sai số mô phỏng trên <em>chính mẫu ban đầu</em>, hoàn toàn không tạo thêm thông tin tổng thể khi n nhỏ hay mẫu bị thiên lệch chọn.`
          }
        ],
        checkpoint: [
          {
            id: "w10-c1", type: "num",
            prompt: `Cho mẫu 3 số độc lập: <strong>(1, 1, 4)</strong>. Rút ngẫu nhiên có hoàn lại 3 lần để tạo mẫu bootstrap. Xác suất để mẫu bootstrap toàn số 4 (tức trung bình bằng 4) là phân số dạng ${M.frac("1", "k")}. Giá trị <strong>k</strong> bằng bao nhiêu?`,
            ans: 27, tol: 0.001, unit: "",
            explain: `Mỗi lượt chọn vị trí thứ 3 (số 4) có xác suất ${M.frac("1", "3")}. Rút 3 lần độc lập: (${M.frac("1", "3")})³ = ${M.frac("1", "27")} ⇒ k = <strong>27</strong>.`
          }
        ]
      },
      {
        title: "Phần 2 · Đặt giả thuyết H₀/H<sub>A</sub>, Z một tỷ lệ & Bản chất p-value",
        blocks: [
          {
            type: "formulaGrid",
            items: [
              { name: "Kiểm định Z một tỷ lệ", formula: `Z = ${M.frac(`${M.hat("p")} − p₀`, M.sqrt(M.frac("p₀(1 − p₀)", "n")))}`, note: "Kiểm tra n·p₀ ≥ 10 và n·(1 − p₀) ≥ 10. Dưới H₀ đúng: mẫu số bắt buộc dùng p₀, KHÔNG dùng p̂!" },
              { name: "p-value (một phía vs hai phía)", formula: `1 phía (&gt;): P<sub>H₀</sub>(T ≥ t<sub>obs</sub>)  |  2 phía: 2·min(P(≥), P(≤))`, note: "Đo xác suất cực đoan bằng hoặc hơn t<sub>obs</sub> theo chiều H<sub>A</sub> đã chốt TRƯỚC khi xem dữ liệu." }
            ]
          },
          {
            type: "worked",
            html: `<strong>Ví dụ tính tay 1 tỷ lệ:</strong> Kiểm tra 100 tín hiệu thấy 70 tín hiệu đúng (${M.hat("p")} = 0.70). Cần kiểm tra H₀: p = 0.50 đối đầu H<sub>A</sub>: p > 0.50:<br>
            • Sai số chuẩn dưới H₀: SE₀ = ${M.sqrt(M.frac("0.5 × 0.5", "100"))} = 0.05.<br>
            • Z = ${M.frac("0.70 − 0.50", "0.05")} = <strong>4.0</strong> ⇒ p-value rất nhỏ (< 0.0001) ⇒ bác bỏ H₀ ở α = 0.05.`
          }
        ],
        checkpoint: [
          {
            id: "w10-c2", type: "tf",
            prompt: `Đánh giá từng nhận định về Bootstrap và p-value:`,
            statements: [
              { text: `a) Nếu kiểm định thu được p-value = 0.02, điều đó chứng tỏ xác suất H₀ đúng chỉ là 2%.`, ans: false, why: `p-value = P(dữ liệu cực đoan như thế | H₀ đúng), KHÔNG phải P(H₀ đúng | dữ liệu).` },
              { text: `b) Sau 500 lần mô phỏng hoán vị mà không thấy lần nào cực đoan bằng quan sát (${M.frac("0", "500")}), ta không được kết luận p-value bằng 0 tuyệt đối.`, ans: true, why: `Số lần mô phỏng hữu hạn nên báo cáo p &lt; ${M.frac("1", "500")} = 0.002 hoặc tăng B.` }
            ]
          }
        ]
      }
    ],
    capstone: [
      {
        id: "w10-cap1", type: "num",
        prompt: `Kiểm tra n = 120 tín hiệu thấy đúng 84 tín hiệu (${M.hat("p")} = 0.70). Kiểm định H₀: p = 0.60, H<sub>A</sub>: p > 0.60. Tính giá trị thống kê chuẩn hóa <strong>Z</strong> dưới H₀ (làm tròn 2 chữ số thập phân).`,
        ans: (0.70 - 0.60) / Math.sqrt((0.60 * 0.40) / 120), tol: 0.02, unit: "",
        explain: `SE₀ = ${M.sqrt(M.frac("0.60 × 0.40", "120"))} = ${M.sqrt("0.002")} ≈ 0.04472.<br>Z = ${M.frac("0.70 − 0.60", "0.04472")} ≈ <strong>2.24</strong>.`
      },
      {
        id: "w10-cap2", type: "mcq",
        prompt: `Tại sao KHÔNG thể lấy trực tiếp tỷ lệ các giá trị hiệu mẫu bootstrap T* ≥ t<sub>obs</sub> (rút có hoàn lại riêng trong nhóm A và nhóm B) để làm p-value cho H₀?`,
        options: [
          "Vì bootstrap không cho phép chạy trên Python.",
          "Vì phân phối bootstrap của hiệu hai nhóm luôn có tâm quanh hiệu quan sát t<sub>obs</sub> (chứ không quanh 0 như H₀).",
          "Vì bootstrap phải dùng ddof=0.",
          "Vì số lần lặp bootstrap B nhỏ hơn 1.000."
        ],
        ans: 1,
        explain: `Bootstrap tái lấy mẫu riêng từng nhóm có kỳ vọng có điều kiện E*(T*) = t<sub>obs</sub> ≠ 0, nên khoảng 50% T* vượt t<sub>obs</sub> bất kể H₀ có đúng hay không; phải dùng hoán vị dưới H₀.`
      },
      {
        id: "w10-cap3", type: "num",
        prompt: `Mẫu có 6 thiết bị được gán ngẫu nhiên đều vào nhóm A (3 cái) và nhóm B (3 cái). Có bao nhiêu cách chia nhóm 3–3 hợp lệ và đồng khả năng (${M.binom(6, 3)})?`,
        ans: 20, tol: 0.01, unit: "cách",
        explain: `Số cách chọn 3 trong 6 vào nhóm A là ${M.binom(6, 3)} = ${M.frac("6 × 5 × 4", "3 × 2 × 1")} = <strong>20 cách</strong>.`
      },
      {
        id: "w10-cap4", type: "tf",
        prompt: `Đánh giá Đúng / Sai về Bootstrap và Kiểm định giả thuyết:`,
        statements: [
          { text: `a) Nếu lặp Bootstrap bằng cách lấy đủ n phần tử <em>không hoàn lại</em> từ mẫu cỡ n, phương sai của trung bình bootstrap luôn bằng 0.`, ans: true, why: `Mọi lần lấy không hoàn lại chỉ sắp xếp lại đúng n số ban đầu nên trung bình luôn y hệt nhau.` },
          { text: `b) Khi thu được dữ liệu ủng hộ xu hướng dương rõ rệt, ta nên đổi giả thuyết đối H<sub>A</sub> từ hai phía thành một phía cho dễ đạt p &lt; 0.05.`, ans: false, why: `Việc chọn chiều kiểm định phải chốt TRƯỚC khi nhìn dữ liệu để giữ đúng mức sai lầm loại I α.` }
        ]
      }
    ]
  },

  /* ============================== TUẦN 11 ============================== */
  {
    w: 11, clo: "CLO3", scope: "ck",
    title: "Kiểm định Hai nhóm, Bảng χ², Sai lầm I–II & Power",
    subtitle: "So sánh hai tỷ lệ với tỷ lệ gộp, kiểm định khớp/độc lập χ² trên tần số đếm và cân bằng lỗi Loại I–II.",
    objectives: [
      "Tính thống kê kiểm định 2 tỷ lệ (dùng tỷ lệ gộp p̂_gộp cho SE₀) và kiểm định ghép cặp t-test.",
      "Lập bảng kỳ vọng Eᵢⱼ và tính đúng thống kê χ² kèm điều kiện E ≥ 5.",
      "Phân biệt rành mạch α, β, Power (1 − β), và ý nghĩa thống kê vs ý nghĩa thực tiễn."
    ],
    sections: [
      {
        title: "Phần 1 · So sánh Hai tỷ lệ, Paired t-test & Kiểm định χ²",
        blocks: [
          {
            type: "formulaGrid",
            items: [
              { name: "Kiểm định 2 tỷ lệ (dưới H₀: p₁ = p₂)", formula: `${M.hat("p")}<sub>gộp</sub> = ${M.frac("x₁ + x₂", "n₁ + n₂")}  |  Z = ${M.frac(`${M.hat("p")}₁ − ${M.hat("p")}₂`, M.sqrt(`${M.hat("p")}<sub>gộp</sub>(1 − ${M.hat("p")}<sub>gộp</sub>)(${M.frac(1, "n₁")} + ${M.frac(1, "n₂")})`))}`, note: "Dùng tỷ lệ gộp p̂<sub>gộp</sub> ước lượng SE chung dưới H₀ (cần ≥ 10 kỳ vọng ở mỗi ô)." },
              { name: "Kiểm định t ghép cặp (Paired t-test)", formula: `T = ${M.frac(`${M.bar("d")} − 0`, M.frac("s<sub>d</sub>", M.sqrt("n")))}  (df = n − 1)`, note: "Tính hiệu dᵢ = x₁ᵢ − x₂ᵢ trên cùng một đối tượng đo 2 lần rồi quy về t-test 1 mẫu." },
              { name: "Kiểm định χ² (Khớp / Độc lập)", formula: `χ² = ${M.sum("", "")} ${M.frac("(O − E)²", "E")}  |  E<sub>ij</sub> = ${M.frac("Tổng hàng i × Tổng cột j", "N")}`, note: "Khớp (GOF): Eᵢ = N·pᵢ₀, df = k − 1; Độc lập: df = (r−1)(c−1). Điều kiện: mọi E ≥ 5 (KHÔNG xét O!)." }
            ]
          },
          {
            type: "worked",
            html: `<strong>Ví dụ tính χ²:</strong> Tung đồng xu 100 lần thu được 62 Ngửa, 38 Sấp. Kiểm định đồng xu cân đối H₀: (0.5, 0.5):<br>
            • Tần số kỳ vọng: E = (50, 50) (cả hai đều ≥ 5).<br>
            • χ² = ${M.frac("(62 − 50)²", "50")} + ${M.frac("(38 − 50)²", "50")} = ${M.frac("144", "50")} + ${M.frac("144", "50")} = 2.88 + 2.88 = <strong>5.76</strong> (df = 1). Với χ²<sub>0.05; 1</sub> = 3.841 ⇒ bác bỏ H₀.`
          }
        ],
        checkpoint: [
          {
            id: "w11-c1", type: "num",
            prompt: `Nhóm A có tỷ lệ thành công ${M.frac("30", "100")} (= 0.30); Nhóm B có tỷ lệ thành công ${M.frac("50", "100")} (= 0.50). Tính tỷ lệ gộp <strong>${M.hat("p")}<sub>gộp</sub></strong> dưới giả thuyết không H₀: p<sub>A</sub> = p<sub>B</sub>.`,
            ans: 0.40, tol: 0.001, unit: "",
            explain: `${M.hat("p")}<sub>gộp</sub> = ${M.frac("30 + 50", "100 + 100")} = ${M.frac("80", "200")} = <strong>0.40</strong>.`
          }
        ]
      },
      {
        title: "Phần 2 · Sai lầm Loại I (α), Loại II (β), Lực kiểm định (Power) & Ý nghĩa thực tiễn",
        blocks: [
          {
            type: "prose",
            html: `• <strong>Sai lầm loại I (α):</strong> Báo động giả — bác bỏ H₀ dù H₀ thật sự đúng.<br>
            • <strong>Sai lầm loại II (β):</strong> Bỏ sót thật — không bác bỏ H₀ dù H₀ thật sự sai.<br>
            • <strong>Lực kiểm định (Power = 1 − β):</strong> Xác suất phát hiện đúng hiệu ứng khi hiệu ứng thật sự tồn tại. Tăng cỡ mẫu n, tăng hiệu ứng thật |μ₁ − μ₀|, hoặc giảm nhiễu σ đều làm tăng Power.`
          },
          {
            type: "trap",
            html: `<strong>Ý nghĩa thống kê ≠ Ý nghĩa thực tiễn:</strong> Với n = 1.000.000, một cải tiến chỉ tăng tỷ lệ đúng từ 50.0% lên 50.2% cũng đủ cho p-value &lt; 0.001, nhưng về mặt kỹ thuật/chi phí thì sự chênh lệch 0.2% đó có thể quá nhỏ để áp dụng.`
          }
        ],
        checkpoint: [
          {
            id: "w11-c2", type: "tf",
            prompt: `Xét 2 nhận định về kiểm định giả thuyết:`,
            statements: [
              { text: `a) Lực kiểm định (Power) được tính bằng công thức 1 − α.`, ans: false, why: `SAI: Power = <strong>1 − β</strong> (1 − P(Sai lầm loại II)).` },
              { text: `b) Bảng liên hợp 2 × 3 dùng kiểm định χ² tính độc lập có bậc tự do df = (2 − 1) × (3 − 1) = 2.`, ans: true, why: `df = (r − 1)(c − 1) = 1 × 2 = 2.` }
            ]
          }
        ]
      }
    ],
    capstone: [
      {
        id: "w11-cap1", type: "num",
        prompt: `Bảng 2 × 2 ghi nhận: Hàng 1 có (O₁₁ = 40, O₁₂ = 60, tổng 100); Hàng 2 có (O₂₁ = 20, O₂₂ = 80, tổng 100). Tổng toàn bảng N = 200. Tính <strong>tần số kỳ vọng E₁₁</strong> (dưới giả thuyết độc lập).`,
        ans: 30, tol: 0.01, unit: "",
        explain: `Tổng hàng 1 = 100; Tổng cột 1 = 40 + 20 = 60.<br>E₁₁ = ${M.frac("100 × 60", "200")} = <strong>30</strong>.`
      },
      {
        id: "w11-cap2", type: "num",
        prompt: `Nếu một kiểm định có xác suất mắc sai lầm loại II là β = 0.15 tại độ lớn hiệu ứng mục tiêu, hỏi <strong>Lực kiểm định (Power)</strong> bằng bao nhiêu?`,
        ans: 0.85, tol: 0.001, unit: "",
        explain: `Power = 1 − β = 1 − 0.15 = <strong>0.85</strong> (85%).`
      },
      {
        id: "w11-cap3", type: "mcq",
        prompt: `Để kiểm tra xem 12 chiếc điện thoại đo trước và sau khi cập nhật phần mềm (cùng 12 máy) có giảm độ trễ trung bình hay không, phép kiểm định nào phù hợp nhất?`,
        options: [
          "Kiểm định 2 mẫu độc lập (Independent two-sample t-test)",
          "Kiểm định t ghép cặp (Paired t-test trên hiệu dᵢ = trước − sau)",
          "Kiểm định χ² độc lập",
          "Kiểm định 1 tỷ lệ"
        ],
        ans: 1,
        explain: `Hai lần đo cùng trên một chiếc điện thoại tạo thành cặp phụ thuộc; ta tính hiệu dᵢ cho từng máy và làm Paired t-test.`
      },
      {
        id: "w11-cap4", type: "tf",
        prompt: `Kiểm tra Đúng / Sai về kiểm định χ² và ý nghĩa thống kê:`,
        statements: [
          { text: `a) Trước khi dùng xấp xỉ phân phối χ², ta phải kiểm tra từng tần số <em>kỳ vọng</em> E<sub>ij</sub> ≥ 5 (không chỉ nhìn tần số quan sát O<sub>ij</sub>).`, ans: true, why: `Điều kiện hợp lệ của kiểm định χ² áp trên tần số kỳ vọng dưới H₀.` },
          { text: `b) Khi thu được p = 0.42 > α = 0.05, ta kết luận đã chứng minh chắc chắn H₀ hoàn toàn đúng.`, ans: false, why: `Không bác bỏ H₀ chỉ nghĩa là mẫu hiện chưa đủ bằng chứng chống lại H₀.` }
        ]
      }
    ]
  },

  /* ============================== TUẦN 12 ============================== */
  {
    w: 12, clo: "CLO4", scope: "ck",
    title: "Suy luận Nhân quả & Dữ liệu Quan sát",
    subtitle: "Hiểu kết quả tiềm năng (phản thực), ATE/ATT/ATC, 3 giả định SUTVA · Ignorability · Positivity và chuẩn hóa / ghép cặp.",
    objectives: [
      "Định nghĩa tác động cá thể τᵢ = Yᵢ(1) − Yᵢ(0), bài toán thiếu dữ liệu phản thực và liên hệ ATE–ATT–ATC.",
      "Kiểm tra 3 giả định SUTVA, Ignorability, Positivity trong tình huống dữ liệu quan sát.",
      "Tính chuẩn hóa theo tầng (stratification) và ghép cặp lân cận gần nhất (matching)."
    ],
    sections: [
      {
        title: "Phần 1 · Phản thực (Potential Outcomes) & Tam giác ATE · ATT · ATC",
        blocks: [
          {
            type: "prose",
            html: `Mỗi cá thể ${M.var("i")} mang 2 kết quả tiềm năng: ${M.sub("Y", "i")}(1) nếu nhận can thiệp (Z = 1) và ${M.sub("Y", "i")}(0) nếu đối chứng (Z = 0). Trong thực tế ta chỉ thấy đúng một vế tương ứng với Zᵢ thực nhận; vế còn lại gọi là <strong>phản thực</strong>.`
          },
          {
            type: "formulaGrid",
            items: [
              { name: "Tác động cá thể & Toàn thể", formula: `τᵢ = Yᵢ(1) − Yᵢ(0)  |  ATE = E[Y(1) − Y(0)]`, note: "Trung bình tác động trên toàn bộ tổng thể đích." },
              { name: "ATT & ATC", formula: `ATE = P(Z=1)·ATT + P(Z=0)·ATC`, note: "ATT: trên nhóm ĐÃ nhận (Z=1). ATC: trên nhóm CHƯA nhận (Z=0)." }
            ]
          },
          {
            type: "trap",
            html: `<strong>Câu hỏi thực tế chọn đúng đại lượng:</strong> Nếu ban quản lý hỏi “hiện học bổng mới cấp cho nhóm Z = 1, nếu mở rộng cho <em>nhóm chưa nhận Z = 0</em> thì hiệu quả thế nào?”, đại lượng sát nhất là <strong>ATC</strong> (không phải ATT!).`
          }
        ],
        checkpoint: [
          {
            id: "w12-c1", type: "num",
            prompt: `Một quần thể có 40% người nhận can thiệp (P(Z = 1) = 0.40) với <strong>ATT = +5</strong> và 60% người chưa nhận có <strong>ATC = +2</strong>. Tính <strong>ATE</strong> của toàn quần thể.`,
            ans: 0.4 * 5 + 0.6 * 2, tol: 0.01, unit: "",
            explain: `ATE = P(Z = 1)·ATT + P(Z = 0)·ATC = 0.40 × 5 + 0.60 × 2 = 2.0 + 1.2 = <strong>3.2</strong>.`
          }
        ]
      },
      {
        title: "Phần 2 · Ba giả định (SUTVA · Ignorability · Positivity) & Chuẩn hóa theo tầng",
        blocks: [
          {
            type: "table",
            headers: ["Giả định", "Ý nghĩa cốt lõi", "Ví dụ vi phạm hay gặp"],
            rows: [
              ["<strong>1. SUTVA</strong>", "Nhất quán Y = Z·Y(1) + (1−Z)·Y(0); kết quả của i không phụ thuộc can thiệp của j.", "Học nhóm chung nên điểm bạn A tăng khi bạn B dùng app (can thiệp chéo)."],
              ["<strong>2. Ignorability</strong>", "(Y(1), Y(0)) ⊥ Z | X: trong mỗi tầng X, không còn biến gây nhiễu ẩn.", "Bác sĩ kê thuốc theo mức độ nặng trực quan không ghi vào hồ sơ X."],
              ["<strong>3. Positivity</strong>", `Mọi tầng X đều có cả hai nhóm: 0 &lt; P(Z = 1 | X = x) &lt; 1.`, "Chống chỉ định tuyệt đối: phụ nữ mang thai không bao giờ được kê thuốc mới."]
            ]
          },
          {
            type: "worked",
            html: `<strong>Chuẩn hóa theo tầng (gỡ nhiễu đã đo X):</strong> Giả sử chênh lệch quan sát ở tầng Cao là Δ<sub>Cao</sub> = +4 (chiếm 50% tổng thể) và tầng Thấp là Δ<sub>Thấp</sub> = −2 (chiếm 50%).<br>
            • ATE<sub>chuẩn hóa</sub> = ${M.sum("x", "")} [Ȳ<sub>1,x</sub> − Ȳ<sub>0,x</sub>] · P(X = x) = (+4) × 0.5 + (−2) × 0.5 = <strong>+1.0</strong>.`
          }
        ],
        checkpoint: [
          {
            id: "w12-c2", type: "mcq",
            prompt: `Nghiên cứu ghép cặp (nearest-neighbor matching) so sánh sinh viên tốt nghiệp trường top với sinh viên có cùng GPA và kinh nghiệm. Khẳng định nào đúng?`,
            options: [
              "Ghép cặp loại bỏ vĩnh viễn nhu cầu về giả định Ignorability.",
              "Ghép cặp biến dữ liệu quan sát thành thí nghiệm ngẫu nhiên hoàn hảo.",
              "Ghép cặp ước lượng kết quả phản thực bằng cá nhân tương đương trên biến nền X đã đo (nhưng vẫn có thể sót biến nhiễu chưa đo).",
              "Ghép cặp chỉ làm tăng cỡ mẫu quan sát."
            ],
            ans: 2,
            explain: `Ghép cặp khử sai lệch do các biến nền đo được X (như GPA, kinh nghiệm), nhưng không tự khử được biến ẩn chưa đo như tham vọng cá nhân.`
          }
        ]
      }
    ],
    capstone: [
      {
        id: "w12-cap1", type: "num",
        prompt: `Dữ liệu quan sát về 2 nhóm học theo trình độ:<br>
        • Tầng Cao (chiếm P(X) = 0.60): Mới đạt 85, Cũ đạt 80 ⇒ Δ<sub>Cao</sub> = +5.<br>
        • Tầng Thấp (chiếm P(X) = 0.40): Mới đạt 60, Cũ đạt 65 ⇒ Δ<sub>Thấp</sub> = −5.<br>
        Tính chênh lệch chuẩn hóa <strong>ATE</strong> theo cơ cấu (0.60, 0.40).`,
        ans: 1.0, tol: 0.01, unit: "điểm",
        explain: `ATE = (+5) × 0.60 + (−5) × 0.40 = 3.0 − 2.0 = <strong>+1.0 điểm</strong>.`
      },
      {
        id: "w12-cap2", type: "num",
        prompt: `Trong một tầng X = x, mỗi người nhận can thiệp độc lập với xác suất e(x) = 0.20. Nếu tầng này trong mẫu chỉ có <strong>n = 2</strong> người, xác suất mẫu đó <em>không quan sát được người nào nhận can thiệp</em> bằng bao nhiêu?`,
        ans: 0.64, tol: 0.001, unit: "",
        explain: `Xác suất 1 người không nhận là 1 − 0.20 = 0.80. Cả 2 người độc lập đều không nhận = 0.80² = <strong>0.64</strong> (cho thấy cỡ mẫu nhỏ có thể gây thiếu chồng lấn ngẫu nhiên dù positivity tổng thể vẫn thỏa).`
      },
      {
        id: "w12-cap3", type: "tf",
        prompt: `Đánh giá các phát biểu về Suy luận nhân quả:`,
        statements: [
          { text: `a) Một RCT ước lượng được ATE = 0 suy ra can thiệp không hề tạo ra tác động gì ở từng cá thể (τᵢ = 0 với mọi i).`, ans: false, why: `Tác động cá thể có thể dương ở người này và âm ở người kia rồi triệt tiêu nhau khi lấy trung bình ATE = 0.` },
          { text: `b) Khi chuẩn hóa khoảng cách ghép cặp đa biến (GPA, tuổi), ta đưa về z-score bằng cách chia độ lệch chuẩn tính trên toàn mẫu (ddof=0 vẫn tái lập đúng thứ tự khoảng cách).`, ans: true, why: `Đổi từ ddof=1 sang ddof=0 chỉ nhân tất cả các trục chuẩn hóa thêm cùng một hằng số dương ${M.sqrt(M.frac("n", "n − 1"))}, nên thứ tự khoảng cách Euclid giữa mọi cặp hoàn toàn bất biến.` }
        ]
      },
      {
        id: "w12-cap4", type: "mcq",
        prompt: `Bác sĩ tránh kê một loại thuốc mới cho bệnh nhân cao tuổi bị suy thận nặng (tức tầng này có tỷ lệ nhận thuốc mới bằng 0). Giả định nhận diện nào bị vi phạm trực tiếp?`,
        options: ["SUTVA", "Positivity (Chồng lấn)", "Phân phối chuẩn", "Phương sai bằng nhau"],
        ans: 1,
        explain: `Khi xác suất nhận can thiệp trong một tầng bằng 0 (hoặc 1), điều kiện 0 < P(Z = 1 | X = x) < 1 của <strong>Positivity</strong> bị vi phạm.`
      }
    ]
  },

  /* ============================== TUẦN 13 ============================== */
  {
    w: 13, clo: "CLO4", scope: "ck",
    title: "Thiết kế thí nghiệm (RCT) & Nghiên cứu Cohort / Case–Control",
    subtitle: "Phân biệt Block vs Cluster, xác định đúng đơn vị thí nghiệm độc lập và dùng đúng RD, RR, OR, DID.",
    objectives: [
      "Chọn đúng mô hình RCT: Hoàn toàn ngẫu nhiên (CRD), Phân khối (Block) hay Phân cụm (Cluster).",
      "Xác định chuẩn đơn vị thí nghiệm (cấp được gán ngẫu nhiên) vs đơn vị quan sát.",
      "Phân biệt Cohort (tính được RD, RR) với Case–Control (chỉ tính OR) và Sai biệt trong sai biệt (DID)."
    ],
    sections: [
      {
        title: "Phần 1 · Thiết kế RCT: CRD, Phân khối (Block) & Phân cụm (Cluster)",
        blocks: [
          {
            type: "table",
            headers: ["Thiết kế", "Cơ chế gán ngẫu nhiên", "Đơn vị thí nghiệm độc lập", "Ưu điểm / Lưu ý"],
            rows: [
              ["<strong>CRD</strong>", "Bốc thăm hoàn toàn ngẫu nhiên trên từng cá thể.", "Từng cá thể", "Đơn giản, cân bằng nhiễu theo kỳ vọng."],
              ["<strong>Block (Phân khối)</strong>", "Chia khối đồng nhất theo X trước, rồi bốc thăm <em>bên trong từng khối</em>.", "Từng cá thể trong mỗi khối", "Giảm phương sai nhiễu nền X, tăng độ chính xác."],
              ["<strong>Cluster (Phân cụm)</strong>", "Chọn ngẫu nhiên <em>cả cụm</em> (cả lớp học, bệnh viện, khu phố).", "<strong>Mỗi cụm</strong> (không phải cá nhân!)", "Tránh lây nhiễm chéo, nhưng SE lớn hơn SRS nếu bỏ qua tương quan nội cụm."]
            ]
          }
        ],
        checkpoint: [
          {
            id: "w13-c1", type: "num",
            prompt: `Một trường đại học thử nghiệm app mới trên <strong>12 lớp học</strong> (mỗi lớp 40 sinh viên, tổng 480 sinh viên): bốc thăm chọn 6 lớp dùng app mới và 6 lớp giữ cách cũ. Có bao nhiêu <strong>đơn vị thí nghiệm độc lập</strong> trong thí nghiệm này?`,
            ans: 12, tol: 0.01, unit: "cụm (lớp học)",
            explain: `Can thiệp được gán ngẫu nhiên ở cấp <strong>lớp học (cluster)</strong> ⇒ chỉ có <strong>12 đơn vị thí nghiệm độc lập</strong> (480 là số đơn vị quan sát).`
          }
        ]
      },
      {
        title: "Phần 2 · Nghiên cứu Cohort (RD, RR), Case–Control (OR) & DID",
        blocks: [
          {
            type: "formulaGrid",
            items: [
              { name: "Cohort (Nguy cơ tuyệt đối & Tương đối)", formula: `RD = p₁ − p₀  |  RR = ${M.frac("p₁", "p₀")}`, note: "Theo dõi theo nhóm phơi nhiễm (1) và không phơi nhiễm (0) theo thời gian." },
              { name: "Case–Control (Tỉ số chênh OR)", formula: `OR = ${M.frac("a · d", "b · c")} = ${M.frac(M.frac("a", "b"), M.frac("c", "d"))}`, note: "Với bảng 2×2 (a: Bệnh+PN, b: Chứng+PN, c: Bệnh+Không PN, d: Chứng+Không PN). Chọn theo bệnh ⇒ CHỈ tính được OR!" },
              { name: "Sai biệt trong sai biệt (DID)", formula: `DID = (${M.bar("Y")}<sub>1,sau</sub> − ${M.bar("Y")}<sub>1,trước</sub>) − (${M.bar("Y")}<sub>0,sau</sub> − ${M.bar("Y")}<sub>0,trước</sub>)`, note: "Trừ biến đổi chung theo thời gian của nhóm đối chứng; đòi hỏi giả định xu hướng song song." }
            ]
          },
          {
            type: "worked",
            html: `<strong>Ví dụ Case–Control:</strong> Tuyển sẵn 100 ca bệnh (60 có phơi nhiễm, 40 không) và 100 ca chứng khỏe (25 có phơi nhiễm, 75 không) — tổng mẫu có 85 người phơi nhiễm và 115 người không phơi nhiễm:<br>
            • Tỉ số chênh OR = ${M.frac("60 × 75", "25 × 40")} = ${M.frac("4500", "1000")} = <strong>4.5</strong>.<br>
            • Không được lấy ${M.frac("60", "85")} chia ${M.frac("40", "115")} gọi là Risk Ratio vì tỷ lệ 100 ca bệnh / 100 ca chứng do nhà nghiên cứu tự ấn định!`
          },
          {
            type: "trap",
            html: `<strong>So sánh Trước–Sau (Pre/Post) thiếu nhóm chứng:</strong> Thấy doanh số tăng sau chiến dịch chưa chứng minh được hiệu quả vì có thể do xu hướng mùa vụ theo thời gian — bắt buộc có nhóm đối chứng qua thiết kế DID hoặc đối chứng ngẫu nhiên.`
          }
        ],
        checkpoint: [
          {
            id: "w13-c2", type: "num",
            prompt: `Nhóm thử nghiệm tăng điểm từ 50 (trước) lên 68 (sau). Nhóm đối chứng tăng điểm từ 45 (trước) lên 52 (sau). Theo phương pháp <strong>DID</strong>, ước lượng tác động thuần của chương trình là bao nhiêu điểm?`,
            ans: (68 - 50) - (52 - 45), tol: 0.01, unit: "điểm",
            explain: `Nhóm thử tăng 68 − 50 = 18đ; nhóm chứng tăng 52 − 45 = 7đ.<br>DID = 18 − 7 = <strong>11 điểm</strong>.`
          }
        ]
      }
    ],
    capstone: [
      {
        id: "w13-cap1", type: "num",
        prompt: `Trong nghiên cứu Cohort theo dõi 200 người phơi nhiễm thấy 30 ca mắc bệnh; theo dõi 400 người không phơi nhiễm thấy 20 ca mắc bệnh. Tính <strong>Tỉ số nguy cơ RR</strong>.`,
        ans: 3.0, tol: 0.01, unit: "lần",
        explain: `p₁ = ${M.frac("30", "200")} = 0.15; p₀ = ${M.frac("20", "400")} = 0.05.<br>RR = ${M.frac("0.15", "0.05")} = <strong>3.0 lần</strong>.`
      },
      {
        id: "w13-cap2", type: "mcq",
        prompt: `Chia 100 sinh viên thành 2 khối theo trình độ (50 Giỏi, 50 Khá), rồi trong <em>từng khối</em> chọn ngẫu nhiên 25 bạn học phương pháp A và 25 bạn học phương pháp B. Thiết kế này là gì và thao tác nào đóng vai trò giảm nhiễu theo trình độ?`,
        options: [
          "Cluster RCT; gộp ngẫu nhiên cả lớp.",
          "Block RCT; chia khối theo trình độ trước rồi mới bốc thăm trong mỗi khối.",
          "Case–Control; chọn mẫu theo kết quả cuối kỳ.",
          "Nghiên cứu quan sát ghép cặp."
        ],
        ans: 1,
        explain: `Đây là thiết kế <strong>Phân khối ngẫu nhiên (Randomized Block Design)</strong> bảo đảm hai phương pháp cân bằng chính xác theo từng khối trình độ.`
      },
      {
        id: "w13-cap3", type: "tf",
        prompt: `Kiểm tra Đúng / Sai về thiết kế & phân tích dữ liệu:`,
        statements: [
          { text: `a) Khi bootstrap hoặc hoán vị dữ liệu từ thiết kế phân cụm (Cluster), ta phải lấy mẫu lại theo từng cụm chứ không tách lẻ từng cá nhân.`, ans: true, why: `Các cá nhân trong cùng cụm có tương quan với nhau nên đơn vị lấy mẫu độc lập phải giữ nguyên ở cấp cụm.` },
          { text: `b) Giả định xu hướng song song trong DID nghĩa là mức điểm ban đầu trước can thiệp của hai nhóm bắt buộc phải bằng nhau.`, ans: false, why: `Mức ban đầu có thể khác nhau; xu hướng song song chỉ yêu cầu nếu không có can thiệp thì tốc độ thay đổi theo thời gian của 2 nhóm phải bằng nhau.` }
        ]
      }
    ]
  },

  /* ============================== TUẦN 14 ============================== */
  {
    w: 14, clo: "CLO4", scope: "ck",
    title: "Kiểm định, Đánh giá & Cải thiện mô hình hồi quy",
    subtitle: "Kiểm định hệ số r và β₁ bằng phân phối t, đánh giá R² và RSE, chẩn đoán VIF > 5, R² hiệu chỉnh và số hạng tương tác.",
    objectives: [
      "Tính thống kê T cho hệ số tương quan r và hệ số góc β₁ (df = n − 2) để ra quyết định kiểm định.",
      "Tính và so sánh R² với R² hiệu chỉnh khi thêm/bớt biến (thủ tục loại trừ lùi).",
      "Phát hiện đa cộng tuyến qua VIF > 5 (kèm add_constant trong Python) và viết đường hồi quy theo tương tác x·D."
    ],
    sections: [
      {
        title: "Phần 1 · Kiểm định hệ số (r, β₁), Độ khớp (R², RSE) & Đồ thị phần dư",
        blocks: [
          {
            type: "formulaGrid",
            items: [
              { name: "Kiểm định H₀: ρ = 0 hoặc β₁ = 0 (p = 1)", formula: `T = ${M.frac(`r · ${M.sqrt("n − 2")}`, M.sqrt("1 − r²"))}  =  ${M.frac("b₁", "SE(b₁)")}  (df = n − 2)`, note: "Hồi quy đơn dùng df = n − 2; với hồi quy bội p biến, kiểm định H₀: βⱼ = 0 dùng T = bⱼ / SE(bⱼ) với df = n − p − 1." },,
              { name: "Hệ số xác định R² & RSE", formula: `R² = 1 − ${M.frac("RSS", "TSS")}  |  RSE = ${M.sqrt(M.frac("RSS", "n − p − 1"))}`, note: "RSE đo sai số dự đoán điển hình theo đúng đơn vị của biến y (đơn vị hồi quy đơn p=1 ⇒ mẫu số n−2)." }
            ]
          },
          {
            type: "worked",
            html: `<strong>Ví dụ kiểm định tương quan:</strong> Mẫu n = 27 quan sát cho r = 0.40 (t<sup>*</sup><sub>25; 0.025</sub> = 2.060):<br>
            • T = ${M.frac(`0.40 · ${M.sqrt("27 − 2")}`, M.sqrt("1 − 0.40²"))} = ${M.frac("0.40 × 5", M.sqrt("0.84"))} ≈ ${M.frac("2.0", "0.9165")} ≈ <strong>2.182</strong>.<br>
            • Vì |T| = 2.182 > 2.060 ⇒ bác bỏ H₀: ρ = 0 ở mức α = 5%.`
          }
        ],
        checkpoint: [
          {
            id: "w14-c1", type: "num",
            prompt: `Một mô hình hồi quy đa biến với p = 3 biến giải thích trên n = 24 quan sát có tổng bình phương phần dư <strong>RSS = 80</strong> và <strong>TSS = 400</strong>. Tính giá trị <strong>RSE</strong> (sai số chuẩn phần dư).`,
            ans: 2, tol: 0.001, unit: "",
            explain: `Mẫu số bậc tự do = n − p − 1 = 24 − 3 − 1 = 20.<br>RSE = ${M.sqrt(M.frac("80", "20"))} = ${M.sqrt("4")} = <strong>2</strong>.`
          }
        ]
      },
      {
        title: "Phần 2 · Đa cộng tuyến (VIF), R² hiệu chỉnh & Số hạng tương tác",
        blocks: [
          {
            type: "formulaGrid",
            items: [
              { name: "Hệ số phóng đại phương sai VIF", formula: `VIF<sub>j</sub> = ${M.frac("1", "1 − R<sub>j</sub>²")}  (ngưỡng cảnh báo &gt; 5)`, note: "Rⱼ² thu được khi hồi quy xⱼ theo TẤT CẢ các biến giải thích còn lại (tolerance = 1 − Rⱼ²; &gt; 10 rất nghiêm trọng)." },
              { name: "R² hiệu chỉnh (chọn biến)", formula: `R²<sub>hiệu chỉnh</sub> = 1 − ${M.frac(M.frac("RSS", "n − p − 1"), M.frac("TSS", "n − 1"))}`, note: "Phạt độ phức tạp p; loại trừ lùi ưu tiên bỏ biến giúp R²<sub>hiệu chỉnh</sub> sau khi loại LỚN NHẤT." },
              { name: "Mô hình tương tác x·D", formula: `${M.hat("y")} = b₀ + b₁x + b₂D + b₃(x · D)`, note: "Nhóm D=0 có độ dốc b₁; Nhóm D=1 có độ dốc (b₁ + b₃) và tung độ gốc (b₀ + b₂)." }
            ]
          },
          {
            type: "trap",
            html: `<strong>Bẫy Python statsmodels:</strong> Hàm ${M.code("variance_inflation_factor(X.values, j)")} KHÔNG tự chèn cột hằng! Luôn chạy ${M.code("X_const = sm.add_constant(X)")} trước khi truyền vào tính VIF.`
          }
        ],
        checkpoint: [
          {
            id: "w14-c2", type: "num",
            prompt: `Mô hình tương tác: ${M.hat("y")} = 20 + 4.0x + 6.0D + 1.5(x · D) với D ∈ {0, 1}. Tính giá trị dự đoán <strong>${M.hat("y")}</strong> cho nhóm <strong>D = 1</strong> tại <strong>x = 10</strong>.`,
            ans: 20 + 4 * 10 + 6 + 15, tol: 0.01, unit: "",
            explain: `Nhóm D = 1 có phương trình: ${M.hat("y")} = (20 + 6.0) + (4.0 + 1.5)x = 26 + 5.5x.<br>Tại x = 10 ⇒ ${M.hat("y")} = 26 + 55 = <strong>81</strong>.`
          }
        ]
      }
    ],
    capstone: [
      {
        id: "w14-cap1", type: "num",
        prompt: `Hồi quy biến x₁ theo các biến giải thích còn lại trong mô hình cho R₁² = 0.84. Tính chỉ số <strong>VIF₁</strong> của x₁.`,
        ans: 6.25, tol: 0.01, unit: "",
        explain: `VIF₁ = ${M.frac("1", "1 − 0.84")} = ${M.frac("1", "0.16")} = <strong>6.25</strong> (> 5 ⇒ cảnh báo đa cộng tuyến mạnh).`
      },
      {
        id: "w14-cap2", type: "num",
        prompt: `Cho mô hình với n = 25, p = 3, RSS = 120, TSS = 600. Tính <strong>R² hiệu chỉnh</strong> (làm tròn 4 chữ số thập phân).`,
        ans: 1 - (120 / 21) / (600 / 24), tol: 0.002, unit: "",
        explain: `R²<sub>hiệu chỉnh</sub> = 1 − ${M.frac(M.frac("120", "25 − 3 − 1"), M.frac("600", "25 − 1"))} = 1 − ${M.frac(M.frac("120", "21"), "25")} = 1 − ${M.frac("5.7143", "25")} ≈ <strong>0.7714</strong>.`
      },
      {
        id: "w14-cap3", type: "tf",
        prompt: `Xác định Đúng / Sai về kiểm định & cải thiện hồi quy:`,
        statements: [
          { text: `a) Thêm một biến bất kỳ (dù hoàn toàn nhiễu ngẫu nhiên) luôn làm R² thường không giảm, nhưng R² hiệu chỉnh có thể giảm.`, ans: true, why: `RSS không tăng khi thêm biến nên R² ≥ cũ; nhưng mất 1 bậc tự do (n − p − 1 giảm) có thể kéo R² hiệu chỉnh xuống.` },
          { text: `b) Đồ thị phần dư có hình cánh quạt mở rộng dần về bên phải cho thấy giả định phương sai đồng nhất (homoscedasticity) vẫn được thỏa mãn đẹp.`, ans: false, why: `Hình phễu/cánh quạt là dấu hiệu của phương sai sai số thay đổi (heteroscedasticity).` }
        ]
      },
      {
        id: "w14-cap4", type: "mcq",
        prompt: `Mô hình đầy đủ <code>y ~ x₁ + x₂ + x₃</code> có R²<sub>hiệu chỉnh</sub> = 0.812. Theo thủ tục <strong>loại trừ lùi</strong>, khi thử bỏ từng biến thì R²<sub>hiệu chỉnh</sub> lần lượt là: bỏ x₁ được 0.690; bỏ x₂ được 0.818; bỏ x₃ được 0.805. Bước tiếp theo nên làm gì?`,
        options: [
          "Loại biến x₁.",
          "Loại biến x₂ vì mô hình còn lại tăng R² hiệu chỉnh lên 0.818 (> 0.812).",
          "Loại biến x₃.",
          "Dừng lại, giữ cả 3 biến."
        ],
        ans: 1,
        explain: `Loại trừ lùi chọn bỏ biến nào làm R²<sub>hiệu chỉnh</sub> sau khi bỏ đạt giá trị cao nhất (miễn cao hơn mô hình đầy đủ): 0.818 > 0.812 ⇒ loại x₂.`
      }
    ]
  },

  /* ============================== TUẦN 15 ============================== */
  {
    w: 15, clo: "CLO4", scope: "ck",
    title: "Đánh giá ngoài mẫu, Cross-Validation & Hồi quy Logistic",
    subtitle: "Phát hiện quá khớp bằng RMSE ngoài mẫu / k-fold CV, tính xác suất Logistic qua odds và cân đối Precision – Recall.",
    objectives: [
      "Tính RMSE trên tập kiểm tra / kiểm định chéo k-fold và chọn độ phức tạp tránh quá khớp.",
      "Tính xác suất dự đoán p̂, tỉ số chênh odds và diễn giải hệ số e<sup>bⱼ</sup> trong Hồi quy Logistic.",
      "Lập ma trận nhầm lẫn TP/FP/FN/TN, tính Precision, Recall, F1 và chọn ngưỡng theo chi phí sai sót."
    ],
    sections: [
      {
        title: "Phần 1 · Quá khớp (Overfitting), RMSE ngoài mẫu & Kiểm định chéo k-fold CV",
        blocks: [
          {
            type: "prose",
            html: `Mô hình quá phức tạp sẽ “học vẹt” cả nhiễu ngẫu nhiên trong tập huấn luyện (RMSE train cực nhỏ nhưng dự đoán dữ liệu mới rất tệ). Ta đánh giá mô hình trên dữ liệu <strong>chưa dùng khi khớp</strong> (test set hoặc trung bình trên k fold của Cross-Validation):`
          },
          {
            type: "formulaGrid",
            items: [
              { name: "RMSE ngoài mẫu (test set)", formula: `RMSE<sub>test</sub> = ${M.sqrt(M.frac("RSS<sub>test</sub>", "n<sub>test</sub>"))} = ${M.sqrt(M.frac(M.sum("i=1", "n<sub>test</sub>") + "(yᵢ − ŷᵢ)²", "n<sub>test</sub>"))}`, note: "Lưu ý chia đúng cho n<sub>test</sub> (KHÔNG trừ p − 1 như RSE trong mẫu!)." },,
              { name: "Chọn mô hình theo CV", formula: `Chọn mô hình tối thiểu hóa RMSE<sub>CV</sub>`, note: "Giữ tập test cuối cùng hoàn toàn tách biệt cho tới bước báo cáo cuối." }
            ]
          }
        ],
        checkpoint: [
          {
            id: "w15-c1", type: "num",
            prompt: `Một mô hình hồi quy có tổng bình phương sai số trên tập kiểm tra (gồm <strong>n<sub>test</sub> = 12</strong> điểm) là <strong>RSS<sub>test</sub> = 48</strong>. Tính <strong>RMSE<sub>test</sub></strong>.`,
            ans: 2, tol: 0.001, unit: "",
            explain: `RMSE<sub>test</sub> = ${M.sqrt(M.frac("48", "12"))} = ${M.sqrt("4")} = <strong>2</strong>.`
          }
        ]
      },
      {
        title: "Phần 2 · Hồi quy Logistic (Log-odds, Odds) & Ma trận nhầm lẫn",
        blocks: [
          {
            type: "formulaGrid",
            items: [
              { name: "Hàm liên kết Logit & Sigmoid", formula: `η = ln${M.parens(M.frac(M.hat("p"), `1 − ${M.hat("p")}`))} = b₀ + b₁x₁ + …<br>${M.hat("p")} = ${M.frac("1", "1 + e<sup>−η</sup>")}`, note: "Trong R/Python hàm <code>log</code> mặc định chính là logarit tự nhiên ln (log<sub>e</sub>); ánh xạ η ∈ (−∞, +∞) sang p̂ ∈ (0, 1)." },
              { name: "Diễn giải hệ số e<sup>bⱼ</sup>", formula: `xⱼ tăng 1 đv (cố định biến khác) ⇒ odds = ${M.frac("p", "1 − p")} nhân e<sup>bⱼ</sup> lần`, note: "e<sup>bⱼ</sup> nhân TỈ SỐ CHÊNH odds, không nhân trực tiếp xác suất p!" },
              { name: "Độ đo phân loại (Ngưỡng p̂ ≥ c)", formula: `Precision = ${M.frac("TP", "TP + FP")}<br>Recall = ${M.frac("TP", "TP + FN")}<br>F1 = ${M.frac("2 · P · R", "P + R")}`, note: "F1 là trung bình điều hòa của P & R; hạ ngưỡng c tăng Recall (giảm bỏ sót FN) nhưng dễ tăng FP." }
            ]
          },
          {
            type: "worked",
            html: `<strong>Ví dụ Logistic:</strong> Cho mô hình ${M.var("log-odds")} = −3.0 + 0.5x:<br>
            • Tại x = 6 ⇒ η = −3.0 + 3.0 = 0 ⇒ odds = e⁰ = 1 ⇒ p̂ = ${M.frac("1", "1 + 1")} = <strong>0.50</strong>.<br>
            • Nếu hệ số của biến x là b = 0.50 ⇒ mỗi khi x tăng 1 đơn vị, <strong>odds</strong> nhân thêm e<sup>0.5</sup> ≈ <strong>1.649 lần</strong>.`
          }
        ],
        checkpoint: [
          {
            id: "w15-c2", type: "num",
            prompt: `Với xác suất dự đoán <strong>p̂ = 0.80</strong>, hãy tính tỉ số chênh <strong>odds = ${M.frac("p̂", "1 − p̂")}</strong>.`,
            ans: 4, tol: 0.001, unit: "",
            explain: `odds = ${M.frac("0.80", "1 − 0.80")} = ${M.frac("0.80", "0.20")} = <strong>4</strong> (cơ hội xảy ra gấp 4 lần không xảy ra).`
          }
        ]
      }
    ],
    capstone: [
      {
        id: "w15-cap1", type: "num",
        prompt: `Mô hình phát hiện gian lận trên 200 giao dịch cho kết quả: <strong>TP = 24, FP = 6, FN = 8, TN = 162</strong>. Tính <strong>F1-score</strong> (nhập phân số a/b hoặc số thập phân làm tròn 4 chữ số).`,
        ans: 48 / 62, tol: 0.002, unit: "",
        explain: `Precision = ${M.frac("24", "24 + 6")} = ${M.frac("24", "30")} = 0.80.<br>Recall = ${M.frac("24", "24 + 8")} = ${M.frac("24", "32")} = 0.75.<br>F1 = ${M.frac("2 × 0.80 × 0.75", "0.80 + 0.75")} = ${M.frac("1.20", "1.55")} = ${M.frac("24", "31")} ≈ <strong>0.7742</strong>.`
      },
      {
        id: "w15-cap2", type: "num",
        prompt: `Hồi quy Logistic dự đoán đậu kỳ thi: ${M.var("log-odds")} = −4.0 + 0.08x (x là số giờ ôn). Cho e<sup>0.8</sup> ≈ 2.2255. Tại <strong>x = 60 giờ</strong>, tính xác suất dự đoán <strong>p̂</strong> (làm tròn 4 chữ số thập phân).`,
        ans: 1 / (1 + Math.exp(-0.8)), tol: 0.002, unit: "",
        explain: `η = −4.0 + 0.08 × 60 = 0.8.<br>p̂ = ${M.frac("1", "1 + e<sup>−0.8</sup>")} = ${M.frac("e<sup>0.8</sup>", "1 + e<sup>0.8</sup>")} ≈ ${M.frac("2.2255", "3.2255")} ≈ <strong>0.6900</strong>.`
      },
      {
        id: "w15-cap3", type: "tf",
        prompt: `Đánh giá Đúng / Sai cho phần Cuối kỳ Tuần 15:`,
        statements: [
          { text: `a) Trên dữ liệu chỉ có 1% giao dịch gian lận, một mô hình luôn dự đoán “Không gian lận” vẫn đạt Accuracy = 99% nhưng Recall lớp gian lận bằng 0.`, ans: true, why: `Khi lớp dương rất hiếm, Accuracy dễ đánh lừa; cần theo dõi Precision và Recall lớp dương.` },
          { text: `b) Giảm ngưỡng phân loại p̂ ≥ 0.5 xuống p̂ ≥ 0.3 sẽ giúp giảm số trường hợp dương tính giả (FP).`, ans: false, why: `Hạ ngưỡng khiến mô hình gắn nhãn Dương cho nhiều ca hơn ⇒ giảm bỏ sót FN (tăng Recall) nhưng làm tăng dương tính giả FP.` }
        ]
      },
      {
        id: "w15-cap4", type: "mcq",
        prompt: `Trong mô hình Logistic: biến <code>so_gio</code> có hệ số ước lượng <strong>b = 0.25</strong>. Khi tăng <code>so_gio</code> thêm 1 đơn vị (giữ các biến khác không đổi), kết luận nào chính xác nhất?`,
        options: [
          "Xác suất đậu p̂ tăng cộng thêm đúng 0.25.",
          `Xác suất đậu p̂ nhân thêm e<sup>0.25</sup> ≈ 1.284 lần.`,
          `Tỉ số chênh odds = ${M.frac("p̂", "1 − p̂")} nhân thêm e<sup>0.25</sup> ≈ 1.284 lần.`,
          "Log-odds giảm đi 0.25."
        ],
        ans: 2,
        explain: `Vì mô hình Logistic tuyến tính theo log-odds nên e<sup>b</sup> là bội số nhân của <strong>odds</strong>, không nhân trực tiếp lên p̂.`
      }
    ]
  }
];

if (typeof window !== "undefined") {
  window.M = M;
  window.WEEK_SVGS = WEEK_SVGS;
  window.LESSONS_15 = LESSONS_15;
}

