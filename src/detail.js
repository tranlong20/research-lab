// id: [tranh luận, xử lý khi bị phản biện, mẫu câu]
const DETAIL={
"cronbach": [
"Alpha phụ thuộc số biến: thang dài dễ đạt cao dù tương quan giữa biến thấp. Nhiều tác giả khuyên báo cáo kèm omega.",
"Bổ sung omega, tương quan biến–tổng và kết quả CFA.",
"Độ tin cậy nhất quán nội tại đạt yêu cầu (α = [..]; ω = [..])."
],
"omega": [
"Ít ràng buộc hơn alpha nhưng phụ thuộc mô hình nhân tố được chọn.",
"Nêu loại omega (total, hierarchical) và độ phù hợp mô hình.",
"Hệ số omega total của thang [..] là [..]."
],
"cr": [
"CR dùng trọng số theo tải, thường cao hơn alpha một chút.",
"Trình bày bảng tải chuẩn hoá để người đọc tính lại được.",
"Độ tin cậy tổng hợp dao động từ [..] đến [..]."
],
"ave": [
"AVE khá khắt khe; một số thang có CR đạt nhưng AVE dưới 0,50.",
"Nêu biến tải thấp, lý do giữ hoặc bỏ, và so kết quả hai phương án.",
"Giá trị hội tụ được hỗ trợ khi mọi AVE ≥ [..]."
],
"htmt": [
"Ngưỡng 0,85 hay 0,90 tuỳ mức gần nhau về khái niệm; nên kèm khoảng tin cậy bootstrap.",
"Báo cáo khoảng tin cậy HTMT và biện luận khác biệt lý thuyết.",
"Mọi giá trị HTMT dưới [..], khoảng tin cậy không chứa 1."
],
"efa": [
"Lựa chọn phép trích, phép xoay và số nhân tố ảnh hưởng mạnh đến kết quả.",
"Nêu rõ từng lựa chọn; dùng phép xoay xiên khi nhân tố có tương quan.",
"EFA (principal axis factoring, oblimin) cho [..] nhân tố, giải thích [..]% phương sai."
],
"cfa": [
"Ngưỡng phù hợp của Hu và Bentler rút từ mô phỏng, không phải luật cứng.",
"Báo cáo nhiều chỉ số; chỉ thêm tương quan sai số khi có lý do lý thuyết.",
"Mô hình đo lường phù hợp: χ²([df]) = [..], CFI = [..], RMSEA = [..], SRMR = [..]."
],
"rmsea": [
"Phạt độ phức tạp nhưng khắt khe với mô hình ít bậc tự do.",
"Kèm khoảng tin cậy 90% và SRMR.",
"RMSEA = [..], KTC 90% [..; ..]."
],
"cfi": [
"Phụ thuộc vào mức tương quan chung của dữ liệu.",
"Đối chiếu cùng TLI và SRMR.",
"CFI = [..], TLI = [..]."
],
"srmr": [
"Dễ hiểu nhưng nhạy với cỡ mẫu nhỏ.",
"Xem thêm ma trận phần dư để tìm cặp biến lệch.",
"SRMR = [..]."
],
"cmb": [
"Mức độ nghiêm trọng của CMB còn được tranh luận, nhưng thiết kế một nguồn một thời điểm luôn bị hỏi.",
"Tách thời điểm hoặc nguồn đo; dùng biến đánh dấu hoặc nhân tố phương pháp.",
"Để hạn chế sai lệch phương pháp chung, nghiên cứu [biện pháp thiết kế] và kiểm tra bằng [..]."
],
"invariance": [
"Bất biến hoàn toàn hiếm khi đạt; bất biến một phần thường được chấp nhận nếu báo cáo rõ.",
"Nêu tham số được thả tự do; với PLS dùng MICOM.",
"Bất biến [configural/metric/scalar] được hỗ trợ (ΔCFI = [..])."
],
"plssem": [
"Có phê bình đáng kể về chệch ước lượng so với CB-SEM.",
"Biện minh bằng mục tiêu dự báo hoặc thang cấu tạo, không chỉ bằng cỡ mẫu.",
"PLS-SEM được chọn vì mục tiêu [dự báo] và mô hình có [..]."
],
"formative": [
"Bỏ một chỉ báo có thể đổi nghĩa khái niệm.",
"Kiểm tra VIF, trọng số ngoài và phân tích dư thừa.",
"Các chỉ báo cấu tạo không có đa cộng tuyến đáng kể (VIF ≤ [..])."
],
"endogeneity": [
"Ba nguồn chính: bỏ sót biến, đồng thời (nhân quả ngược), sai số đo; chọn mẫu cũng gây ra.",
"Nêu nguồn nội sinh cụ thể, rồi chọn IV, FE, DiD hoặc phân tích độ nhạy tương ứng.",
"Để xử lý nội sinh do [nguồn], nghiên cứu dùng [chiến lược] với giả định [..]."
],
"ols": [
"Hệ số vẫn không chệch khi sai số không chuẩn; vấn đề lớn hơn là ngoại sinh.",
"Trình bày chẩn đoán giả định và sai số chuẩn vững.",
"Ước lượng OLS với sai số chuẩn vững cho thấy [..]."
],
"vif": [
"Đa cộng tuyến làm tăng sai số chuẩn, không làm chệch hệ số.",
"Giải thích nguồn VIF cao; định tâm không đổi kiểm định tương tác.",
"VIF lớn nhất là [..]."
],
"hetero": [
"Không làm chệch hệ số OLS nhưng làm sai suy luận.",
"Dùng sai số vững và nêu kết quả có đổi không.",
"Kiểm định Breusch–Pagan cho p = [..]; báo cáo sai số chuẩn vững."
],
"fe": [
"FE bỏ mọi biến không đổi theo thời gian.",
"Nêu biến thiên trong đơn vị đủ lớn; thêm tác động cố định thời gian.",
"Mô hình gồm tác động cố định [đơn vị] và [năm], sai số theo cụm [..]."
],
"hausman": [
"Chọn FE hay RE nên dựa cả trên lập luận, không chỉ kiểm định.",
"Dùng bản vững hoặc mô hình tương quan ngẫu nhiên Mundlak.",
"Kiểm định Hausman (χ² = [..], p = [..]) ủng hộ [..]."
],
"iv": [
"Công cụ yếu gây chệch lớn; tính hợp lệ phải biện luận bằng lý thuyết.",
"Báo cáo tầng 1, F, và kiểm định phù hợp với sai số (ví dụ Anderson–Rubin).",
"Biến công cụ [Z] liên quan mạnh đến [X] (F = [..])."
],
"did": [
"Kiểm tra xu hướng trước không chứng minh giả định sau can thiệp.",
"Vẽ biểu đồ event study; dùng ước lượng phù hợp khi xử lý so le.",
"Ước lượng DiD cho thấy [..]; xu hướng trước xử lý không khác biệt đáng kể."
],
"rdd": [
"Kết quả chỉ đúng quanh ngưỡng.",
"Kiểm tra mật độ, băng thông khác nhau và biến trước xử lý.",
"Tại ngưỡng [..], tác động cục bộ ước lượng là [..]."
],
"psm": [
"Một số tác giả khuyên dùng trọng số hoặc ước lượng bền kép thay cho ghép.",
"Trình bày bảng cân bằng và phân tích độ nhạy Rosenbaum.",
"Sau ghép, mọi SMD dưới [..]."
],
"gmm": [
"Kết quả nhạy với số công cụ và độ trễ.",
"Thu gọn công cụ (collapse), báo cáo số công cụ so với số nhóm.",
"AR(2) p = [..]; Hansen p = [..]; [..] công cụ, [..] nhóm."
],
"stationarity": [
"Phá vỡ cấu trúc làm kiểm định nghiệm đơn vị sai lệch.",
"Dùng kiểm định cho phép gãy cấu trúc.",
"ADF và KPSS cho thấy chuỗi dừng ở [bậc]."
],
"confounder": [
"Không phải biến nào tương quan với X và Y cũng là nhiễu.",
"Vẽ DAG và giải thích từng biến kiểm soát.",
"Biến kiểm soát được chọn theo sơ đồ nhân quả, gồm [..]."
],
"collider": [
"Chọn mẫu cũng có thể là điều kiện hoá trên collider.",
"Kiểm tra tiêu chí chọn mẫu và loại biến hậu xử lý.",
"Nghiên cứu không kiểm soát [..] vì đây là hệ quả của [..]."
],
"mediation": [
"Quy trình bốn bước của Baron và Kenny đã lạc hậu; tác động tổng không cần có ý nghĩa.",
"Nêu giả định không nhiễu cho M–Y và thiết kế theo thời gian.",
"Tác động gián tiếp qua [M] là [..], KTC 95% [..; ..]."
],
"moderation": [
"Lực kiểm định cho tương tác thường thấp.",
"Vẽ độ dốc đơn, báo cáo ΔR² hoặc f².",
"Tương tác [X×W] có b = [..], p = [..]."
],
"jn": [
"Phù hợp hơn chọn mức W tuỳ ý (±1 SD) khi W liên tục.",
"Kèm biểu đồ và tỷ lệ mẫu trong mỗi vùng.",
"Tác động của X có ý nghĩa khi W [> / <] [..]."
],
"modmed": [
"Cần lý thuyết cho đường nào bị điều tiết.",
"Báo cáo chỉ số trung gian có điều tiết với KTC bootstrap.",
"Chỉ số trung gian có điều tiết = [..], KTC [..; ..]."
],
"pvalue": [
"Nhiều tạp chí khuyên bỏ cách chia đôi có/không ý nghĩa.",
"Báo cáo cỡ tác động và khoảng tin cậy.",
"b = [..], KTC 95% [..; ..], p = [..]."
],
"ci": [
"Khoảng rộng cho thấy thiếu chính xác dù p nhỏ.",
"Diễn giải cả hai đầu khoảng theo ý nghĩa thực tiễn.",
"KTC 95% [..; ..]."
],
"cohend": [
"Với đo lặp có nhiều cách tính d khác nhau.",
"Nêu công thức đã dùng và khoảng tin cậy.",
"d = [..], KTC 95% [..; ..]."
],
"power": [
"Nên tính trước theo tác động nhỏ nhất đáng quan tâm.",
"Dùng phân tích độ nhạy thay cho lực hậu nghiệm.",
"Với α = [..], lực [..] và d = [..], cần n = [..]."
],
"type1": [
"Tỷ lệ thực tế cao hơn α khi có linh hoạt phân tích.",
"Đăng ký trước và hiệu chỉnh so sánh bội.",
"Mức ý nghĩa được đặt trước là [..]."
],
"type2": [
"Mẫu nhỏ làm tăng nguy cơ bỏ sót.",
"Dùng kiểm định tương đương để khẳng định tác động không đáng kể.",
"Kết quả chưa đủ bằng chứng để kết luận về [..]."
],
"anova": [
"Với thiết kế không cân bằng, loại tổng bình phương làm đổi kết quả.",
"Nêu loại SS, cỡ tác động và hậu kiểm.",
"F([df1], [df2]) = [..], p = [..], η²p = [..]."
],
"bonferroni": [
"Định nghĩa “họ kiểm định” là điểm hay tranh cãi.",
"Nêu trước phạm vi hiệu chỉnh.",
"p được hiệu chỉnh theo [Holm/FDR] trên [m] kiểm định."
],
"missing": [
"Không thể kiểm định phân biệt MAR với MNAR từ dữ liệu.",
"Phân tích độ nhạy và mô tả tỷ lệ khuyết từng biến.",
"Dữ liệu khuyết [..]% được xử lý bằng [FIML/MI]."
],
"bootstrap": [
"Cỡ mẫu rất nhỏ thì bootstrap cũng kém tin cậy.",
"Nêu số lần lấy mẫu, loại khoảng và seed.",
"Khoảng tin cậy percentile từ [..] mẫu bootstrap."
],
"kappa": [
"Trọng số cần dùng cho thang thứ bậc; hơn hai người dùng Fleiss hoặc Krippendorff.",
"Báo cáo cả tỷ lệ đồng thuận thô.",
"Đồng thuận giữa hai người sàng lọc: κ = [..] ([..]%)."
],
"slr": [
"Khác tổng quan tường thuật ở đề cương và khả năng lặp lại.",
"Công bố chuỗi tìm kiếm, ngày tìm, tiêu chí và danh sách loại.",
"Tổng quan thực hiện theo đề cương định trước và báo cáo theo PRISMA 2020."
],
"prisma": [
"Có các mở rộng cho scoping review (PRISMA-ScR) và tìm kiếm (PRISMA-S).",
"Nộp kèm checklist ghi số trang.",
"Báo cáo tuân theo PRISMA 2020."
],
"pico": [
"Câu hỏi quản trị hay khám phá thường hợp CIMO, PCC hoặc SPIDER hơn.",
"Giải thích lý do chọn khung.",
"Câu hỏi được cấu trúc theo [khung]."
],
"meta": [
"Mô hình tác động cố định hay ngẫu nhiên là lựa chọn về suy luận.",
"Phân tích điều tiết và loại từng nghiên cứu.",
"Cỡ tác động gộp [..], KTC [..; ..], I² = [..]%."
],
"pubbias": [
"Bất đối xứng funnel có thể do dị biệt chứ không chỉ do công bố.",
"Dùng nhiều phương pháp và thận trọng khi kết luận.",
"Kiểm định Egger p = [..]."
],
"biblio": [
"Kết quả phụ thuộc cơ sở dữ liệu và ngưỡng xuất hiện.",
"Nêu ngưỡng, thuật toán, cách làm sạch.",
"Phân tích đồng từ khoá dùng ngưỡng [..] lần."
],
"thematic": [
"Braun và Clarke phân biệt hướng phản thân với hướng dùng codebook và độ tin cậy liên mã.",
"Chọn một hướng và đánh giá theo tiêu chí của hướng đó.",
"Dữ liệu được phân tích theo phân tích chủ đề phản thân."
],
"grounded": [
"Các nhánh Glaser, Strauss–Corbin, Charmaz khác nhau.",
"Nêu nhánh đã theo và minh hoạ chuỗi mã hoá.",
"Nghiên cứu theo lý thuyết nền kiến tạo (Charmaz)."
],
"case": [
"Mục tiêu là khái quát lý thuyết, không phải thống kê.",
"Biện minh lựa chọn tình huống theo lý thuyết.",
"Tình huống được chọn có chủ đích vì [..]."
],
"saturation": [
"Bão hoà mã khác bão hoà ý nghĩa; một số hướng phản thân không dùng khái niệm này.",
"Mô tả cách theo dõi mã mới qua các phỏng vấn.",
"Không xuất hiện mã mới đáng kể sau phỏng vấn thứ [..]."
],
"trust": [
"Tiêu chí cần khớp hệ hình.",
"Đưa ví dụ cụ thể cho từng tiêu chí.",
"Độ tin cậy được tăng cường qua [..]."
],
"phenom": [
"Hướng mô tả và diễn giải (IPA) có quy trình khác nhau.",
"Nêu truyền thống triết học và vai trò người nghiên cứu.",
"Nghiên cứu dùng IPA với [..] người tham gia."
],
"positivism": [
"Hậu thực chứng chấp nhận tri thức có thể sai.",
"Gắn lập trường với thiết kế và tiêu chí đánh giá.",
"Nghiên cứu theo lập trường hậu thực chứng."
],
"interpretivism": [
"Không nhằm tìm quy luật phổ quát.",
"Trình bày bối cảnh dày và tính phản thân.",
"Lập trường diễn giải luận phù hợp vì [..]."
],
"pragmatism": [
"Thường đi với nghiên cứu hỗn hợp.",
"Biện luận câu hỏi quyết định phương pháp ra sao.",
"Lập trường thực dụng được chọn vì [..]."
],
"paradigm": [
"Kuhn dùng từ này với nhiều nghĩa.",
"Nói rõ giả định bản thể và nhận thức.",
"Nghiên cứu đặt trong hệ hình [..]."
],
"falsification": [
"Thực tế một kết quả trái thường chưa đủ bác bỏ cả lý thuyết (Duhem–Quine).",
"Viết giả thuyết có điều kiện bác bỏ rõ ràng.",
"H1 bị bác bỏ nếu [..]."
],
"mixed": [
"Thiết kế hội tụ, giải thích tuần tự, khám phá tuần tự.",
"Vẽ sơ đồ thiết kế và bảng tích hợp.",
"Thiết kế [..] tích hợp hai pha tại [..]."
],
"validity": [
"Tăng kiểm soát thường đánh đổi tính khái quát.",
"Liệt kê mối đe doạ cụ thể và cách xử lý.",
"Mối đe doạ chính đến giá trị nội tại là [..]."
],
"rct": [
"Vẫn có thể chệch do rơi rụng hoặc không tuân thủ.",
"Trình bày sơ đồ luồng và phân tích theo ý định xử lý.",
"Người tham gia được gán ngẫu nhiên theo [..]."
],
"sampling": [
"Cỡ mẫu lớn không sửa được chệch chọn mẫu.",
"Mô tả khung mẫu, tỷ lệ phản hồi và chệch không phản hồi.",
"Mẫu [..] được chọn bằng [..], tỷ lệ phản hồi [..]%."
],
"prereg": [
"Không cấm phân tích khám phá, chỉ yêu cầu phân biệt.",
"Nêu mọi sai khác so với đăng ký.",
"Giả thuyết và kế hoạch phân tích được đăng ký tại [..]."
],
"kmo": [
"Nên xem cả MSA của từng biến.",
"Loại hoặc giải thích biến có MSA thấp.",
"KMO = [..]; Bartlett p [..]."
],
"parallel": [
"Cần nêu số lần mô phỏng và phân vị.",
"Đối chiếu với lý thuyết và khả năng diễn giải.",
"Parallel analysis đề xuất [..] nhân tố."
],
"loading": [
"Tải từ 0,40 đến 0,708 cân nhắc theo ảnh hưởng tới CR, AVE.",
"Giải thích quyết định giữ hay bỏ.",
"Tải chuẩn hoá từ [..] đến [..]."
],
"fornell": [
"Nay thường dùng kèm HTMT.",
"Báo cáo cả hai.",
"Căn bậc hai AVE lớn hơn tương quan tương ứng."
],
"r2": [
"R² thấp vẫn có giá trị nếu mục tiêu là ước lượng tác động.",
"Nêu R² hiệu chỉnh và ý nghĩa thực tiễn.",
"Mô hình giải thích [..]% phương sai."
],
"f2": [
"Ngưỡng là quy ước chung.",
"So với nghiên cứu cùng chủ đề.",
"f² của [biến] = [..]."
],
"q2": [
"Nhiều tác giả nay ưu tiên PLSpredict.",
"Bổ sung RMSE so với mô hình tuyến tính.",
"Q² = [..] > 0."
],
"robustse": [
"Chọn cấp cụm theo thiết kế gán hoặc lấy mẫu.",
"Dùng wild cluster bootstrap khi ít cụm.",
"Sai số chuẩn theo cụm [..] ([..] cụm)."
],
"heckman": [
"Nhạy với giả định phân phối chuẩn đồng thời.",
"Biện minh biến loại trừ.",
"Hệ số tỷ số Mills nghịch = [..]."
],
"logit": [
"Hệ số tương tác không trực tiếp là tác động tương tác trên xác suất.",
"Trình bày xác suất dự báo.",
"OR = [..], tác động biên trung bình [..]."
],
"ardl": [
"Kết quả nhạy với độ trễ và phương án hệ số chặn.",
"Báo cáo chẩn đoán và CUSUM.",
"F = [..] vượt cận trên tại mức [..]."
],
"granger": [
"Biến thứ ba có thể tạo quan hệ.",
"Dùng Toda–Yamamoto khi bậc tích hợp khác nhau.",
"[X] Granger-gây [Y] ở độ trễ [..]."
],
"ittanalysis": [
"Cho tác động của việc gán, không phải của việc thực sự nhận.",
"Bổ sung CACE nếu tuân thủ thấp.",
"Phân tích chính theo ý định xử lý."
],
"manip": [
"Có thể đặt ở nghiên cứu thử để tránh ảnh hưởng.",
"Báo cáo cỡ tác động và kiểm tra nhiễu.",
"Thao tác thành công: t = [..], d = [..]."
],
"screening": [
"Công cụ AI hỗ trợ xếp ưu tiên nhưng cần người quyết định.",
"Báo cáo κ và cách giải quyết bất đồng.",
"Hai người sàng lọc độc lập [..] bản ghi."
],
"grey": [
"Chất lượng không đồng đều.",
"Đánh giá chất lượng riêng.",
"Tài liệu xám được [đưa vào/loại] vì [..]."
],
"i2": [
"Nên báo cáo kèm τ² và khoảng dự báo.",
"Giải thích dị biệt bằng biến điều tiết.",
"I² = [..]%, τ² = [..]."
],
"coding": [
"Mã hoá quy nạp, diễn dịch hoặc kết hợp.",
"Kèm trích đoạn minh hoạ và codebook.",
"Mã hoá theo hướng [..]."
],
"triangulation": [
"Bất đồng giữa nguồn có thể là phát hiện.",
"Bàn luận điểm không khớp.",
"Dữ liệu được đối chiếu từ [..]."
],
"memberchecking": [
"Không phù hợp mọi hệ hình.",
"Nêu lý do dùng hoặc không dùng.",
"Người tham gia được mời phản hồi về [..]."
],
"reflexivity": [
"Là nguồn lực phân tích, không chỉ là hạn chế.",
"Đưa ví dụ từ nhật ký nghiên cứu.",
"Vị thế của người nghiên cứu là [..], ảnh hưởng đến [..]."
],
"ontology": [
"Hiện thực phê phán tách thực tại và hiểu biết về nó.",
"Nối bản thể luận với nhận thức luận và phương pháp.",
"Nghiên cứu giả định [..]."
],
"epistemology": [
"Khách quan luận, kiến tạo luận, chủ quan luận là các trục thường gặp.",
"Giữ nhất quán với phương pháp.",
"Nhận thức luận [..] dẫn đến [..]."
],
"harking": [
"Khác với phân tích khám phá được khai báo trung thực.",
"Chuyển phát hiện ngoài dự kiến sang mục khám phá.",
"Phân tích sau đây mang tính khám phá."
],
"phacking": [
"Gồm dừng thu mẫu tuỳ ý, chọn biến, loại dữ liệu.",
"Công bố quy tắc dừng và mọi phép đo.",
"Chúng tôi báo cáo mọi điều kiện, biến đo và dữ liệu bị loại."
],
"normality": [
"Giả định thường áp lên phần dư, không phải từng biến.",
"Dùng ước lượng vững hoặc bootstrap.",
"Độ lệch và độ nhọn trong khoảng [..]."
],
"outlier": [
"Lỗi nhập liệu khác với trường hợp hiếm nhưng thật.",
"Chạy có và không có ngoại lai rồi báo cáo cả hai.",
"[..] quan sát bị đánh dấu; kết luận không đổi."
]
};
