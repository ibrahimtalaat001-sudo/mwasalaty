 // تحديد العناصر من الـ DOM
const fareInput = document.getElementById('fare-price');
const amountInput = document.getElementById('amount-paid');
const peopleInput = document.getElementById('people-count');
const totalDisplay = document.getElementById('total-change');
const resultLabel = document.getElementById('result-label');
const resetBtn = document.getElementById('reset-btn');

// وظيفة الحساب الأساسية
function calculate() {
    let fare = Number(fareInput.value) || 0;
    let paid = Number(amountInput.value) || 0;
    let count = Number(peopleInput.value) || 0;

    let change = paid - (fare * count);

    // تحديث الرقم في الكارت
    totalDisplay.innerText = Math.abs(change); // بنعرض الرقم موجب دايماً

    // تغيير النص بناءً على الحالة
    if (change < 0) {
        resultLabel.innerText = "لسه عليه ياصحبي:";
        totalDisplay.style.color = "#ffbdad"; // لون فاتح شوية في حالة المديونية
    } else {
        resultLabel.innerText = "باقيله ياصحبي:";
        totalDisplay.style.color = "#ffffff";
    }
}

// تشغيل الحساب فورياً مع كل حرف يتكتب في أي Input
[fareInput, amountInput, peopleInput].forEach(input => {
    input.addEventListener('input', calculate);
});

// زرار "إشطا" يمسح البيانات ما عدا سعر الأجرة الأساسي
resetBtn.onclick = function() {
    amountInput.value = "";
    peopleInput.value = "";
    totalDisplay.innerText = "0";
    resultLabel.innerText = "باقيله ياصحبي:";
    totalDisplay.style.color = "#ffffff";
    
    // تركيز الماوس يرجع لأول خانة دفع
    amountInput.focus();
};


if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js');
}