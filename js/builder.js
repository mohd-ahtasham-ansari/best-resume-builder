let debounceTimer;

function initApp() {
    const hasData = localStorage.getItem('resumeCraftData_final_v14');
    if (!hasData) { fillDemoData(); } else { loadData(); }
    updateATS(); 
}

function debouncedSave() {
    clearTimeout(debounceTimer);
    syncDataToView();
    debounceTimer = setTimeout(() => { saveData(); updateATS(); }, 500); 
}

function fillDemoData() {
    // Fill inputs
    document.getElementById('inName').value = "Alex Chen";
    document.getElementById('inHeadline').value = "Senior Software Engineer | Java, React, AWS";
    document.getElementById('inEmail').value = "alex.chen@example.com";
    document.getElementById('inPhone').value = "+1 (555) 019-9923";
    document.getElementById('inLocation').value = "San Francisco, CA";
    document.getElementById('inGithub').value = "github.com/alexchen-dev";
    document.getElementById('inLinkedin').value = "linkedin.com/in/alexchen-dev";
    document.getElementById('inSummary').value = "Results-oriented Software Engineer with 6 years of experience designing scalable microservices. Reduced cloud infrastructure costs by 30% via AWS optimization. Expert in Java, Python, and CI/CD pipelines.";
    document.getElementById('inProfSkills').value = "System Design, Agile Leadership, Technical Mentoring, CI/CD";
    document.getElementById('inTechSkills').value = "Languages: Java, Python, TypeScript\nFrontend: React, Redux, Tailwind CSS\nBackend: Spring Boot, Node.js, Django\nCloud/DevOps: AWS (EC2, Lambda), Docker, Kubernetes, Jenkins";
    
    document.getElementById('inEduCollege').value = "Stanford University";
    document.getElementById('inEduDegree').value = "M.S. in Computer Science";
    document.getElementById('inEduDate').value = "2020";
    document.getElementById('inEduScale').value = "4";
    document.getElementById('inEduGrade').value = "3.9"; 
    document.getElementById('inEduCourses').value = "Distributed Systems, Advanced Algorithms, Machine Learning";

    const expHTML = createItemHTML('exp', { comp: "TechFlow Systems", role: "Senior Backend Engineer", date: "2021 - Present", desc: "• Engineered high-performance microservices using Java Spring Boot, handling 50k+ daily active users.\n• Optimized complex SQL queries, reducing API response latency by 35%.\n• Spearheaded the migration to AWS Lambda, cutting infrastructure costs by $10k/month.", skills: "Java, Spring Boot, SQL, AWS" });
    document.getElementById('experienceList').innerHTML = expHTML;
    
    const projHTML = createItemHTML('proj', { title: "Global Payment Engine", desc: "• Built a fault-tolerant payment gateway handling 10k transactions/sec using Java and Apache Kafka.\n• Implemented real-time fraud detection using Python ML models.", stack: "Java, Kafka, Redis, Python" });
    document.getElementById('projectList').innerHTML = projHTML;

    syncDataToView(); saveData();
}

function saveData() {
    const data = {
        header: {
            name: document.getElementById('inName').value,
            headline: document.getElementById('inHeadline').value,
            email: document.getElementById('inEmail').value,
            phone: document.getElementById('inPhone').value,
            location: document.getElementById('inLocation').value,
            github: document.getElementById('inGithub').value,
            linkedin: document.getElementById('inLinkedin').value
        },
        summary: document.getElementById('inSummary').value,
        skills: { prof: document.getElementById('inProfSkills').value, tech: document.getElementById('inTechSkills').value },
        edu: {
            college: document.getElementById('inEduCollege').value, degree: document.getElementById('inEduDegree').value, date: document.getElementById('inEduDate').value,
            scale: document.getElementById('inEduScale').value, grade: document.getElementById('inEduGrade').value, courses: document.getElementById('inEduCourses').value
        },
        expHTML: document.getElementById('experienceList').innerHTML,
        projHTML: document.getElementById('projectList').innerHTML,
        certHTML: document.getElementById('certList').innerHTML,
        awardHTML: document.getElementById('awardList').innerHTML
    };
    localStorage.setItem('resumeCraftData_final_v14', JSON.stringify(data));
}

