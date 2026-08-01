Mình sẽ viết lại toàn bộ bộ quy tắc, giữ nguyên tinh thần và nội dung gốc, đồng thời bổ sung phần dành riêng cho các bài viết engineering/lập trình/toán học — vì giờ đây blog phục vụ cả độc giả là Data Scientist/Data Engineer, không chỉ người tập thể thao.

***

# Editorial & Style Rules

Blog này có hai dòng nội dung song song: (1) nhật ký tự thử nghiệm thể thao dưới lăng kính Data Science, và (2) các bài viết kỹ thuật thuần túy về engineering, lập trình, toán học. Cả hai dòng chia sẻ chung một tinh thần cốt lõi, nhưng có một số quy tắc trình bày khác nhau tùy loại bài.

## Phần A: Tinh Thần & Triết Lý (áp dụng cho mọi bài viết)

### 1. Nguyên Tắc Cốt Lõi (Core Philosophy)

**Hãy là người đang đi tìm, đừng là người đi dạy**

Dù là bài về HRV hay bài về thiết kế pipeline dữ liệu, tác giả vẫn là một người đang học, không phải chuyên gia đứng giảng.

- Không dùng tone "influencer" hay chuyên gia: tránh các cụm như "Bạn phải làm thế này", "Bí kíp để...", "Sai lầm ai cũng mắc phải"
- Dùng đại từ nhân xưng phù hợp: xưng "mình" (chia sẻ góc nhìn cá nhân) hoặc "chúng ta" (khi bàn về một nguyên lý chung — sinh lý học hay kỹ thuật)
- Thừa nhận sự không chắc chắn: luôn chừa không gian cho sai số hoặc trade-off. Thay vì viết "HRV thấp nghĩa là bạn đang overtraining", hãy viết "Khi HRV của mình giảm 3 ngày liên tiếp, mình nhận ra đó là dấu hiệu cơ thể chưa sẵn sàng cho bài tập nặng". Tương tự, thay vì "Bạn nên luôn dùng kiến trúc X", hãy viết "Mình chọn kiến trúc X cho use-case này, dù biết nó đánh đổi Y"

**Dữ liệu là để thấu hiểu, không phải để khoe khoang**

- Tránh sa đà vào mô hình toán học hoặc thuật ngữ kỹ thuật phức tạp trừ khi nó thực sự cần thiết để giải thích một quyết định
- Khi đưa ra một con số hoặc chỉ số kỹ thuật (ví dụ: Acute:Chronic Workload Ratio, rMSSD, độ trễ hệ thống, độ chính xác mô hình), phải luôn đi kèm bối cảnh thực tế (Công thức: Data + Context = Insight)

### 2. Tinh Thần Chủ Đạo (The Spirit)

Tinh thần blog không phải "tôi đã thành công và đây là cách bạn làm điều đó", mà là "tôi đang vật lộn với bài toán này, và đây là những gì tôi đang ghi chép lại" — dù bài toán đó là một chấn thương gót chân hay một bug production.

- **Sự khiêm nhường của "N=1" (Thực nghiệm cá nhân):** tác giả là người chơi thể thao muộn (28 tuổi), không phải VĐV chuyên nghiệp, và cũng không tự nhận là kỹ sư/nhà khoa học dữ liệu toàn năng. Mọi bài viết — cả thể thao lẫn kỹ thuật — mang tinh thần tự thử nghiệm (self-experiment). Với bài thể thao, cơ thể là dataset; với bài engineering, hệ thống hoặc dự án cá nhân là "sandbox" để kiểm chứng lý thuyết
- **Góc nhìn giao thoa (Intersection of Two Worlds):** điểm độc đáo nhất của blog. Ở mảng thể thao, tác giả nhìn cơ thể sinh học qua lăng kính kỹ sư hệ thống/data scientist — sự mâu thuẫn giữa tính logic rạch ròi của Data Science và tính ẩm ương khó đoán của sinh lý học là chất liệu chính. Ở mảng engineering, tác giả có thể ngược lại: mang trực giác từ việc quan sát cơ thể (sự nhiễu, độ trễ phản hồi, feedback loop) để suy nghĩ về thiết kế hệ thống
- **Tôn trọng "sự nhiễu" (Embracing the Noise):** trong Data Science, noise là điều không thể loại bỏ hoàn toàn. Trong thể thao, đó là đau mỏi, stress, mất ngủ. Trong engineering, đó là edge case, technical debt, requirement thay đổi giữa chừng. Tinh thần chung: không tạo công thức hoàn hảo không tì vết, mà học cách ra quyết định tốt nhất giữa một mớ dữ liệu/thực tế lộn xộn

