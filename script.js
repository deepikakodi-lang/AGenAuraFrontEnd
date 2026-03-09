document.addEventListener("DOMContentLoaded", function () {

    let selectedDomain = "All Domains";

    const searchInput = document.getElementById("typeaheadSearch");
    const domainItems = document.querySelectorAll(".domain-item");
    const mainContent = document.querySelector(".main-content");

    /* Typeahead Search */
    searchInput.addEventListener("keyup", function () {
        const value = this.value.toLowerCase();

        domainItems.forEach(function (item) {
            const text = item.textContent.toLowerCase();
            item.style.display = text.includes(value) ? "flex" : "none";
        });
    });

    const domainData = {
        "Insurance": { icon: "🛡️", title: "Insurance AI Assistant", description: "Automates policy processing and claims validation." },
        "Logistics": { icon: "🚚", title: "Logistics AI Assistant", description: "Optimizes shipment tracking and delivery routes." },
        "HealthCare": { icon: "🏥", title: "Healthcare AI Assistant", description: "Improves patient management and diagnostics support." },
        "Finance": { icon: "💰", title: "Finance AI Assistant", description: "Automates financial analysis and fraud detection." },
        "HRRecruitment": { icon: "🤖", title: "Recruitment AI Assistant", description: "Automates resume screening and hiring workflow." },
        "Education": { icon: "🎓", title: "Education AI Assistant", description: "Supports grading and personalized learning." },
        "Manufacturing": { icon: "🏭", title: "Manufacturing AI Assistant", description: "Improves production and predictive maintenance." },
        "Retail": { icon: "🛒", title: "Retail AI Assistant", description: "Enhances inventory and customer analytics." },
        "ECommerce": { icon: "📦", title: "ECommerce AI Assistant", description: "Improves product recommendation and automation." }
    };

    function renderAllDomains() {

        let cardsHTML = `
            <div class="content-header">
                <h1>All Domains</h1>
            </div>
            <div class="all-domain-grid">
        `;

        for (let key in domainData) {
            cardsHTML += `
                <div class="solution-card">
                    <div class="solution-header">
                        <div class="solution-icon">${domainData[key].icon}</div>
                        <h2>${domainData[key].title}</h2>
                    </div>
                    <p class="solution-description">
                        ${domainData[key].description}
                    </p>
                    <button class="demo-button" onclick="openDemo('${key}')">
                        Live Demo
                    </button>
                </div>
            `;
        }

        cardsHTML += `</div>`;
        mainContent.innerHTML = cardsHTML;
    }

    function renderSingleDomain(domain) {

        const data = domainData[domain];

        mainContent.innerHTML = `
            <div class="content-header">
                <h1>${domain}</h1>
            </div>

            <div class="solution-card">
                <div class="solution-header">
                    <div class="solution-icon">${data.icon}</div>
                    <h2>${data.title}</h2>
                </div>
                <p class="solution-description">
                    ${data.description}
                </p>
                <button class="demo-button" onclick="openDemo('${domain}')">
                    Live Demo
                </button>
            </div>
        `;
    }

    domainItems.forEach(item => {
        item.addEventListener("click", function () {

            domainItems.forEach(i => i.classList.remove("active"));
            this.classList.add("active");

            const domain = this.innerText.trim();

            if (domain === "All Domains") {
                renderAllDomains();
            } else {
                renderSingleDomain(domain);
            }
        });
    });

    // Default load
    renderAllDomains();
});


function openDemo(domainName) {

    const uploadPages = {
        "Insurance": "upload_insurance.html",
        "Logistics": "upload_logistics.html",
        "HealthCare": "upload_healthcare.html",
        "Finance": "upload_finance.html",
        "HRRecruitment": "upload_hr.html",
        "Education": "upload_education.html",
        "Manufacturing": "upload_manufacturing.html",
        "Retail": "upload_retail.html",
        "ECommerce": "upload_ecommerce.html"
    };

    if (uploadPages[domainName]) {
        window.open(uploadPages[domainName], "_blank");
    } else {
        alert("No page mapped for this domain.");
    }
}

// User Dropdown Toggle
const userProfile = document.getElementById("userProfile");
const userDropdown = document.getElementById("userDropdown");

userProfile.addEventListener("click", function (e) {
    e.stopPropagation();
    userDropdown.classList.toggle("active");
});

// Close dropdown when clicking outside
document.addEventListener("click", function () {
    userDropdown.classList.remove("active");
});

// OPEN MODALS
document.getElementById("openProfile").addEventListener("click", function () {
    document.getElementById("profileModal").classList.add("active");
    userDropdown.classList.remove("active");
});

document.getElementById("openSettings").addEventListener("click", function () {
    document.getElementById("settingsModal").classList.add("active");
    userDropdown.classList.remove("active");
});

document.getElementById("openPassword").addEventListener("click", function () {
    document.getElementById("passwordModal").classList.add("active");
    userDropdown.classList.remove("active");
});

// CLOSE BUTTONS
document.querySelectorAll(".close-btn").forEach(btn => {
    btn.addEventListener("click", function () {
        const modalId = this.getAttribute("data-close");
        document.getElementById(modalId).classList.remove("active");
    });
});

// CLOSE WHEN CLICKING OUTSIDE
document.querySelectorAll(".profile-modal").forEach(modal => {
    modal.addEventListener("click", function (e) {
        if (e.target === modal) {
            modal.classList.remove("active");
        }
    });
});