// --- Tech Stack Configurations ---
const TECH_STACK = {
    frontend: [
        { id: "html5", name: "HTML5", badge: "HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" },
        { id: "css3", name: "CSS3", badge: "CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" },
        { id: "javascript", name: "JavaScript", badge: "JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" },
        { id: "typescript", name: "TypeScript", badge: "TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" },
        { id: "react", name: "React", badge: "React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" },
        { id: "vue", name: "Vue.js", badge: "Vue.js-35495E?style=for-the-badge&logo=vuedotjs&logoColor=4FC08D" },
        { id: "angular", name: "Angular", badge: "Angular-DD0031?style=for-the-badge&logo=angular&logoColor=white" },
        { id: "nextjs", name: "Next.js", badge: "Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" },
        { id: "tailwind", name: "Tailwind CSS", badge: "Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" },
        { id: "sass", name: "Sass", badge: "Sass-CC6699?style=for-the-badge&logo=sass&logoColor=white" }
    ],
    backend: [
        { id: "nodejs", name: "Node.js", badge: "Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" },
        { id: "express", name: "Express.js", badge: "Express.js-000000?style=for-the-badge&logo=express&logoColor=white" },
        { id: "python", name: "Python", badge: "Python-3776AB?style=for-the-badge&logo=python&logoColor=white" },
        { id: "django", name: "Django", badge: "Django-092E20?style=for-the-badge&logo=django&logoColor=white" },
        { id: "fastapi", name: "FastAPI", badge: "FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white" },
        { id: "go", name: "Go", badge: "Go-00ADD8?style=for-the-badge&logo=go&logoColor=white" },
        { id: "java", name: "Java", badge: "Java-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white" },
        { id: "spring", name: "Spring Boot", badge: "Spring_Boot-6DB33F?style=for-the-badge&logo=spring-boot&logoColor=white" },
        { id: "dotnet", name: ".NET", badge: ".NET-512BD4?style=for-the-badge&logo=dotnet&logoColor=white" }
    ],
    "database-devops": [
        { id: "postgres", name: "PostgreSQL", badge: "PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white" },
        { id: "mongodb", name: "MongoDB", badge: "MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white" },
        { id: "mysql", name: "MySQL", badge: "MySQL-00758F?style=for-the-badge&logo=mysql&logoColor=white" },
        { id: "sqlite", name: "SQLite", badge: "SQLite-07405E?style=for-the-badge&logo=sqlite&logoColor=white" },
        { id: "redis", name: "Redis", badge: "Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white" },
        { id: "firebase", name: "Firebase", badge: "Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black" },
        { id: "docker", name: "Docker", badge: "Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" },
        { id: "aws", name: "AWS", badge: "AWS-232F3E?style=for-the-badge&logo=amazon-aws&logoColor=white" },
        { id: "vercel", name: "Vercel", badge: "Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" }
    ],
    tools: [
        { id: "git", name: "Git", badge: "Git-F05032?style=for-the-badge&logo=git&logoColor=white" },
        { id: "github", name: "GitHub", badge: "GitHub-100000?style=for-the-badge&logo=github&logoColor=white" },
        { id: "vscode", name: "VS Code", badge: "VS_Code-007ACC?style=for-the-badge&logo=visual-studio-code&logoColor=white" },
        { id: "figma", name: "Figma", badge: "Figma-F24E1E?style=for-the-badge&logo=figma&logoColor=white" },
        { id: "postman", name: "Postman", badge: "Postman-FF6C37?style=for-the-badge&logo=postman&logoColor=white" },
        { id: "linux", name: "Linux", badge: "Linux-FCC624?style=for-the-badge&logo=linux&logoColor=black" }
    ]
};

// Selected Tech Stack Set
const selectedTech = new Set(["html5", "css3", "javascript", "react", "nodejs", "git", "github"]);

