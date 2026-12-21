const words=`
v1|microcomputer|máy vi tính
v1|central processing unit|bộ xử lý trung tâm
v1|nerve centre|trung tâm thần kinh
v2|control unit|bộ điều khiển
v2|arithmetic logic unit|bộ số học và logic
v2|registers|các thanh ghi
v3|secondary storage devices|thiết bị lưu trữ thứ cấp
v3|microprocessor|bộ vi xử lý
v4|performance|hiệu năng
v4|partly determined by|được quyết định một phần bởi
v30|temporary|tạm thời
e1|main memory|bộ nhớ chính
e1|immediate access store|bộ nhớ truy cập tức thời
e2|random access memory|bộ nhớ truy cập ngẫu nhiên
e2|working area|vùng làm việc
e3|cache|bộ nhớ đệm
e3|repeatedly|nhiều lần
e4|internal memory|bộ nhớ trong
e25|clock speed|tốc độ xung nhịp
e26|memory address|địa chỉ bộ nhớ
e28|read only memory|bộ nhớ chỉ đọc
e5|pixel|điểm ảnh
e5|primary colours|các màu cơ bản
e6|graphics adaptor|bộ điều hợp đồ họa
e6|visual signals|tín hiệu hình ảnh
e6|video card|card màn hình
e29|electrical signals|tín hiệu điện
e30|storage capacity|dung lượng lưu trữ
e31|bit-mapped display|màn hình hiển thị dạng bản đồ bit
e32|color palette|bảng màu
v5|palm-sized|vừa lòng bàn tay
v6|slide|trượt
v6|desktop|mặt bàn
v7|keyboard keys|các phím trên bàn phím
v8|select|chọn
v29|pointer|con trỏ
v29|arrow|mũi tên
v32|load documents|nạp tài liệu
e8|flatbed scanner|máy quét phẳng
e8|face down|úp mặt xuống
e8|photocopier|máy photocopy
e9|activated|được kích hoạt
e9|digitized image|ảnh số hóa
e9|a series of dots|một chuỗi điểm
e10|manufacturer|nhà sản xuất
e10|scanned image|ảnh đã quét
e34|electronic codes|mã điện tử
e36|colored filter|bộ lọc màu
v9|characters|các ký tự
v9|picture elements|các phần tử ảnh
v10|resolution|độ phân giải
v10|horizontally|theo chiều ngang
v10|vertically|theo chiều dọc
v11|cathode ray tube|ống tia catốt
v13|electron guns|các súng phóng electron
v14|circuit board|bảng mạch
v14|motherboard|bo mạch chủ
v15|liquid-crystal display|màn hình tinh thể lỏng
v15|portable computers|máy tính xách tay
e11|hard disks|đĩa cứng
e11|floppy disks|đĩa mềm
e11|retrieve|truy xuất
e12|word-processing programs|chương trình xử lý văn bản
e13|drive mechanisms|cơ cấu truyền động của ổ đĩa
e14|removable|có thể tháo rời
e14|cartridges|các hộp đĩa
e38|read/write heads|đầu đọc và ghi
e38|tracks and sectors|rãnh và cung đĩa
e40|access time|thời gian truy cập
e41|seek time|thời gian tìm kiếm
e41|data transfer rate|tốc độ truyền dữ liệu
e15|system software|phần mềm hệ thống
e15|basic functions|chức năng cơ bản
e16|applications|các ứng dụng
e17|operating system|hệ điều hành
e18|automatically|một cách tự động
e18|configurations|các cấu hình
e43|instructions|các lệnh
e44|system utilities|tiện ích hệ thống
e45|resources|tài nguyên
e47|multitasking|đa nhiệm
e47|threads|các luồng
e22|user interface|giao diện người dùng
e23|graphical user interface|giao diện đồ họa người dùng
e23|execute|thực thi
e48|from scratch|từ đầu
e50|Search and Replace|tìm kiếm và thay thế
e51|word processors|trình xử lý văn bản
e52|bold|chữ đậm
e52|italics|chữ nghiêng
e52|underline|gạch chân
e53|automatic hyphenation|tự động ngắt từ bằng dấu gạch nối
e53|mail merging|trộn thư
e55|tables of contents|mục lục
e56|spell checkers|công cụ kiểm tra chính tả
e57|grammar checkers|công cụ kiểm tra ngữ pháp
v16|database|cơ sở dữ liệu
v16|organize|tổ chức
v17|via fields|qua các trường
v18|records|các bản ghi
v19|length of employment|thời gian làm việc
v20|delete|xóa
v21|look up|tra cứu
v22|card index system|hệ thống chỉ mục thẻ
v23|commission|tiền hoa hồng
v24|database manager|trình quản lý cơ sở dữ liệu
v25|multimedia|đa phương tiện
v25|training|đào tạo
v25|entertainment|giải trí
v26|component|thành phần
v27|hardware soundboard|bảng mạch âm thanh phần cứng
v28|speakers|loa
v28|speech|giọng nói
e19|low-level languages|ngôn ngữ bậc thấp
e20|source programs|chương trình nguồn
e20|compiler|trình biên dịch
e20|object program|chương trình đích
e21|artificial intelligence|trí tuệ nhân tạo
e58|machine code|mã máy
e59|assembly languages|hợp ngữ
e60|assembler|trình hợp dịch
e62|high-level language|ngôn ngữ bậc cao
gA1|back up|sao lưu
gA2|upgrade|nâng cấp
gA3|free up|giải phóng dung lượng
gA4|upload|tải lên
gA5|start up|khởi động
gA6|update|cập nhật
gA7|set up|thiết lập
gA8|build up|tạo thành
gU9|keep up with|theo kịp
gU10|catch up|bắt kịp
gX1|monochrome|đơn sắc
gX2|subscript|chỉ số dưới
gX3|megabyte|xấp xỉ một triệu byte
gX4|debug|gỡ lỗi
gX5|semiconductor|chất bán dẫn
gX6|multiprocessor|đa bộ xử lý
gX7|decimal|thập phân
gX8|interactive|tương tác
gF2|tracks|các rãnh
gF5|protective envelope|vỏ bảo vệ
gW3|recording heads|các đầu ghi
gW6|have access to|có quyền truy cập
`.trim().split('\n').map(s=>{
 let [k,en,vi]=s.split('|'),q=Q[k],unit=k.startsWith('g')?k[1]=='F'?0:k[1]=='X'?12:k[1]=='A'||k[1]=='U'?25:11:Number(q.group.split(' ')[1])
 return {id:k+':'+en,k,en,vi,unit}
})

