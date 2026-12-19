window.ThinkwiseAPI = {
  baseUrl: "https://friend-api.example.com", // รอ URL จากเพื่อนค่อยมาแก้
  useMock: true, // เปลี่ยนเป็น false ตอนต่อของจริง

  async getOverview() {
    if (this.useMock) {
      return {
        updatedAt: "ตอนนี้ (Mock)",
        zones: [
          { name: "วิศวะ (EE/EN)", available: 25, total: 100 },
          { name: "วิทยาศาสตร์", available: 12, total: 80 },
          { name: "ปราปไตรจักร", available: 18, total: 60 },
          { name: "ห้องสมุด", available: 9, total: 50 }
        ]
      };
    }
    const res = await fetch(`${this.baseUrl}/api/overview`);
    return res.json();
  },

  async getDetail(zoneId) {
    if (this.useMock) {
      return { zoneId, status: "available", note: "ข้อมูลจำลอง" };
    }
    const res = await fetch(`${this.baseUrl}/api/detail?zone=${encodeURIComponent(zoneId)}`);
    return res.json();
  },

  async sendFeedback(payload) {
    if (this.useMock) {
      return { ok: true, message: "รับเรื่องแล้ว (Mock)", payload };
    }
    const res = await fetch(`${this.baseUrl}/api/feedback`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    return res.json();
  }
};
