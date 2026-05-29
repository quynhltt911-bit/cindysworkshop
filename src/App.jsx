export default function App() {
  const qrPaymentImage = "/qr-payment.jpg";

  const events = [
    {
      id: 1,
      title: "Open Space - Chăm sóc sự căng thẳng (stress)",
      type: "Online Zoom",
      date: "19h - 21h | Chủ nhật 31/05/2026",
      price: "Free",
      image:
        "https://images.unsplash.com/photo-1511988617509-a57c8a288659?q=80&w=1600&auto=format&fit=crop",
      description:
        "Một không gian để hiểu sâu hơn về căng thẳng và thực hành kết nối lại với cảm xúc, cơ thể của mình.",
    },
    {
      id: 2,
      title: "Từ căng thẳng tới thư giãn",
      type: "Offline - TP.HCM",
      date: "19h - 21h30 | Thứ 5 - 12/06/2026",
      price: "300.000đ",
      image:
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1600&auto=format&fit=crop",
      description:
        "Hiểu cơ chế giữa não bộ, cơ thể và tâm lý để tạo trạng thái thư giãn chủ động.",
    },
    {
      id: 3,
      title: "Cơ thể - tâm lý - tâm trí",
      type: "Offline - TP.HCM",
      date: "09h - 17h | Thứ 7 - 13/06/2026",
      price: "1tr9 - 2tr9",
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1600&auto=format&fit=crop",
      description:
        "Ngày thực hành chuyên sâu về sự nhất quán giữa thân - tâm - trí.",
    },
    {
      id: 4,
      title: "Từ ý tưởng thành hiện thực",
      type: "Offline Workshop",
      date: "14h30 - 18h | Chủ nhật 14/06/2026",
      price: "499.000đ",
      image:
        "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1600&auto=format&fit=crop",
      description:
        "Thực hành để nhìn sâu vào động lực, nỗi sợ và hành động từ trạng thái cốt lõi.",
    },
  ];

  return (
    <div style={{ background: "#0a0a0a", color: "white", minHeight: "100vh", fontFamily: "Arial", paddingBottom: "80px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "60px 20px" }}>
        <h1 style={{ fontSize: "52px", textAlign: "center", marginBottom: "20px" }}>
          Cindy Quỳnh Workshops
        </h1>

        <p style={{ textAlign: "center", color: "#aaa", maxWidth: "700px", margin: "0 auto 60px" }}>
          Chuỗi workshop online & offline giúp bạn hiểu sâu hơn về stress,
          cảm xúc, cơ thể và sự nhất quán bên trong.
        </p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "30px"
        }}>
          {events.map((event) => (
            <div key={event.id} style={{
              background: "#141414",
              borderRadius: "24px",
              overflow: "hidden",
              border: "1px solid #222"
            }}>
              <img
                src={event.image}
                alt={event.title}
                style={{
                  width: "100%",
                  height: "240px",
                  objectFit: "cover"
                }}
              />

              <div style={{ padding: "24px" }}>
                <h2 style={{ fontSize: "28px", marginBottom: "12px" }}>
                  {event.title}
                </h2>

                <p style={{ color: "#bbb", lineHeight: "1.6", marginBottom: "20px" }}>
                  {event.description}
                </p>

                <div style={{ marginBottom: "10px" }}>
                  <strong>Thời gian:</strong> {event.date}
                </div>

                <div style={{ marginBottom: "20px" }}>
                  <strong>Chi phí:</strong> {event.price}
                </div>

                <form
                  name={`event-registration-${event.id}`}
                  method="POST"
                  data-netlify="true"
                  action="/"
                  style={{ marginBottom: "20px" }}
                >
                  <input type="hidden" name="form-name" value={`event-registration-${event.id}`} />

                  <input
                    type="text"
                    name="name"
                    placeholder="Họ và tên"
                    required
                    style={inputStyle}
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    required
                    style={inputStyle}
                  />

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Số điện thoại"
                    required
                    style={inputStyle}
                  />

                  <button style={buttonStyle}>
                    Đăng ký tham gia
                  </button>
                </form>

                <img
                  src={qrPaymentImage}
                  alt="QR Payment"
                  style={{
                    width: "100%",
                    borderRadius: "20px"
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "80px", color: "#aaa" }}>
          <p>Cindy Quỳnh</p>
          <p>0363911000</p>
          <p>Quynh.ltt911@gmail.com</p>
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "14px",
  marginBottom: "12px",
  borderRadius: "12px",
  border: "1px solid #333",
  background: "#1a1a1a",
  color: "white",
  boxSizing: "border-box"
};

const buttonStyle = {
  width: "100%",
  padding: "14px",
  borderRadius: "12px",
  border: "none",
  background: "white",
  color: "black",
  fontWeight: "bold",
  cursor: "pointer"
};
