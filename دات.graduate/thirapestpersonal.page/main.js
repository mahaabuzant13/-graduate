// تفعيل الرابط النشط في القائمة الجانبية (للشكل فقط)
document.querySelectorAll(".sidebar-nav .nav-link").forEach((link) => {
  link.addEventListener("click", (e) => {
    // لو كنت لا تريد الانتقال لصفحة أخرى أثناء التجربة، ألغِ التعليق عن السطر التالي:
    // e.preventDefault();

    document
      .querySelectorAll(".sidebar-nav .nav-link")
      .forEach((i) => i.classList.remove("active"));
    link.classList.add("active");
  });
});

// أزرار قبول / رفض في الطلبات (شكل بسيط)
document.querySelectorAll(".request-item").forEach((item) => {
  const acceptBtn = item.querySelector(".btn-accept");
  const rejectBtn = item.querySelector(".btn-reject");

  if (acceptBtn) {
    acceptBtn.addEventListener("click", () => {
      acceptBtn.textContent = "تم القبول";
      acceptBtn.disabled = true;
      rejectBtn.disabled = true;
    });
  }

  if (rejectBtn) {
    rejectBtn.addEventListener("click", () => {
      rejectBtn.textContent = "تم الرفض";
      acceptBtn.disabled = true;
      rejectBtn.disabled = true;
    });
  }
});