// --- Initialize Badge Grids ---
function initBadgeGrids() {
    for (const [category, items] of Object.entries(TECH_STACK)) {
        const grid = document.querySelector(`.badge-grid[data-category="${category}"]`);
        if (!grid) continue;
        
        grid.innerHTML = "";
        items.forEach(item => {
            const badgeEl = document.createElement("div");
            badgeEl.className = `tech-badge-item ${selectedTech.has(item.id) ? "selected" : ""}`;
            badgeEl.setAttribute("data-id", item.id);
            
            // Render nice shields.io icon
            const badgeImgUrl = `https://img.shields.io/badge/${item.badge}`;
            
            badgeEl.innerHTML = `
                <img src="${badgeImgUrl}" alt="${item.name}" style="height: 18px; margin-bottom: 2px;">
                <span>${item.name}</span>
            `;
            
            badgeEl.addEventListener("click", () => {
                if (selectedTech.has(item.id)) {
                    selectedTech.delete(item.id);
                    badgeEl.classList.remove("selected");
                } else {
                    selectedTech.add(item.id);
                    badgeEl.classList.add("selected");
                }
                updateAll();
            });
            
            grid.appendChild(badgeEl);
        });
    }
}

// --- Accordion Editor Sections ---
function initAccordion() {
    const sections = document.querySelectorAll(".editor-section");
    sections.forEach(section => {
        const trigger = section.querySelector(".section-trigger");
        trigger.addEventListener("click", () => {
            const isActive = section.classList.contains("active");
            
            // Close all
            sections.forEach(s => s.classList.remove("active"));
            
            // Toggle clicked
            if (!isActive) {
                section.classList.add("active");
            }
        });
    });
}

// --- Tab Switching ---
function initTabs() {
    const tabs = document.querySelectorAll(".tab-btn");
    const contents = document.querySelectorAll(".tab-content");
    
    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            tabs.forEach(t => t.classList.remove("active"));
            contents.forEach(c => c.classList.remove("active"));
            
            tab.classList.add("active");
            const targetTab = tab.getAttribute("data-tab");
            document.getElementById(`tab-${targetTab}`).classList.add("active");
        });
    });
}