function loadData() {
    const saved = localStorage.getItem('resumeCraftData_final_v14');
    if (saved) {
        const data = JSON.parse(saved);
        document.getElementById('inName').value = data.header.name || '';
        document.getElementById('inHeadline').value = data.header.headline || '';
        document.getElementById('inEmail').value = data.header.email || '';
        document.getElementById('inPhone').value = data.header.phone || '';
        document.getElementById('inLocation').value = data.header.location || '';
        document.getElementById('inGithub').value = data.header.github || '';
        document.getElementById('inLinkedin').value = data.header.linkedin || '';
        document.getElementById('inSummary').value = data.summary || '';
        document.getElementById('inProfSkills').value = data.skills.prof || '';
        document.getElementById('inTechSkills').value = data.skills.tech || '';
        document.getElementById('inEduCollege').value = data.edu.college || '';
        document.getElementById('inEduDegree').value = data.edu.degree || '';
        document.getElementById('inEduDate').value = data.edu.date || '';
        document.getElementById('inEduScale').value = data.edu.scale || "10";
        document.getElementById('inEduGrade').value = data.edu.grade || '';
        document.getElementById('inEduCourses').value = data.edu.courses || '';
        if(data.expHTML) document.getElementById('experienceList').innerHTML = data.expHTML;
        if(data.projHTML) document.getElementById('projectList').innerHTML = data.projHTML;
        if(data.certHTML) document.getElementById('certList').innerHTML = data.certHTML;
        if(data.awardHTML) document.getElementById('awardList').innerHTML = data.awardHTML;
        syncDataToView();
    }
}

function clearData() {
    if(confirm("⚠ Are you sure? This will delete your resume data.")) {
        localStorage.removeItem('resumeCraftData_final_v14');
        location.reload(); 
    }
}

function syncText(inputId, outputId) {
    const val = document.getElementById(inputId).value;
    document.getElementById(outputId).innerText = val;
}

function syncDataToView() {
    syncText('inName', 'outName'); syncText('inHeadline', 'outHeadline'); syncText('inEmail', 'outEmail');
    syncText('inPhone', 'outPhone'); syncText('inGithub', 'outGithub'); syncText('inLinkedin', 'outLinkedin');
    syncText('inSummary', 'outSummary');
    const loc = document.getElementById('inLocation').value;
    document.getElementById('outLocation').innerText = loc;
    if(loc) document.getElementById('locationSeparator').classList.remove('hidden'); else document.getElementById('locationSeparator').classList.add('hidden');
    syncText('inProfSkills', 'outProfSkills'); syncText('inTechSkills', 'outTechSkills');
    syncText('inEduCollege', 'outEduCollege'); syncText('inEduDegree', 'outEduDegree'); syncText('inEduDate', 'outEduDate');
    const scale = document.getElementById('inEduScale').value;
    const grade = document.getElementById('inEduGrade').value;
    let gradeDisplay = "";
    if(grade) {
        if(scale === "10") gradeDisplay = `${grade} / 10 CGPA`;
        else if(scale === "4") gradeDisplay = `${grade} / 4.0 GPA`;
        else if(scale === "100") gradeDisplay = `${grade}%`;
    }
    document.getElementById('outEduGrade').innerText = gradeDisplay;
    syncText('inEduCourses', 'outEduCourses');
}

function switchTab(tabName) {
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.control-section').forEach(sec => sec.classList.remove('active'));
    document.getElementById('btn-' + tabName).classList.add('active');
    document.getElementById('tab-' + tabName).classList.add('active');
}

function toggleSection(sectionId) {
    const section = document.getElementById(sectionId);
    section.style.display = (section.style.display === 'none') ? 'block' : 'none';
}

function createItemHTML(type, data) {
    const formatBullets = (text) => text.split('\n').filter(l => l.trim()).map(l => `<li>${l}</li>`).join('');
    let content = "";
    if(type === 'exp') content = `<div class="flex justify-between items-baseline mb-0.5"><h3 class="font-bold text-base text-slate-900">${data.comp}</h3><span class="text-sm italic text-slate-500">${data.date}</span></div><p class="italic font-semibold text-slate-700 text-sm mb-1">${data.role}</p><ul class="list-disc ml-5 text-sm text-slate-700 space-y-1 leading-snug">${formatBullets(data.desc)}</ul>${data.skills ? `<p class="mt-1 text-xs text-slate-500"><span class="font-bold">Skills:</span> ${data.skills}</p>` : ''}`;
    if(type === 'proj') content = `<div class="flex justify-between items-baseline mb-0.5"><h3 class="font-bold text-base text-slate-900">${data.title}</h3></div><ul class="list-disc ml-5 text-sm text-slate-700 space-y-1 leading-snug">${formatBullets(data.desc)}</ul>${data.stack ? `<p class="mt-1 text-xs text-slate-500"><span class="font-bold">Stack:</span> ${data.stack}</p>` : ''}`;
    if(type === 'gen') content = `<div class="flex justify-between items-baseline"><span class="font-bold text-sm text-slate-900">${data.name}</span><span class="text-xs italic text-slate-500">${data.date}</span></div><p class="text-sm text-slate-700">${data.desc}</p>`;
    return `<div class="resume-item mb-4 group relative p-1 rounded fade-item"><button onclick="this.parentElement.remove(); debouncedSave();" class="delete-btn"><i class="fas fa-trash-alt"></i></button>${content}</div>`;
}