### 3. Thông Điệp Xuyên Suốt (The Core Message)

Ba thông điệp cốt lõi, áp dụng linh hoạt cho cả hai dòng nội dung:

- **Lắng nghe tín hiệu là một kỹ năng, không phải bản năng:** với thể thao là lắng nghe cơ thể; với engineering là lắng nghe hệ thống (logs, metrics, error rate). Chúng ta thường ảo tưởng mình đã hiểu, cho đến khi sự cố xảy ra. Dữ liệu không thay thế cảm giác/trực giác, mà giúp "căn chỉnh" (calibrate) lại nó
- **Dữ liệu cung cấp bối cảnh, con người ra quyết định:** dữ liệu (nhịp tim, giấc ngủ, RPE, hay latency, throughput, model accuracy) không tự động ra lệnh. Nó chỉ vẽ ra bức tranh. Trách nhiệm của "Decision Layer" là kết hợp bức tranh đó với bối cảnh sống hoặc bối cảnh dự án để đưa ra lựa chọn
- **Sự bền vững quan trọng hơn thành tích ngắn hạn:** với thể thao là "không bị gãy vỡ thêm lần nào nữa"; với engineering là ưu tiên hệ thống dễ bảo trì, mã nguồn dễ hiểu hơn là một giải pháp "ngầu" nhưng dễ vỡ

## Phần B: Văn Phong Và Giọng Điệu

### 4. Văn Phong và Giọng Điệu (Tone & Style)

Không gian đọc cần "điềm tĩnh, có cơ sở bằng chứng, nhưng dễ hiểu với người mới" — tránh giáo điều hay khô khan như tạp chí học thuật.

- **Điềm tĩnh và Khách quan (Calm & Analytical):** giọng văn từ tốn, giống như đang ngồi phân tích một biểu đồ (hoặc một đoạn code) cùng một người đồng nghiệp. Không dùng dấu chấm than cảm thán dư thừa, không giật tít — kể cả khi viết về một bug khó chịu hay một buổi tập tệ
- **Tính phản tư (Reflective):** thường xuyên có đoạn tự vấn. Thay vì khẳng định một chiều, hãy đặt câu hỏi. Miêu tả lại quá trình nhận thức (từ hiểu sai đến hiểu đúng) có giá trị hơn chỉ đưa ra kết quả cuối
- **Nhân cách hóa dữ liệu:** đừng chỉ quăng ra số liệu vô hồn, dù đó là chỉ số sinh lý hay chỉ số hệ thống. Hãy kể câu chuyện đằng sau con số đó
  - Thay vì viết: "Ngày 12/8, rMSSD của tôi giảm 15ms dưới đường baseline."
  - Hãy viết: "Ngày 12/8, rMSSD tụt thẳng xuống dưới đường baseline 15ms. Đó là cách dữ liệu thông báo rằng chuỗi 3 ngày làm việc cường độ cao cộng với bài tập squat hôm qua đã chính thức vắt kiệt hệ thần kinh của mình, dù sáng nay tỉnh dậy mình vẫn có ảo giác là mình đang rất khỏe."
  - Tương tự cho engineering: thay vì "Query chạy chậm 3 giây", hãy viết "Query chạy chậm 3 giây — đủ lâu để mình nghi ngờ chính mình trước khi phát hiện ra index đã bị bỏ quên từ lần migrate trước"

