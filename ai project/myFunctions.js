// بيانات التطبيقات الافتراضية
let applications = [
    {
        id: 1,
        name: "ChatGPT",
        company: "OpenAI",
        website: "https://chat.openai.com",
        isFree: "مجاني",
        category: "Education",
        description: "مساعد ذكي للمحادثة والإجابة على الأسئلة"
    },
    {
        id: 2,
        name: "Midjourney",
        company: "Midjourney Inc",
        website: "https://www.midjourney.com",
        isFree: "غير مجاني",
        category: "Arts",
        description: "تطبيق لإنشاء الصور الفنية باستخدام الذكاء الاصطناعي"
    },
    {
        id: 3,
        name: "Grammarly",
        company: "Grammarly Inc",
        website: "https://www.grammarly.com",
        isFree: "مجاني",
        category: "Education",
        description: "مساعد كتابة ذكي لتحسين القواعد اللغوية والأسلوب"
    }
];

// تحميل البيانات من localStorage إذا كانت موجودة
$(document).ready(function() {
    const savedApps = localStorage.getItem('aiApplications');
    if (savedApps) {
        applications = JSON.parse(savedApps);
    }
    
    // تهيئة صفحة التطبيقات
    if (window.location.pathname.includes('apps.html')) {
        initializeAppsPage();
    }
    
    // تهيئة نموذج الإضافة
    if (window.location.pathname.includes('add_app.html')) {
        initializeAddForm();
    }
});

// تهيئة صفحة التطبيقات
function initializeAppsPage() {
    displayApplications();
}

// عرض التطبيقات في الجدول
function displayApplications() {
    const tbody = $('#appsTableBody');
    tbody.empty();
    
    applications.forEach((app, index) => {
        const row = 
            <tr>
                <td>${app.name}</td>
                <td>${app.company}</td>
                <td>${app.category}</td>
                <td>${app.isFree}</td>
                <td>
                    <button class="toggle-details" data-index="${index}">
                        إظهار التفاصيل
                    </button>
                </td>
            </tr>
            <tr class="app-details-row" id="details-${index}" style="display: none;">
                <td colspan="5">
                    <div class="app-details">
                        <div class="detail-row">
                            <strong>الموقع الإلكتروني:</strong> 
                            <a href="${app.website}" target="_blank" class="link">${app.website}</a>
                        </div>
                        <div class="detail-row">
                            <strong>شرح مختصر:</strong> ${app.description}
                        </div>
                        <div class="detail-row">
                            <strong>وسائط متعددة:</strong>
                            <div class="media-placeholder">
                                [مكان للصورة، الملف الصوتي، أو الفيديو]
                            </div>
                        </div>
                    </div>
                </td>
            </tr>
        ;
        tbody.append(row);
    });
    
    // إضافة event listeners للأزرار
    $('.toggle-details').click(function() {
        const index = $(this).data('index');
        const detailsRow = $(#details-${index});
        detailsRow.slideToggle();
        
        // تغيير نص الزر
        const button = $(this);
        if (detailsRow.is(':visible')) {
            button.text('إخفاء التفاصيل');
        } else {
            button.text('إظهار التفاصيل');
        }
    });
}

// تهيئة نموذج الإضافة
function initializeAddForm() {
    $('#appForm').on('submit', function(e) {
        e.preventDefault();
        if (validateForm()) {
            addNewApplication();
        }
    });
    
    // التحقق من صحة الحقول أثناء الكتابة
    $('#appName').on('input', validateAppName);
    $('#companyName').on('input', validateCompanyName);
    $('#website').on('input', validateWebsite);
}
// التحقق من صحة نموذج الإضافة
function validateForm() {
    const isAppNameValid = validateAppName();
    const isCompanyNameValid = validateCompanyName();
    const isWebsiteValid = validateWebsite();
    const isCategoryValid = $('#category').val() !== '';
    const isDescriptionValid = $('#description').val().trim() !== '';
    const isFreeSelected = $('input[name="isFree"]:checked').length > 0;
    
    if (!isCategoryValid) {
        alert('يرجى اختيار مجال الاستخدام');
        return false;
    }
    
    if (!isDescriptionValid) {
        alert('يرجى إدخال شرح مختصر عن التطبيق');
        return false;
    }
    
    if (!isFreeSelected) {
        alert('يرجى اختيار إذا كان التطبيق مجاني أو غير مجاني');
        return false;
    }
    
    return isAppNameValid && isCompanyNameValid && isWebsiteValid;
}

// التحقق من اسم التطبيق (أحرف إنجليزية فقط بدون فراغات)
function validateAppName() {
    const appName = $('#appName').val().trim();
    const errorElement = $('#appNameError');
    
    const englishOnly = /^[A-Za-z]+$/.test(appName);
    
    if (appName === '') {
        errorElement.text('يرجى إدخال اسم التطبيق');
        return false;
    } else if (!englishOnly) {
        errorElement.text('يجب أن يحتوي اسم التطبيق على أحرف إنجليزية فقط بدون فراغات');
        return false;
    } else {
        errorElement.text('');
        return true;
    }
}

// التحقق من اسم الشركة (أحرف إنجليزية فقط)
function validateCompanyName() {
    const companyName = $('#companyName').val().trim();
    const errorElement = $('#companyNameError');
    
    const englishOnly = /^[A-Za-z\s]+$/.test(companyName);
    
    if (companyName === '') {
        errorElement.text('يرجى إدخال اسم الشركة');
        return false;
    } else if (!englishOnly) {
        errorElement.text('يجب أن يحتوي اسم الشركة على أحرف إنجليزية فقط');
        return false;
    } else {
        errorElement.text('');
        return true;
    }
}

// التحقق من الموقع الإلكتروني
function validateWebsite() {
    const website = $('#website').val().trim();
    const errorElement = $('#websiteError');
    
    const urlPattern = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/;
    
    if (website === '') {
        errorElement.text('يرجى إدخال الموقع الإلكتروني');
        return false;
    } else if (!urlPattern.test(website)) {
        errorElement.text('يرجى إدخال عنوان URL صحيح');
        return false;
    } else {
        errorElement.text('');
        return true;
    }
}

// إضافة تطبيق جديد
function addNewApplication() {
    const newApp = {
        id: applications.length + 1,
        name: $('#appName').val().trim(),
        company: $('#companyName').val().trim(),
        website: $('#website').val().trim(),
        isFree: $('input[name="isFree"]:checked').val(),
        category: $('#category').val(),
        description: $('#description').val().trim()
    };
    
    applications.push(newApp);
    
    // حفظ في localStorage
    localStorage.setItem('aiApplications', JSON.stringify(applications));
    
    // إظهار رسالة نجاح
    alert('تم إضافة التطبيق بنجاح!');
    
    // الانتقال إلى صفحة التطبيقات
    window.location.href = 'apps.html';
}

// وظيفة لإعادة تعيين النموذج (سيتم استدعاؤها من الزر)
function resetForm() {
    $('#appForm')[0].reset();
    $('.error-message').text('');
}