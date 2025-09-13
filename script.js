// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 检查元素是否在视口中
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }

    // 滚动事件监听器
    function handleScroll() {
        const sloganSection = document.querySelector('.slogan-section');
        if (sloganSection && isInViewport(sloganSection)) {
            const titles = sloganSection.querySelectorAll('.main-title, .subtitle, .chinese-subtitle');
            titles.forEach((title, index) => {
                setTimeout(() => {
                    title.style.animationPlayState = 'running';
                }, index * 300);
            });
            // 移除滚动监听器，避免重复触发
            window.removeEventListener('scroll', handleScroll);
        }
    }

    // 添加滚动事件监听器
    window.addEventListener('scroll', handleScroll);

    // 初始检查
    handleScroll();
    // 为服务卡片添加点击效果
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('click', function() {
            this.classList.toggle('active');
            // 添加缩放效果
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 300);
        });
    });

    // 为团队成员卡片添加点击效果
    const teamMembers = document.querySelectorAll('.team-member');
    teamMembers.forEach(member => {
        member.addEventListener('click', function() {
            this.classList.toggle('active');
            // 添加缩放效果
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 300);
        });
    });

    // 为规定按钮添加点击确认
    const regulationsBtn = document.querySelector('.btn');
    if (regulationsBtn) {
        regulationsBtn.addEventListener('click', function(e) {
            // 这里可以添加确认对话框或其他交互
            // 为了演示，我们只是添加一个简单的动画效果
            this.classList.add('clicked');
            setTimeout(() => {
                this.classList.remove('clicked');
            }, 300);
        });
    }

    // 视频播放控制
    const video = document.querySelector('video');
    if (video) {
        video.addEventListener('play', function() {
            console.log('视频开始播放');
        });

        video.addEventListener('pause', function() {
            console.log('视频暂停');
        });
    }

    // 导航菜单平滑滚动
    const navLinks = document.querySelectorAll('.nav-menu a, .footer-column a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    window.scrollTo({
                        top: targetSection.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // 响应式导航菜单切换
    const navToggle = document.querySelector('.nav-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (navToggle && mobileMenu) {
        navToggle.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
            // 动画效果
            const spans = navToggle.querySelectorAll('span');
            if (mobileMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }
    
    // 项目筛选功能
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // 移除所有按钮的active类
            filterBtns.forEach(b => b.classList.remove('active'));
            // 为当前按钮添加active类
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            projectCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.9)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
    
    // 实训作业卡片点击效果
    const homeworkCards = document.querySelectorAll('.homework-card');
    homeworkCards.forEach(card => {
        card.addEventListener('click', function(e) {
            // 阻止链接的默认行为
            if (e.target.tagName !== 'A') {
                // 添加点击效果
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 300);
            }
        });
    });
    
    // 联系表单提交
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // 获取表单数据
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // 简单验证
            if (name && email && subject && message) {
                // 这里可以添加实际的表单提交逻辑
                // 例如发送到服务器或邮件服务
                
                // 显示成功消息
                alert(`感谢您的消息，${name}！我们会尽快与您联系。`);
                
                // 重置表单
                contactForm.reset();
            } else {
                alert('请填写所有必填字段。');
            }
        });
    }
    
    // 返回顶部按钮
    const backToTopButton = document.getElementById('backToTop');
    
    // 显示/隐藏返回顶部按钮
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopButton.classList.add('show');
        } else {
            backToTopButton.classList.remove('show');
        }
    });
    
    // 返回顶部功能
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});

// 平滑滚动效果
function smoothScroll(target, duration) {
    const element = document.querySelector(target);
    const targetPosition = element.offsetTop - 80; // 考虑固定导航栏的高度
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    let startTime = null;

    function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const run = ease(timeElapsed, startPosition, distance, duration);
        window.scrollTo(0, run);
        if (timeElapsed < duration) requestAnimationFrame(animation);
    }

    function ease(t, b, c, d) {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t + b;
        t--;
        return -c / 2 * (t * (t - 2) - 1) + b;
    }

    requestAnimationFrame(animation);
}

// 响应式导航菜单（如果需要的话）
function toggleMenu() {
    const nav = document.querySelector('.nav-menu');
    const toggle = document.querySelector('.nav-toggle');
    if (nav && toggle) {
        nav.classList.toggle('active');
        // 动画效果
        const spans = toggle.querySelectorAll('span');
        if (nav.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    }
}