// --- Dynamic Markdown Compilation ---
function generateMarkdown() {
    const name = document.getElementById("input-name").value.trim() || "Ahmet Yılmaz";
    const username = document.getElementById("input-username").value.trim() || "ahmetyilmaz";
    const title = document.getElementById("input-title").value.trim() || "Full Stack Developer";
    const bio = document.getElementById("input-bio").value.trim() || "";
    
    // Status items
    const workingOn = document.getElementById("input-working-on").value.trim();
    const learning = document.getElementById("input-learning").value.trim();
    const collaborate = document.getElementById("input-collaborate").value.trim();
    const askMe = document.getElementById("input-ask-me").value.trim();
    const funFact = document.getElementById("input-fun-fact").value.trim();
    
    // Stats settings
    const showStats = document.getElementById("chk-stats-card").checked;
    const showLangs = document.getElementById("chk-lang-card").checked;
    const showStreak = document.getElementById("chk-streak-card").checked;
    const showVisitor = document.getElementById("chk-visitor-counter").checked;
    const statsTheme = document.getElementById("stats-theme-select").value;
    
    // Social links
    const linkedin = document.getElementById("social-linkedin").value.trim();
    const twitter = document.getElementById("social-twitter").value.trim();
    const instagram = document.getElementById("social-instagram").value.trim();
    const website = document.getElementById("social-website").value.trim();
    const email = document.getElementById("social-email").value.trim();

    let md = `# Hi there, I'm ${name} 👋\n`;
    md += `### ${title}\n\n`;
    
    if (bio) {
        md += `${bio}\n\n`;
    }
    
    // Visitor counter
    if (showVisitor) {
        md += `![Ziyaretçi Sayısı](https://komarev.com/ghpvc/?username=${username}&color=6366f1&style=flat-square)\n\n`;
    }
    
    // Activities / Status list
    if (workingOn || learning || collaborate || askMe || funFact) {
        md += `## 🚀 Neler Yapıyorum?\n`;
        if (workingOn) md += `- 🔭 Şu an **${workingOn}** üzerinde çalışıyorum.\n`;
        if (learning) md += `- 🌱 Şu an **${learning}** öğreniyorum.\n`;
        if (collaborate) md += `- 🤝 Hangi konularda işbirliğine açığım: **${collaborate}**\n`;
        if (askMe) md += `- 💬 Hangi konularda bana danışabilirsiniz: **${askMe}**\n`;
        if (funFact) md += `- ⚡ Eğlenceli bir bilgi: **${funFact}**\n`;
        md += `\n`;
    }
    
    // Tech Stack Badges
    if (selectedTech.size > 0) {
        md += `## 💻 Teknoloji Yığınım\n`;
        md += `<p align="left">\n`;
        
        // Find all matched badges in the TECH_STACK object
        const allBadges = [];
        for (const cat of Object.values(TECH_STACK)) {
            cat.forEach(item => {
                if (selectedTech.has(item.id)) {
                    allBadges.push(item);
                }
            });
        }
        
        allBadges.forEach(item => {
            md += `  <a href="https://github.com/${username}">\n`;
            md += `    <img src="https://img.shields.io/badge/${item.badge}" alt="${item.name}">\n`;
            md += `  </a>\n`;
        });
        
        md += `</p>\n\n`;
    }
    
    // Social Links Badges
    const socialsList = [];
    if (linkedin) socialsList.push({ name: "LinkedIn", color: "0A66C2", logo: "linkedin", url: `https://linkedin.com/in/${linkedin}` });
    if (twitter) socialsList.push({ name: "Twitter", color: "1DA1F2", logo: "twitter", url: `https://twitter.com/${twitter}` });
    if (instagram) socialsList.push({ name: "Instagram", color: "E4405F", logo: "instagram", url: `https://instagram.com/${instagram}` });
    if (website) socialsList.push({ name: "Website", color: "000000", logo: "globo", url: website });
    if (email) socialsList.push({ name: "Email", color: "D14836", logo: "gmail", url: `mailto:${email}` });

    if (socialsList.length > 0) {
        md += `## 🌐 İletişim\n`;
        md += `<p align="left">\n`;
        socialsList.forEach(soc => {
            md += `  <a href="${soc.url}" target="_blank">\n`;
            md += `    <img src="https://img.shields.io/badge/${soc.name}-${soc.color}?style=for-the-badge&logo=${soc.logo}&logoColor=white" alt="${soc.name}">\n`;
            md += `  </a>\n`;
        });
        md += `</p>\n\n`;
    }
    
    // GitHub Stats Cards
    if (showStats || showLangs || showStreak) {
        md += `## 📊 GitHub Analitik\n`;
        md += `<p align="center">\n`;
        
        if (showStats) {
            md += `  <img src="https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&theme=${statsTheme}&locale=tr" alt="GitHub Stats" />\n`;
        }
        if (showStreak) {
            md += `  <img src="https://github-readme-streak-stats.herokuapp.com/?user=${username}&theme=${statsTheme}" alt="GitHub Streak" />\n`;
        }
        if (showLangs) {
            md += `  <img src="https://github-readme-stats.vercel.app/api/top-langs/?username=${username}&layout=compact&theme=${statsTheme}&locale=tr" alt="Top Langs" />\n`;
        }
        
        md += `</p>\n`;
    }
    
    return md;
}

