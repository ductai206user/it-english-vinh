// Language aids are shared with section study. Only the full post-study mock checks tile positions.
// Vietnamese glosses are study aids translated from the existing bank.
const mockHelp=(()=>{
const vietnamese=`
o1 Máy tính là gì?
o2 Máy tính có thể làm gì? Hãy liệt kê các ứng dụng của máy tính.
o3 Phần mềm là gì?
o4 Phần cứng là gì?
o5 Một hệ thống máy tính tiêu chuẩn gồm mấy bộ phận? Đó là những bộ phận nào?
o6 CPU có chức năng gì?
o7 Bộ nhớ chính có chức năng gì?
o8 Thiết bị ngoại vi là gì?
o9 Thiết bị ngoại vi được chia thành mấy nhóm? Đó là những nhóm nào?
o10 CPU có mấy bộ phận? Đó là những bộ phận nào?
o11 Bộ điều khiển có chức năng gì?
o12 Thanh ghi là gì?
o13 Có bao nhiêu thanh ghi? Đó là những thanh ghi nào?
o14 Bộ nhớ chính có mấy loại? Đó là những loại nào?
o15 RAM là viết tắt của cụm từ nào?
o16 Phần bộ nhớ nào còn được gọi là “firmware” (phần sụn)?
o17 Thông tin nào bị mất khi tắt máy tính?
o18 Đơn vị nào thường được dùng để đo dung lượng RAM và bộ nhớ lưu trữ?
o19 Hệ nhị phân dùng bao nhiêu chữ số? Bit là gì?
o20 Một nhóm tám bit được gọi là gì?
o21 Hãy liệt kê các thiết bị nhập và xuất.
o22 Chuột được kết nối với máy tính như thế nào?
o23 Con trỏ chuột trên màn hình có hình dạng như thế nào?
o24 Đơn vị tần số nào được dùng để đo tốc độ làm tươi màn hình?
o25 Trong màn hình, các electron đập vào chất gì?
o26 Hệ thống hiển thị tiêu chuẩn của nhiều máy tính cá nhân là gì?
o27 LCD là viết tắt của cụm từ nào? Loại máy tính nào sử dụng màn hình LCD?
o28 Có bao nhiêu loại máy in? Hãy liệt kê các loại đó.
o29 Dùng đơn vị nào để đo dung lượng đĩa cứng?
o30 CD-ROM là viết tắt của cụm từ nào?
o31 Chức năng chính của đĩa cứng là gì?
o32 Bạn có thể nêu một ưu điểm của đĩa cứng so với đĩa mềm không?
o33 Đĩa CD-ROM và ổ đọc CD-ROM sử dụng công nghệ gì?
o34 Tốc độ truyền dữ liệu là gì?
o35 Dùng đơn vị nào để đo dung lượng đĩa cứng?
o36 Hệ điều hành có chức năng gì?
o37 Bài đọc đề cập đến những môi trường điện toán dựa trên đồ họa nào?
o38 Điều gì khiến trình xử lý văn bản vượt trội so với máy đánh chữ truyền thống?
o39 Hãy liệt kê những tính năng quan trọng nhất của các trình xử lý văn bản.
o40 Bạn có thể làm gì trên Internet? Hãy liệt kê các ứng dụng có thể có.
o41 CAD, CAM và CAE là viết tắt của những cụm từ nào?
o42 Virus máy tính gây ra những tác động gì?
o43 Độ phân giải điểm ảnh có tầm quan trọng như thế nào?
o44 Một quy trình có bao nhiêu bước? Đó là những bước nào?
o45 Chuột máy tính có những ưu điểm gì so với bàn phím?
o46 Máy quét là gì? Hãy tự diễn đạt định nghĩa theo cách của bạn.
o47 Một megahertz là gì?
gA1 Để tránh mất dữ liệu, bạn nên ____ các tệp của mình thường xuyên.
gA2 Bạn có thể ____ máy tính cá nhân bằng cách lắp thêm bo mạch chủ mới.
gA3 Hãy xóa bớt tệp để ____ dung lượng trên đĩa cứng.
gA4 Mỗi đêm, dữ liệu được ____ từ các máy tính cá nhân ở khu vực lên máy tính lớn của công ty.
gA5 Hệ điều hành khởi động khi bạn ____ máy tính.
gA6 Cô ấy đang theo một khóa học để ____ kiến thức về điện toán.
gA7 Anh ấy ____ một trang web để quảng bá công ty du lịch của mình.
gA8 Hình ảnh trong máy ảnh số được ____ từ ba ảnh màu đỏ, lục và lam.
gB1 Khi một chương trình cụ thể chạy, dữ liệu ____ (xử lý) rất nhanh bằng máy tính.
gB2 Nhiều thiết bị đầu cuối ____ (kết nối) với máy trạm này.
gB3 Máy vi tính ____ (biết đến) với tên gọi “PC”.
gB4 Tạp chí ____ (sắp chữ) bằng máy tính.
gB5 Đĩa cứng ____ (sử dụng) để lưu trữ thông tin lâu dài.
gB6 Việc kiểm tra chất cấm trong giải đua Tour de France ____ (hỗ trợ) bằng máy tính.
gB7 Tất cả hoạt động của hệ thống máy tính ____ (điều phối) bởi bộ xử lý trung tâm.
gB8 Trong một số hệ thống hiện đại, thông tin ____ (lưu giữ) trên đĩa quang.
gC1 ____ và phép trừ là hai phép toán cơ bản.
gC2 Ngày nay có nhiều nhà sản xuất máy tính ____.
gC3 Khi không biết nghĩa một thuật ngữ máy tính, bạn không phải lúc nào cũng có thể ____ vào từ điển để tìm câu trả lời.
gC4 Máy tính có thể thực hiện các phép toán nhanh chóng và ____.
gC5 Chương trình viết bằng ngôn ngữ bậc cao cần được ____ hoặc dịch sang mã máy.
gC6 Hầu hết ____ máy tính đều lập kế hoạch trước khi viết chương trình. Sơ đồ này được gọi là lưu đồ.
gC7 Làm việc mà không có mẫu khi các lưu đồ không được lưu hồ sơ là điều ____.
gC8 Việc chuyển đổi thuật toán thành một chuỗi lệnh trong ngôn ngữ lập trình được gọi là ____.
gD1 Microsoft ____ bởi Bill Gates.
gD2 Phép toán ____ bởi con chip với tốc độ rất cao.
gD3 Máy tính có thể ____ để làm gì? Người ta dùng nó để làm nhiều việc.
gD4 Năm ngoái, số công ty phần mềm ____ nhiều hơn bao giờ hết.
gE1 Máy tính lớn có kích thước lớn hơn một ____.
gE2 Học sử dụng máy tính không ____ bằng học lập trình.
gE3 BASIC là ngôn ngữ lập trình ít khó nhất để ____.
gE4 Máy tính là một ____ có chứa thông tin dưới dạng chương trình và dữ liệu.
gE5 Đầu đọc thẻ, ổ băng và ổ đĩa là các ____ khác nhau dùng để nhập thông tin.
gE6 Máy tính có thể lưu trữ thông tin trong một ____.
gE7 Khi một chương trình máy tính được ____, máy tính xử lý dữ liệu rất nhanh.
gE8 CPU là bộ phận của máy tính xử lý ____ và các lệnh.
gF1 Máy tính lớn rất ____ và có thể thực thi công việc nhanh chóng, dễ dàng.
gF2 Bề mặt đĩa mềm được chia thành các vòng tròn đồng tâm, hay còn gọi là ____.
gF3 CPU gồm có ____ số học và logic.
gF4 Chỉ sau khi CPU xử lý dữ liệu, kết quả mới có thể được truyền tới một thiết bị ____.
gF5 Khi không sử dụng, nên giữ đĩa mềm trong ____ bảo vệ.
gF6 Thông tin lưu trong ____ sẽ mất khi tắt máy tính.
gF7 Dữ liệu và ứng dụng được lưu trên đĩa ____ hoặc đĩa mềm để lưu trữ lâu dài hơn.
gF8 Các lệnh máy tính sử dụng luôn được lưu trong ____ của máy tính.
gU7 Máy tính kiểm tra bộ nhớ khi nó ____.
gU9 Bạn có thể ____ với những tiến bộ mới bằng cách đọc tạp chí máy tính.
gU10 Nếu bỏ lỡ một buổi học, bạn có thể học tài liệu được phát để ____.
gP0 Bộ phận của bộ xử lý kiểm soát việc truyền dữ liệu giữa các thiết bị nhập và xuất ____ (gọi) là bộ điều khiển.
gP1 Bus địa chỉ ____ (sử dụng) để gửi thông tin địa chỉ giữa bộ nhớ và thanh ghi địa chỉ.
gP2 Vị trí của các điểm ảnh ____ (chuyển tiếp) đến phần mềm nhận dạng mẫu của máy tính.
gP3 Hệ điều hành ____ (lưu trữ) trên đĩa.
gP4 Các lệnh viết bằng ngôn ngữ bậc cao ____ (chuyển đổi) thành mã máy.
gP5 Trong cấu hình hình sao, mọi chức năng xử lý và điều khiển ____ (thực hiện) bởi máy tính trung tâm.
gP6 Khi tài liệu đến phòng thư, phong bì ____ (mở) bằng máy.
gP7 Sau khi chỉ mục ____ (lưu), một mã khóa tạm thời ____ (tạo) và ____ (ghi) lên tài liệu.
gP8 Microsoft ____ (thành lập) bởi Bill Gates.
gP9 Ngôn ngữ C ____ (phát triển) trong thập niên 1970.
gP10 Trong giai đoạn đó, những bước tiến to lớn ____ (đạt được) trong công nghệ máy tính.
gP11 Năm tiếp theo, số máy tính cá nhân ____ (bán) tăng gấp đôi.
gP12 Vào thập niên 1980, ít nhất 100.000 mạng LAN ____ (thiết lập) trong các phòng thí nghiệm và văn phòng trên thế giới.
gP13 Máy tính kỹ thuật số đầu tiên ____ (chế tạo) bởi Đại học Pennsylvania vào năm 1946.
gP14 Năm ngoái, số công ty phần mềm ____ (ra mắt) nhiều hơn bao giờ hết.
gP15 Quyết định ngừng sản xuất máy tính lớn của IBM ____ (đảo ngược) một năm sau khi quyết định đó ____ (đưa ra).
gW0 Cả băng từ và đĩa đều được xem là phương tiện lưu trữ ____.
gW1 Thông tin được ghi trên đĩa dưới dạng các điểm ____ gọi là bit.
gW2 ____ là nguyên lý nền tảng của việc lưu trữ thông tin trong bộ nhớ máy tính.
gW3 Ổ đĩa có hai bộ đầu ____ di chuyển từ rãnh này sang rãnh khác để truy cập thông tin.
gW4 Thông tin ____ trên đĩa có thể được truy cập nhanh hơn nhiều so với thông tin ____ trên băng.
gW5 Máy tính có thể lưu nhiều thông tin bằng cách ____ thông tin lên băng hoặc đĩa.
gW6 Bạn có ____ vào hồ sơ sinh viên trong cơ sở dữ liệu không?
gW7 Để ____ thông tin được ghi trên đĩa, phải sử dụng ổ đĩa.
gW8 Băng từ là phương tiện nhanh hơn thẻ đục lỗ khi dùng để ____ thông tin.
gW9 Một trụ đĩa được ____ đồng thời bởi tất cả các đầu ghi.
gW10 Một trong các ____ đối với lập trình viên giỏi là có tư duy logic.
gW11 Trường chúng tôi ____ sinh viên nước ngoài thi năng lực tiếng Anh trước khi đăng ký học ngành khoa học máy tính.
gW12 Sinh viên muốn học chuyên ngành khoa học máy tính được ____ phải biết cách máy tính hoạt động.
gW13 Máy tính tương tự chủ yếu được dùng cho các bài toán liên quan đến ____.
gW14 Mật độ của băng từ được ____ bằng số byte trên mỗi inch.
gW15 Cần xét số byte mỗi giây mà ổ băng có thể chuyển từ băng vào bộ nhớ máy tính khi ____ tốc độ truyền.
gW16 Để ____ dung lượng ghi của đĩa, cần xét số trụ, số rãnh và lượng dữ liệu trên mỗi rãnh.
gT1 Đĩa mềm không đắt và có thể dùng lại.
gT2 Nếu máy in gặp trục trặc, bạn nên kiểm tra cáp giao tiếp.
gT3 Bộ ghép kênh không hoạt động vì ai đó đã ngắt kết nối nhầm.
gT4 Lắp tấm chống chói sai cách sẽ khiến bạn không thể đọc nội dung trên màn hình.
gT5 Sau khi chuyển văn bản bằng tính năng cắt và dán, bạn có thể phải định dạng lại phần văn bản vừa chèn.
gT6 Bạn có thể tăng cơ hội tìm việc nếu biết hai hoặc thậm chí ba ngôn ngữ.
gT7 Thiết bị ngoại vi có thể là thiết bị nhập như bàn phím hoặc thiết bị xuất như máy in.
gT8 Việc tăng lương có hiệu lực hồi tố từ đầu tháng Sáu và bạn sẽ nhận thưởng hai lần một năm.
gT9 Hệ bát phân và hệ thập lục phân được dùng để viết gọn các nhóm bốn chữ số nhị phân.
gT10 Vì kết quả bất thường nên chương trình sẽ phải được viết lại.
gX1 Hầu hết mọi người thích màn hình màu hơn màn hình ____ sắc.
gX2 ____ là ký tự hoặc ký hiệu viết bên dưới và bên phải số hoặc chữ cái, thường dùng trong khoa học.
gX3 Một ____byte tương đương khoảng một triệu byte.
gX4 Sau khi hoàn thành chương trình, bạn phải kiểm thử và ____ lỗi để loại bỏ mọi sai sót.
gX5 Sự ra đời của công nghệ ____ dẫn đã tạo ra cuộc cách mạng trong ngành máy tính.
gX6 Nếu một hệ thống máy tính có từ hai bộ xử lý trung tâm trở lên cùng chịu sự điều khiển chung, nó được gọi là hệ thống ____ xử lý.
gX7 Hệ ____ phân là hệ đếm có cơ số 10.
gX8 Khi người dùng và máy tính giao tiếp chủ động với nhau trên hệ thống đồ họa, ta gọi đây là đồ họa ____.
gR1 CPU là một chip lớn ____ máy tính.
gR2 Dữ liệu luôn đi ____ CPU ____ bus địa chỉ.
gR3 CPU có thể được chia ____ ba phần.
gR4 Dữ liệu truyền ____ CPU và bộ nhớ.
gR5 Thiết bị ngoại vi nằm ____ máy tính nhưng được kết nối ____ nó.
gR6 Tín hiệu di chuyển ____ màn hình VDU ____ bên này ____ bên kia.
gR7 CPU đặt địa chỉ ____ bus địa chỉ.
gR8 CPU có thể lấy dữ liệu ____ bộ nhớ ____ bus dữ liệu.
gH0 Mọi cuộc gọi ____ (ghi nhận) bởi nhân viên hỗ trợ. Mỗi cuộc gọi được đánh giá rồi được phân bổ cho nhóm hỗ trợ phù hợp. Nếu cần đến tận nơi, người dùng được liên hệ qua điện thoại và một cuộc hẹn được sắp xếp. Hầu hết cuộc gọi được xử lý trong một ngày làm việc. Khi xảy ra sự cố lớn cần đưa máy tính của người dùng đi, thường có thể cung cấp một máy thay thế.
gH1 Mọi cuộc gọi được ghi nhận bởi nhân viên hỗ trợ. Mỗi cuộc gọi ____ (đánh giá) rồi được phân bổ cho nhóm hỗ trợ phù hợp. Nếu cần đến tận nơi, người dùng được liên hệ qua điện thoại và một cuộc hẹn được sắp xếp. Hầu hết cuộc gọi được xử lý trong một ngày làm việc. Khi xảy ra sự cố lớn cần đưa máy tính của người dùng đi, thường có thể cung cấp một máy thay thế.
gH2 Mọi cuộc gọi được ghi nhận bởi nhân viên hỗ trợ. Mỗi cuộc gọi được đánh giá rồi ____ (phân bổ) cho nhóm hỗ trợ phù hợp. Nếu cần đến tận nơi, người dùng được liên hệ qua điện thoại và một cuộc hẹn được sắp xếp. Hầu hết cuộc gọi được xử lý trong một ngày làm việc. Khi xảy ra sự cố lớn cần đưa máy tính của người dùng đi, thường có thể cung cấp một máy thay thế.
gH3 Mọi cuộc gọi được ghi nhận bởi nhân viên hỗ trợ. Mỗi cuộc gọi được đánh giá rồi được phân bổ cho nhóm hỗ trợ phù hợp. Nếu ____ (cần) đến tận nơi, người dùng được liên hệ qua điện thoại và một cuộc hẹn được sắp xếp. Hầu hết cuộc gọi được xử lý trong một ngày làm việc. Khi xảy ra sự cố lớn cần đưa máy tính của người dùng đi, thường có thể cung cấp một máy thay thế.
gH4 Mọi cuộc gọi được ghi nhận bởi nhân viên hỗ trợ. Mỗi cuộc gọi được đánh giá rồi được phân bổ cho nhóm hỗ trợ phù hợp. Nếu cần đến tận nơi, người dùng ____ (liên hệ) qua điện thoại và một cuộc hẹn được sắp xếp. Hầu hết cuộc gọi được xử lý trong một ngày làm việc. Khi xảy ra sự cố lớn cần đưa máy tính của người dùng đi, thường có thể cung cấp một máy thay thế.
gH5 Mọi cuộc gọi được ghi nhận bởi nhân viên hỗ trợ. Mỗi cuộc gọi được đánh giá rồi được phân bổ cho nhóm hỗ trợ phù hợp. Nếu cần đến tận nơi, người dùng được liên hệ qua điện thoại và một cuộc hẹn ____ (sắp xếp). Hầu hết cuộc gọi được xử lý trong một ngày làm việc. Khi xảy ra sự cố lớn cần đưa máy tính của người dùng đi, thường có thể cung cấp một máy thay thế.
gH6 Mọi cuộc gọi được ghi nhận bởi nhân viên hỗ trợ. Mỗi cuộc gọi được đánh giá rồi được phân bổ cho nhóm hỗ trợ phù hợp. Nếu cần đến tận nơi, người dùng được liên hệ qua điện thoại và một cuộc hẹn được sắp xếp. Hầu hết cuộc gọi ____ (xử lý) trong một ngày làm việc. Khi xảy ra sự cố lớn cần đưa máy tính của người dùng đi, thường có thể cung cấp một máy thay thế.
gH7 Mọi cuộc gọi được ghi nhận bởi nhân viên hỗ trợ. Mỗi cuộc gọi được đánh giá rồi được phân bổ cho nhóm hỗ trợ phù hợp. Nếu cần đến tận nơi, người dùng được liên hệ qua điện thoại và một cuộc hẹn được sắp xếp. Hầu hết cuộc gọi được xử lý trong một ngày làm việc. Khi xảy ra sự cố lớn cần đưa máy tính của người dùng đi, thường có thể ____ (cung cấp) một máy thay thế.
`.trim().split('\n').reduce((all,line)=>{
 const i=line.indexOf(' ')
 all[line.slice(0,i)]=line.slice(i+1)
 return all
},{})
const aligned=`
Trung tâm thần kinh|của|một máy vi tính|là|bộ xử lý trung tâm|hay|CPU
the nerve centre|of|a microcomputer|is|the central processing unit|or|CPU
Bộ xử lý trung tâm|gồm|ba phần chính|là|bộ điều khiển|bộ số học và logic|các thanh ghi
the unit|consists of|three main parts|dấu hai chấm mở đầu danh sách|the control unit|the arithmetic logic unit (ALU)|the registers
Khi|người sử dụng|chạy|một ứng dụng|bộ vi xử lý|sẽ tìm kiếm|nó|trong|các thiết bị lưu trữ thứ cấp|và|chuyển|bản sao|của ứng dụng|vào|vùng RAM
when|the user|runs|an application|the microprocessor|looks for|it|on|secondary storage devices|and|transfers|a copy|of the application|into|the RAM area
Sức mạnh|và|hiệu năng|của máy tính|một phần được xác định|bởi|tốc độ|của bộ vi xử lý
the power|and|performance|of a computer|is partly determined|by|the speed|of its microprocessor
Thông thường|chuột|là|một thiết bị vừa lòng bàn tay|hơi nhỏ hơn|một bộ bài
typically|a mouse|is|a palm-sized device|slightly smaller than|a pack of cards
Chuột|được thiết kế|để trượt|trên mặt bàn
the mouse|is designed|to slide around|on your desktop
Chuột|được sử dụng rộng rãi|trong các ứng dụng đồ họa|vì|chúng|có thể làm|những việc khó|thậm chí không thể làm được|bằng|các phím trên bàn phím
mice|are so widely used|in graphics application|because|they|can do|things that are difficult|if not impossible, to do|with|keyboard keys
Các nút|trên chuột|được sử dụng|để chọn|các mục|mà chuột trỏ đến
the buttons|on the mouse|are used|to select|items|at which the mouse points
Các ký tự|và|hình ảnh|mà chúng ta nhìn thấy|trên màn hình|được tạo thành từ|các điểm|còn được gọi là|các phần tử ảnh|điểm ảnh
the characters|and|pictures|that we see|on the screen|are made up of|dots|also called|picture elements|pixels
Tổng số|điểm ảnh|mà màn hình được chia|theo cả chiều ngang|và chiều dọc|được gọi là|độ phân giải
the total number of|pixels|in which the display is divided|both horizontally|and vertically|is known as|the resolution
Ống tia catốt|của màn hình|rất giống với|ống tia catốt|của một máy TV
the cathode ray tube|of the monitor|is very similar to|that|of a TV set
Những gì chúng ta nhìn thấy|trên màn hình|được tạo ra|và lưu trữ|trong một vùng RAM
what we see|on the screen|is created|and stored|in an area of RAM
Trên màn hình màu|có|ba ống phóng electron|ở phía sau|đèn màn hình
on color displays|there are|three electron guns|at the back of|the monitor’s tube
Màn hình|được điều khiển bởi|một bảng mạch riêng|gọi là|bộ điều hợp màn hình|được cắm vào|bo mạch chủ|của máy tính
the monitor|is controlled by|a separate circuit board|known as|the display adaptor|which plugs into|the motherboard|of the computer
Máy tính xách tay|sử dụng|màn hình tinh thể lỏng phẳng|thay cho|đèn hình
portable computers|use|a flat liquid-crystal display (LCD)|instead of|a picture tube
Với|một cơ sở dữ liệu|bạn|có thể|lưu trữ|tổ chức|và|truy xuất|một tập hợp lớn|các thông tin liên quan|trên máy tính
with|a database|you|can|store|organize|and|retrieve|a large collection of|related information|on computer
Thông tin|được nhập|vào một cơ sở dữ liệu|thông qua|các trường
information|is entered|on a database|via|fields
Mỗi trường|lưu giữ|một mẩu thông tin riêng biệt|và|các trường|tập hợp lại với nhau|thành một bản ghi
each field|holds|a separate piece of information|and|the fields|are collected together|into records
Một bản ghi|về một nhân viên|có thể chứa|nhiều trường|như|tên|địa chỉ|số điện thoại|tuổi|mức lương|và|thời gian làm việc|với công ty
a record|about an employee|might consist of|several fields|which give|their name|address|telephone number|age|salary|and|length of employment|with the company
Các tệp|có thể dễ dàng được cập nhật|Bạn|luôn có thể|thay đổi các trường|thêm bản ghi mới|hoặc|xóa các bản ghi cũ
files|can easily be updated|you|can always|change fields|add new records|or|delete old ones
Một tính năng khác|của các chương trình cơ sở dữ liệu|là|bạn có thể|tự động|tra cứu|và tìm|các bản ghi|chứa thông tin cụ thể
another feature|of database programs|is that|you can|automatically|look up|and find|records|containing particular information
Một cơ sở dữ liệu máy tính|thì tra cứu|và cập nhật|nhanh hơn nhiều|so với|hệ thống chỉ mục thẻ
a computer database|to consult|and update|is much faster|than|a card index system
Nếu|bạn muốn|chia sẻ|thông tin cá nhân|của một nhân viên|nhưng không muốn chia sẻ|tiền hoa hồng|của họ|bạn có thể|bảo vệ|trường hoa hồng
if|you wanted|to share|personal details|an employee’s|but not|commission|their|you could|protect|the commission field
Một trình quản lý cơ sở dữ liệu|giúp bạn|kiểm soát dữ liệu|mà bạn có|tại nhà|trong thư viện|hoặc|trong doanh nghiệp của bạn
a database manager|helps you|control the data|you have|at home|in the library|or|in your business
Cho đến bây giờ|các ứng dụng đa phương tiện|vẫn được sử dụng|chủ yếu|trong các lĩnh vực|thông tin|đào tạo|và|giải trí
until now|multimedia applications|have been used|mainly|in the fields of|information|training|and|entertainment
Âm thanh|là|một phần quan trọng|của tiến trình đa phương tiện
sound|is|an important component|of the multimedia approach
Cách phổ biến nhất|trong việc truyền âm thanh|đó là|bảng mạch âm thanh phần cứng
the most popular way|of delivering sound|is|the hardware soundboard
Chỉ cần|kết nối|một bộ loa|và|bạn có|ngay lập tức|các khả năng|về âm thanh|âm nhạc|và|giọng nói
just|connect|a set of speakers|and|you’ve got|instant|capabilities|sound|music|and|speech
Con trỏ|thường|có dạng giống như|một mũi tên|hay|vạch chữ I|và|nó bắt chước|các thao tác di chuyển|của chuột|trên mặt bàn
the pointer|usually|looks like|an arrow|or|I-bar|and|it mimics|the movements|of the mouse|on your desktop
Bộ nhớ RAM|là|tạm thời|tức là|thông tin trong nó|sẽ bị mất|khi|máy tính|bị tắt
RAM (random access memory)|is|temporary|i.e.|its information|is lost|when|the computer|is turned off
Card VGA|đã trở thành|một tiêu chuẩn|đối với|các màn hình màu
the VGA (video graphics array) card|has become|a standard|for|color monitors
Chuột|cũng được sử dụng|để tải|các tài liệu|vào một chương trình
mice|are also used|to load|documents|into a program
Chuột|được sử dụng rộng rãi|trong các trình ứng dụng đồ họa
mice|are widely used|in graphics applications
`.trim().split('\n').map(line=>line.split('|'))
const gloss=`
n abbreviation abbreviations=dạng viết tắt;ability=khả năng;access=quyền truy cập, việc truy cập;accident=sự cố, sự tình cờ;acronym acronyms=từ viết tắt tạo từ các chữ cái đầu;activity activities=hoạt động;adaptor adapter=bộ điều hợp;address=địa chỉ;advance advances=bước tiến;advantage advantages=ưu điểm;algorithm=thuật toán;amount=lượng;animation=hoạt hình, tạo chuyển động;answer answers=câu trả lời;application applications=ứng dụng;appointment=cuộc hẹn;area=vùng, khu vực;arithmetic=số học;assembler=trình hợp dịch;assembly=hợp ngữ, sự lắp ráp;base=cơ số, nền tảng;beginning=phần đầu;bit bits=đơn vị dữ liệu nhị phân;body=phần nội dung;bonus=tiền thưởng;bug=lỗi chương trình;bus=đường truyền tín hiệu giữa các thành phần;byte bytes=đơn vị gồm tám bit;cable=dây cáp;cache=bộ nhớ đệm;call calls=cuộc gọi;camera=máy ảnh;capacity=dung lượng, sức chứa;card cards=thẻ, bo mạch mở rộng;cartridge cartridges=hộp chứa có thể tháo rời;case=hộp đựng;cell=ô nhớ;chance chances=cơ hội;change changes=sự thay đổi;character characters=ký tự;characteristic characteristics=đặc điểm;checker checkers=công cụ kiểm tra;chip chips=vi mạch;circle circles=vòng tròn;class=buổi học;clock=đồng hồ tạo xung;code codes=mã;collection=tập hợp;color colors colour colours=màu sắc;combination=sự kết hợp;command commands=lệnh;communication=giao tiếp, liên lạc;company companies company's=công ty;compilation=việc biên dịch;compiler=trình biên dịch;computer computers computer's=máy tính;computing=điện toán, tin học;conductor=chất dẫn điện;configuration configurations=cấu hình;content contents=nội dung;control=việc điều khiển;correction corrections=sự chỉnh sửa;course=khóa học;cover=nắp che;cylinder cylinders=trụ đĩa
n data=dữ liệu;database=cơ sở dữ liệu;day=ngày;decision=quyết định;definition=định nghĩa;degree=bằng cấp;density=mật độ;desk=bàn, bộ phận tiếp nhận;detail details=chi tiết;development developments=bước phát triển;device devices=thiết bị;dictionary=từ điển;digit digits=chữ số;directory=thư mục;disk disks=đĩa lưu trữ;display displays=màn hình, hệ thống hiển thị;document documents=tài liệu;dot dots=chấm, điểm;drive drives=ổ đĩa, bộ truyền động;drug=thuốc, chất cấm trong kiểm tra thể thao;editor=người biên tập;effect effects=tác động;electron electrons=điện tử;elements=thành phần;emphasis=sự chú trọng;english=tiếng Anh;envelope=phong bì, vỏ bảo vệ;environment environments=môi trường;event=sự việc, tình huống;exam=kỳ thi;example=ví dụ;face=mặt;feature features=tính năng;figure figures=số liệu, hình minh họa;file files=tệp tin;filter=bộ lọc;firmware=phần sụn;floppy floppies=đĩa mềm;flowchart flowcharts=lưu đồ;form=dạng, hình thức;frame=khung;frequency=tần số;function functions=chức năng;generation=thế hệ;glass=kính;grammar=ngữ pháp;graphics=đồ họa;group groups=nhóm;hand-outs=tài liệu phát tay;hardware=phần cứng;head heads=đầu đọc hoặc ghi;help=trợ giúp;human=con người;hyphenation=việc ngắt từ bằng dấu gạch nối;image images=hình ảnh;importance=tầm quan trọng;inch=đơn vị đo chiều dài inch;index indexes=chỉ mục;industry=ngành công nghiệp;information=thông tin;input=đầu vào, dữ liệu nhập;installation=việc lắp đặt, cài đặt;instruction instructions=chỉ thị, lệnh chương trình;intelligence=trí tuệ;intercommunication=trao đổi thông tin qua lại;interface=giao diện, giao tiếp;internet=mạng Internet;introduction=sự ra đời, đưa vào sử dụng;italics=kiểu chữ nghiêng;job jobs=công việc, tác vụ;june=tháng Sáu;key keys=phím, khóa;keyboard keyboards=bàn phím;kind kinds=loại;knowledge=kiến thức
n laboratory laboratories=phòng thí nghiệm;lamp lamps=đèn;language languages=ngôn ngữ;letter=chữ cái;level=cấp độ;library=thư viện;lighting=việc chiếu sáng;line lines=dòng;list=danh sách;location=vị trí, vùng nhớ;logic=lôgic;lot=lượng lớn;machine machines=máy móc;magazine magazines=tạp chí;mail=thư;mainframe mainframes=máy tính lớn;manufacturer manufacturers=nhà sản xuất;matter=vấn đề;meaning=ý nghĩa;means=phương tiện, cách thức;measurement=việc đo lường;mechanism mechanisms=cơ chế;medium media=phương tiện, vật mang tin;megabits=triệu bit;megahertz=triệu chu kỳ mỗi giây;memory memories=bộ nhớ;microcomputer microcomputers=máy vi tính;microprocessor=bộ vi xử lý;millisecond milliseconds=mili giây;mind=tư duy;mistake mistakes=lỗi, sai sót;monitor=màn hình;motherboard=bo mạch chủ;mouse mice=chuột máy tính;multiplexor=bộ ghép kênh;multitasking=đa nhiệm;night=đêm;number numbers=số, số lượng;object=đối tượng, đích của quá trình biên dịch;office offices=văn phòng;operation operations=thao tác, phép toán;order=thứ tự;output=đầu ra, kết quả;page=trang;palette=bảng màu;paper=giấy;part parts=bộ phận, phần;pattern=mẫu;pay=tiền lương;people=người;period=giai đoạn;peripheral peripherals=thiết bị ngoại vi;photocopier=máy photocopy;phrase=cụm từ;picture pictures=hình ảnh;pixel pixels=điểm ảnh;plan=kế hoạch;pointer=con trỏ;position positions=vị trí;power=sức mạnh, công suất;principle=nguyên lý;printer printers=máy in;problem problems=vấn đề, bài toán;process=quy trình;processing=việc xử lý;processor processors=bộ xử lý;product products=sản phẩm;proficiency=trình độ thành thạo;program programs program's=chương trình;programmer programmers=lập trình viên;programming=lập trình;pulse pulses=xung;purpose purposes=mục đích
n rate=tốc độ, tỷ lệ;reader readers=thiết bị đọc;recognition=sự nhận dạng;record records=bản ghi;refresh=làm tươi;register registers=thanh ghi;removal=việc tháo, di dời;replacement=thiết bị thay thế;requirement requirements=yêu cầu;resolution=độ phân giải;resource resources=tài nguyên;result results=kết quả;rise=mức tăng;room=phòng;scanner=máy quét;science=khoa học;scientist scientists=nhà khoa học;scratch=điểm bắt đầu trong cụm from scratch;screen=màn hình;script=ký tự viết, chữ viết;second=giây, thứ hai;section sections=phần, bộ phận;sector sectors=cung trên rãnh đĩa;security=bảo mật;sequence=chuỗi theo thứ tự;series=dãy;set sets=tập hợp, bộ;shield=tấm chắn;shorthand=cách ghi gọn;side=phía, bên;signal signals=tín hiệu;size=kích thước, dung lượng;software=phần mềm;sound=âm thanh;source=nguồn;space=không gian, dung lượng;speed=tốc độ;spot spots=điểm nhỏ;staff=nhân viên;star=ngôi sao;statement=câu lệnh;step steps=bước;storage=việc lưu trữ, bộ lưu trữ;strength=thế mạnh;student students=sinh viên;style=kiểu;substance=chất;substitute=vật hoặc người thay thế;subtraction=phép trừ;surface=bề mặt;symbol=ký hiệu;system systems=hệ thống;table tables=bảng;tape tapes=băng từ;task tasks=tác vụ;technology=công nghệ;telephone=điện thoại;template=mẫu có sẵn;term=thuật ngữ;terminal terminals=thiết bị đầu cuối;test=bài kiểm tra, phép thử;text texts=văn bản;things=những việc, sự vật;thread threads=luồng thực thi;time=thời gian;track tracks=rãnh đĩa;transfer transfers=sự truyền, chuyển;translation=việc dịch;translator translators=trình dịch;travel=du lịch;type types=loại;typewriters=máy đánh chữ;unit units=đơn vị, bộ phận;university=trường đại học;user users user's=người dùng;utility utilities=tiện ích;version=phiên bản;video=hình ảnh, video;virus viruses=vi-rút máy tính;visit=chuyến đến kiểm tra;website=trang web;way ways=cách thức;word words=từ;work=công việc;workstation=máy trạm;world=thế giới;year=năm
v access accessed accessing=truy cập;act acting=hoạt động;activate activated=kích hoạt;add adding=thêm, cộng;advertise=quảng bá;allocate allocated=phân bổ, chuyển cho;allow allowing allows=cho phép;appear appears=xuất hiện;arrange arranged=sắp xếp;arrive arrives=đến;avoid=tránh;base based=dựa trên;boot boots=khởi động hệ thống;build built=xây dựng, chế tạo;buy buying=mua;call called=gọi, đặt tên;change=thay đổi;check checks=kiểm tra;click=nhấp chuột;combine combined=kết hợp;communicate communicates=giao tiếp;compare=so sánh;compose composed=cấu thành;comprise comprises=bao gồm;connect connected=kết nối;consider considered=xem xét, coi là;contact contacted=liên hệ;continue=tiếp tục;control controls=điều khiển;convert converted converting converts=chuyển đổi;coordinate=điều phối;correspond=tương ứng;cut=cắt;deal dealt=xử lý khi đi cùng with;delete=xóa;depend depends=phụ thuộc;describe=mô tả;designate=chỉ định, dành ra;design designed=thiết kế;detect detecting=phát hiện;develop=phát triển;disconnect disconnected=ngắt kết nối;display displayed=hiển thị;distinguish=phân biệt;divide divided=chia;do does done=làm, thực hiện hoặc trợ động từ đặt câu hỏi;don't=do not, dùng để phủ định;emit emitted=phát ra;equal equals=bằng;evaluate evaluated=đánh giá;execute=thực thi;exist=tồn tại;expand expanded=mở rộng;fetch=lấy dữ liệu;find finding=tìm thấy;finish=hoàn thành;fit=vừa với;flow flows=di chuyển, truyền;found founded=thành lập;generate generates generating=tạo ra;give=đưa ra;hit=đập vào;hold held=lưu giữ;imply implies=hàm ý;include includes=bao gồm;input inputting=nhập dữ liệu;insert inserted=chèn vào;involve involving=liên quan tới
v keep kept=giữ;know known=biết;launch=ra mắt, thành lập;learn learning=học;lie lies=nằm ở;link linked=liên kết;load loaded=nạp;look looking=nhìn, tìm;lose lost losing=mất;make makes made=làm, tạo ra;malfunction malfunctions=gặp trục trặc;manipulate manipulated=thao tác, xử lý;manufacture manufacturing=sản xuất;maximize=tăng đến mức tối đa;mean means=có nghĩa là;measure measured=đo;memorize=ghi nhớ;mention mentioned=đề cập;merge merging=trộn, kết hợp;miss=bỏ lỡ;move moves=di chuyển;need=cần;offer offered offers=cung cấp;open=mở;operate operates operating=vận hành;overcome=khắc phục;pass=chuyển;paste=dán;perform=thực hiện;place placed=đặt;point=trỏ;possess possesses=có, sở hữu;prefer prefers=ưa thích hơn;print printed=in;process processed processes=xử lý;protect=bảo vệ;provide provides=cung cấp;put puts=đặt;read reads reading=đọc;recall=truy xuất lại;receive=nhận;record recorded recording=ghi;refer refers=đề cập, chỉ;reformat=định dạng lại;register registered registering=đăng ký, ghi nhận;remember=ghi nhớ;remove removed=loại bỏ, tháo ra;replace=thay thế;represent=biểu diễn;require required requiring=đòi hỏi, yêu cầu;retrieve=truy xuất;retype retyped=gõ lại;reverse=đảo ngược;revolutionize revolutionized=tạo thay đổi mang tính cách mạng;rewrite rewritten=viết lại;run=chạy chương trình;save saves=tiết kiệm, lưu;scan scanned=quét;search=tìm kiếm;see sees=nhìn thấy;seek=tìm kiếm;sell=bán;send sent=gửi;set=đặt, thiết lập;show shown shows=hiển thị;spell=đánh vần, viết đúng chính tả;spin=quay;split splitting=chia tách;stand stands=đại diện khi đi cùng for;start started=khởi động;store stored stores storing=lưu trữ;study=học, nghiên cứu;supply supplied=cung cấp;support=hỗ trợ;switch switched=bật hoặc tắt theo từ đi kèm;take takes taking taken=lấy, thực hiện, mất thời gian;think=nghĩ;transfer transferring=truyền, chuyển;transform=biến đổi;translate translated translates=dịch;transmit transmitted=truyền đi;treat treating=xử lý;turn turned=bật, tắt theo từ đi kèm;typeset=sắp chữ;type typing=gõ phím;underline=gạch chân;understand=hiểu;update=cập nhật;use used uses using=sử dụng;wish wishing=mong muốn;work working=hoạt động, làm việc;write written=viết, ghi
a able=có thể;active=chủ động, đang hoạt động;analog=tương tự;anti-virus=chống vi-rút;antiglare=chống chói;appropriate=phù hợp;artificial=nhân tạo;automatic=tự động;available=có sẵn, khả dụng;average=trung bình;back-up=dự phòng;backing=dự trữ;basic=cơ bản;biannual=hai lần mỗi năm;bilingual=sử dụng hai ngôn ngữ;binary=nhị phân;bit-mapped=dạng ánh xạ bit;blue=xanh lam;bold=đậm;capable=có khả năng;central=trung tâm;certain=nhất định;colored=có màu;common=chung, phổ biến;comprehensive=toàn diện;concentric=đồng tâm;different=khác nhau;difficult=khó;digital=kỹ thuật số;digitized=đã số hóa;distinct=khác biệt;easier=dễ hơn;electrical=thuộc về điện;electronic=điện tử;enormous=rất lớn;equivalent=tương đương;extra=bổ sung;faster=nhanh hơn;first=đầu tiên;flatbed=dạng mặt phẳng;following=tiếp theo;foreign=nước ngoài;good=tốt;graphical=thuộc đồ họa;green=xanh lục;growing=ngày càng tăng;hard=cứng, khó;hexadecimal=thuộc hệ thập lục phân;high=cao;higher=cao hơn;high-level higher-level=bậc cao;immediate=tức thời;important=quan trọng;impossible=không thể;improper=không đúng cách;inexpensive=rẻ;internal=bên trong;irregular=bất thường;large=lớn;last=trước, cuối;logical=hợp lôgic;low-level=bậc thấp;lower=thấp hơn;main=chính;major=lớn, nghiêm trọng;mathematical=thuộc toán học;metallic=bằng kim loại;modern=hiện đại;necessary=cần thiết;new=mới;next=kế tiếp;object=đích;octal=thuộc hệ bát phân;optical=quang học;particular=cụ thể;peripheral=ngoại vi;permanent=lâu dài;personal=cá nhân;possible=có thể;primary=cơ bản, chính;programming=thuộc lập trình;protective=bảo vệ;punched=đã đục lỗ;random=ngẫu nhiên;real=thực sự;red=đỏ;regional=thuộc khu vực;related=có liên quan;relevant=phù hợp;removable=có thể tháo rời;resulting=thu được sau xử lý;retroactive=có hiệu lực hồi tố;reusable=có thể dùng lại;right=bên phải;rigid=cứng;rotating=đang quay;same=giống nhau;separate=riêng biệt;sequential=tuần tự;similar=tương tự;single=duy nhất, đơn lẻ;so-called=được gọi là;sophisticated=tinh vi, phức tạp;special=đặc biệt;standard=tiêu chuẩn;suitable=phù hợp;superior=vượt trội;temporary=tạm thời;text-based=dựa trên văn bản;third=thứ ba;traditional=truyền thống;trilingual=sử dụng ba ngôn ngữ;true=thực sự;typical=điển hình;various=nhiều loại khác nhau;visual=thuộc hình ảnh;word-processing=soạn thảo văn bản
r already=đã;also=cũng;always=luôn luôn;approximately=xấp xỉ;automatically=một cách tự động;better=tốt hơn;clearly=rõ ràng;directly=trực tiếp;down=xuống dưới;easily=dễ dàng;essentially=chủ yếu;even=thậm chí;ever=từng;exactly=chính xác;generally=nhìn chung;just=chỉ, vừa mới;least=ít nhất;less=ít hơn;more=nhiều hơn;most=hầu hết, nhất;not=không;now=bây giờ;off=tắt, rời;offline=ngoại tuyến;often=thường;once=một khi, một lần;only=chỉ;quickly=nhanh chóng;rapidly=rất nhanh;readily=dễ dàng;regularly=thường xuyên;repeatedly=nhiều lần;sometimes=đôi khi;still=vẫn;then=sau đó;today=ngày nay;twice=gấp đôi;up=lên, tiểu từ đi với động từ;usually=thường;very=rất
p across=ngang qua;after=sau;around=xung quanh, khắp;as=như, với tư cách;at=tại, ở mức;before=trước;below=bên dưới;beneath=phía dưới;between=giữa;beyond=vượt trên;by=bởi, bằng cách;during=trong suốt;for=cho, để;from=từ;in=trong;inside=bên trong;instead=thay vào đó;into=vào, thành;of=của;on=trên;over=so với, phía trên;per=mỗi;than=so với;through=thông qua;to=đến, để, hoặc đánh dấu động từ nguyên mẫu;under=ở dưới;with=với;within=trong phạm vi;without=không có
c and=và;because=bởi vì;but=nhưng;if=nếu;or=hoặc;so=vì vậy, để;that=rằng, mà;when=khi;where=nơi mà;which=nào, mà
d a an=một, dùng với danh từ đếm được số ít chưa xác định;the=đánh dấu đối tượng xác định;all=tất cả;another=một cái khác;any=bất kỳ;both=cả hai;each=mỗi;either=một trong hai;enough=đủ;few=ít, một vài;many=nhiều, đi với danh từ đếm được;much=nhiều, đi với danh từ không đếm được;no=không có;other=khác;some=một số;such=như vậy;this=này;these=những cái này;those=những cái kia;their=của họ, của chúng;its=của nó;our=của chúng ta;your=của bạn;my=của tôi;own=riêng;her=của cô ấy;his=của anh ấy
t he=anh ấy;she=cô ấy;it=nó, thay cho sự vật vừa nêu;they=họ, chúng;we=chúng ta;you=bạn;someone=ai đó;what=cái gì, điều mà;how=như thế nào;there=có trong cấu trúc there is hoặc there are
b be is are was were been=là, thì, ở hoặc trợ động từ trong câu bị động;have has had=có hoặc trợ động từ của thì hoàn thành;can=có thể;cannot=không thể;may=có thể;must=phải;should=nên;will=sẽ;what's=viết tắt của what is trong câu hỏi;she's=viết tắt của she is trong câu này
s one=một;two=hai;three=ba;four=bốn;eight=tám;million=triệu
x cpu=Central Processing Unit · bộ xử lý trung tâm;ram=Random Access Memory · bộ nhớ truy cập ngẫu nhiên;rom=Read Only Memory · bộ nhớ chỉ đọc;cd-rom=Compact Disc Read Only Memory · đĩa quang chỉ đọc;lcd=Liquid Crystal Display · màn hình tinh thể lỏng;vdu=Visual Display Unit · thiết bị hiển thị;pc pcs=Personal Computer · máy tính cá nhân;os=Operating System · hệ điều hành;lan lans=Local Area Network · mạng cục bộ;cad=Computer-Aided Design · thiết kế có máy tính hỗ trợ;cae=Computer-Aided Engineering · kỹ thuật có máy tính hỗ trợ;cam=Computer-Aided Manufacturing · sản xuất có máy tính hỗ trợ;wysiwyg=What You See Is What You Get · bản in trông như nội dung trên màn hình;kb=kilobyte;mb=megabyte;gb=gigabyte;mhz=megahertz;ms=mili giây;mpy=lệnh nhân;sub=lệnh trừ;v-ing=dạng động từ thêm đuôi -ing
l bill gates=tên riêng trong câu về Microsoft;microsoft=tên công ty phần mềm;c cobol fortran pascal=tên ngôn ngữ lập trình;ibm ibm's=tên công ty IBM;pennsylvania=tên riêng trong University of Pennsylvania;tour france=tên riêng trong giải đua Tour de France
a total=tổng cộng;underlying=làm nền tảng cho
p like=giống như
x e g=thành phần của e.g. · ví dụ như;firm ware=trong firm ware, chỉ phần sụn;s=dấu chỉ thập niên sau năm;chrome=phần từ chỉ màu sắc;imal=phần cuối của tên hệ đếm;de=thành phần tên riêng Tour de France
n field fields=trường dữ liệu, lĩnh vực;employee employee's=nhân viên;commission=hoa hồng;performance=hiệu năng;board=bảng mạch;centre=trung tâm;component components=thành phần;button buttons=nút bấm;item items=mục;desktop=mặt bàn, màn hình nền;arrow=mũi tên;speaker speakers=loa;gun guns=súng phóng;entertainment=giải trí;training=đào tạo;employment=việc làm;length=độ dài, thời gian;music=âm nhạc;capabilities=các khả năng;approach=phương pháp, cách tiếp cận;business=doanh nghiệp;copy=bản sao;name=tên;age=tuổi;salary=lương;manager=trình quản lý;multimedia=đa phương tiện;picture=hình ảnh;tube=ống;ray=tia;cathode=catốt;movement movements=chuyển động;speech=giọng nói;soundboard=bo mạch âm thanh;circuit circuits=mạch;nerve=thần kinh;element=phần tử;piece=mẩu, phần;home=nhà
v consist consists=gồm có;run runs=chạy;look looks=nhìn, trông giống;plug plugs=cắm, kết nối;slide=trượt;point points=trỏ;use used=sử dụng;determine determined=quyết định, xác định;enter entered=nhập vào;collect collected=tập hợp;organize=tổ chức;consult=tra cứu;contain containing=chứa;share=chia sẻ;help helps=giúp;load=nạp;update updated=cập nhật;become=trở thành;mimic mimics=bắt chước;create created=tạo ra;deliver delivering=truyền, cung cấp;hold holds=lưu giữ
a secondary=thứ cấp;palm-sized=vừa lòng bàn tay;smaller=nhỏ hơn;portable=xách tay;flat=phẳng;liquid-crystal=tinh thể lỏng;old=cũ;popular=phổ biến;instant=tức thời
x alu=Arithmetic Logic Unit · bộ số học và logic;vga=Video Graphics Array · chuẩn hiển thị;i-bar=vạch chữ I;tv=máy thu hình
r partly=một phần;typically=thông thường;slightly=hơi;widely=rộng rãi;thus=do đó;horizontally=theo chiều ngang;vertically=theo chiều dọc;together=cùng nhau;mainly=chủ yếu
p until=cho đến khi;via=qua, thông qua;about=về
b might could=có thể
d several=một số
n monitor monitors monitor's=màn hình;pack=bộ, gói;array=mảng;back=phía sau
v want wanted=muốn;select=chọn;control controlled=điều khiển;get got=có được
t ones=thay thế cho danh từ số nhiều đã nhắc đến
b you've=dạng rút gọn của you have
x i=chữ i trong i.e., nghĩa là “tức là”
`.trim().split('\n')
const phraseNotes=`
stand for|viết tắt của|Trong câu hỏi có “does”, giữ “stand” ở dạng nguyên mẫu. Câu trả lời với chủ ngữ số ít dùng “stands for”.
stands for|là viết tắt của|Cụm này nối chữ viết tắt với tên đầy đủ. Chữ s đi với chủ ngữ số ít.
how many|bao nhiêu|Theo sau là danh từ đếm được số nhiều. Khi có thêm “What are they?”, cần nêu cả số lượng lẫn tên từng phần.
what's|là gì|Đây là dạng rút gọn của “what is”. Khi gặp “the function of”, hãy nêu nhiệm vụ của bộ phận được hỏi.
the function of|chức năng của|Sau “of” là bộ phận được hỏi. Câu trả lời nên diễn tả nhiệm vụ của nó bằng động từ.
make a list|liệt kê|Dùng với “of” để chỉ nhóm đối tượng cần kể tên.
known as|được gọi là|Dùng dạng bị động của “know” với “as” để giới thiệu một tên gọi khác.
called|được gọi là|Trong mẫu “is called”, phần sau thường là tên gọi hoặc thuật ngữ cần định nghĩa.
switched off|bị tắt|Động từ chính là switch off. Trong câu bị động, thiết bị bị tắt đứng làm chủ ngữ.
turned off|bị tắt|“Turn off” chỉ thao tác tắt nguồn. Trong “is turned off”, thiết bị là đối tượng chịu tác động.
used to|được dùng để|Khi có “is/are” phía trước và động từ nguyên mẫu phía sau, cụm này nêu công dụng của thiết bị.
look like|trông giống, có hình dạng thế nào|Sau “like” là thứ được đem ra so sánh. Câu hỏi về con trỏ yêu cầu mô tả hình dạng.
based on|dựa trên|“Based” đi với giới từ “on” để nêu nền tảng cho hệ thống.
superior to|vượt trội so với|Tính từ “superior” đi với “to” để dẫn đối tượng được so sánh.
in your own words|bằng lời của bạn|Yêu cầu tự diễn đạt lại định nghĩa, giữ nguyên ý chính của thuật ngữ.
peripherals|thiết bị ngoại vi|Dạng số nhiều của peripheral khi dùng như danh từ. Trong “peripheral devices”, peripheral bổ nghĩa cho devices.
control unit|bộ điều khiển|“Unit” là danh từ chính. “Control” nêu chức năng điều khiển, khác với “processor” chỉ toàn bộ bộ xử lý.
central processing unit|bộ xử lý trung tâm|Tên đầy đủ của CPU. “Processing” diễn tả chức năng xử lý và “central” chỉ vai trò trung tâm.
main memory|bộ nhớ chính|“Memory” là danh từ chính. Bài đọc còn dùng “internal memory” để chỉ bộ nhớ bên trong.
storage memory|bộ nhớ lưu trữ|Đối chiếu với bộ nhớ chính trong bài về dữ liệu lưu trên đĩa.
hard disk|đĩa cứng|“Hard” mô tả loại đĩa. Trong “hard disk capacity”, danh từ chính là “capacity”, tức dung lượng.
hard disks|các đĩa cứng|Dạng số nhiều của hard disk. Khi so sánh với đĩa mềm, chú ý cụm “advantages over”.
floppy disk|đĩa mềm|“Floppy” bổ nghĩa cho “disk”. Bài đọc còn dùng “floppies” để gọi tắt các đĩa mềm.
floppy disks|các đĩa mềm|“Disks” ở số nhiều nên động từ bị động hiện tại thường bắt đầu bằng “are”.
floppies|các đĩa mềm|Dạng số nhiều của “floppy” dùng thay cho “floppy disks”. Đuôi y đổi thành ies.
refresh rate|tốc độ làm tươi|“Rate” chỉ số lần trong một đơn vị thời gian. Trong câu hỏi này, cần tìm đơn vị đo tần số.
data transfer rate|tốc độ truyền dữ liệu|“Rate” là danh từ chính. Đây là lượng dữ liệu truyền trong một đơn vị thời gian, khác với thời gian tìm dữ liệu.
word processor|trình xử lý văn bản|Cả cụm gọi tên một phần mềm. “Processor” đứng riêng trong bài về CPU lại chỉ bộ xử lý.
word processors|các trình xử lý văn bản|Từ “word” xác định loại phần mềm. Các tính năng như tìm và thay thế thuộc nhóm này.
operating system|hệ điều hành|“Operating” bổ nghĩa cho “system”. Hệ điều hành quản lý tài nguyên phần cứng và phần mềm.
storage capacity|dung lượng lưu trữ|Chỉ lượng dữ liệu có thể lưu, khác với tốc độ đọc hoặc truyền dữ liệu.
by adding|bằng cách thêm|Sau giới từ “by”, động từ chỉ cách thức thực hiện có dạng V-ing.
to avoid|để tránh|“To” nêu mục đích. Động từ sau “avoid” có dạng V-ing như trong “avoid losing data”.
is run|được chạy|“Run” có dạng phân từ cũng là “run”. Chủ ngữ ở đây là chương trình được thực thi.
are used|được dùng|Chủ ngữ số nhiều đi với “are” và phân từ “used”. Theo sau có thể là “by” chỉ người dùng hoặc “to” chỉ mục đích.
pass on|chuyển tiếp|Trong bị động, chuyển “pass” sang “passed” và giữ tiểu từ “on”.
address bus|bus địa chỉ|“Address” cho biết loại thông tin được truyền trên bus. So sánh với “data bus” mang dữ liệu.
data bus|bus dữ liệu|Đường truyền dữ liệu giữa các bộ phận. Trong câu lấy dữ liệu từ bộ nhớ, “along” chỉ đường đi.
machine code|mã máy|“Machine” bổ nghĩa cho “code”. Đây là dạng mã mà máy tính có thể hiểu trực tiếp.
computer science|khoa học máy tính|Tên ngành học. “Major in” đi trước cụm này có nghĩa là học chuyên ngành.
one of|một trong số|Danh từ chỉ nhóm sau “one of the” ở số nhiều, còn chủ ngữ “one” vẫn ở số ít.
at once|cùng một lúc|Khi nói về nhiều đầu ghi, cụm này diễn tả chúng hoạt động đồng thời.
deal with|xử lý|Quá khứ và phân từ của “deal” là “dealt”. Vẫn giữ “with” trong cấu trúc bị động.
in order to|để, nhằm|Cụm này giới thiệu mục đích và theo sau là động từ nguyên mẫu.
as distinct from|phân biệt với|Cụm này tách hai khái niệm, giúp làm rõ bộ nhớ chính khác với bộ nhớ lưu trữ trên đĩa.
random access|truy cập ngẫu nhiên|Có thể truy cập một vị trí mà không cần duyệt lần lượt các vị trí trước nó.
read only memory|bộ nhớ chỉ đọc|Ba từ tạo thành tên đầy đủ của ROM. “Read only” bổ nghĩa cho “memory”.
depends on|phụ thuộc vào|“Depend” đi với “on”. Đuôi s hòa hợp với chủ ngữ số ít như “the size” hoặc “the transfer rate”.
face down|úp mặt xuống|Trong câu về máy quét, mặt chứa hình ảnh được đặt hướng xuống mặt kính.
as a result|do đó, kết quả là|Cụm nối dùng để chuyển từ nguyên nhân sang hệ quả.
by means of|bằng, thông qua|Danh từ sau “of” chỉ công cụ hoặc phương pháp được dùng để thực hiện hành động.
is divided|được chia|“Is” kết hợp với phân từ “divided”. Sau “into” là các phần được tạo thành.
have access to|có quyền truy cập vào|“Access” là danh từ trong cụm này. Khi dùng làm động từ, access nhận tân ngữ trực tiếp.
from scratch|từ đầu|Trong câu về sửa văn bản, cụm này nhấn mạnh việc phải gõ lại toàn bộ.
user interface|giao diện người dùng|“Interface” là phần giao tiếp giữa người dùng và hệ thống. “User” xác định đối tượng sử dụng.
access time|thời gian truy cập|Trong bài về ổ đĩa, đây là thời gian để đầu đọc hoặc ghi tìm được bản ghi cần thiết.
data|dữ liệu|Trong các câu bị động ở đề này, “data” thường được dùng như danh từ không đếm được với “is”.
cache|bộ nhớ đệm|Bài đọc mô tả việc dành một phần RAM để lưu thông tin ứng dụng dùng nhiều lần.
memory|bộ nhớ|Xem từ đứng trước để xác định loại bộ nhớ, chẳng hạn “main memory” là bộ nhớ chính.
registers|các thanh ghi|Danh từ số nhiều trong bài về CPU, khác với động từ “register” mang nghĩa đăng ký hoặc ghi nhận.
e.g.|ví dụ|Dẫn một hoặc nhiều ví dụ cho khái niệm vừa nhắc đến.
how is|bằng cách nào|Trong câu hỏi bị động, “is” đứng trước chủ ngữ và phân từ quá khứ đứng sau chủ ngữ. Câu hỏi này yêu cầu nêu cách kết nối.
there are|có|Dùng để giới thiệu nhiều đối tượng. Khi đặt câu hỏi, đảo “are” lên trước “there”.
how the|cách mà|“How” dẫn mệnh đề nêu cách một đối tượng hoạt động. Giữ trật tự chủ ngữ rồi đến động từ trong mệnh đề này.
used by|được sử dụng bởi|Sau “by” là người hoặc vật sử dụng. Đừng nhầm với “used to” theo sau bởi động từ chỉ công dụng.
stored in|được lưu trong|“In” đi với vùng chứa thông tin, chẳng hạn một vùng nhớ. Bài đọc thường dùng “on” khi ghi dữ liệu lên đĩa.
stored on|được lưu trên|“On” giới thiệu vật mang tin như đĩa. Đọc cả cụm để phân biệt nơi lưu và nơi nạp dữ liệu khi chạy ứng dụng.
loaded into|được nạp vào|“Into” chỉ đích đến của thao tác nạp. Trong bài về phần mềm, đích đến thường là RAM.
advantages over|ưu điểm so với|Theo sau “over” là đối tượng được đem ra đối chiếu. Khi trả lời, nêu điểm hơn của đối tượng đứng trước.
is called|được gọi là|Cấu trúc bị động dùng để đặt tên cho một khái niệm. Trong câu hỏi “What is … called?”, cần đưa ra thuật ngữ tương ứng.
is also called|còn được gọi là|Từ “also” đứng giữa trợ động từ và phân từ quá khứ để giới thiệu một tên khác.
firm ware|phần sụn|Trong câu hỏi gốc hai phần được viết rời. Cách viết liền thường gặp là firmware.
word processing|xử lý văn bản|“Word” cho biết loại nội dung được xử lý. Khi cả cụm bổ nghĩa cho “programs”, bài đọc dùng dấu gạch nối.
input devices|thiết bị nhập|“Input” cho biết chiều dữ liệu đi vào máy tính. Phân biệt với “output devices” là thiết bị xuất.
output devices|thiết bị xuất|Thiết bị đưa kết quả từ máy tính ra ngoài. Trong cụm này “devices” là danh từ chính.
in the form of|dưới dạng|Cụm sau “of” cho biết hình thức biểu diễn của thông tin hoặc dữ liệu.
in the event of|trong trường hợp|Cụm này giới thiệu tình huống có thể xảy ra và theo sau là một danh từ hoặc cụm danh từ.
each call|mỗi cuộc gọi|“Each” đi cùng danh từ số ít nên khi chuyển sang bị động hiện tại, trợ động từ cần ở số ít.
by computers|bằng máy tính|Cụm đứng sau động từ bị động cho biết đối tượng thực hiện hành động. Động từ vẫn hòa hợp với chủ ngữ ở đầu câu.
consists of|bao gồm|Cụm này liệt kê những thành phần tạo nên một hệ thống. Sau “of” là các danh từ chỉ thành phần.
are made up of|được tạo thành từ|Cụm bị động này giới thiệu những yếu tố cấu thành đối tượng ở đầu câu.
for example|ví dụ|Báo hiệu các trường hợp cụ thể của nội dung vừa trình bày.
e.g.|ví dụ|Viết tắt dùng để đưa ra ví dụ cụ thể cho nội dung ngay trước đó.
`.trim().split('\n').map(line=>line.split('|'))
const usageVi=`
“Nerve centre” là cách ví CPU với trung tâm điều khiển. Từ “or” ở cuối giới thiệu tên viết tắt của cùng một bộ phận.
Sau “consists” cần có “of”. Dấu hai chấm mở đầu danh sách ba bộ phận nên không cần dịch riêng từ “là” bằng “is”.
Chủ ngữ “the microprocessor” dùng chung cho “looks for” và “transfers”. “It” trong “looks for it” chỉ ứng dụng vừa được chạy.
Cụm bị động trong bài là “is partly determined by”. Trạng từ “partly” nằm giữa “is” và phân từ “determined” để chỉ mức độ.
“Palm-sized” là tính từ ghép đứng trước “device”. “Slightly” bổ nghĩa cho “smaller” để thể hiện chênh lệch nhỏ về kích thước.
“Is designed to” nêu mục đích thiết kế. Trong câu nói về chuột trượt, “desktop” là mặt bàn vật lý.
“Mice” là số nhiều của “mouse”. Cụm “if not impossible” nhấn mạnh một số thao tác bằng bàn phím có thể khó đến mức không làm được.
“Are used to select” nêu công dụng. Trong “at which the mouse points”, giới từ “at” đi với “point” và “which” thay cho “items”.
“Are made up of” nêu những phần cấu thành hình ảnh. “Also called” bổ sung một tên gọi khác cho các điểm đó.
“Both … and …” nối hai trạng từ chỉ phương ngang và dọc. Động từ chính đi theo “the total number” ở số ít.
Từ “that” thay cho “the cathode ray tube” để tránh lặp lại cả cụm. “Similar” đi với giới từ “to”.
Cả cụm “What we see on the screen” làm chủ ngữ. “Created” và “stored” dùng chung trợ động từ “is”.
“There are” giới thiệu ba ống phóng electron. Cụm “at the back of” chỉ vị trí ở phía sau.
“Known as” giới thiệu tên gọi của bảng mạch. “Which” nối phần giải thích về cách bảng mạch cắm vào bo mạch chủ.
“Instead of” đứng trước một danh từ để nêu bộ phận được thay thế. “Flat” và “liquid-crystal” cùng mô tả màn hình.
Sau “can”, ba động từ “store”, “organize” và “retrieve” đều ở dạng nguyên mẫu. “Related” mô tả mối liên hệ giữa các thông tin.
“Is entered” là bị động vì thông tin được người dùng nhập vào. “Via” cho biết thông tin được nhập thông qua các trường.
“Each field” là số ít nên dùng “holds”. Sang vế sau, “the fields” là số nhiều nên dùng “are collected”.
Sau “might”, dùng “consist of” ở dạng nguyên mẫu. “Which” thay cho các trường thông tin được liệt kê ngay sau đó.
“Can easily be updated” có dạng can + trạng từ + be + phân từ. “Ones” thay cho “records” để tránh lặp lại danh từ.
“Look up” trong cơ sở dữ liệu nghĩa là tra cứu. “Containing” bổ nghĩa cho các bản ghi có chứa thông tin cần tìm.
“Much” đứng trước “faster” để nhấn mạnh mức chênh lệch. “Than” dẫn hệ thống được dùng làm mốc so sánh.
Cấu trúc “If you wanted … you could …” nêu một tình huống giả định. “But not” lược bỏ phần nói về hành động chia sẻ đã xuất hiện ở trước.
Trong “helps you control”, động từ sau “you” ở dạng nguyên mẫu. Cụm “you have” bổ nghĩa cho “the data”.
“Until now” chỉ khoảng thời gian kéo dài đến hiện tại. “Have been used” là dạng bị động của thì hiện tại hoàn thành.
“Component” là thành phần của một tổng thể. Cụm sau “of” cho biết âm thanh là một phần của quá trình nào.
“The most popular” là dạng so sánh nhất. Sau “of”, động từ “deliver” chuyển thành “delivering”.
“Just connect” là lời hướng dẫn trực tiếp. “You’ve got” diễn tả những khả năng người dùng có ngay sau khi kết nối loa.
“Looks like” tả hình dáng của con trỏ. “It” ở vế sau vẫn chỉ con trỏ, còn “mimics” diễn tả việc mô phỏng chuyển động chuột.
“I.e.” giới thiệu lời giải thích cho “temporary”. Hai cụm “is lost” và “is turned off” đều là dạng bị động.
“Has become” nối một thay đổi trong quá khứ với kết quả hiện tại. Phần trong ngoặc giải thích VGA là viết tắt của cụm từ nào.
“Mice” là số nhiều nên dùng “are”. Mẫu “load … into …” nêu tài liệu cần nạp trước rồi đến chương trình nhận tài liệu.
“Widely” nằm giữa “are” và “used” để chỉ mức độ phổ biến. Cụm sau “in” nêu phạm vi sử dụng chuột.
`.trim().split('\n')
const categories={
 n:['Danh từ','Chỉ một đối tượng hoặc khái niệm. Khi hai danh từ đứng liền nhau, từ trước thường bổ nghĩa cho từ sau.'],
 v:['Động từ','Diễn tả hành động hoặc trạng thái. Xem chủ ngữ và trợ động từ phía trước để phân biệt chủ động với bị động.'],
 a:['Tính từ','Dùng để mô tả đặc điểm. Trong cụm danh từ tiếng Anh, tính từ thường đứng trước danh từ mà nó bổ nghĩa.'],
 r:['Trạng từ','Bổ sung thông tin về cách thức, thời gian hoặc mức độ cho từ hoặc cụm từ đi cùng.'],
 p:['Giới từ','Nối các thành phần trong câu. Nghĩa cụ thể phụ thuộc vào từ đứng trước và cụm từ đứng sau.'],
 c:['Từ nối','Liên kết các từ, cụm từ hoặc mệnh đề. Hãy đọc cả hai vế để xác định quan hệ giữa chúng.'],
 d:['Từ hạn định','Giúp xác định đối tượng, số lượng hoặc quan hệ sở hữu của danh từ đi kèm.'],
 t:['Đại từ / từ hỏi','Dựa vào phần còn lại của câu để xác định đối tượng được nhắc tới hoặc thông tin cần trả lời.'],
 b:['Động từ / trợ động từ','Đọc cùng động từ tiếp theo để xác định thời, thể hoặc ý nghĩa tình thái.'],
 s:['Số từ','Diễn tả số lượng. Chú ý đơn vị và danh từ đi kèm khi dịch số liệu.'],
 l:['Tên riêng','Thường giữ nguyên tên khi dịch và chú ý cách viết hoa trong câu gốc.'],
 x:['Ký hiệu / dạng viết gọn','Đọc cả cụm để nhận ra tên đầy đủ hoặc ý nghĩa của ký hiệu trong bài.']
}
const lex=new Map()
for(const line of gloss){
 const pos=line[0]
 for(const pair of line.slice(2).split(';')){
  const [variants,vi]=pair.split('=')
  const forms=variants.split(' ')
  for(const term of forms){
   const entries=lex.get(term)||[]
   if(!entries.some(e=>e.pos===pos)){
    const root='nvb'.includes(pos)&&forms.length>1&&forms[0]!=='might'?forms[0]:term
    entries.push({pos,vi,root})
    lex.set(term,entries)
   }
  }
 }
}
const normalize=t=>t.toLowerCase().replaceAll('’',"'")
const phrases=[...phraseNotes,...words.map(w=>[w.en,w.vi,''])].map(([term,meaning,note])=>({
 term:normalize(term),meaning,note
})).sort((a,b)=>b.term.length-a.term.length)
const inMock=()=>view==='test'&&run?.k==='mock'
const languageEnabled=()=>view==='study'||inMock()
const translated=k=>k[0]==='e'?Q[k].a:k[0]==='v'?Q[k].q:k.startsWith('gI')?Q[k].q.match(/\(([^)]+)\)/)?.[1]:vietnamese[k]
function partsOf(k){
 const text=Q[k].q,parts=[]
 if(k[0]==='v'){
  const j=(Number(k.slice(1))-1)*2
  let start=0
  aligned[j].forEach((term,i)=>{
   const at=text.indexOf(term,start)
   if(at<0)return
   parts.push({term,at,en:aligned[j+1][i]})
   start=at+term.length
  })
 }else{
  const prompt=k.startsWith('gI')?text.split('  (')[0]:text
  for(const m of prompt.matchAll(/e\.g\.|[a-z]+(?:[-’'][a-z]+)*/gi))
   parts.push({term:m[0],at:m.index})
 }
 return parts
}
function marked(text,parts,render){
 let i=0,out=''
 parts.forEach((p,n)=>{
  out+=esc(text.slice(i,p.at))+render(p,n)
  i=p.at+p.term.length
 })
 return out+esc(text.slice(i))
}
function label(k,shown){
 if(k[0]==='e')return shown?'Ẩn bản dịch mẫu':'Xem bản dịch mẫu'
 return shown?'Ẩn tiếng Việt':'Hiện tiếng Việt'
}
function prompt(k,text){
 if(!languageEnabled())return '<p class="prompt">'+esc(text)+'</p>'
 const original=k[0]==='v'
 // The preposition exercises include a Vietnamese clue in the source prompt.
 const shown=original||(view==='study'&&k.startsWith('gI'))
 const tools='<div class="lang-tools"><button type="button" class="lang-toggle" aria-expanded="'+shown+'" aria-controls="vi-'+k+'" onclick="mockHelp.toggle(this)">'+icon('translate')+'<span>'+label(k,shown)+'</span></button>'+
 '<button type="button" class="lex-toggle" aria-pressed="false" onclick="mockHelp.lookup(this)">'+icon('book')+'Tra từ</button></div>'
 const source=k.startsWith('gI')?text.split('  (')[0]:text
 return '<div class="language" data-q="'+k+'">'+tools+
 '<p class="prompt source"'+(original?' id="vi-'+k+'"':'')+'>'+esc(source)+'</p>'+
 '<div class="lex-hint" hidden>Chạm vào '+(original?'cụm tiếng Việt':'từ trong câu')+' để xem nghĩa và cách dùng.</div>'+
 (original?'':'<div class="vi-line" id="vi-'+k+'"'+(shown?'':' hidden')+'><strong>'+(k[0]==='e'?'Bản dịch mẫu':'Nghĩa tham khảo')+'</strong><p>'+esc(translated(k))+'</p></div>')+'</div>'
}
function toggle(el){
 if(!languageEnabled())return
 const host=el.closest('.language'),k=host.dataset.q,vi=$('#vi-'+k)
 const show=vi.hidden
 if(!show&&k[0]==='v')setLookup(host,false)
 vi.hidden=!show
 el.setAttribute('aria-expanded',String(show))
 el.querySelector('span').textContent=label(k,show)
}
function setLookup(host,on){
 const k=host.dataset.q,source=host.querySelector('.source')
 if(on&&source.hidden)toggle(host.querySelector('.lang-toggle'))
 const text=k.startsWith('gI')?Q[k].q.split('  (')[0]:Q[k].q
 source.innerHTML=on?marked(text,partsOf(k),(p,i)=>'<button type="button" class="lex-word" onclick="mockHelp.explain(this,'+i+')">'+esc(p.term)+'</button>'):esc(text)
 host.querySelector('.lex-toggle').setAttribute('aria-pressed',String(on))
 host.querySelector('.lex-hint').hidden=!on
}
function lookup(el){
 if(languageEnabled())setLookup(el.closest('.language'),el.getAttribute('aria-pressed')!=='true')
}
function phraseAt(text,p){
 const full=normalize(text)
 for(const entry of phrases){
  let at=full.indexOf(entry.term)
  while(at!==-1&&at<=p.at){
   const end=at+entry.term.length
   if(end>=p.at+p.term.length&&!/[a-z]/.test(full[at-1]||'')&&!/[a-z]/.test(full[end]||''))return {...entry,at,term:text.slice(at,end)}
   at=full.indexOf(entry.term,at+1)
  }
 }
}
function usage(term,e){
 const word=normalize(term),root=e.root
 if(word.endsWith("'s"))return 'Đuôi ’s thể hiện quan hệ sở hữu. Đọc cùng danh từ ngay sau để xác định thứ thuộc về đối tượng này.'
 if(root==='be')return 'Khi đi với phân từ quá khứ trong câu bị động, dạng của “be” thể hiện thì và sự hòa hợp với chủ ngữ.'
 if(root==='have')return 'Khi đứng trước phân từ quá khứ, đây có thể là trợ động từ của thì hoàn thành. Khi đứng trước một danh từ, nó thường chỉ sự sở hữu.'
 if(root===word)return categories[e.pos][1]
 if(e.pos==='n')return word.endsWith("'s")?'Dạng sở hữu của “'+root+'”. Danh từ phía sau chỉ đối tượng thuộc về '+root+'.':'Dạng số nhiều của “'+root+'”. Khi làm chủ ngữ, cụm này thường đi với động từ số nhiều.'
 if(word.endsWith('ing'))return 'Dạng V-ing của “'+root+'”. Sau giới từ, dạng này thường diễn tả một hoạt động.'
 if(word.endsWith('s'))return 'Dạng ngôi thứ ba số ít của “'+root+'” trong thì hiện tại đơn.'
 return 'Dạng biến đổi của “'+root+'”. Khi đứng sau am, is, are, was hoặc were trong cấu trúc bị động, từ này là phân từ quá khứ.'
}
const wordRe=/[a-z]+(?:[-’'][a-z]+)*/gi
function wordInfo(term){
 const word=normalize(term)
 if(word==='e.g.')return '<p><b>e.g.</b> · Ví dụ như. Cụm viết tắt dùng để dẫn ví dụ.</p>'
 return (lex.get(word)||[]).map(e=>'<div class="lex-entry"><small>'+categories[e.pos][0]+(e.root!==word?' · '+esc(e.root):'')+'</small><strong>'+esc(e.vi)+'</strong><p>'+esc(usage(term,e))+'</p></div>').join('')
}
function example(k,term){
 if(term.length<3||['the','and','for','are','was','were','from','that','but','which','this','you','can','with','into'].includes(term))return ''
 const other=keys.find(id=>id!==k&&id[0]==='e'&&normalize(Q[id].q).match(wordRe)?.includes(term))
 if(!other)return ''
 const q=Q[other]
 return '<details class="lex-more"><summary>Ví dụ khác trong tài liệu</summary><p>'+marked(q.q,partsOf(other),p=>normalize(p.term)===term?'<mark>'+esc(p.term)+'</mark>':esc(p.term))+'</p><p>'+esc(q.a)+'</p><small>'+esc(q.src)+'</small></details>'
}
function explanation(k,p){
 const q=Q[k],isVi=!!p.en
 const phrase=isVi?null:phraseAt(q.q,p)
 const hit=phrase||p,eng=p.en||p.term
 const context=marked(q.q,[hit],part=>'<mark>'+esc(part.term)+'</mark>')
 const enTerms=normalize(eng).match(wordRe)||[]
 const info=isVi?[...new Set(enTerms)].filter(w=>!(enTerms.length>1&&['the','a','an','is','of','are','to','and'].includes(w))).map(w=>{
  const x=lex.get(w)
  return x?'<p><b>'+esc(w)+'</b> · '+esc(x.map(e=>categories[e.pos][0].toLowerCase()+' · '+e.vi).join(' / '))+'</p>':''
 }).join(''):wordInfo(eng)
 const extra=isVi?usageVi[Number(k.slice(1))-1]:phrase?.note
 return '<div class="lex-result">'+(isVi||phrase?'<div class="lex-phrase"><small>'+(isVi?'Cách diễn đạt trong bài':'Nghĩa theo ngữ cảnh')+'</small><strong>'+esc(isVi?eng:phrase.term+' · '+phrase.meaning)+'</strong>'+(extra?'<p>'+esc(extra)+'</p>':'')+'</div>':'')+
 (isVi&&info&&!eng.startsWith('dấu ')?'<div class="lex-breakdown">'+info+'</div>':isVi?'':info)+
 '<div class="lex-context"><small>Câu đang ôn</small><p>'+context+'</p><small>'+esc(q.src)+'</small></div>'+
 (isVi?'':example(k,normalize(eng)))+'</div>'
}
// Store only a reference to the source. The English key identifies repeats
// across questions. A false value propagates removals through Firestore merges.
function entry(ref){
 if(typeof ref!=='string'||!/^([ogev][A-Z]?\d+):(\d{1,3}):[01]$/.test(ref))return
 const [k,i,kind]=ref.split(':')
 if(!Object.hasOwn(Q,k))return
 const p=partsOf(k)[i]
 if(!p||p.en?.startsWith('dấu '))return
 const phrase=kind==='1'&&!p.en?phraseAt(Q[k].q,p):null
 if(kind==='1'&&!phrase)return
 const en=p.en||phrase?.term||p.term
 const term=normalize(en),key=encodeURIComponent(term).replaceAll('.','%2E')
 const vi=p.en?p.term:phrase?.meaning||(term==='e.g.'?'ví dụ như':
  [...new Set((lex.get(term)||[]).map(e=>e.vi))].join(' / '))
 if(!vi)return
 return {en,vi,k,ref,p,pin:'pin:'+key,id:'rate:'+key}
}
function savedWords(vocab=state.vocab){
 const list=[]
 for(const [key,ref] of Object.entries(vocab)){
  if(!key.startsWith('pin:')||!ref)continue
  const w=entry(ref)
  if(w?.pin===key)list.push(w)
 }
 return list
}
function cleanPins(vocab){
 const out={}
 for(const w of savedWords(vocab||{})){
  out[w.pin]=w.ref
  if([1,-1].includes(vocab[w.id]))out[w.id]=vocab[w.id]
 }
 return out
}
function pinButton(w,phrase){
 const active=!!state.vocab[w.pin]
 const title=phrase?'cụm “'+esc(w.en)+'”':'từ'
 return '<button type="button" class="lex-pin '+(active?'done':'soft')+'" aria-pressed="'+active+'" onclick="mockHelp.pin(this,\''+w.ref+'\')">'+icon(active?'check':'save')+
  '<span>'+(active?'Đã lưu '+title+' · Bỏ lưu':'Lưu '+title)+'</span></button>'
}
function pin(el,ref){
 if(!languageEnabled())return
 const w=entry(ref)
 if(!w)return
 state.vocab[w.pin]=state.vocab[w.pin]?false:ref
 persist()
 el.outerHTML=pinButton(w,ref.endsWith(':1'))
 const status=modal.querySelector('.lex-status')
 status.textContent=state.vocab[w.pin]?'Đã thêm vào Từ vựng → Từ đã lưu.':'Đã bỏ lưu “'+w.en+'”.'
}
function explain(el,i){
 if(!languageEnabled())return
 const k=el.closest('.language').dataset.q,p=partsOf(k)[i]
 if(!p)return
 const word=entry(k+':'+i+':0'),phrase=entry(k+':'+i+':1')
 const tools=word?'<div class="lex-pins">'+pinButton(word,false)+
  (phrase&&phrase.pin!==word.pin?pinButton(phrase,true):'')+'</div><div class="lex-status" role="status"></div>':''
 pop(esc(p.term),tools+explanation(k,p),b('Quay lại câu hỏi','modal.close()','primary'))
 modal.scrollTop=0
}
// Tile identifiers distinguish duplicates for dragging. For checking, two
// copies of the same word count equally regardless of their original ID.
const feedback=new WeakSet()
function checkState(k){
 const t=board(k),{items}=tiles(k)
 const flags=t.used.map((id,pos)=>items[id].toLowerCase()===items[pos].toLowerCase())
 return {flags,correct:flags.filter(Boolean).length,remaining:items.length-t.used.length}
}
function checked(k){return inMock()&&joined(run,k)&&feedback.has(board(k))}
function checks(k){
 if(!inMock()||!joined(run,k))return ''
 const active=checked(k),t=board(k)
 const {correct,remaining}=checkState(k)
 const message=active?correct+' đúng · '+(t.used.length-correct)+' sai'+(remaining?' · Còn '+remaining+' mảnh':''):''
 return '<div class="position-tools"><button type="button" class="soft" aria-pressed="'+active+'" onclick="mockHelp.check(this)" '+(!t.used.length?'disabled':'')+'>'+icon('check')+'<span>'+(active?'Ẩn kết quả':'Kiểm tra vị trí')+'</span></button><span role="status">'+message+'</span></div>'
}
function check(el){
 if(!inMock())return
 const root=el.closest('.builder'),k=root.dataset.question
 if(!joined(run,k)||!board(k).used.length)return
 if(run.end&&Date.now()>=run.end)return finish(true)
 const t=board(k)
 if(feedback.has(t))feedback.delete(t)
 else feedback.add(t)
 root.outerHTML=tileMarkup(k)
 $('#edit'+k+' .position-tools button')?.focus({preventScroll:true})
}
function tileFeedback(k){
 if(!inMock()||!joined(run,k))return []
 if(!board(k).used.length)feedback.delete(board(k))
 return checked(k)?checkState(k).flags:[]
}
return {prompt,toggle,lookup,explain,pin,savedWords,cleanPins,context:w=>explanation(w.k,w.p),checks,check,tileFeedback}
})()
