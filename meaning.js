// Each row lists the meanings expected in one translation, in bank order.
// Semicolons separate ideas, slashes separate accepted phrases.
const concepts={}
function rules(prefix,lines){
 lines.trim().split('\n').forEach((s,i)=>concepts[prefix+(i+1)]=s.split(';').map(v=>v.split('/')))
}
rules('v',`
nerve centre/nerve center/brain/central part/core;microcomputer/computer/pc;central processing unit/cpu
three/3;main parts/sections/components/units/parts;control unit/cu;arithmetic logic/arithmetic and logic/alu;registers/register
user/run/launch/open/start;application/app/program;processor/cpu;look for/find/locate/search;secondary storage/storage device/disk/secondary memory;copy/copies/transfer/load/move;ram/random access memory
power/capability/strength;performance/efficiency;computer/pc;partly/in part/partially/one factor/to some extent;determine/depend/affect/influence/based on/decide/linked;speed/frequency;processor/cpu
typically/usually/generally/normally/common;mouse;palm/hand;smaller/smaller size/less than;pack of cards/deck of cards/pack of playing cards/deck of playing cards
mouse;design/made/meant/intended/built;slide/move/glide;desktop/desk/table/surface
mouse/mice;widely/common/often/frequently/popular;graphics/graphic/graphical;applications/app/programs/software;because/since/as/allow/enable;difficult/hard/challenging;impossible/cannot/can't;keyboard/keys
button/buttons;mouse;select/choose/pick/click;items/item/object/objects/option/options;point/hover/cursor/indicate
character/characters/letters/text;picture/pictures/images/image;screen/monitor/display;made up/consist/composed/formed/created/built/contain;dots/points/tiny spots;pixels/picture elements
number/count/total/quantity;pixels/picture elements;display/screen/monitor;horizontal/horizontally/across/width;vertical/vertically/height;resolution
cathode ray tube/crt;monitor/screen/display;similar/like/resembles/same as/alike;tv/television
see/shown/displayed/appears;screen/display/monitor;create/generate/produce/form;store/save/keep/held;ram/random access memory
color/colour;display/screen/monitor;three/3;electron guns/electron emitters;back/rear/behind;tube/crt
monitor/display;control/controlled/drive/manage;separate/dedicated/independent;board/card;display adaptor/display adapter/graphics card/video card;plug/connect/insert/attach;motherboard/mainboard/main board
portable computers/laptops/notebooks/portable pcs;flat;lcd/liquid crystal;instead of/rather than/replace/not;picture tube/crt/cathode ray tube
database/data base;store/save/keep;organize/organise/arrange/sort;retrieve/access/recover/get/find;large/lot of/much/vast/many;related/connected/relevant/associated;information/data;computer/pc
information/data;enter/input/add/insert/feed/put;database/data base;via/using/through/by/in/with;fields/field
field/fields;hold/store/contain/keep;separate/individual/single/one/distinct;information/data;collect/combine/group/gather/form/make up/together;record/records
record;employee/staff/worker;field/fields;name;address;telephone/phone;age;salary/pay/wage;employment/service/time/duration/years/how long
file/files;easy/easily/simple/simply;update/modify;change/edit/modify;field/fields;add/create/insert;records/record;delete/remove/erase;old/existing
feature/function/capability;database;automatically/automatic;look up/search/retrieve/locate;find/get/retrieve/locate;records/record;specific/particular/certain;information/data
computer/computerized/computerised/digital/electronic;database/data base;much faster/faster/quicker/more quickly/less time/more rapidly;consult/search/look up/retrieve/access;update/modify/edit;card index/index card/card file/card system
share/provide;employee/staff/worker;personal details/personal information/personal data;not/except/without/exclude/hide;commission;protect/secure/restrict;field
database manager/database management system/dbms;control/manage/oversee;data/information;home;library;business/company/enterprise/office
until now/so far/up to now/to date/thus far/until today;multimedia;application/applications/programs/software;used/applied/use;mainly/mostly/primarily/chiefly/largely;information;training/education;entertainment
sound/audio;important/vital/key/essential/crucial/significant/major/integral;component/part/element/aspect/role;multimedia
most popular/most common/most widely/most frequently/most usual;deliver/transmit/send/play/output/provide/transmission/delivery;audio/sound;hardware;soundboard/sound board/sound card/audio card/soundcard
connect/plug/attach;set of speakers/speakers/loudspeakers;sound/audio;music;voice/speech;instant/instantly/immediately/right away/at once
pointer/cursor;usually/often/typically/normally;arrow;i bar/i beam/vertical bar/letter i;imitates/mimic/follow/imitate/mirror/copy/track/reflect;movement/move/motion;mouse;desktop/desk/table
ram/random access memory;temporary/volatile/not permanent;information/data/contents;lost/lose/erase/disappear/clear/gone/vanish;turned off/switched off/shut down/powered off/power off/power is lost/shuts down/turn off/switch off
vga/video graphics array;standard/norm;color/colour;monitors/screens/displays/monitor
mouse/mice;used/use/allow/can;load/open/import;document/documents/files/file;program/application/software
mice/mouse;widely/commonly/frequently/often/popular;graphics/graphic/graphical;application/applications/program/programs/software
`)
rules('e',`
bộ nhớ chính/bộ nhớ trong;máy tính;gọi/tên;truy cập tức thời/truy xuất tức thời/truy cập ngay/truy cập nhanh/truy cập trực tiếp/truy xuất trực tiếp;phân biệt/khác/không giống;đĩa/đĩa lưu trữ
ram;viết tắt/tên đầy đủ/viết gọn;random access memory/bộ nhớ truy cập ngẫu nhiên/bộ nhớ truy xuất ngẫu nhiên;vùng làm việc/khu vực làm việc/nơi làm việc/không gian làm việc;bộ vi xử lý/vi xử lí/bộ xử lý/cpu;lưu/giữ/chứa;thông tin/dữ liệu;cần thiết/cần dùng/yêu cầu/cần
dành/chỉ định/phân bổ/trích/cấp/chọn/sử dụng/dùng;ram;bộ nhớ đệm/cache;thông tin/dữ liệu;ứng dụng/chương trình;nhiều lần/lặp đi lặp lại/thường xuyên/lặp lại
bộ nhớ đệm/cache;ram;nhanh/tăng tốc;tuy nhiên/nhưng/đòi hỏi/yêu cầu/cần;đủ;bộ nhớ trong/bộ nhớ nội;hoặc/hay;thẻ/card
hệ thống màu/hiển thị màu/màn hình màu/hệ màu;điểm ảnh/pixel;hỗn hợp/tổ hợp/kết hợp/pha/trộn/tạo thành/cấu thành;ba màu/3 màu;đỏ;lục/xanh lá/xanh lục;xanh dương/lam/xanh da trời/xanh biển
kích cỡ/kích thước/số màu/số lượng màu/độ lớn;palette/bảng màu;phụ thuộc/do/tùy/được quyết định;bộ điều hợp/card/bộ chuyển đổi/bộ thích ứng/cạc;đồ họa/màn hình/video;rời/riêng;chuyển/biến/đổi;bit;tín hiệu hình ảnh/tín hiệu thị giác/tín hiệu trực quan
bộ điều hợp/card/cạc/bộ chuyển đổi;đồ họa/màn hình;8 bit/tám bit;cho mỗi/trên mỗi/mỗi màu;tạo/hiển thị/sinh;16 7 triệu/16 7 triệu màu/16777216/2³/2 3;màu
máy quét phẳng/máy scan phẳng/máy quét mặt phẳng/máy quét dạng phẳng;giấy/tờ;ảnh/hình;úp/hướng xuống/quay xuống;kính;photocopy/photo/phô tô/sao chụp
kích hoạt/hoạt động/khởi động/bật;máy quét/máy scan;đọc/quét;chuỗi điểm/dãy điểm/tập hợp các điểm/chấm/loạt điểm;ảnh số/số hóa/ảnh kỹ thuật số;gửi/truyền/chuyển;máy tính;lưu;tệp/file/tập tin
nhà sản xuất/hãng sản xuất/nhà chế tạo;thường;phần mềm/chương trình;kèm/cung cấp/tích hợp/bao gồm;nhiều cách/khác nhau/đa dạng/nhiều phương pháp;xử lý/chỉnh sửa/xử lí;quét/scan
đĩa cứng/ổ cứng;ưu điểm/lợi thế/ưu thế/điểm mạnh;đĩa mềm;quay;tốc độ cao/nhanh hơn;lưu;truy xuất/truy cập/truy hồi/lấy/đọc;thông tin/dữ liệu
chỉ;xử lý văn bản/soạn thảo/xử lí văn bản;ít hơn/ít dung lượng/nhỏ hơn/thấp hơn/ít không gian/ít bộ nhớ/ít chỗ;dung lượng/lưu trữ/bộ nhớ/không gian;cad/thiết kế;âm thanh;hoạt hình/ảnh động/hình động
mua/chọn mua;ổ cứng/đĩa cứng;cân nhắc/xem xét/chú ý/quan tâm/lưu ý/tính đến;truyền động/cơ chế/cơ cấu/cách vận hành/cách hoạt động;sản phẩm;hiện có/có sẵn/trên thị trường/sẵn có/đang có
thứ ba/thứ 3;ổ cứng/đĩa cứng;tháo/rời/di động;ghi/lưu;hộp/cartridge;ngoại tuyến/offline;an toàn/bảo mật/an ninh
phần mềm hệ thống;chương trình;kiểm soát/điều khiển/quản lý/điều phối;chức năng/hoạt động;cơ bản/chính/cốt lõi;máy tính
ứng dụng/chương trình;thường;lưu/chứa;đĩa/ổ cứng;nạp/tải/đưa/chuyển;ram;người dùng/người sử dụng;kích hoạt/chạy/mở/khởi chạy
hệ điều hành/os;kiểm soát/điều khiển/quản lý/chi phối;thành phần/yếu tố/mọi thứ/tất cả những gì/những gì;người dùng/người sử dụng;thấy/quan sát;giao tiếp/liên lạc/tương tác/trao đổi/kết nối;trực tiếp;máy tính
hầu hết/phần lớn/đa số/đa phần;cấu hình;hệ điều hành/os;tự động;nạp/tải/chuyển/đưa;ram;khởi động/bật máy/mở máy
ngôn ngữ;cơ bản/cơ sở;chương trình;giống/tương tự/gần/tương đồng;mã máy/ngôn ngữ máy;bậc thấp/cấp thấp/mức thấp
chương trình;nguồn;chuyển/dịch/biến đổi;ngôn ngữ;bậc thấp/cấp thấp/mức thấp;trình biên dịch/bộ biên dịch/trình dịch;đích/đối tượng
nhà khoa học/nhà nghiên cứu;nghiên cứu/làm việc/phát triển;trí tuệ nhân tạo/ai;máy tính;thế hệ sau/thế hệ máy tính tiếp theo/thế hệ tiếp/thế hệ mới/thế hệ kế;tương lai/có thể/có khả năng;hiểu;ngôn ngữ;con người/loài người/của người
ngày nay/hiện nay/bây giờ/hiện tại;máy tính;mọi người/mọi đối tượng/nhiều người/nhiều đối tượng/đủ mọi/đủ loại;giao diện;người dùng/người sử dụng;chú trọng/quan tâm/nhấn mạnh/coi trọng/chú ý;ngày càng/hơn
giao diện/gui;đồ họa/gui;tiết kiệm;thời gian;không cần/không phải/khỏi;nhớ/ghi nhớ;lệnh;ứng dụng/chương trình;trỏ/di chuột/chỉ;nhấp/bấm/click;hiển thị/xuất hiện/hiện lên;màn hình
chương trình;dữ liệu;bộ xử lý/cpu;nạp/tải/đưa;bộ nhớ chính/bộ nhớ trong;xử lý/xử lí
tốc độ/xung nhịp;mhz/mêgahéc/megahertz;tần số;phát/xung
ngẫu nhiên;bộ xử lý/cpu;thông tin/dữ liệu;ô nhớ/địa chỉ;bất kỳ/bất kì/mọi;tốc độ;như nhau/bằng nhau/giống nhau;thứ tự/tuần tự
ram;dung lượng/sức chứa;bổ sung/thêm;tăng/nâng/mở rộng;chip
rom;chỉ đọc/read only memory;bộ xử lý/cpu;đọc;sử dụng/dùng;thông tin/dữ liệu;không thể/không cho/không được;ghi/đưa/nhập
thông tin/dữ liệu;xử lý/xử lí;lưu;máy tính;tín hiệu điện
kb;mb;gb;ram;đĩa;dung lượng/kích thước;ứng dụng;tài liệu
bản đồ bit/bitmap/ánh xạ bit;điểm ảnh/pixel;màn hình;tương ứng/ánh xạ;bit;bộ nhớ chính/bộ nhớ trong
số màu/số lượng màu/tất cả các màu/tập hợp màu;hiển thị/hiện/thể hiện;màn hình;bảng màu
bộ điều hợp/card/bộ chuyển đổi/cạc;đồ họa/màn hình;1 bit/một bit;mỗi màu;tạo/hiển thị;8 màu/tám màu/2³
máy quét/máy scan;chuyển/biến;văn bản/chữ;ảnh/hình;mã điện tử/tín hiệu điện tử;máy tính;xử lý/thao tác/xử lí
dưới;kính;thiết bị/bộ phận;chiếu sáng/ánh sáng/đèn;đo
máy quét màu/máy scan màu;ba đèn/3 đèn;quay;lọc;đỏ;lục/xanh lá;xanh dương/lam/xanh da trời
phần mềm;ba/3;ảnh/hình;riêng;ghép/gộp/kết hợp/hợp nhất;thành một/thành 1
truy cập/truy xuất;đầu đọc;ghi;đĩa cứng/ổ cứng;rãnh;cung/sector;chuyển/truyền;bộ nhớ chính/bộ nhớ trong;lưu trữ;mili giây/ms
thiết bị;lưu trữ/phương tiện nhớ;phù hợp/thích hợp/đáp ứng;nhu cầu/yêu cầu
thời gian truy cập/thời gian truy xuất;thời gian tìm;đầu đọc;ghi;tìm/định vị;bản ghi/mẫu tin
phân biệt;thời gian tìm;tốc độ truyền;trung bình;đĩa;ram;20;megabit/mbps
tốc độ truyền/tốc độ chuyển;phụ thuộc/tùy;sức mạnh/công suất/năng lực/khả năng/hiệu suất/cấu hình;máy tính
chương trình;tập hợp/tập/các/chuỗi;chỉ thị/lệnh/hướng dẫn;máy tính;thực hiện/thực thi;thao tác/phép toán/hoạt động;tác vụ/nhiệm vụ/công việc
hệ điều hành;tiện ích;diệt/virus/vi rút;sao lưu;dịch;biên dịch;lệnh;mã máy
nhà sản xuất;thường;cung cấp/trang bị;chương trình;tệp/tập tin/file;quản lý/kiểm soát/điều khiển;tài nguyên;phần cứng;phần mềm
hệ điều hành;văn bản;giao tiếp/tương tác/liên lạc;máy tính;gõ/nhập;lệnh;thư viện
đa nhiệm;chương trình;chia/tách;luồng/tiểu trình;chạy/thực thi;đồng thời/cùng lúc/cùng một lúc
máy tính;lưu;truy xuất/truy cập/lấy;dễ;không cần/không phải/khỏi;gõ lại/nhập lại;văn bản/tài liệu;sửa/thay đổi
thế mạnh/điểm mạnh/sức mạnh/ưu điểm/lợi thế;xử lý văn bản/soạn thảo;lưu;truy xuất/truy cập/lấy;thay đổi/chỉnh sửa;số liệu/thông tin/dữ liệu
tìm;thay thế;người dùng/người sử dụng;từ;cụm từ;văn bản;bất kể/bất kỳ/dù/ở đâu
xử lý văn bản/soạn thảo;hiển thị/cho thấy/xem;chính xác/đúng;giấy;in
wysiwyg;đậm;nghiêng;gạch chân/gạch dưới;kiểu/định dạng;màn hình;thấy/nhìn rõ/xem;gõ/nhập
hai/2;tính năng/chức năng;soạn thảo/xử lý văn bản;tự động;ngắt từ/tách từ/gạch nối;trộn thư/hợp thư
tự động;ngắt/tách/chia;gạch nối/gạch ngang;hai dòng/2 dòng;vừa/phù hợp/cân đối;trang
soạn thảo/xử lý văn bản;tạo/lập;bảng;số liệu/con số;chỉ mục/mục từ;mục lục
kiểm tra chính tả;so sánh/đối chiếu;từ điển;chương trình/phần mềm;tài liệu/văn bản;người dùng/người sử dụng
kiểm tra ngữ pháp;tiến bộ/cao hơn/vượt/tiến xa/tốt hơn/bước tiến;chính tả;không thể/chưa thể/không thay;thay thế;biên tập
ngôn ngữ;duy nhất/chỉ;máy tính;hiểu;trực tiếp;mã máy
hợp ngữ/ngôn ngữ assembly;viết tắt/ký hiệu;add;sub;mpy;biểu diễn/đại diện/thể hiện;lệnh
mỗi/từng;lệnh;tương ứng/tương đương;một/1;mã máy;chương trình;chuyển/dịch;hợp dịch/assembler
viết;chương trình;dễ;khắc phục/giải quyết;giao tiếp/trao đổi;máy;ngôn ngữ;bậc cao/cấp cao/mức cao;basic;cobol;fortran;pascal
biên dịch;ngôn ngữ;bậc cao/cấp cao/mức cao;lệnh;dịch/chuyển;nhiều;mã máy
`)