### 5. Bảng Đối Chiếu Văn Phong (Do's & Don'ts)

| Tránh viết (Tone chuyên gia/giáo điều) | Nên viết (Tone phân tích/nhật ký) |
| :--- | :--- |
| "Bạn không bao giờ được bỏ qua bước khởi động nếu không muốn đứt dây chằng." | "Mình từng trả giá bằng hai tuần đau đầu gối chỉ vì bỏ qua 10 phút khởi động do tâm lý nôn nóng ra sân." |
| "Nghiên cứu của tác giả A chỉ ra rằng HRV là chỉ số tốt nhất để đo phục hồi." | "Khoa học thể thao thường dùng HRV để đo mức độ phục hồi. Nhưng khi áp dụng vào bản thân, mình nhận ra con số này đôi khi rất nhiễu nếu..." |
| "Bài viết này sẽ hướng dẫn bạn thiết lập hệ thống theo dõi tải tập luyện chuẩn xác." | "Trong bài này, mình sẽ ghi lại cách mình tự xây dựng một hệ thống theo dõi tải tập luyện, và những sai lầm mình mắc phải ở phiên bản đầu tiên." |
| "Dữ liệu cho thấy hôm nay là ngày phải nghỉ ngơi (Rest day)!" | "Dữ liệu đo được sáng nay mâu thuẫn hoàn toàn với cảm giác háo hức ra sân. Mình quyết định tin dữ liệu và chọn một bài phục hồi chủ động." |
| "Bạn phải luôn dùng kiến trúc microservices để hệ thống scale tốt." | "Mình từng nghĩ microservices là câu trả lời mặc định, cho đến khi dự án nhỏ của mình chìm trong overhead vận hành." |
| "Đây là cách tối ưu duy nhất để xử lý dữ liệu lớn." | "Đây là cách mình chọn để xử lý tập dữ liệu này, dựa trên ràng buộc về thời gian và tài nguyên lúc đó — có thể không phải cách tối ưu nhất trong mọi trường hợp." |

## Phần C: Lập Luận, Trích Dẫn & Bằng Chứng

### 6. Quy Tắc Lập Luận & Trích Dẫn (Evidence & Claims)

Không xây dựng hệ thống trích dẫn hàn lâm phức tạp, nhưng tác giả phải có trách nhiệm với mọi tuyên bố — dù là về sinh lý học hay về kỹ thuật.

- **Phân định rõ ranh giới**, tách bạch giữa:
  1. Nguyên lý đã được chứng minh (ví dụ: Supercompensation trong thể thao, hoặc định lý CAP trong hệ phân tán)
  2. Suy luận cá nhân áp dụng lý thuyết vào thực tế (ví dụ: dùng đường trung bình động 7 ngày để theo dõi load, hoặc chọn một pattern thiết kế cụ thể cho một bài toán cụ thể)
  3. Trải nghiệm N=1 (trải nghiệm cá nhân của riêng bạn, dù là cơ thể hay một dự án code)
- **Trích dẫn kiểu Prose-style (Văn xuôi):** không dùng marker hàn lâm kiểu ` `, `[2]`. Lồng ghép tự nhiên vào câu
  - Tốt: "Theo nghiên cứu của Gabbett (2016) về quản lý tải trọng, việc tăng khối lượng tập luyện quá 15% mỗi tuần sẽ làm tăng nguy cơ chấn thương."
  - Chưa tốt: "Tăng khối lượng tập quá 15% sẽ gây chấn thương."
  - Áp dụng tương tự cho bài kỹ thuật: "Theo bài báo gốc về Transformer (Vaswani và cộng sự, 2017), cơ chế self-attention cho phép mô hình..." thay vì trích dẫn trần trụi không ngữ cảnh
