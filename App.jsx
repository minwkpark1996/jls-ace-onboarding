export default function App() {
  const cards = [
    {
      title: "정상어학원 & 바론네트웍스 이해",
      desc: "교육 철학 및 운영 시스템을 이해합니다.",
      icon: "🏢",
    },
    {
      title: "ACE 레벨 별 교재",
      desc: "레벨 구조와 교재 활용법을 학습합니다.",
      icon: "📚",
    },
    {
      title: "영역별 수업 설계 & 스킬 트레이닝",
      desc: "효과적인 수업 전달 능력을 강화합니다.",
      icon: "📝",
    },
    {
      title: "학생 관리",
      desc: "출결, 상담, 성취도 관리 방식을 익힙니다.",
      icon: "👥",
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f4f7fb",
        padding: "24px",
        fontFamily: "sans-serif",
        color: "#1f2937",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <section
          style={{
            background: "linear-gradient(135deg, #2563eb, #60a5fa)",
            borderRadius: "28px",
            padding: "40px",
            color: "white",
            marginBottom: "24px",
          }}
        >
          <h1 style={{ fontSize: "40px", margin: "0 0 12px 0" }}>
            JLS ACE 신규강사 교육
          </h1>
          <p style={{ margin: 0, fontSize: "18px", lineHeight: 1.6 }}>
            체계적인 트레이닝으로 바로 수업 가능한 강사로 성장합니다
          </p>
        </section>

        <section
          style={{
            backgroundColor: "white",
            borderRadius: "24px",
            padding: "24px",
            marginBottom: "24px",
            boxShadow: "0 6px 18px rgba(15, 23, 42, 0.06)",
          }}
        >
          <p style={{ margin: "0 0 14px 0", fontSize: "20px", fontWeight: "700" }}>
            현재 진행 단계: <span style={{ color: "#2563eb" }}>1 / 4</span>
          </p>

          <div
            style={{
              width: "100%",
              height: "12px",
              backgroundColor: "#dbe4f0",
              borderRadius: "999px",
              overflow: "hidden",
              marginBottom: "14px",
            }}
          >
            <div
              style={{
                width: "25%",
                height: "100%",
                background: "linear-gradient(90deg, #2563eb, #60a5fa)",
              }}
            />
          </div>

          <p style={{ margin: 0, fontSize: "16px", color: "#475569" }}>
            정상어학원 & 바론네트웍스 이해 단계 진행 중
          </p>
        </section>

        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: "20px",
          }}
        >
          {cards.map((card, i) => (
            <div
              key={i}
              style={{
                backgroundColor: "white",
                borderRadius: "24px",
                overflow: "hidden",
                boxShadow: "0 8px 20px rgba(15, 23, 42, 0.06)",
                border: "1px solid #e5e7eb",
              }}
            >
              <div
                style={{
                  height: "6px",
                  background: "linear-gradient(90deg, #2563eb, #7dd3fc, #f9a8d4)",
                }}
              />
              <div style={{ padding: "28px" }}>
                <div
                  style={{
                    width: "64px",
                    height: "64px",
                    borderRadius: "18px",
                    backgroundColor: "#eff6ff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "30px",
                    marginBottom: "20px",
                  }}
                >
                  {card.icon}
                </div>

                <h2 style={{ margin: "0 0 12px 0", fontSize: "26px", lineHeight: 1.35 }}>
                  {card.title}
                </h2>

                <p style={{ margin: 0, fontSize: "16px", color: "#475569", lineHeight: 1.7 }}>
                  {card.desc}
                </p>
              </div>
            </div>
          ))}
        </section>
        <section
  style={{
    background: "linear-gradient(135deg, #e0f2fe, #ffffff)",
    borderRadius: "28px",
    padding: "40px",
    textAlign: "center",
    marginTop: "24px",
  }}
>
  <h2 style={{ margin: "0 0 14px 0", fontSize: "32px" }}>
    지금 바로 강사 교육을 시작하세요
  </h2>

  <p style={{ margin: "0 0 24px 0", color: "#475569" }}>
    신규 강사 온보딩 핵심 정보를 한 번에 확인할 수 있습니다
  </p>

  <button
    style={{
      background: "linear-gradient(90deg, #2563eb, #60a5fa)",
      color: "white",
      border: "none",
      borderRadius: "999px",
      padding: "16px 32px",
      fontSize: "16px",
      fontWeight: "700",
      cursor: "pointer",
    }}
  >
    교육 시작하기
  </button>
</section>
      </div>
    </div>
  );
}