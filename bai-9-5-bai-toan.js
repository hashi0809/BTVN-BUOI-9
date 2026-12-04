function tinhTong(n) {
  let tong = 0;
  for (let i = 1; i <= n; i++) {
    tong += i;
  }
  return tong;
}
console.log("Bai 1 - Tong 1..10 =", tinhTong(10));

function kiemTraChanLe(n) {
  if (n % 2 === 0) {
    return n + " la so chan";
  } else {
    return n + " la so le";
  }
}
console.log("Bai 2 -", kiemTraChanLe(7));
console.log("Bai 2 -", kiemTraChanLe(12));

function phanLoaiDiem(diem) {
  if (diem >= 8) {
    return "Gioi";
  } else if (diem >= 6.5) {
    return "Kha";
  } else if (diem >= 5) {
    return "Trung binh";
  } else {
    return "Yeu";
  }
}
console.log("Bai 3 - Diem 8.5:", phanLoaiDiem(8.5));
console.log("Bai 3 - Diem 6:", phanLoaiDiem(6));
console.log("Bai 3 - Diem 4:", phanLoaiDiem(4));

function tinhTienSauGiamGia(tongTien) {
  let giam = 0;
  if (tongTien >= 1000000) {
    giam = tongTien * 0.2;
  } else if (tongTien >= 500000) {
    giam = tongTien * 0.1;
  }
  return tongTien - giam;
}
console.log("Bai 4 - Don 1200000 sau giam:", tinhTienSauGiamGia(1200000));
console.log("Bai 4 - Don 600000 sau giam:", tinhTienSauGiamGia(600000));
console.log("Bai 4 - Don 300000 sau giam:", tinhTienSauGiamGia(300000));

function kiemTraDangNhap(tenDangNhap, matKhau) {
  const tenDung = "phuc";
  const matKhauDung = "123456";
  if (tenDangNhap === tenDung && matKhau === matKhauDung) {
    return "Dang nhap thanh cong";
  } else {
    return "Sai ten dang nhap hoac mat khau";
  }
}
console.log("Bai 5 -", kiemTraDangNhap("phuc", "123456"));
console.log("Bai 5 -", kiemTraDangNhap("phuc", "sai"));
