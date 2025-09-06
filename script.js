// Navbar is sticky with CSS, no JS needed for basic sticky behavior

document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('mouseenter', function () {
        btn.style.fontWeight = 'bold';
    });
    btn.addEventListener('mouseleave', function () {
        btn.style.fontWeight = 'normal';
    });
});

// Example: Crop details button click
const cropBtn = document.querySelector('.crop-btn');
if (cropBtn) {
    cropBtn.addEventListener('click', () => {
        alert('पिक तपशील (डेमो): या बटणावर क्लिक केले!');
    });
}



// crop- management

// Example button interactions
document.querySelectorAll('.crop-detail-btn').forEach(function(btn){
    btn.addEventListener('click', function(){
        alert('पिक तपशील पाहा (डेमो)');
    });
});
document.querySelector('.add-crop-btn').addEventListener('click', function(){
    alert('नवीन पिक जोडण्यासाठी प्रक्रिया (डेमो)');
});
document.querySelectorAll('.planning-btn').forEach(function(btn){
    btn.addEventListener('click', function(){
        alert('नियोजन पूर्ण करा!');
    });
});


// weather- style

// Example: Interactive advice click
document.querySelectorAll('.advice-item').forEach(function(item){
    item.addEventListener('click', function(){
        alert('Advice detail: ' + item.textContent);
    });
});


// report- style

// Example: Button actions
document.querySelectorAll('.report-btn, .view-full-report-btn, .new-report-btn').forEach(function(btn){
    btn.addEventListener('click', function(){
        alert('Action for: ' + btn.textContent);
    });
});


// farmer script

// Example: Profile button actions
document.querySelectorAll('.profile-btn').forEach(function(btn){
    btn.addEventListener('click', function(){
        alert('संपूर्ण शेतकरी प्रोफाइल (डेमो)');
    });
});
document.querySelector('.add-farmer-btn').addEventListener('click', function(){
    alert('नवा शेतकरी जोडण्यासाठी प्रक्रिया (डेमो)');
});


// settings script

// Example: Toggle switches & buttons
document.getElementById('notifySwitch').addEventListener('change', function(){
    alert('सूचना ' + (this.checked ? 'सक्षम' : 'अक्षम') + ' केल्या!');
});
document.getElementById('darkSwitch').addEventListener('change', function(){
    document.body.classList.toggle('dark-mode');
});
document.getElementById('backupBtn').addEventListener('click', function(){
    alert('बॅकअप प्रक्रिया सुरु...');
});
document.getElementById('restoreBtn').addEventListener('click', function(){
    alert('रीस्टोर प्रक्रिया सुरु...');
});
document.getElementById('passwordInput').addEventListener('focus', function(){
    this.type='password';
});


//contact scirpt

// Contact form submission (demo)
document.getElementById('contactForm').addEventListener('submit', function(e){
    e.preventDefault();
    alert('संदेश यशस्वीरित्या पाठवला!');
});

// FAQ: expand/collapse or informative click (optional)
// Chat/support/tutorial button actions
document.querySelectorAll('.chat-btn, .side-link').forEach(function(btn){
    btn.addEventListener('click', function(){
        alert('उपयुक्त मदत/ट्युटोरियल (डेमो)');
    });
});