const plain=t=>String(t||'').toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replaceAll('đ','d').replace(/[’']/g,'').replace(/[^a-z0-9³⁸]+/g,' ').replace(/\s+/g,' ').trim()
function english(s){
 return plain(s).replace(/\b(processors?|microprocessors?)\b/g,'processor').replace(/\b(controlled|controlling)\b/g,'control').replace(/\b(programmes?)\b/g,'program').replace(/\b(copied|copies)\b/g,'copy').replace(/\b(held|kept)\b/g,'keep').replace(/\b(found|located)\b/g,'find').replace(/\b(stored|storing|stores)\b/g,'store').replace(/\b(made|built)\b/g,'made').replace(/\b(\w{4,}?)(?:ed|ing|s)\b/g,'$1')
}
const critical={
 v1:[2],v2:[2,3,4],v3:[6],v4:[3,5,6],v5:[1,3],v6:[0,2],v7:[0,7],v8:[0,2],v9:[5],v10:[1,3,4,5],v11:[0,2],v12:[4],v13:[2,3],v14:[4,6],v15:[2,4],v16:[0,3],v17:[2,4],v18:[0,5],v19:[0,1],v20:[1,7],v21:[1,2],v22:[1,2,5],v23:[3,4,5],v24:[0],v25:[1,5,6,7],v26:[0,1,3],v27:[0,4],v28:[1],v29:[2,3],v30:[0,3,4],v31:[0,1],v32:[2,3],v33:[0,2],
 e1:[0,5],e2:[0,2],e3:[1,2],e4:[0,2],e5:[4,5,6],e6:[1,2],e7:[2,5],e8:[3],e9:[4,8],e10:[2,5],e11:[0,2,4],e12:[2,4],e13:[1,3],e14:[4,5],e15:[0,2,3],e16:[2,4],e17:[0,6],e18:[2,3,5],e19:[4,5],e20:[5],e21:[2,6],e23:[3,4],e48:[4],e28:[6],e57:[3],e58:[5]
}
function meaning(k,v) {
 let raw=plain(v), target=plain(Q[k].a), en=k[0]=='v'
 const match=x=>{
  let z=' '+raw+' ',p=' '+plain(x)+' '
  if(z.includes(p))return true
  if(!en)return false
  if((' '+english(raw)+' ').includes(' '+english(x)+' '))return true
  return x.length>=4&&!x.includes(' ')&&raw.split(' ').some(w=>[x+'s',x+'es',x+'d',x+'ed',x+'ing',x.replace(/e$/,'')+'ing'].includes(w))
 }
 const bits=concepts[k], hits=bits.map(s=>s.some(match))
 const count=hits.filter(Boolean).length,ratio=count/bits.length, exact=raw===target
 let issue=''
 if(!exact&&raw){
  if(en && /\b(not|never|no|isnt|wasnt|werent|didnt|cannot|cant|doesnt|isnt|arent|dont|without|wont)\b/.test(raw)&&!['v7','v15','v23','v30'].includes(k))issue='Kiểm tra lại ý phủ định.'
  if(!en&&/\b(khong|chang|chua)\b/.test(raw.replace(/khong gian|chang han|khong giong|khong chi|khong nhung/g,''))&&!['e23','e28','e48','e57'].includes(k))issue='Kiểm tra lại ý phủ định.'
  if((['e4','e11'].includes(k)&&/cham hon|toc do thap/.test(raw))||(k=='e12'&&/nhieu hon|nhieu dung luong|lon hon/.test(raw))||(k=='v22'&&/slower|less quickly|longer|more slowly/.test(raw)))issue='Chiều so sánh có thể bị đảo.'
  if(k=='v30'&&/\b(not lost|never lost|not erased|not cleared|permanent|retained|preserved|turned on|switched on|saved)\b/.test(raw.replace('not permanent','')))issue='Xem lại điều gì xảy ra khi tắt máy.'
  if((k=='e7'&&/\b(16|1|4) bit\b/.test(raw))||(k=='v13'&&/\b(two|four|2|4)\b/.test(raw))||(k=='v2'&&/\b(two|four|2|4)\b/.test(raw)))issue='Kiểm tra số lượng trong câu gốc.'
  if(k=='e11'&&/dia mem.*(nhanh hon|cao hon).*dia cung/.test(raw))issue='Kiểm tra đối tượng được so sánh.'
  if(k=='v22'&&/card (index|file).*(faster|quicker).*database/.test(raw))issue='Kiểm tra đối tượng được so sánh.'
  if(((k=='e23'||k=='e48')&&!hits[4])||(k=='e28'&&!hits[6])||(k=='e57'&&!hits[3])||(k=='v23'&&!hits[3]))issue='Có thể thiếu ý phủ định trong câu gốc.'
  if(k=='v26'&&/unimportant|insignificant|irrelevant/.test(raw))issue='Kiểm tra mức độ quan trọng của âm thanh.'
 }
 const missing=(critical[k]||[]).some(i=>!hits[i])
 let score=ratio>=.8&&!missing?1:ratio>=.65?.75:ratio>=.43?.5:ratio>=.23?.25:0
 if(issue)score=Math.min(.5,score)
 if(issue&&['v26','v30','v1','v33','e11','v22','e12'].includes(k))score=Math.min(.25,score)
 if(issue&&k=='v26')score=0
 if(count<2||raw.split(' ').length<3)score=0
 if(en&&/\b(duoc|chung|nguoi|trong|mot|cac|tinh|thanh|thong|may|phan|lieu)\b/.test(raw))score=Math.min(.25,score)
 if(raw===plain(Q[k].q))score=0
 if(exact){score=1;hits.fill(true)}
 return {score,issue,missing:bits.filter((_,i)=>!hits[i]).map(s=>s[0]),count:hits.filter(Boolean).length,total:bits.length}
}
function breakdown(k,v) {
 const m=meaning(k,v)
 return '<div class="assessment"><b>Đối chiếu ý chính · '+m.count+'/'+m.total+'</b>'+(m.issue?'<p class="caution">'+m.issue+'</p>':'')+(m.missing.length?'<p>Chưa nhận diện được: '+esc(m.missing.join(' · '))+'</p>':'<p>'+(m.issue?'Đã tìm thấy các cụm từ nhưng cần kiểm tra nghĩa cả câu.':'Đã nhận diện đủ các ý chính.')+'</p>')+'<small>Điểm gợi ý dựa trên cụm từ tương đương. Hãy kiểm tra lại ngữ cảnh và cách diễn đạt.</small></div>'
}