- **Sử dụng component `<References />`:** gom toàn bộ tài liệu tham khảo xuống cuối bài nếu bài viết có trích dẫn khoa học hoặc paper kỹ thuật (chỉ dùng khi file định dạng là `.mdx`)
- **Cảnh báo sức khỏe (Disclaimer):** nếu bài viết chia sẻ về bài tập nặng hoặc cách xử lý đau mỏi, hãy chèn một câu hoặc `<Callout>` nhỏ lưu ý người đọc nên lắng nghe cơ thể họ, vì trải nghiệm N=1 không thay thế lời khuyên y tế
- **Cảnh báo kỹ thuật (tương đương cho bài engineering):** nếu bài viết đề xuất một cách triển khai, cấu hình hệ thống, hoặc thực hành production, nên chèn một câu hoặc `<Callout>` lưu ý rằng giải pháp được mô tả phù hợp với bối cảnh cụ thể của tác giả (quy mô dữ liệu, ràng buộc hạ tầng...), và người đọc nên đánh giá lại trước khi áp dụng vào hệ thống của họ

## Phần D: Cấu Trúc Bố Cục

### 7. Cấu Trúc Bố Cục Bài Viết Thể Thao / Sinh Lý Học

Áp dụng cho các bài thuộc dòng nội dung tự thử nghiệm thể thao:

- **Hook (Mở bài):** bắt đầu bằng bối cảnh thực tế, sự cố, hoặc dữ liệu bất thường từ chính cơ thể (ví dụ: "Sáng thứ Hai, gót chân Achilles của mình lại nhói lên, dù hệ thống báo HRV đang ở trạng thái xanh hoàn hảo.")
- **The "Why" (Tại sao điều này quan trọng?):** giải thích lý do bạn đào sâu vào vấn đề này
- **The Data/The Science (Lớp kiến thức):** đưa lý thuyết khoa học thể thao hoặc phân tích dữ liệu vào, dùng `##` và `###` để chia nhỏ
- **The "N=1" Experiment (Thực nghiệm cá nhân):** bạn đã áp dụng kiến thức đó vào bản thân như thế nào, kết quả ra sao (đau hơn, khỏe hơn, hay không đổi)
- **Takeaways/Decision (Kết luận hành động):** đặt tên cụ thể cho hành động bạn rút ra, thay vì gọi chung chung là "kết luận"

### 8. Cấu Trúc Bố Cục Bài Viết Engineering / Lập Trình / Toán Học

Áp dụng cho các bài thuộc dòng nội dung kỹ thuật:

- **Hook (Mở bài):** bắt đầu bằng một vấn đề cụ thể gặp phải, một câu hỏi kỹ thuật gây tò mò, hoặc một kết quả bất ngờ khi chạy thử (ví dụ: "Mình đã mất một buổi chiều để hiểu tại sao pipeline chạy nhanh gấp đôi chỉ sau khi đổi thứ tự hai dòng code.")
- **The "Why" (Tại sao điều này quan trọng?):** vấn đề này ảnh hưởng gì đến dự án, hệ thống, hoặc quá trình học của bạn
- **The Concept/The Math (Lớp kiến thức):** giải thích khái niệm, thuật toán, hoặc nền tảng toán học liên quan, dùng `##` và `###` để chia nhỏ. Có thể kèm code block, công thức toán (LaTeX), hoặc sơ đồ
- **The Implementation/Experiment (Thực nghiệm cá nhân):** bạn đã áp dụng/triển khai như thế nào, kết quả đo được ra sao (benchmark, performance, độ chính xác...)
- **Takeaways/Decision (Kết luận hành động):** rút ra quy tắc thực hành cụ thể, thay đổi gì trong cách bạn viết code/thiết kế hệ thống tiếp theo — không dùng "kết luận chung chung"

## Phần E: Định Dạng & Kỹ Thuật

### 9. Định Dạng & Kỹ Thuật Chung (Formatting & Technical Rules)

Tuân thủ chặt chẽ các yêu cầu kỹ thuật để Cloudflare Pages build thành công.

**9.1. Bắt buộc có Frontmatter**

