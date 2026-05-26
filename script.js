let name = document.getElementById("name");
let name1 = document.getElementById("name1");

function submitName() {
    // 1. نتأكد إن المربع مش فاضي (trim بتمسح المسافات الزايدة)
    if (name.value.trim() === "") {
        alert("يرجى إدخال اسمك أولاً قبل الدخول! 😊");
        return; // بنستخدم return عشان نوقف الدالة هنا وميكملش الكود اللي تحت
    }

    // 2. لو المستخدم كتب اسمه، الكود هيكمل عادي
    localStorage.setItem("name", name.value);
    window.location.href = "./home.html";
}

// باقي الكود بتاعك الخاص بصفحة home
// ضفنا بس شرط يتأكد إن name1 موجود عشان ميعملش إيرور في صفحة الـ index
if (name1) {
    let storedName = localStorage.getItem("name");
    
    // لو مفيش اسم متخزن نعرض user، غير كده نعرض الاسم
    if (storedName == null || storedName.trim() === "") {
        name1.innerHTML = "user";
    } else {
        name1.innerHTML = storedName;
    }
    
    console.log(name1.innerHTML);
    console.log(localStorage.getItem("name"));
}