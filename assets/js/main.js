/* ----------------------------------------------------
   SHE CAN FOUNDATION — INTERACTIVE ENGINE
   Handcrafted with care by Antigravity.
------------------------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. Dynamic Header Scroll Effect ---
    const siteHeader = document.getElementById("siteHeader");
    const handleHeaderScroll = () => {
        if (window.scrollY > 40) {
            siteHeader.classList.add("scrolled");
        } else {
            siteHeader.classList.remove("scrolled");
        }
    };
    
    window.addEventListener("scroll", handleHeaderScroll);
    handleHeaderScroll(); // Trigger initially to catch active scroll state on reload


    // --- 2. Mobile Navigation Toggle ---
    const menuToggle = document.getElementById("menuToggle");
    const mobileNav = document.getElementById("mobileNav");
    const mobileLinks = document.querySelectorAll(".mobile-nav-item");

    const toggleMobileMenu = () => {
        const isOpen = menuToggle.classList.contains("active");
        
        if (isOpen) {
            // Close menu
            menuToggle.classList.remove("active");
            mobileNav.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            document.body.style.overflow = ""; // Re-enable body scroll
        } else {
            // Open menu
            menuToggle.classList.add("active");
            mobileNav.classList.add("open");
            menuToggle.setAttribute("aria-expanded", "true");
            document.body.style.overflow = "hidden"; // Prevent body scroll
        }
    };

    menuToggle.addEventListener("click", toggleMobileMenu);

    // Close mobile nav when clicking any nav link
    mobileLinks.forEach(link => {
        link.addEventListener("click", () => {
            if (mobileNav.classList.contains("open")) {
                toggleMobileMenu();
            }
        });
    });


    // --- 3. Dynamic Scroll Entrance (Intersection Observer) ---
    // Instead of cluttering the HTML structure, we dynamically add fade-up-trigger classes
    // to targeted structural components for a sleek handcrafted reveal.
    const animateTargets = [
        ".hero-content",
        ".hero-media",
        ".intro-quote",
        ".about-media",
        ".about-content",
        ".programs-header",
        ".program-card",
        ".volunteer-info",
        ".volunteer-action-card",
        ".contact-header",
        ".contact-card"
    ];

    // Select and assign classes
    animateTargets.forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach((el, index) => {
            el.classList.add("fade-up-trigger");
            
            // Add a progressive delay to grids/lists of elements for elegant wave animations
            if (selector === ".program-card" || selector === ".contact-card") {
                const delay = (index % 4) * 100;
                if (delay > 0) {
                    el.classList.add(`delay-${delay}`);
                }
            }
        });
    });

    const observerOptions = {
        root: null,
        rootMargin: "0px 0px -8% 0px", // triggers slightly before elements enter full view
        threshold: 0.1
    };

    const entranceObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("in-view");
                observer.unobserve(entry.target); // Animate once
            }
        });
    }, observerOptions);

    const elementsToAnimate = document.querySelectorAll(".fade-up-trigger");
    elementsToAnimate.forEach(el => entranceObserver.observe(el));


    // --- 4. Editorial Parallax Scroll Effect ---
    const parallaxImage = document.getElementById("parallaxImage");
    if (parallaxImage) {
        window.addEventListener("scroll", () => {
            const scrollPosition = window.scrollY;
            const parentSection = parallaxImage.closest(".gallery-parallax-section");
            const sectionTop = parentSection.offsetTop;
            const sectionHeight = parentSection.offsetHeight;
            const viewportHeight = window.innerHeight;

            // Check if parallax section is visible in the viewport
            if (scrollPosition + viewportHeight > sectionTop && scrollPosition < sectionTop + sectionHeight) {
                // Calculate percentage scroll inside section
                const relativeScroll = (scrollPosition + viewportHeight - sectionTop) / (sectionHeight + viewportHeight);
                // Subtle range of offset (-10% to 10% translation)
                const translateY = (relativeScroll - 0.5) * 60; // 60px max offset range
                parallaxImage.style.transform = `translateY(${translateY}px) scale(1.05)`;
            }
        });
    }


    // --- 5. Interactive Form Submission Handler ---
    const volunteerForm = document.getElementById("volunteerForm");
    const formSuccessMessage = document.getElementById("formSuccessMessage");

    if (volunteerForm) {
        volunteerForm.addEventListener("submit", (e) => {
            e.preventDefault(); // Stop default form redirect

            // Retrieve form values
            const formData = new FormData(volunteerForm);
            const submission = {
                name: formData.get("name"),
                email: formData.get("email"),
                role: formData.get("role"),
                timestamp: new Date().toLocaleString()
            };

            // Save to browser's LocalStorage for local testing and presentation
            const existingSubmissions = JSON.parse(localStorage.getItem("shecan_volunteer_submissions") || "[]");
            existingSubmissions.push(submission);
            localStorage.setItem("shecan_volunteer_submissions", JSON.stringify(existingSubmissions));

            // Output a styled confirmation directly to browser DevTools console
            console.group("%c🌿 She Can Foundation — New Application Saved!", "color: #3D5A45; font-size: 14px; font-weight: bold; font-family: Georgia, serif;");
            console.log(`%cName: %c${submission.name}`, "font-weight: bold; color: #5A675D;", "color: #1C221E;");
            console.log(`%cEmail: %c${submission.email}`, "font-weight: bold; color: #5A675D;", "color: #1C221E;");
            console.log(`%cRequested Role: %c${submission.role}`, "font-weight: bold; color: #5A675D;", "color: #1C221E;");
            console.log(`%cTimestamp: %c${submission.timestamp}`, "font-weight: bold; color: #5A675D;", "color: #1C221E;");
            console.log("%cStored locally under the key 'shecan_volunteer_submissions'.", "color: #8B7E74; font-style: italic;");
            console.groupEnd();

            // Create warm transition
            volunteerForm.style.transition = "opacity 0.3s ease";
            volunteerForm.style.opacity = "0";

            setTimeout(() => {
                volunteerForm.style.display = "none";
                formSuccessMessage.style.display = "block";
            }, 300);
        });
    }


    // --- 6. Active Navigation Link Tracker ---
    const navItems = document.querySelectorAll(".nav-item");
    const sections = document.querySelectorAll("section[id]");

    window.addEventListener("scroll", () => {
        let currentSectionId = "";
        const scrollPos = window.scrollY + 200; // Offset for headers

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            if (scrollPos >= top && scrollPos < top + height) {
                currentSectionId = section.getAttribute("id");
            }
        });

        navItems.forEach(item => {
            item.classList.remove("active");
            const href = item.getAttribute("href");
            if (href === `#${currentSectionId}` || (currentSectionId === "home" && href === "#")) {
                item.classList.add("active");
            }
        });
    });

    // --- 7. Submissions Panel Drawer Handler ---
    const submissionsModal = document.getElementById("submissionsModal");
    const viewSubmissionsTrigger = document.getElementById("viewSubmissionsTrigger");
    const closeSubmissionsModal = document.getElementById("closeSubmissionsModal");
    const submissionsContainer = document.getElementById("submissionsContainer");
    const clearSubmissionsBtn = document.getElementById("clearSubmissionsBtn");
    const downloadCsvBtn = document.getElementById("downloadCsvBtn");

    const renderSubmissions = () => {
        const data = JSON.parse(localStorage.getItem("shecan_volunteer_submissions") || "[]");
        if (data.length === 0) {
            submissionsContainer.innerHTML = `
                <div class="empty-state">
                    <h4 class="empty-state-title">No submissions yet</h4>
                    <p class="empty-state-desc">Try filling out the volunteer application form on the website first!</p>
                </div>
            `;
            if (downloadCsvBtn) downloadCsvBtn.style.display = "none";
            if (clearSubmissionsBtn) clearSubmissionsBtn.style.display = "none";
        } else {
            if (downloadCsvBtn) downloadCsvBtn.style.display = "inline-flex";
            if (clearSubmissionsBtn) clearSubmissionsBtn.style.display = "inline-flex";
            
            let tableRows = data.map(sub => `
                <tr>
                    <td><strong>${escapeHtml(sub.name)}</strong></td>
                    <td><a href="mailto:${escapeHtml(sub.email)}" style="color: var(--color-primary-green); text-decoration: underline;">${escapeHtml(sub.email)}</a></td>
                    <td><span class="sub-role">${escapeHtml(sub.role)}</span></td>
                    <td><span class="sub-time">${escapeHtml(sub.timestamp)}</span></td>
                </tr>
            `).join('');

            submissionsContainer.innerHTML = `
                <div class="submissions-table-wrapper">
                    <table class="submissions-table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${tableRows}
                        </tbody>
                    </table>
                </div>
            `;
        }
    };

    const escapeHtml = (text) => {
        return text
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    };

    if (viewSubmissionsTrigger) {
        viewSubmissionsTrigger.addEventListener("click", (e) => {
            e.preventDefault();
            renderSubmissions();
            submissionsModal.classList.add("open");
            submissionsModal.setAttribute("aria-hidden", "false");
            document.body.style.overflow = "hidden"; // Prevent background scrolling
        });
    }

    const closeModal = () => {
        submissionsModal.classList.remove("open");
        submissionsModal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = ""; // Re-enable background scrolling
    };

    if (closeSubmissionsModal) {
        closeSubmissionsModal.addEventListener("click", closeModal);
    }

    // Close on overlay background click
    if (submissionsModal) {
        submissionsModal.addEventListener("click", (e) => {
            if (e.target === submissionsModal) {
                closeModal();
            }
        });
    }

    // Clear Local Storage Applications
    if (clearSubmissionsBtn) {
        clearSubmissionsBtn.addEventListener("click", () => {
            if (confirm("Are you sure you want to clear all locally stored submissions? This action cannot be undone.")) {
                localStorage.removeItem("shecan_volunteer_submissions");
                renderSubmissions();
            }
        });
    }

    // Export to Excel / CSV Download trigger
    if (downloadCsvBtn) {
        downloadCsvBtn.addEventListener("click", () => {
            const data = JSON.parse(localStorage.getItem("shecan_volunteer_submissions") || "[]");
            if (data.length === 0) return;

            // Assemble CSV structures
            const csvHeaders = ["Name", "Email", "Role", "Timestamp"];
            const csvRows = [
                csvHeaders.join(","),
                ...data.map(sub => [
                    `"${sub.name.replace(/"/g, '""')}"`,
                    `"${sub.email.replace(/"/g, '""')}"`,
                    `"${sub.role.replace(/"/g, '""')}"`,
                    `"${sub.timestamp}"`
                ].join(","))
            ];

            const csvContent = "data:text/csv;charset=utf-8," + csvRows.join("\n");
            const encodedUri = encodeURI(csvContent);
            const link = document.createElement("a");
            link.setAttribute("href", encodedUri);
            link.setAttribute("download", `shecan_volunteer_submissions_${Date.now()}.csv`);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        });
    }

});
