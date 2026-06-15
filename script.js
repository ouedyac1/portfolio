document.getElementById('currentYear').textContent = new Date().getFullYear();

        const btn = document.getElementById('mobile-menu-btn');
        const menu = document.getElementById('mobile-menu');
        
        btn.addEventListener('click', () => menu.classList.toggle('hidden'));
        menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => menu.classList.add('hidden')));

        window.addEventListener('scroll', () => {
            const nav = document.querySelector('nav');
            if (window.scrollY > 20) {
                nav.classList.add('shadow-sm');
                nav.classList.replace('h-20', 'h-16');
            } else {
                nav.classList.remove('shadow-sm');
                nav.classList.replace('h-16', 'h-20');
            }
        });

        const observerOptions = { threshold: 0.15 };
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        document.querySelectorAll('.fade-in-up').forEach(el => observer.observe(el));

        const projectsData = [
            {
                title: "Tableau de Bord Macroéconomique",
                description: "Visualisation en temps réel d'indicateurs économiques nationaux avec modèles prédictifs.",
                tags: ["React", "Python/FastAPI", "D3.js"],
                icon: "fa-chart-network"
            },
            {
                title: "Système de Gestion de Données",
                description: "Backend et API REST pour centraliser, nettoyer et distribuer des données d'enquêtes.",
                tags: ["Node.js", "MongoDB", "Docker"],
                icon: "fa-database"
            },
            {
                title: "Plateforme E-learning Statistique",
                description: "Apprentissage avec exécution de code R en ligne pour étudiants en économie.",
                tags: ["Vue.js", "Django", "R"],
                icon: "fa-laptop-code"
            }
        ];

        const projectsContainer = document.getElementById('projects-container');
        
        projectsData.forEach((project, index) => {
            const delay = index * 100;
            const cardHTML = `
                <div class="fade-in-up bg-white rounded-2xl p-6 border border-slate-100 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 group flex flex-col h-full" style="transition-delay: ${delay}ms">
                    <div class="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-700 mb-6 group-hover:bg-brand-50 group-hover:text-brand-600 transition-colors">
                        <i class="fas ${project.icon} text-xl"></i>
                    </div>
                    <h3 class="text-xl font-bold text-slate-900 mb-3 group-hover:text-brand-600 transition-colors">${project.title}</h3>
                    <p class="text-slate-600 text-sm leading-relaxed mb-6 flex-grow">${project.description}</p>
                    <div class="flex flex-wrap gap-2 mt-auto">
                        ${project.tags.map(tag => `<span class="text-xs font-semibold px-2.5 py-1 bg-slate-100 text-slate-600 rounded-md border border-slate-200">${tag}</span>`).join('')}
                    </div>
                </div>
            `;
            projectsContainer.innerHTML += cardHTML;
        });

        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const btn = this.querySelector('button[type="submit"]');
            
            btn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Envoi...';
            btn.disabled = true;
            btn.classList.add('opacity-75');

            setTimeout(() => {
                this.style.display = 'none';
                const successMsg = document.getElementById('successMessage');
                successMsg.classList.remove('hidden');
                successMsg.classList.add('animate-pulse');
                setTimeout(() => successMsg.classList.remove('animate-pulse'), 1000);
            }, 1500);
        });