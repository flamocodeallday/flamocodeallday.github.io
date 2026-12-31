---
lang: vi
---

## 5. Chương 5: Tích Vô Hướng, Tính Trực Giao, Phân Rã Ma Trận & Ứng Dụng Thực Tế (23/11/2026)

### Trực Giác Tổng Quan & Thước Đo Hình Học

Trước tiên thì tác giả có mở rộng kiến thức của phần không gian ra và đặt câu hỏi về sự tương tác, liên quan giữa những vector với nhau trong 1 không gian, và điều đó trigger chúng ta cần 1 phép/ 1 thứ gì đó, 1 thước đo trong không gian, đo cách các vector interact và số hóa nó thành một thứ để có thể đánh giá và hiểu được liên hệ, quan hệ giữa các vector về mặt hình học.  
Tới phần 5.1 tác giả giới thiệu phép nhân từng tọa độ (phần tử) của một vector và phép cộng các tích đó lại với nhau. Phép nhân từng phần tử và cộng này có những ý nghĩa về mặt đối xứng và tuyến tính và đảm bảo việc $v \cdot v$ luôn $\ge 0$, và bằng 0 khi $v$ là vector 0. 3 tính chất này xuất phát bản chất từ các tính chất cơ bản, sơ khai của phép nhân và phép cộng, và những tính chất này đã enable 1 cái thước đo hình học cho các phần tử vector này.  
Ở đây có một phần tác giả generalize ra cho những hàm liên tục và các tần số trong fourier analysis, phần này tôi chưa liên hệ được sâu sắc lắm do trực giác về hàm liên tục và các tần số của tôi chưa được mạnh và tôi chưa tiếp xúc nhiều.  
Tiếp theo là sang định nghĩa thì từ các tính chất trên mở ra một thước đo, ta thấy phép dot product này là một phép tuyệt vời, kì diệu và nó được định nghĩa là một hàm số thỏa mãn tính symmetry, linearity, positive definiteness, và một không gian vector sở hữu phép này được gọi là không gian tích trong. Tổng quan thì phép tích trong này chính là nền tảng bản chất cho các thước đo hình học và các thứ đằng sau.

### Góc, Tính Trực Giao & Các Phép Biến Đổi

Tiếp theo tới phần góc và tính trực giao thì phần này bắt đầu giới thiệu các khái niệm về độ dài, góc giữa các vector và sang tới phần cơ sở trực giao, trực chuẩn thì phần này có một góc nhìn khá hay đấy là 1 vector trong một không gian là tổng hợp của nhiều cơ sở trực chuẩn, với trọng số ở mỗi cơ sở thể hiện tương quan của nó với cơ sở đó, hay chính là vector đó nhưng chiếu lên không gian của chỉ 1 cơ sở đó thôi và ta lấy con số đó làm weights.  
Tiếp theo sang phần adjoints và transpose phần này tôi chưa internalize được nhiều lắm, phần này chỉ có liên quan tới adjoints và transpose trong context của transformation, ý nghĩa của nó liên quan tới cấu trúc hình học tôi cũng chưa generalize được kĩ.  
Sang phần 5.5, phần này tôi chưa có nhiều trực giác và liên hệ trải nghiệm kiến thức nhưng tôi hiểu nó là một phép mà bảo toàn inner product giữa các vector trong không gian cũ mà sang không gian mới chúng vẫn giữ nguyên, có thể hiểu là bảo toàn cấu trúc hình học, không gian không bị biến dạng hay gì.  
5.6 khá hay, phần này nói về việc phân ra một ma trận ra thành ma trận orthogonal và upper triangular, khi phân ra 2 ma trận này ta break down được phép biến đổi thành small different transformation to understand deeper structure changed, how bases change, they got scaled by how much,... etc.  
Phần tiếp theo liên hệ thực tế tôi cũng ấn tượng nhất phần text embeddings và semantic search, phần này tôi cũng học và thấy nó kì diệu trong NLP và tức là việc khi ta chuyển được mọi thứ về vector thì ta có thể sử dụng tích vô hướng là một công cụ tuyệt vời phục vụ cho việc tìm kiếm những thứ tương tự như thứ ta mong muốn, truy xuất ra những tri thức và hiểu quan hệ, cấu trúc hình học giữa những vector tri thức đó với nhau.

## Đính chính (31/12/2026)

Một vector là tổ hợp của các vector trong một cơ sở trực chuẩn, không phải của nhiều cơ sở. Mỗi trọng số là tích trong của nó với vector cơ sở đó.
