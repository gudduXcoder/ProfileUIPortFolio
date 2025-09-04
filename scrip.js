
        // Custom Cursor
        document.addEventListener('mousemove', (e) => {
            const cursor = document.getElementById('cursor');
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });

        // Typing Effect in Terminal
        const text = "> Establishing connection...<br>> Loading user profile...<br>> GudduXcoder online.<br>> Awaiting commands...<br>";
        const terminal = document.querySelector('#terminal .text');
        let index = 0;

        function typeWriter() {
            if (index < text.length) {
                if (text.charAt(index) === '<' && text.substr(index, 4) === '<br>') {
                    terminal.innerHTML += '<br>> ';
                    index += 4;
                } else {
                    terminal.innerHTML += text.charAt(index);
                    index++;
                }
                setTimeout(typeWriter, 100);
            } else {
                // Blink cursor infinitely after text
                setInterval(() => {
                    if (terminal.innerHTML.endsWith('|')) {
                        terminal.innerHTML = terminal.innerHTML.slice(0, -1) + ' ';
                    } else {
                        terminal.innerHTML += '|';
                    }
                }, 500);
            }
        }

        // Delay typing to simulate loading
        setTimeout(typeWriter, 2000);

        // Particles effect instead of matrix for variety
        const canvas = document.createElement('canvas');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        canvas.style.position = 'fixed';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '-1';
        document.body.appendChild(canvas);

        const ctx = canvas.getContext('2d');
        let particles = [];

        function Particle(x, y) {
            this.x = x;
            this.y = y;
            this.vx = Math.random() * 2 - 1;
            this.vy = Math.random() * 2 - 1;
            this.size = Math.random() * 3;
        }

        Particle.prototype.update = function() {
            this.x += this.vx;
            this.y += this.vy;
            if (this.x > canvas.width || this.x < 0) this.vx *= -1;
            if (this.y > canvas.height || this.y < 0) this.vy *= -1;
        };

        Particle.prototype.draw = function() {
            ctx.fillStyle = '#00ffff';
            ctx.fillRect(this.x, this.y, this.size, this.size);
        };

        function createParticles() {
            for (let i = 0; i < 50; i++) {
                particles.push(new Particle(Math.random() * canvas.width, Math.random() * canvas.height));
            }
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            requestAnimationFrame(animate);
        }

        createParticles();
        animate();

        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });

        // Smooth scrolling for sidebar links
        document.querySelectorAll('.sidebar a[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });
  