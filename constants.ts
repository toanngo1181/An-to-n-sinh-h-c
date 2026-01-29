import { RiskLevel, AuditModule } from './types';

// Bảng trọng số rủi ro (Giữ nguyên logic tính điểm)
export const RISK_WEIGHTS: Record<RiskLevel, number> = {
  [RiskLevel.MINOR]: 1,     // Lỗi nhỏ: Trừ 1 điểm
  [RiskLevel.MAJOR]: 3,     // Lỗi lớn: Trừ 3 điểm
  [RiskLevel.CRITICAL]: 5,  // Lỗi nghiêm trọng: Trừ 5 điểm (Có thể đánh rớt ngay)
};

export const AUDIT_STRUCTURE: AuditModule[] = [
  // --- MODULE 1: VÀNH ĐAI PHÒNG THỦ (EXTERNAL) ---
  {
    id: 1,
    name: 'VÀNH ĐAI PHÒNG THỦ (External)',
    items: [
      { 
        id: '1.1', 
        title: 'Biển báo an toàn sinh học', 
        risk: RiskLevel.MINOR, 
        standard: 'Biển báo "KHU VỰC CÁCH LY - CẤM NGƯỜI LẠ" rõ ràng, bền màu, đặt tại các lối vào chính/phụ. Có số hotline liên hệ.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '1.2', 
        title: 'Hàng rào bao quanh trại', 
        risk: RiskLevel.MAJOR, 
        standard: 'Hàng rào kín (lưới B40 hoặc tường xây), chiều cao tối thiểu 2m. Chân hàng rào được gia cố bê tông, không có kẽ hở >5cm để chó/mèo chui lọt.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '1.3', 
        title: 'Cây cối và cỏ dại', 
        risk: RiskLevel.MINOR, 
        standard: 'Hành lang an toàn (1-2m sát rào) được phát quang sạch sẽ, không có cây cao vươn vào trong trại, không có bụi rậm làm tổ cho chuột.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '1.4', 
        title: 'Hố sát trùng cổng chính', 
        risk: RiskLevel.CRITICAL, 
        standard: 'Bắt buộc có mái che mưa. Dung dịch (Virkon S/Iodine/NaOH 2-3%) hoặc vôi bột dày 5cm. Thay mới dung dịch mỗi 24h hoặc khi đổi màu.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '1.5', 
        title: 'Hệ thống phun sương cổng', 
        risk: RiskLevel.CRITICAL, 
        standard: 'Hệ thống tự động, vòi phun không bị tắc. Phun bao phủ toàn bộ xe (gầm, nóc, bánh). Áp lực phun đủ mạnh.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '1.6', 
        title: 'Khu vực nhà xe', 
        risk: RiskLevel.MAJOR, 
        standard: 'Nhà xe nhân viên/khách nằm hoàn toàn bên ngoài vành đai an toàn. Có lối đi riêng, không cắt ngang luồng vận chuyển sạch.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '1.7', 
        title: 'Kiểm soát thoát nước', 
        risk: RiskLevel.MAJOR, 
        standard: 'Hệ thống rãnh thoát nước chảy một chiều từ Trại ra ngoài. Không có rủi ro nước mưa/nước thải bên ngoài chảy ngược vào khi ngập.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '1.8', 
        title: 'Kho chứa xác heo', 
        risk: RiskLevel.CRITICAL, 
        standard: 'Nằm cuối hướng gió, ngoài khu sản xuất. Có tủ đông lạnh chuyên dụng hoặc hố chôn lấp/lò đốt đạt chuẩn. Kín hoàn toàn, không mùi hôi.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '1.9', 
        title: 'Nhật ký cổng bảo vệ', 
        risk: RiskLevel.MINOR, 
        standard: 'Sổ ghi chép cập nhật từng phút: Biển số xe, Tên người, Giờ vào/ra, Mục đích. Có chữ ký xác nhận của khách.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '1.10', 
        title: 'Sát trùng vật dụng vào', 
        risk: RiskLevel.CRITICAL, 
        standard: 'Tất cả vật dụng (túi, thực phẩm, thuốc) phải qua phòng UV (tối thiểu 15p) hoặc phun cồn/xông Formol trước khi đưa vào.', 
        status: null, reason: '', evidence: null 
      },
    ]
  },
  
  // --- MODULE 2: KIỂM SOÁT CON NGƯỜI (HUMAN) ---
  {
    id: 2,
    name: 'KIỂM SOÁT CON NGƯỜI (Human)',
    items: [
      { 
        id: '2.1', 
        title: 'Cách ly Downtime', 
        risk: RiskLevel.CRITICAL, 
        standard: 'Tuân thủ thời gian cách ly: 48h (Khách/Người mới), 24h (Nhân viên sau nghỉ phép). Không tiếp xúc heo/lò mổ trong thời gian này.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '2.2', 
        title: 'Cấm thực phẩm heo', 
        risk: RiskLevel.CRITICAL, 
        standard: 'TUYỆT ĐỐI KHÔNG mang thịt heo và các sản phẩm từ heo (giò, chả, ruốc...) vào trại. Kiểm tra tủ lạnh bếp ăn định kỳ.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '2.3', 
        title: 'Tắm sát trùng', 
        risk: RiskLevel.CRITICAL, 
        standard: 'Quy trình "Tắm - Gội - Đổi đồ". Tắm kỹ bằng xà phòng (bao gồm gội đầu). Quần áo cá nhân để lại khu bẩn.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '2.4', 
        title: 'Phân chia tủ đồ (Locker)', 
        risk: RiskLevel.MAJOR, 
        standard: 'Tủ đồ "Khu Bẩn" và "Khu Sạch" ngăn cách rõ ràng. Không để lẫn lộn quần áo bảo hộ và quần áo thường.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '2.5', 
        title: 'Trang phục bảo hộ', 
        risk: RiskLevel.MAJOR, 
        standard: 'Quần áo, ủng trại sạch sẽ, không rách. Phân màu rõ ràng theo từng khu (nếu có quy định). Giặt sấy hàng ngày.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '2.6', 
        title: 'Sát trùng tay', 
        risk: RiskLevel.MINOR, 
        standard: 'Có cồn sát trùng/xà phòng tại bồn rửa tay. Nhân viên thực hiện rửa tay trước khi vào chuồng/ăn uống.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '2.7', 
        title: 'Nhúng ủng', 
        risk: RiskLevel.MAJOR, 
        standard: 'Tại mỗi cửa ngăn cách khu vực phải có chậu nhúng ủng. Dung dịch sát trùng thay mới hàng ngày.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '2.8', 
        title: 'Đồ cá nhân', 
        risk: RiskLevel.MINOR, 
        standard: 'Không mang điện thoại, đồng hồ, nhẫn, trang sức vào khu sản xuất (trừ khi là điện thoại nội bộ đã sát trùng).', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '2.9', 
        title: 'Sức khỏe nhân viên', 
        risk: RiskLevel.MINOR, 
        standard: 'Nhân viên không đang mắc các bệnh truyền nhiễm (cúm, tiêu chảy). Khai báo y tế hàng ngày.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '2.10', 
        title: 'Di chuyển một chiều', 
        risk: RiskLevel.CRITICAL, 
        standard: 'Tuân thủ nguyên tắc: Từ Sạch (Heo con/Nái) -> Bẩn (Thịt/Xuất bán). Tuyệt đối không đi ngược chiều.', 
        status: null, reason: '', evidence: null 
      },
    ]
  },

  // --- MODULE 3: PHƯƠNG TIỆN (VEHICLES) ---
  {
    id: 3,
    name: 'PHƯƠNG TIỆN (Vehicles)',
    items: [
      { 
        id: '3.1', 
        title: 'Rửa xe bên ngoài', 
        risk: RiskLevel.MAJOR, 
        standard: 'Xe phải được rửa sạch bùn đất (gầm, bánh, cabin) tại điểm rửa xe bên ngoài trước khi tiến vào cổng trại.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '3.2', 
        title: 'Phun sát trùng xe', 
        risk: RiskLevel.CRITICAL, 
        standard: 'Phun ướt đẫm toàn bộ xe. Thời gian tiếp xúc thuốc tối thiểu 15-30 phút tại nhà sát trùng trước khi xe di chuyển tiếp.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '3.3', 
        title: 'Kỷ luật tài xế', 
        risk: RiskLevel.CRITICAL, 
        standard: 'Tài xế ngồi yên trong cabin. Nếu bắt buộc xuống xe phải mặc bảo hộ, đi ủng trại và không đi lại lung tung.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '3.4', 
        title: 'Cầu xuất heo', 
        risk: RiskLevel.CRITICAL, 
        standard: 'Khu vực xuất là vùng đệm. Xe bên ngoài không chạm vào xe nội bộ/cầu xuất. Sát trùng kỹ sau mỗi lần xuất.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '3.5', 
        title: 'Xe nội bộ', 
        risk: RiskLevel.MAJOR, 
        standard: 'Xe (xe heo con, xe cám) chỉ hoạt động trong nội khu. Không bao giờ chạy ra ngoài cổng trại.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '3.6', 
        title: 'Nhập cám', 
        risk: RiskLevel.MAJOR, 
        standard: 'Xe cám bơm qua Silo từ xa hoặc nhập tại kho trung chuyển. Không để xe cám đi sâu vào vùng nuôi.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '3.7', 
        title: 'Sát trùng Cabin', 
        risk: RiskLevel.MINOR, 
        standard: 'Tài xế phải lau dọn vệ sinh bên trong Cabin, xịt thuốc sát trùng thảm để chân, bàn đạp ga/phanh.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '3.8', 
        title: 'Hố sát trùng phụ', 
        risk: RiskLevel.MAJOR, 
        standard: 'Các hố sát trùng bánh xe tại lối vào từng khu sản xuất (Nái/Thịt) có dung dịch hoạt động tốt.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '3.9', 
        title: 'Dụng cụ sửa chữa', 
        risk: RiskLevel.MINOR, 
        standard: 'Túi đồ nghề, máy móc sửa chữa mang theo xe phải được xông UV/sát trùng bề mặt trước khi dùng.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '3.10', 
        title: 'Lộ trình xe', 
        risk: RiskLevel.CRITICAL, 
        standard: 'Kiểm tra GPS/Nhật ký: Xe không đi qua vùng dịch, lò mổ, hoặc trại đang có dịch trong 24h qua.', 
        status: null, reason: '', evidence: null 
      },
    ]
  },

  // --- MODULE 4: KHU SẢN XUẤT (INTERNAL) ---
  {
    id: 4,
    name: 'KHU SẢN XUẤT (Internal)',
    items: [
      { 
        id: '4.1', 
        title: 'Lưới chống côn trùng', 
        risk: RiskLevel.MAJOR, 
        standard: 'Lưới bao phủ kín các ô thoáng, không bị rách/hổng. Ngăn chặn triệt để chim hoang dã, ruồi, muỗi vào chuồng.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '4.2', 
        title: 'Diệt chuột', 
        risk: RiskLevel.MAJOR, 
        standard: 'Có sơ đồ bẫy/thuốc chuột. Kiểm tra định kỳ, không thấy dấu hiệu phân chuột mới hoặc hang chuột quanh chuồng.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '4.3', 
        title: 'Vôi bột hành lang', 
        risk: RiskLevel.MINOR, 
        standard: 'Rắc vôi bột phủ kín lối đi chung, hành lang giữa các dãy chuồng (dày 2-3cm) hoặc phun sát trùng định kỳ.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '4.4', 
        title: 'Dụng cụ riêng biệt', 
        risk: RiskLevel.MAJOR, 
        standard: 'Mỗi ô/dãy chuồng có bộ dụng cụ (chổi, xẻng, xô) riêng. Có đánh dấu màu. Không dùng chung giữa các ô.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '4.5', 
        title: 'Quản lý kim tiêm', 
        risk: RiskLevel.CRITICAL, 
        standard: 'Nái: 1 kim/1 con. Thịt: 1 kim/1 ô (thay kim nếu gãy/cùn). Không dùng kim cũ. Hộp đựng kim an toàn.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '4.6', 
        title: 'Vệ sinh máng ăn', 
        risk: RiskLevel.MAJOR, 
        standard: 'Máng ăn sạch sẽ, không có thức ăn thừa ôi thiu/nấm mốc. Núm uống nước không rò rỉ làm ướt nền.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '4.7', 
        title: 'Ô cách ly', 
        risk: RiskLevel.CRITICAL, 
        standard: 'Có khu vực/ô chuồng riêng biệt (cuối hướng gió) để nhốt heo nghi ốm/còi cọc. Có dụng cụ chăm sóc riêng.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '4.8', 
        title: 'Nước uống', 
        risk: RiskLevel.MAJOR, 
        standard: 'Nước trong, không mùi lạ. Được xử lý Chlorine (3-5ppm) hoặc hóa chất đạt chuẩn vi sinh (kiểm tra định kỳ).', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '4.9', 
        title: 'Vật nuôi khác', 
        risk: RiskLevel.CRITICAL, 
        standard: 'TUYỆT ĐỐI KHÔNG nuôi chó, mèo, gà, vịt thả rông trong khu vực sản xuất (nguy cơ mang mầm bệnh vào).', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '4.10', 
        title: 'Vỏ vaccine', 
        risk: RiskLevel.MINOR, 
        standard: 'Vỏ chai vaccine/thuốc sau khi dùng được thu gom vào thùng rác y tế, không vứt bừa bãi tại lối đi.', 
        status: null, reason: '', evidence: null 
      },
    ]
  },

  // --- MODULE 5: QUẢN LÝ (MANAGEMENT) ---
  {
    id: 5,
    name: 'QUẢN LÝ (Management)',
    items: [
      { 
        id: '5.1', 
        title: 'Quy trình SOP', 
        risk: RiskLevel.MINOR, 
        standard: 'Có dán hướng dẫn quy trình (SOP) dạng hình ảnh/văn bản dễ hiểu tại các vị trí làm việc liên quan.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '5.2', 
        title: 'Kho vật tư', 
        risk: RiskLevel.MAJOR, 
        standard: 'Luôn dự phòng đủ cơ số: Vôi bột, Sát trùng (NaOH, Cloramin B), Bạt che, Bảo hộ... dùng cho tối thiểu 1 tuần.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '5.3', 
        title: 'Giám sát thân nhiệt', 
        risk: RiskLevel.MAJOR, 
        standard: 'Có sổ theo dõi sức khỏe đàn heo hàng ngày. Ghi nhận các ca bỏ ăn/sốt/biểu hiện bất thường.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '5.4', 
        title: 'Cấm mổ khám', 
        risk: RiskLevel.CRITICAL, 
        standard: 'CẤM mổ khám heo chết trong chuồng. Chỉ mổ tại khu vực quy định (xa chuồng) hoặc không mổ nếu nghi ASF.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '5.5', 
        title: 'Đào tạo', 
        risk: RiskLevel.MAJOR, 
        standard: 'Nhân viên (kể cả bảo vệ/tạp vụ) hiểu rõ quy trình báo cáo khẩn cấp khi thấy heo ốm/chết.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '5.6', 
        title: 'Xử lý chất thải', 
        risk: RiskLevel.MAJOR, 
        standard: 'Hệ thống Biogas/Hồ sinh học hoạt động tốt, kín, không rò rỉ nước thải đen ra môi trường xung quanh.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '5.7', 
        title: 'Nhật ký thuốc', 
        risk: RiskLevel.MINOR, 
        standard: 'Ghi chép đầy đủ: Tên thuốc, liều lượng, ngày dùng, thời gian ngưng thuốc trước khi xuất bán.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '5.8', 
        title: 'Kế hoạch tiêu hủy', 
        risk: RiskLevel.CRITICAL, 
        standard: 'Đã xác định sẵn vị trí đất tiêu hủy hoặc phương án xử lý (hố chôn/lò đốt) nếu xảy ra dịch bệnh.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '5.9', 
        title: 'Lấy mẫu định kỳ', 
        risk: RiskLevel.MINOR, 
        standard: 'Thực hiện lấy mẫu máu/nước bọt giám sát định kỳ hoặc khi nhập heo hậu bị mới để sàng lọc bệnh.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '5.10', 
        title: 'Kho cám', 
        risk: RiskLevel.MAJOR, 
        standard: 'Kho khô ráo, bao cám kê trên pallet (cách tường 20cm). Không có dấu hiệu chuột cắn phá bao bì.', 
        status: null, reason: '', evidence: null 
      },
    ]
  },
  // --- MODULE 6: KHU SINH HOẠT CHUNG (COMMON AREA) ---
  {
    id: 6,
    name: 'KHU SINH HOẠT CHUNG (Common Area)',
    items: [
      { 
        id: '6.1', 
        title: 'Vệ sinh sàn nhà & Bề mặt', 
        risk: RiskLevel.MINOR, 
        standard: 'Sàn nhà, bàn ghế khu sinh hoạt chung được lau dọn bằng nước sát trùng 1 lần/ngày. Không có bụi bẩn tích tụ.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '6.2', 
        title: 'Kiểm soát côn trùng/Chuột', 
        risk: RiskLevel.MAJOR, 
        standard: 'Không thấy ruồi, muỗi, gián hoặc dấu hiệu chuột tại khu vực giải trí/nghỉ ngơi. Có đèn bắt côn trùng hoạt động tốt.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '6.3', 
        title: 'Phân loại rác thải', 
        risk: RiskLevel.MINOR, 
        standard: 'Thùng rác có nắp đậy kín. Rác sinh hoạt được thu gom và đưa ra khỏi khu vực hàng ngày, không để lưu cữu qua đêm.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '6.4', 
        title: 'Quy định trang phục', 
        risk: RiskLevel.MAJOR, 
        standard: 'Không mặc quần áo bảo hộ lao động (đồ trại) ra khu sinh hoạt chung. Phải thay đồ cá nhân/đồ sạch sinh hoạt.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '6.5', 
        title: 'Khách & Người lạ', 
        risk: RiskLevel.CRITICAL, 
        standard: 'TUYỆT ĐỐI KHÔNG tiếp khách lạ, người thân, bạn bè tại khu sinh hoạt chung của trại (trừ khu nhà khách riêng biệt bên ngoài).', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '6.6', 
        title: 'Vật nuôi cảnh', 
        risk: RiskLevel.CRITICAL, 
        standard: 'Không nuôi chó, mèo, chim cảnh trong khu vực sinh hoạt chung (nguy cơ mang mầm bệnh từ bên ngoài vào).', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '6.7', 
        title: 'Rửa tay & Sát khuẩn', 
        risk: RiskLevel.MINOR, 
        standard: 'Có trang bị xà phòng/nước rửa tay tại các lối đi. Nhân viên có thói quen rửa tay thường xuyên.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '6.8', 
        title: 'Thông thoáng khí', 
        risk: RiskLevel.MINOR, 
        standard: 'Khu vực thoáng mát, có quạt/điều hòa hoạt động tốt. Không ẩm thấp, nấm mốc (môi trường lưu virus).', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '6.9', 
        title: 'Khu vực hút thuốc', 
        risk: RiskLevel.MINOR, 
        standard: 'Có khu vực hút thuốc riêng (nếu cho phép). Tàn thuốc được dập tắt và bỏ đúng nơi quy định, tránh nguy cơ cháy nổ.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '6.10', 
        title: 'Giày dép sinh hoạt', 
        risk: RiskLevel.MAJOR, 
        standard: 'Có kệ giày dép gọn gàng. Dép đi trong nhà và dép đi ngoài sân vườn được phân biệt và để riêng.', 
        status: null, reason: '', evidence: null 
      },
    ]
  },

  // --- MODULE 7: KHU NHÀ Ở CÔNG NHÂN (DORMITORY) ---
  {
    id: 7,
    name: 'KHU NHÀ Ở CÔNG NHÂN (Dormitory)',
    items: [
      { 
        id: '7.1', 
        title: 'Cấm mang thực phẩm vào phòng', 
        risk: RiskLevel.CRITICAL, 
        standard: 'TUYỆT ĐỐI CẤM mang thức ăn (đặc biệt là đồ ăn nhanh, bánh bao, xúc xích...) vào phòng ngủ. Phòng ngủ chỉ để nghỉ ngơi.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '7.2', 
        title: 'Vệ sinh phòng ở', 
        risk: RiskLevel.MAJOR, 
        standard: 'Sàn phòng sạch sẽ, chăn màn được giặt giũ định kỳ 1 tuần/lần. Đồ đạc sắp xếp gọn gàng, không bừa bộn.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '7.3', 
        title: 'Tủ lạnh cá nhân', 
        risk: RiskLevel.CRITICAL, 
        standard: 'Nếu có tủ lạnh: Kiểm tra định kỳ, KHÔNG chứa thực phẩm tươi sống hoặc các sản phẩm thịt không rõ nguồn gốc.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '7.4', 
        title: 'Quản lý đồ bẩn/sạch', 
        risk: RiskLevel.MAJOR, 
        standard: 'Quần áo bẩn phải để trong giỏ riêng, không vứt lung tung trên giường/sàn. Quần áo sạch treo trong tủ kín.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '7.5', 
        title: 'Chống muỗi & Côn trùng', 
        risk: RiskLevel.MAJOR, 
        standard: 'Cửa sổ có lưới chống muỗi không bị rách. Sử dụng màn khi ngủ hoặc có máy đuổi muỗi.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '7.6', 
        title: 'Nhà vệ sinh khu nội trú', 
        risk: RiskLevel.MAJOR, 
        standard: 'Sạch sẽ, không mùi hôi. Bồn cầu, sàn nhà tắm được cọ rửa hàng ngày bằng chất tẩy rửa chuyên dụng.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '7.7', 
        title: 'Phơi phóng quần áo', 
        risk: RiskLevel.MINOR, 
        standard: 'Khu vực phơi đồ đón nắng mặt trời. Không phơi quần áo sinh hoạt chung với quần áo bảo hộ lao động.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '7.8', 
        title: 'Đồ dùng từ bên ngoài', 
        risk: RiskLevel.MAJOR, 
        standard: 'Vali, túi xách mang từ quê lên/bên ngoài vào phải được sát trùng kỹ bề mặt trước khi mang vào phòng ở.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '7.9', 
        title: 'An toàn điện', 
        risk: RiskLevel.MINOR, 
        standard: 'Không tự ý đấu nối dây điện, nấu ăn trong phòng ngủ (nguy cơ cháy nổ cao). Ổ cắm an toàn.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '7.10', 
        title: 'Kiểm tra đột xuất', 
        risk: RiskLevel.MAJOR, 
        standard: 'Quản lý trại có thực hiện kiểm tra phòng ở đột xuất để phát hiện thực phẩm lén lút hay không.', 
        status: null, reason: '', evidence: null 
      },
    ]
  },

  // --- MODULE 8: KHU NHÀ ĂN & BẾP (CANTEEN/KITCHEN) ---
  {
    id: 8,
    name: 'KHU NHÀ ĂN & BẾP (Canteen)',
    items: [
      { 
        id: '8.1', 
        title: 'Nguồn gốc thịt heo', 
        risk: RiskLevel.CRITICAL, 
        standard: 'Chỉ sử dụng thịt heo nội bộ hoặc từ nguồn cung cấp có giấy xét nghiệm ASF Âm tính. TUYỆT ĐỐI KHÔNG mua thịt chợ trôi nổi.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '8.2', 
        title: 'Xử lý thức ăn thừa', 
        risk: RiskLevel.CRITICAL, 
        standard: 'Thức ăn thừa phải được thu gom và xử lý (chôn/ủ men/đổ bỏ). TUYỆT ĐỐI KHÔNG dùng thức ăn thừa cho heo ăn (kể cả heo nọc).', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '8.3', 
        title: 'Khu vực Sống/Chín', 
        risk: RiskLevel.CRITICAL, 
        standard: 'Bàn sơ chế đồ sống và bàn chia đồ chín tách biệt hoàn toàn. Dao, thớt phân màu (Đỏ: Sống, Xanh: Chín).', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '8.4', 
        title: 'Nhiệt độ nấu nướng', 
        risk: RiskLevel.MAJOR, 
        standard: 'Thức ăn phải được nấu chín kỹ (sôi trên 100 độ C hoặc tâm sản phẩm đạt >70 độ C trong 30 phút). Ăn chín, uống sôi.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '8.5', 
        title: 'Kiểm soát ruồi nhặng', 
        risk: RiskLevel.MAJOR, 
        standard: 'Nhà ăn có lưới chống ruồi. Bếp có đèn bắt ruồi, keo dính ruồi. Thức ăn đậy lồng bàn kín khi chưa dùng.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '8.6', 
        title: 'Vệ sinh nhân viên bếp', 
        risk: RiskLevel.MAJOR, 
        standard: 'Nhân viên nấu bếp phải đeo tạp dề, khẩu trang, găng tay khi chia thức ăn. Móng tay cắt ngắn, sạch sẽ.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '8.7', 
        title: 'Bảo quản thực phẩm', 
        risk: RiskLevel.MAJOR, 
        standard: 'Tủ đông/Tủ mát hoạt động tốt. Thực phẩm sống/chín trong tủ lạnh phải để ngăn riêng, có hộp đậy kín.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '8.8', 
        title: 'Vệ sinh bát đũa', 
        risk: RiskLevel.MAJOR, 
        standard: 'Bát đũa, khay ăn được rửa sạch và sấy khô hoặc tráng qua nước sôi trước khi sử dụng. Tủ đựng bát đũa kín.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '8.9', 
        title: 'Nhập thực phẩm', 
        risk: RiskLevel.CRITICAL, 
        standard: 'Thực phẩm từ bên ngoài (rau củ, gia vị) phải được lột bỏ bao bì gốc, sát trùng bao bì ngoài hoặc rửa sạch trước khi vào bếp.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '8.10', 
        title: 'Nguồn nước nấu ăn', 
        risk: RiskLevel.MAJOR, 
        standard: 'Sử dụng nước sạch, đạt tiêu chuẩn vệ sinh an toàn thực phẩm để sơ chế và nấu nướng.', 
        status: null, reason: '', evidence: null 
      },
    ]
  },

  // --- MODULE 9: VĂN PHÒNG TRẠI (FARM OFFICE) ---
  {
    id: 9,
    name: 'VĂN PHÒNG TRẠI (Farm Office)',
    items: [
      { 
        id: '9.1', 
        title: 'Tiếp khách tại văn phòng', 
        risk: RiskLevel.MAJOR, 
        standard: 'Khách đến làm việc chỉ được ở khu vực văn phòng/phòng họp. Không được tự ý đi về phía khu sản xuất.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '9.2', 
        title: 'Thay giày dép', 
        risk: RiskLevel.MAJOR, 
        standard: 'Bắt buộc thay dép dành riêng cho văn phòng ngay tại cửa. Giày dép đi đường để ngoài kệ riêng.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '9.3', 
        title: 'Xử lý tài liệu/Bưu phẩm', 
        risk: RiskLevel.CRITICAL, 
        standard: 'Giấy tờ, hồ sơ, bưu phẩm từ ngoài vào phải được chiếu UV (15-30p) hoặc xịt cồn trước khi đưa vào bàn làm việc.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '9.4', 
        title: 'Vệ sinh thiết bị văn phòng', 
        risk: RiskLevel.MINOR, 
        standard: 'Bàn phím, chuột, mặt bàn làm việc được lau bằng cồn sát trùng định kỳ mỗi ngày.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '9.5', 
        title: 'Nhà vệ sinh khách', 
        risk: RiskLevel.MAJOR, 
        standard: 'Có nhà vệ sinh riêng cho khách tại khu văn phòng. Nhân viên trại hạn chế dùng chung với khách.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '9.6', 
        title: 'Lối đi xuống trại', 
        risk: RiskLevel.CRITICAL, 
        standard: 'Cửa từ văn phòng xuống trại (nếu có) phải luôn đóng kín. Có biển cấm và hố sát trùng ngay tại cửa.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '9.7', 
        title: 'Máy lạnh/Điều hòa', 
        risk: RiskLevel.MINOR, 
        standard: 'Lưới lọc bụi điều hòa được vệ sinh sạch sẽ định kỳ. Không để không khí bí bách.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '9.8', 
        title: 'Thiết bị điện tử (Laptop/Camera)', 
        risk: RiskLevel.MAJOR, 
        standard: 'Kỹ thuật viên mang laptop/camera vào trại phải sát trùng bề mặt thiết bị kỹ lưỡng bằng cồn 70 độ.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '9.9', 
        title: 'Khu vực pha trà/Nước uống', 
        risk: RiskLevel.MINOR, 
        standard: 'Ly tách uống nước của khách và nhân viên phải rửa sạch, úp khô. Bình nước uống vệ sinh.', 
        status: null, reason: '', evidence: null 
      },
      { 
        id: '9.10', 
        title: 'Lưu trữ hồ sơ', 
        risk: RiskLevel.MINOR, 
        standard: 'Hồ sơ, giấy tờ gọn gàng. Không để bụi bẩn, mối mọt (vật trung gian) trú ngụ trong tủ hồ sơ.', 
        status: null, reason: '', evidence: null 
      },
    ]
  }
];