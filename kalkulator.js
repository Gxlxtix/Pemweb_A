// Galatia Siregar / 202432064 //
window.onload = function () {

    alert("Selamat datang di Kalkulator Nilai Semester");

}

function hitungNilaiAkhir(tugas, uts, uas) {

    return (tugas * 0.3) + (uts * 0.3) + (uas * 0.4);

}

function tentukanGrade(nilai) {

    if (nilai >= 80) {
        return "A";
    }

    else if (nilai >= 70) {
        return "B";
    }

    else if (nilai >= 60) {
        return "C";
    }

    else if (nilai >= 50) {
        return "D";
    }

    else {
        return "E";
    }

}

function validasiInput(nilai, nama) {

    if (nilai === "") {
        return nama + " tidak boleh kosong";
    }

    if (isNaN(nilai)) {
        return nama + " harus berupa angka";
    }

    if (nilai < 0 || nilai > 100) {
        return nama + " harus berada di antara 0 sampai 100";
    }

    return null;
}

document
.getElementById("btnHitung")
.addEventListener("click", function () {

    let tugas = document.getElementById("tugas").value;
    let uts = document.getElementById("uts").value;
    let uas = document.getElementById("uas").value;

    console.log("Tugas :", tugas);
    console.log("UTS :", uts);
    console.log("UAS :", uas);

    let error =
        validasiInput(tugas, "Nilai Tugas") ||
        validasiInput(uts, "Nilai UTS") ||
        validasiInput(uas, "Nilai UAS");

    if (error) {

        document.getElementById("error").innerHTML = error;

        document.getElementById("hasil").style.display = "none";

        return;
    }

    let hasil =
        hitungNilaiAkhir(
            Number(tugas),
            Number(uts),
            Number(uas)
        );

    let grade = tentukanGrade(hasil);

    console.log("Nilai Akhir :", hasil);
    console.log("Grade :", grade);

    document.getElementById("error").innerHTML = "";

    document.getElementById("hasil").style.display = "block";

    document.getElementById("nilaiAkhir").innerHTML =
        "Nilai Akhir : " + hasil.toFixed(2);

    let gradeElement =
        document.getElementById("grade");

    gradeElement.innerHTML =
        "Grade : " + grade;

    gradeElement.className =
        "grade-" + grade;

});