# ============================================================
# DIGITAL SKOLA - Homework 3
# Python Functions Exercise
# ============================================================
# Salin setiap cell ke Google Colab secara terpisah!


# ============================================================
# CELL 1 - Header / Identitas
# ============================================================
# Homework 3 - Python Functions
# Nama: [Isi Nama Kamu]
# Tanggal: 24 Oktober 2026


# ============================================================
# CELL 2 - Soal 1: Nilai Terbesar dari 3 Bilangan
# ============================================================
"""
Soal 1:
Fungsi untuk mendapatkan nilai terbesar dari 3 bilangan.
Tidak boleh menggunakan max(), min(), sum(), mean(), dsb.
"""

def nilai_terbesar(a, b, c):
    """
    Mengembalikan nilai terbesar dari tiga bilangan a, b, c.
    Tidak menggunakan built-in max().
    """
    terbesar = a          # Anggap a terbesar lebih dulu

    if b > terbesar:
        terbesar = b      # Ganti jika b lebih besar

    if c > terbesar:
        terbesar = c      # Ganti jika c lebih besar

    return terbesar


# Test Case
print("=" * 40)
print("SOAL 1: Nilai Terbesar dari 3 Bilangan")
print("=" * 40)
print(f"nilai_terbesar(10, 25, 7)   => {nilai_terbesar(10, 25, 7)}")    # 25
print(f"nilai_terbesar(100, 50, 75) => {nilai_terbesar(100, 50, 75)}")  # 100
print(f"nilai_terbesar(-3, -1, -5)  => {nilai_terbesar(-3, -1, -5)}")   # -1
print(f"nilai_terbesar(7, 7, 7)     => {nilai_terbesar(7, 7, 7)}")      # 7


# ============================================================
# CELL 3 - Soal 2: Rata-rata dari List Bilangan
# ============================================================
"""
Soal 2:
Fungsi untuk mendapatkan nilai rata-rata dari sejumlah n bilangan
dalam sebuah list.
Tidak boleh menggunakan sum(), mean(), atau built-in function lainnya.

Contoh input : [10, 20, 30, 40, 50]
Output       : 30
"""

def rata_rata(bilangan):
    """
    Menghitung rata-rata dari list bilangan.
    Tidak menggunakan sum() maupun mean().
    """
    if len(bilangan) == 0:
        return 0                # Hindari pembagian dengan nol

    total = 0
    for angka in bilangan:
        total += angka          # Akumulasi manual, tanpa sum()

    return total / len(bilangan)


# Test Case
print("=" * 40)
print("SOAL 2: Rata-rata dari List Bilangan")
print("=" * 40)
print(f"rata_rata([10, 20, 30, 40, 50]) => {rata_rata([10, 20, 30, 40, 50])}")  # 30.0
print(f"rata_rata([5, 10, 15])          => {rata_rata([5, 10, 15])}")            # 10.0
print(f"rata_rata([100])                => {rata_rata([100])}")                  # 100.0
print(f"rata_rata([])                   => {rata_rata([])}")                     # 0


# ============================================================
# CELL 4 - Soal 3: Hitung Bilangan Genap & Ganjil
# ============================================================
"""
Soal 3:
Fungsi yang menghitung banyaknya bilangan genap dan ganjil dari
sejumlah elemen di dalam sebuah list.
Output berupa tuple: (jumlah_genap, jumlah_ganjil)

Contoh input : [1, 2, 3, 4, 5, 6, 7]
Output       : (3, 4)
"""

def hitung_genap_ganjil(bilangan):
    """
    Menghitung jumlah bilangan genap dan ganjil dalam sebuah list.
    Return: tuple (jumlah_genap, jumlah_ganjil)
    """
    jumlah_genap = 0
    jumlah_ganjil = 0

    for angka in bilangan:
        if angka % 2 == 0:
            jumlah_genap += 1   # Genap: sisa bagi 2 = 0
        else:
            jumlah_ganjil += 1  # Ganjil: sisa bagi 2 != 0

    return (jumlah_genap, jumlah_ganjil)


# Test Case
print("=" * 40)
print("SOAL 3: Hitung Bilangan Genap & Ganjil")
print("=" * 40)
print(f"hitung_genap_ganjil([1,2,3,4,5,6,7]) => {hitung_genap_ganjil([1,2,3,4,5,6,7])}")  # (3, 4)
print(f"hitung_genap_ganjil([2,4,6,8])       => {hitung_genap_ganjil([2,4,6,8])}")         # (4, 0)
print(f"hitung_genap_ganjil([1,3,5,7,9])     => {hitung_genap_ganjil([1,3,5,7,9])}")       # (0, 5)
print(f"hitung_genap_ganjil([10,21,32,43,54])=> {hitung_genap_ganjil([10,21,32,43,54])}")  # (3, 2)