function addInternship() { document.getElementById('experienceList').insertAdjacentHTML('beforeend', createItemHTML('exp', { comp: document.getElementById('newJobComp').value || "Company", role: document.getElementById('newJobRole').value || "Role", date: document.getElementById('newJobDate').value || "Date", desc: document.getElementById('newJobDesc').value, skills: document.getElementById('newJobSkills').value })); document.getElementById('newJobComp').value = ""; debouncedSave(); }
function addProject() { document.getElementById('projectList').insertAdjacentHTML('beforeend', createItemHTML('proj', { title: document.getElementById('newProjTitle').value || "Project", desc: document.getElementById('newProjDesc').value, stack: document.getElementById('newProjStack').value })); document.getElementById('newProjTitle').value = ""; debouncedSave(); }
function addCert() { document.getElementById('certList').insertAdjacentHTML('beforeend', createItemHTML('gen', { name: document.getElementById('newCertName').value || "Cert", date: document.getElementById('newCertDate').value || "Date", desc: document.getElementById('newCertDesc').value })); document.getElementById('newCertName').value = ""; debouncedSave(); }
function addAward() { document.getElementById('awardList').insertAdjacentHTML('beforeend', createItemHTML('gen', { name: document.getElementById('newAwardName').value || "Award", date: document.getElementById('newAwardDate').value || "Date", desc: document.getElementById('newAwardDesc').value })); document.getElementById('newAwardName').value = ""; debouncedSave(); }

function updateATS() {
    let score = 0; let feedback = [];
    const hasName = document.getElementById('inName').value.length > 2;
    const hasHeadline = document.getElementById('inHeadline').value.length > 5;
    const hasSkills = document.getElementById('inTechSkills').value.length > 10;
    const hasExp = document.getElementById('experienceList').children.length > 0;
    const hasEdu = document.getElementById('inEduDegree').value.length > 2;
    if(hasName) score += 10;
    if(hasHeadline) score += 15; else feedback.push(`<span class="feedback-item fb-err"><i class="fas fa-exclamation-circle"></i> Add Headline</span>`);
    if(hasSkills) score += 20; else feedback.push(`<span class="feedback-item fb-warn"><i class="fas fa-tools"></i> List Tech Skills</span>`);
    if(hasExp) score += 20; if(hasEdu) score += 10;
    const content = document.getElementById('resumePreview').innerText;
    const metrics = (content.match(/\d+%|\d+x|\$\d+/g) || []).length;
    if(metrics > 0) score += 15; else feedback.push(`<span class="feedback-item fb-warn"><i class="fas fa-chart-line"></i> Add Metrics (%, $)</span>`);
    const kws = ['java', 'python', 'aws', 'react', 'node', 'sql', 'api', 'docker', 'typescript', 'c++', 'scrum'];
    const kwCount = kws.filter(k => content.toLowerCase().includes(k)).length;
    if(kwCount > 3) score += 10; else feedback.push(`<span class="feedback-item fb-err"><i class="fas fa-tag"></i> Low Keyword Count</span>`);
    const finalScore = Math.min(100, score);
    const circle = document.getElementById('atsCircle');
    circle.style.strokeDashoffset = 251 - (finalScore / 100) * 251;
    document.getElementById('atsScore').innerText = finalScore;
    let color = "#ef4444"; if(finalScore > 50) color = "#eab308"; if(finalScore > 80) color = "#10b981"; 
    circle.style.stroke = color; document.getElementById('atsScore').style.color = color; document.getElementById('atsFeedback').innerHTML = feedback.join('');
}