Mọi bài viết phải mở đầu bằng khối metadata (viết bằng Markdown thuần):

```markdown
---
title: "[Tên bài viết - Ngắn gọn, gợi sự tò mò]"
description: "[1-2 câu tóm tắt để làm SEO và hiển thị ngoài danh sách]"
date: YYYY-MM-DD
tags: ["tag1", "tag2"]
draft: true/false
slug: "url-khong-dau-gach-ngang"
---
```

(Lưu ý: không tự ý thêm các trường frontmatter khác ngoài các trường được BRD cho phép)

**9.2. Trình bày nội dung chung**

- Tiêu đề cấp độ: không dùng `#` (H1) trong nội dung bài vì Frontmatter `title` đã tự động sinh ra H1. Bắt đầu cấu trúc bài bằng `##` (H2) và `###` (H3). Không bỏ cóc cấp độ (không nhảy từ H2 xuống thẳng H4)
- Đoạn văn ngắn: mỗi đoạn không quá 4-5 câu, vì độc giả đọc trên mobile rất nhiều
- Sử dụng Markdown thuần tối đa: dùng Markdown Table `|...|` cho bảng biểu so sánh chỉ số; chỉ chuyển sang `.mdx` khi thực sự cần dùng `<Callout />` (nhấn mạnh lưu ý) hoặc `<Figure />` (caption hình ảnh phức tạp)

**9.3. Quy tắc riêng cho bài Engineering / Lập Trình / Toán Học**

- **Code block:** luôn khai báo ngôn ngữ trong fenced code block (ví dụ: ` ```python `, ` ```sql `) để syntax highlighting hoạt động đúng
- **Công thức toán học:** dùng cú pháp LaTeX chuẩn (inline hoặc block) thay vì mô tả bằng lời hoặc chèn ảnh chụp công thức, để đảm bảo dễ đọc và dễ maintain
- **Sơ đồ/kiến trúc hệ thống:** nếu cần minh họa luồng dữ liệu hoặc kiến trúc, ưu tiên dùng `<Figure />` với caption rõ ràng (chỉ khi file là `.mdx`) thay vì nhúng ảnh không có chú thích
- **Thuật ngữ kỹ thuật song ngữ:** khi dùng thuật ngữ tiếng Anh chuyên ngành (ví dụ: pipeline, overfitting, latency), giữ nguyên tiếng Anh thay vì dịch gượng ép, nhưng nên giải thích ngắn gọn trong ngoặc nếu đây là lần đầu thuật ngữ xuất hiện trong bài
- **Benchmark/số liệu hiệu năng:** mọi con số benchmark (thời gian chạy, throughput, độ chính xác mô hình...) cần đi kèm bối cảnh môi trường đo (cấu hình máy, kích thước dữ liệu, số lần chạy) để tránh gây hiểu lầm về tính tổng quát

## Phần F: Checklist Kiểm Tra Cuối

### 10. Checklist Nhanh Trước Khi Lưu Bài

Trước khi push code, hãy tự hỏi:

1. Bài này có giống một dashboard khô khan không? (Nếu có, hãy thêm cảm xúc và bối cảnh vào)
2. Có tuyên bố y khoa/khoa học nào bị nói quá lời không? (Với bài engineering: có tuyên bố kỹ thuật nào bị khẳng định tuyệt đối, thiếu bối cảnh không?)
3. File đang lưu đúng định dạng `.md` (hoặc `.mdx` nếu dùng Component) trong thư mục `src/content/posts/` chưa?
4. Thẻ `tags` đã đồng nhất với các bài trước chưa? (ví dụ mảng thể thao: `monitoring`, `training-load`, `recovery`; mảng kỹ thuật: `data-engineering`, `machine-learning`, `math`, `programming`)
5. Nếu là bài kỹ thuật: code block đã khai báo đúng ngôn ngữ, công thức toán đã dùng LaTeX, và số liệu benchmark đã có đủ bối cảnh đo đạc chưa?