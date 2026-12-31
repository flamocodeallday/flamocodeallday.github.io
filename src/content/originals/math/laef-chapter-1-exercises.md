---
lang: vi
---

## 1. Chương 1: Ma Trận, Hệ Phương Trình, Số Điều Kiện & Độ Ổn Định Số Trị (18/7/2026)

### Về Số Điều Kiện (Condition Number) & Bất Phương Trình Trị Tuyệt Đối (Bài 11)

Trước tiên có phải tính số điều kiện là $\text{cond}(A) = \text{maximum stretching} / \allowbreak \text{minimum stretching}$ không và tôi tra công thức này thì là $\text{cond}(A) = \|A\| \cdot \|A^{-1}\|$, $\|A\|$ là số lớn nhất của tổng trị tuyệt đối từng hàng trong ma trận... Bất phương trình chứa trị tuyệt đối chắc phải chia ra $\alpha < 0$ hoặc $0 < \alpha < 1$ hoặc $> 1$.  
Tôi đã giải ra là với $-4.5 < \alpha < 0$ hoặc $0 \le \alpha < 9/11$ hoặc $1.5 < \alpha < 3$ là $A$ well-conditioned; với $\alpha < -50$ hoặc $99/101 < \alpha < 1$ hoặc $1 < \alpha < 1.02$ hoặc $\alpha > 48.47$ thì $A$ ill-conditioned.

### Về Phép Xoay & Số Điều Kiện (Bài 12)

Ở bài 12, tôi tính ra $\det(A) = 1$, condition number cũng tính ra bằng $1$, vì $A^{-1}$ chỉ đổi chỗ $\sin(\theta)$ cho $-\sin(\theta)$. Giải thích theo hình học thì lí do condition number $= 1$ của phép xoay make sense vì nó không thực hiện phép co giãn, chỉ xoay hình tròn theo góc $\theta$ mà không co giãn gì.

### Về Ma Trận Khối & Cầu Nối Vật Lý - Toán Học (Bài 13)

Bài tập 13-22 nâng cao hơn nhưng thực tế, tôi cần học và tiếp xúc qua để nâng cao tư duy, kĩ năng và tiếp xúc nhiều với toán học, mấy bài trước cơ bản, 13-22 mới là thực sự tất yếu giúp tôi vượt qua các ngưỡng của toán học thông thường, các trực giác cơ bản tôi đang có thì mới giỏi hơn.  
Xét về mặt toán học, tôi đang nghĩ là với ma trận block là kiểu mỗi entry là 1 ma trận thì nó cũng giống ma trận với các entry là số thực, khi $K_{11}$ nghịch đảo thì giống như ma trận số thực $x \neq 0$, tức là ta có thể giải ra $x$, thì tức là ta sẽ dùng ma trận nghịch đảo $K_{11}^{-1}$ để giải nhưng tôi đang chưa hình dung rõ được các vector $u$ hay ma trận $u, f$ là $2 \times 1$ hay $2 \times 2$, kiểu do cầu nối giữa vật lí đến toán này tôi chưa chắc.

### Về Growth Factor & Độ Ổn Định Số Trị (Bài 14 & Cốt Lõi)

Bài 14 này khá trừu tượng ở đoạn sau $k$ bước, tôi chưa biết phải biến đổi thế nào để tính ra được công thức growth factor. Nhưng tôi có trực giác là nó khá giống bài 4 và những cái liên quan tới condition number chúng ta vừa học, tức là cái $\epsilon$ dương đủ nhỏ thì growth factor sẽ tiến đến $1/\epsilon$, và $\epsilon$ nhỏ thì $1/\epsilon$ sẽ lớn, tức là growth factor bùng nổ, tức là nó ko numerically stable. Tôi nghĩ là sau $k$ bước thì nó sẽ là biểu thức gì đó liên quan tới $\epsilon$, thì $\max_{i,j,k} / \max_{i,j} a_{ij}$ ($\max_{i,j} a_{ij}$ là $1 + \epsilon$).  
Tức là cốt lõi của việc ổn định số trị và cái field này cũng như các vấn đề xoay quanh việc store và làm tròn các số $\epsilon$ nhỏ và đủ nhỏ, ta cần làm thế nào và các bước tư duy biến đổi thế nào để giữ thông tin, không khiến bùng nổ không gian tính toán, làm tròn sai số nhưng vẫn đúng thông tin thay vì sai lệch thông tin đúng không, tôi thấy phần này là làm việc nhiều với toán học và cầu nối tới máy tính, tính toán phần cứng nhiều.

### Về Ma Trận Đường Chéo (Bài 20)

Câu 20 tôi làm được và biến đổi được, phần advantages nó offer cho tính toán tôi nghĩ là ưu điểm của ma trận đường chéo là nó tính rất dễ, chỉ cần nhân các phần tử đường chéo vào.

## Đính chính (31/12/2026)

Ở Bài 12, phép xoay có số điều kiện bằng 1 theo chuẩn 2. Với chuẩn tổng theo hàng ở Bài 11, số điều kiện là $(|\cos\theta| + |\sin\theta|)^2$, có thể lớn hơn 1.
