let weirdMoments = [
{
id: 1,
date: "2026-02-15",
description:"Con mèo hang xóm ngoi tren bo tuong nhìn cham cham mình qua cửa so suot 20 phut, khong chop mat mot lan nao",
weirdLevel: 7,
location: "Nhà riêng, ban công tang 3, quận Cầu Giay",
tags: ["động vật", "creepy", "hang xóm"],
reaction:"Cười 5 phút rồi chạy vào nha đóng rèm, toi đo không dam ra ban công nữa",
},
{
id: 2,
date: "2026-02-20",
description:"Bà cụ lạ mặt mặc áo dài trắng, đứng giữa công viên hỏi mình: 'Con co phải la người trong giac mơ toi qua cua ba khong?' roi quay lung bo đi ngay",
weirdLevel: 9,
location: "Công viên Cầu Giay, gan ho điều hòa",
tags: ["người lạ", "siêu thực", "Hà Nội", "giac mơ"],
reaction:"Đứng hình 30 giây, sau đó cười như điên rồi chạy vẽ nhà kế cho bạn nghe",
},
{
id: 3,
date: "2026-03-02",
description:"Đang xếp hàng mua trà sữa thì ông chú đứng trước mặt tự nhiên quay lại nói: 'Cau giong hệt thang chau trai toi ... ma no mat tich nam 2008 roi",
weirdLevel: 8,
location: "Quan Phuc Long, phố Nguyen Khuyến",
tags: ["người lạ", "giỗng nhau", "creepy", "trà sữa"],
reaction: "Cười gượng, gia vờ nghe điện thoại roi lùi ra sau hang",
},
{
id: 4,
date: "2026-03-10",
description:"Lúc 2h sáng đi bộ về nhà, nghe rõ tiếng ai đó huýt sáo giai điệu bài 'Happy Birthday' ngay sau lưng, quay lại thì không thay ai, chỉ có gio",
weirdLevel: 6,
location: "Ngo nho pho Hang Bong, Hoan Kiem",
tags: ["âm thanh lạ", "đêm khuya", "ma quai nhẹ", "Ha Noi co"],
reaction:"Đi nhanh hơn, vừa đi vừa tự hát to 'Happy birthday to me' để át tiếng huýt sáo",
}
];

do {
    let choice=+prompt(`

--- WEIRD MOMENT TRACKER ---

1.Xem bộ sưu tập khoảnh khắc kỳ quặc
2.Thêm khoảnh khắc lạ mới hôm nay
3Tìm chi tiết theo ID
4.Cập nhật (thêm chi tiết, đổi mức độ lạ, thêm tag/reaction)
5.Xóa khoảnh khắc
6.Thoát    

        `)
} while (condition);