// --- Preview Renderer (HTML parser for markdown) ---
function renderMarkdownPreview(markdown) {
    const previewArea = document.getElementById("preview-render-area");
    if (!previewArea) return;
    
    // Basic Markdown elements to HTML converter (safely structured)
    let html = markdown;
    
    // 1. Headers
    html = html.replace(/^# (.*?)$/gm, '<h1>$1</h1>');
    html = html.replace(/^## (.*?)$/gm, '<h3>$1</h3>');
    html = html.replace(/^### (.*?)$/gm, '<p class="lead-subtitle"><strong>$1</strong></p>');
    
    // 2. Bold/Italic
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    
    // 3. Lists
    html = html.replace(/^\- (.*?)$/gm, '<li>$1</li>');
    // Wrap lists
    html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');
    
    // 4. Badges (align elements, HTML tags)
    // Simplify tags for preview display
    html = html.replace(/<p align="(left|center)">/g, '<div class="markdown-badge-row" style="text-align: $1;">');
    html = html.replace(/<\/p>/g, '</div>');
    html = html.replace(/<a href="(.*?)" target="_blank">/g, '<a href="$1" target="_blank">');
    html = html.replace(/<a href="(.*?)">/g, '<a href="$1">');
    html = html.replace(/<img src="(.*?)" alt="(.*?)"( \/)?>/g, '<img src="$1" alt="$2">');
    
    // Clean up empty lines
    html = html.replace(/\n\n/g, '<br>');
    
    previewArea.innerHTML = html;
}

// --- Portfolio Tab Sync ---
function updatePortfolioTab() {
    const name = document.getElementById("input-name").value.trim() || "Ahmet Yılmaz";
    const username = document.getElementById("input-username").value.trim() || "ahmetyilmaz";
    const title = document.getElementById("input-title").value.trim() || "Full Stack Developer";
    const bio = document.getElementById("input-bio").value.trim() || "";
    
    // Update basic portfolio info
    document.getElementById("portfolio-name").innerText = name;
    document.getElementById("portfolio-title").innerText = title;
    document.getElementById("portfolio-bio").innerText = bio;
    
    // Avatar picture from GitHub API
    const avatarImg = document.getElementById("portfolio-avatar-img");
    const avatarFallback = document.querySelector(".avatar-fallback");
    if (username) {
        avatarImg.src = `https://github.com/${username}.png`;
        avatarImg.style.display = "block";
        if (avatarFallback) avatarFallback.style.display = "none";
    } else {
        avatarImg.style.display = "none";
        if (avatarFallback) avatarFallback.style.display = "block";
    }
    
    // Render status details
    const workingOn = document.getElementById("input-working-on").value.trim();
    const learning = document.getElementById("input-learning").value.trim();
    const collaborate = document.getElementById("input-collaborate").value.trim();
    const askMe = document.getElementById("input-ask-me").value.trim();
    const funFact = document.getElementById("input-fun-fact").value.trim();
    
    const statusList = document.getElementById("portfolio-status-list");
    statusList.innerHTML = "";
    if (workingOn) statusList.innerHTML += `<li><i data-lucide="eye"></i> <span><strong>Proje:</strong> ${workingOn}</span></li>`;
    if (learning) statusList.innerHTML += `<li><i data-lucide="book-open"></i> <span><strong>Öğreniyor:</strong> ${learning}</span></li>`;
    if (collaborate) statusList.innerHTML += `<li><i data-lucide="users"></i> <span><strong>İşbirliği:</strong> ${collaborate}</span></li>`;
    if (askMe) statusList.innerHTML += `<li><i data-lucide="help-circle"></i> <span><strong>Danışma:</strong> ${askMe}</span></li>`;
    if (funFact) statusList.innerHTML += `<li><i data-lucide="zap"></i> <span><strong>Eğlenceli Bilgi:</strong> ${funFact}</span></li>`;
    
    // Render Selected Tech Stack tags
    const techList = document.getElementById("portfolio-tech-list");
    techList.innerHTML = "";
    
    // Get all matched tech stack items
    for (const cat of Object.values(TECH_STACK)) {
        cat.forEach(item => {
            if (selectedTech.has(item.id)) {
                const tag = document.createElement("div");
                tag.className = "portfolio-tech-tag";
                const badgeUrl = `https://img.shields.io/badge/${item.badge}`;
                tag.innerHTML = `
                    <img src="${badgeUrl}" alt="${item.name}">
                    <span>${item.name}</span>
                `;
                techList.appendChild(tag);
            }
        });
    }
    
    // Render social icons list
    const socialsList = document.getElementById("portfolio-socials-list");
    socialsList.innerHTML = "";
    
    const linkedin = document.getElementById("social-linkedin").value.trim();
    const twitter = document.getElementById("social-twitter").value.trim();
    const instagram = document.getElementById("social-instagram").value.trim();
    const website = document.getElementById("social-website").value.trim();
    const email = document.getElementById("social-email").value.trim();
    
    if (linkedin) socialsList.innerHTML += `<a href="https://linkedin.com/in/${linkedin}" class="portfolio-social-link" target="_blank"><i data-lucide="linkedin"></i></a>`;
    if (twitter) socialsList.innerHTML += `<a href="https://twitter.com/${twitter}" class="portfolio-social-link" target="_blank"><i data-lucide="twitter"></i></a>`;
    if (instagram) socialsList.innerHTML += `<a href="https://instagram.com/${instagram}" class="portfolio-social-link" target="_blank"><i data-lucide="instagram"></i></a>`;
    if (website) socialsList.innerHTML += `<a href="${website}" class="portfolio-social-link" target="_blank"><i data-lucide="globe"></i></a>`;
    if (email) socialsList.innerHTML += `<a href="mailto:${email}" class="portfolio-social-link" target="_blank"><i data-lucide="mail"></i></a>`;
    
    // Render Stats
    const statsArea = document.getElementById("portfolio-stats-images");
    statsArea.innerHTML = "";
    const showStats = document.getElementById("chk-stats-card").checked;
    const showLangs = document.getElementById("chk-lang-card").checked;
    const showStreak = document.getElementById("chk-streak-card").checked;
    const statsTheme = document.getElementById("stats-theme-select").value;
    
    if (showStats) {
        statsArea.innerHTML += `<img src="https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&theme=${statsTheme}&locale=tr" alt="GitHub Stats">`;
    }
    if (showStreak) {
        statsArea.innerHTML += `<img src="https://github-readme-streak-stats.herokuapp.com/?user=${username}&theme=${statsTheme}" alt="GitHub Streak">`;
    }
    if (showLangs) {
        statsArea.innerHTML += `<img src="https://github-readme-stats.vercel.app/api/top-langs/?username=${username}&layout=compact&theme=${statsTheme}&locale=tr" alt="Top Langs">`;
    }
    
    // Re-initialize lucide icons for dynamic elements
    lucide.createIcons();
}

// --- Main Update Trigger ---
function updateAll() {
    const markdown = generateMarkdown();
    
    // Code view update
    document.getElementById("code-output-area").innerText = markdown;
    
    // Render HTML preview
    renderMarkdownPreview(markdown);
    
    // Update Portfolio view
    updatePortfolioTab();
}

// --- Register Event Listeners for Input Elements ---
function registerInputEvents() {
    const inputs = [
        "input-name", "input-username", "input-title", "input-bio",
        "input-working-on", "input-learning", "input-collaborate", "input-ask-me", "input-fun-fact",
        "chk-stats-card", "chk-lang-card", "chk-streak-card", "chk-visitor-counter", "stats-theme-select",
        "social-linkedin", "social-twitter", "social-instagram", "social-website", "social-email"
    ];
    
    inputs.forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        
        const eventType = el.type === "checkbox" || el.tagName === "SELECT" ? "change" : "input";
        el.addEventListener(eventType, updateAll);
    });
}

// --- Copy to Clipboard Functionality ---
function initCopyBtn() {
    const copyBtn = document.getElementById("copy-code-btn");
    copyBtn.addEventListener("click", () => {
        const codeText = document.getElementById("code-output-area").innerText;
        navigator.clipboard.writeText(codeText).then(() => {
            const originalHTML = copyBtn.innerHTML;
            copyBtn.innerHTML = `<i data-lucide="check"></i> Kopyalandı!`;
            copyBtn.classList.remove("btn-primary");
            copyBtn.style.backgroundColor = "var(--accent)";
            copyBtn.style.color = "#ffffff";
            lucide.createIcons();
            
            setTimeout(() => {
                copyBtn.innerHTML = originalHTML;
                copyBtn.classList.add("btn-primary");
                copyBtn.removeAttribute("style");
                lucide.createIcons();
            }, 2000);
        });
    });
}

// --- Theme Toggle ---
function initThemeToggle() {
    const toggleBtn = document.getElementById("theme-toggle");
    toggleBtn.addEventListener("click", () => {
        const isDark = document.body.classList.toggle("dark-mode");
        document.body.classList.toggle("light-mode", !isDark);
        
        // Update toggle icon
        toggleBtn.innerHTML = isDark ? `<i data-lucide="sun"></i>` : `<i data-lucide="moon"></i>`;
        lucide.createIcons();
        
        updateAll();
    });
}

// --- App Boot ---
document.addEventListener("DOMContentLoaded", () => {
    initBadgeGrids();
    initAccordion();
    initTabs();
    registerInputEvents();
    initCopyBtn();
    initThemeToggle();
    
    // Initial Render
    updateAll();
    
    // Initialize Lucide Icons
    lucide.createIcons();
});