# ============================================================
# CELL 5 - Soal 4: Susun Huruf Kecil Dulu, Baru Kapital
# ============================================================
"""
Soal 4:
Fungsi yang mengubah susunan string campuran huruf kecil & kapital
agar huruf kecil muncul terlebih dahulu, diikuti huruf kapital,
dengan mempertahankan urutan kemunculan aslinya.

Contoh input : "DigitaLSkolA"
Contoh output: "igitakolDLSA"
"""

def susun_huruf(teks):
    """
    Menyusun ulang string: huruf kecil dulu, lalu huruf kapital.
    Urutan kemunculan asli tetap dipertahankan.
    """
    huruf_kecil = []    # Tampung huruf kecil (urutan asli)
    huruf_kapital = []  # Tampung huruf kapital (urutan asli)

    for karakter in teks:
        if karakter.islower():
            huruf_kecil.append(karakter)
        elif karakter.isupper():
            huruf_kapital.append(karakter)
        # Karakter non-huruf (spasi, angka, simbol) diabaikan sesuai soal

    # Gabungkan hasil: huruf kecil + huruf kapital
    hasil = ""
    for k in huruf_kecil:
        hasil += k
    for k in huruf_kapital:
        hasil += k

    return hasil


# Test Case
print("=" * 40)
print("SOAL 4: Susun Huruf Kecil Dulu Baru Kapital")
print("=" * 40)
print(f'susun_huruf("DigitaLSkolA") => "{susun_huruf("DigitaLSkolA")}"')  # "igitakolDLSA"
print(f'susun_huruf("HeLLoWoRLd")   => "{susun_huruf("HeLLoWoRLd")}"')    # "eooHLLWRLd"
print(f'susun_huruf("abcDEF")       => "{susun_huruf("abcDEF")}"')        # "abcDEF"
print(f'susun_huruf("ABCdef")       => "{susun_huruf("ABCdef")}"')        # "defABC"


# ============================================================
# CELL 6 - Soal 5: Hitung Kemunculan Setiap Karakter
# ============================================================
"""
Soal 5:
Fungsi yang menghitung banyaknya kemunculan setiap karakter dalam string.
Hasil kembalian berupa dictionary.
Dilarang menggunakan built-in count().

Contoh input : "data science"
Contoh output: {'d': 1, 'a': 2, 't': 1, ' ': 1, 's': 1, 'c': 2, 'i': 1, 'e': 2, 'n': 1}
"""

def hitung_karakter(teks):
    """
    Menghitung kemunculan setiap karakter dalam sebuah string.
    Tidak menggunakan built-in count().
    Return: dict {karakter: jumlah_kemunculan}
    """
    hasil = {}  # Dictionary kosong sebagai wadah hasil

    for karakter in teks:
        if karakter in hasil:
            hasil[karakter] += 1  # Karakter sudah ada -> tambah hitungan
        else:
            hasil[karakter] = 1   # Karakter baru -> mulai dari 1

    return hasil


# Test Case
print("=" * 40)
print("SOAL 5: Hitung Kemunculan Setiap Karakter")
print("=" * 40)

print('hitung_karakter("data science"):')
print(hitung_karakter("data science"))
# Expected: {'d': 1, 'a': 2, 't': 1, ' ': 1, 's': 1, 'c': 2, 'i': 1, 'e': 2, 'n': 1}

print()
print('hitung_karakter("hello"):')
print(hitung_karakter("hello"))
# Expected: {'h': 1, 'e': 1, 'l': 2, 'o': 1}

print()
print('hitung_karakter("aabbcc"):')
print(hitung_karakter("aabbcc"))
# Expected: {'a': 2, 'b': 2, 'c': 2}


# ============================================================
# CELL 7 - Soal 6: Fungsi show_employee()
# ============================================================
"""
Soal 6:
Fungsi show_employee() dengan ketentuan:
  - Menerima nama dan gaji employee, lalu menampilkan keduanya.
  - Jika gaji tidak diisi, otomatis gunakan nilai 2.000.000
  - Mengembalikan dictionary dengan key "nama" dan "gaji"
"""

def show_employee(nama, gaji=2_000_000):
    """
    Menampilkan nama dan gaji employee, lalu mengembalikan
    dictionary berisi data tersebut.

    Parameter:
        nama (str) : Nama employee
        gaji (int) : Gaji employee (default: 2.000.000)

    Return:
        dict: {'nama': nama, 'gaji': gaji}
    """
    print(f"Nama Employee : {nama}")
    print(f"Gaji Employee : Rp {gaji:,}".replace(",", "."))

    return {"nama": nama, "gaji": gaji}


# Test Case
print("=" * 40)
print("SOAL 6: Fungsi show_employee()")
print("=" * 40)

print("--- Test 1: Gaji diisi (Rp 5.000.000) ---")
hasil1 = show_employee("Budi", 5_000_000)
print(f"Return : {hasil1}")

print()
print("--- Test 2: Gaji dikosongkan (pakai default Rp 2.000.000) ---")
hasil2 = show_employee("Siti")
print(f"Return : {hasil2}")

print()
print("--- Test 3: Gaji diisi (Rp 3.500.000) ---")
hasil3 = show_employee("Andi", 3_500_000)
print(f"Return : {hasil3}")
