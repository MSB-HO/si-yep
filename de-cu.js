/* ===== BTC CHỈ CẦN SỬA FILE NÀY ===== */
const LINK_BINH_CHON = ""; // dán link MS Forms BÌNH CHỌN, mã QR và nút tự hiện

/* DANH SÁCH ĐỀ CỬ: copy 4 cột từ Excel rồi dán vào giữa hai dấu ` bên dưới (không cần dòng tiêu đề)
   Cột 1: Giải (số 1–12 hoặc tên giải) | Cột 2: Team | Cột 3: Họ và tên | Cột 4: Lời đề cử
   Tên team viết như danh sách TEAMS. Dòng nào sai giải hoặc sai team, trang bình chọn sẽ báo ở đầu trang. */
const DE_CU = String.raw`
`;

const TEAMS = ["DC","AI Hub","Loyalty","Digi.LenO","UCRB","UCEB","Digital Design","PMO","CM","Agile COE","NC&QTCL","QTTN&TƯQT","Quản trị tri thức (SKP)"];
const GIAI = [
 ["The Deadline Hero","Siêu nhân deadline","Luôn xuất hiện đúng lúc, biến nhiệm vụ tưởng chừng bất khả thi thành kết quả hoàn thành."],
 ["The Human Google","Google phiên bản SI","Hỏi gì cũng biết, không biết thì cũng biết ai biết!"],
 ["The Multitasking Master","Bậc thầy đa nhiệm","Nhiều vai, nhiều việc, nhiều đầu mối nhưng vẫn giữ được phong độ."],
 ["The Walking Wifi","Trạm phát sóng di động","Kết nối mọi người nhanh hơn Wi-Fi. Cần tìm ai, cứ hỏi là ra."],
 ["The Human Sunshine","Mặt trời công sở","Luôn tích cực, thân thiện, truyền năng lượng trong công việc hàng ngày."],
 ["The Office Diplomat","Đại sứ hòa bình","Chuyên dập lửa tranh luận, biến ý kiến trái chiều thành mục tiêu đồng lòng."],
 ["The AI Whisperer","Phù thủy AI","Biến AI thành trợ lý đắc lực, luôn tìm được cách làm thông minh hơn."],
 ["The Fast & Furious","Tay đua thần tốc","Phản hồi nhanh, xử lý gọn, triển khai thần tốc mà vẫn chất lượng."],
 ["The Idea Machine","Cỗ máy ý tưởng","Luôn có ý tưởng mới, nhìn đâu cũng thấy cơ hội cải tiến."],
 ["The Disco Debater","Bậc thầy cãi lý","Lý luận sắc bén, phản biện cực mạnh, khiến người khác phải nghĩ lại."],
 ["The Vibe Master","Đại sứ năng lượng","Khuấy động phong trào, kéo mọi người cùng tham gia hoạt động tập thể."],
 ["The Disco Gullible","Thánh cả tin","Thật thà nhất quả đất, trêu gì cũng tưởng thật, bắt sóng theo nghĩa đen!"]];
